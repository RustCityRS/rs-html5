import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { after, before, test } from 'node:test';

const revisions = readdirSync(new URL('../../../clients/rs3/', import.meta.url));
const build = new URL('../../../out/rs3/' + revisions[0] + '/', import.meta.url);
const { chromium } = createRequire(new URL('package.json', build))('playwright-core');
const source = readFileSync(new URL('../../../std/src/host/CanvasCursor.ts', import.meta.url), 'utf8');
const script = stripTypeScriptTypes(source, { mode: 'transform' });
let browser;

before(async () => {
    browser = await chromium.launch({ channel: 'chrome' });
});
after(() => browser?.close());

async function openCanvas(t, deviceScaleFactor) {
    const page = await browser.newPage({ deviceScaleFactor, viewport: { width: 240, height: 160 } });
    t.after(() => page.close());
    await page.setContent(`<!doctype html><style>body { margin:0 } canvas { display:block }</style>
        <div id="canvasContainer"><canvas id="client" width="240" height="160"></canvas></div>`);
    await page.evaluate(async (script) => {
        const { CanvasCursor, createCursorSprite } = await import(URL.createObjectURL(new Blob([script], { type: 'text/javascript' })));
        window.createCursorSprite = createCursorSprite;
        const canvas = document.getElementById('client');
        window.cursor = new CanvasCursor(canvas);
        const pixels = new ImageData(35, 35);
        for (let y = 0; y < 35; y++) {
            for (let x = 0; x < 35; x++) {
                pixels.data.set([x, y, 0, 255], (y * 35 + x) * 4);
            }
        }
        window.sprite = { pixels, hotX: 5, hotY: 3 };
        // Chrome screenshots omit native cursors. Decode the actual CSS candidates
        // and check the pixel under each hotspot against the original sprite.
        window.candidates = async () => {
            const list = [];
            const css = getComputedStyle(canvas).cursor;
            const pattern = /url\("([^"]+)"\)(?: ([.\d]+)dppx\))?(?: (\d+) (\d+))?/g;
            for (const [, url, scale, x, y] of css.matchAll(pattern)) {
                const density = Number(scale ?? 1);
                let hotX = Math.round(Number(x) * density);
                let hotY = Math.round(Number(y) * density);
                if (url.startsWith('data:image/x-icon')) {
                    const bytes = Uint8Array.from(atob(url.split(',')[1]), (char) => char.charCodeAt(0));
                    const header = new DataView(bytes.buffer);
                    hotX = header.getUint16(10, true);
                    hotY = header.getUint16(12, true);
                }
                const image = new Image();
                image.src = url;
                await image.decode();
                const { width, height } = image;
                const context = new OffscreenCanvas(width, height).getContext('2d');
                context.drawImage(image, 0, 0);
                const pixel = Array.from(context.getImageData(hotX, hotY, 1, 1).data);
                const visible = context.getImageData(0, 0, width, height).data.some((value, i) => i % 4 === 3 && value > 0);
                list.push({ width, height, hotX, hotY, pixel, visible });
            }
            return list;
        };
    }, script);
    return page;
}

for (const density of [1, 1.25, 2]) {
    test(`native cursor keeps the click pixel at all edges and corners at ${density}×`, async (t) => {
        const page = await openCanvas(t, density);
        // Hover before JS5 delivers the first sprite.
        await page.mouse.move(0, 0);
        await page.evaluate(() => cursor.set(sprite));
        for (const x of [0, 2, 120, 237, 239]) {
            for (const y of [0, 1, 80, 157, 159]) {
                await page.mouse.move(x, y);
                const images = await page.evaluate(() => candidates());
                const [full] = images;
                assert.equal(full.width, Math.round(35 * density));
                const left = Math.min(full.hotX, Math.floor(x * density));
                const top = Math.min(full.hotY, Math.floor(y * density));
                const right = Math.min(full.width - full.hotX, Math.floor((240 - x) * density));
                const bottom = Math.min(full.height - full.hotY, Math.floor((160 - y) * density));
                const crop = images.find((image) => image.width === left + right && image.height === top + bottom);
                assert.ok(crop, `Missing viewport crop at (${x}, ${y})`);
                assert.deepEqual([crop.hotX, crop.hotY], [left, top]);
                assert.deepEqual(crop.pixel, [5, 3, 0, 255]);
            }
        }
        await page.mouse.move(110, 89);
        assert.equal((await page.evaluate(() => candidates()))[0].width, Math.round(35 * density));
    });
}

test('transparent padding, resizing, disabling and cleanup preserve a usable pointer', async (t) => {
    const page = await openCanvas(t, 1);
    await page.mouse.move(239, 159);
    await page.evaluate(() => {
        const pixels = new ImageData(35, 35);
        pixels.data.fill(255, 2 * 35 * 4);
        cursor.set({ pixels, hotX: 0, hotY: 0 });
    });
    const edge = await page.evaluate(() => candidates());
    assert.ok(edge.every((image) => image.visible));
    assert.ok(edge.some((image) => image.width <= 32 && image.height <= 32));
    await page.evaluate(() => cursor.set(sprite));
    await page.setViewportSize({ width: 320, height: 240 });
    await page.waitForFunction(async () => (await candidates()).length === 3);
    await page.evaluate(() => cursor.set(null));
    await page.mouse.move(0, 0);
    assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('client')).cursor), 'default');
    await page.evaluate(() => cursor.set(sprite));
    assert.ok((await page.evaluate(() => candidates())).some((image) => image.hotX === 0 && image.hotY === 0));
    await page.evaluate(() => cursor.destroy());
    await page.mouse.move(110, 90);
    assert.equal(await page.evaluate(() => document.getElementById('canvasContainer').style.cursor), '');
});

test('trimming the sprite keeps a hotspot outside the visible artwork', async (t) => {
    const page = await openCanvas(t, 1);
    const actual = await page.evaluate(() => {
        const bitmap = new ImageData(30, 30);
        bitmap.data.set([10, 20, 30, 255], (14 * 30 + 12) * 4);
        const result = createCursorSprite(bitmap.data.buffer, 30, 30, -1, -2);
        return [result.pixels.width, result.pixels.height, result.hotX, result.hotY, ...result.pixels.data.slice(-4)];
    });
    assert.deepEqual(actual, [14, 17, 0, 0, 10, 20, 30, 255]);
});

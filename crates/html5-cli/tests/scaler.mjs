import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { after, before, test } from 'node:test';

const revisions = readdirSync(new URL('../../../clients/rs3/', import.meta.url));
const build = new URL('../../../out/rs3/' + revisions[0] + '/', import.meta.url);
const { chromium } = createRequire(new URL('package.json', build))('playwright-core');
const source = readFileSync(new URL('../../../std/src/host/SharpUpscaler.ts', import.meta.url), 'utf8');
const script = stripTypeScriptTypes(source, { mode: 'transform' });
let browser;

before(async () => {
    browser = await chromium.launch({ channel: 'chrome' });
});
after(() => browser?.close());

async function openClient(t, deviceScaleFactor, noAdapter = false) {
    const page = await browser.newPage({ deviceScaleFactor });
    t.after(() => page.close());
    // Serve the real module in a secure context without starting the game or opening a socket.
    await page.route('**/*', (route) => {
        if (route.request().url().endsWith('/scaler.js')) {
            return route.fulfill({ contentType: 'text/javascript', body: script });
        }
        return route.fulfill({
            contentType: 'text/html',
            body: `<!doctype html><div id="canvasContainer" style="position:relative;width:fit-content">
                <canvas id="client" width="32" height="16" style="display:block"></canvas></div>`
        });
    });
    await page.goto('http://127.0.0.1/');
    await page.evaluate(async (noAdapter) => {
        if (noAdapter) {
            window.adapterRequests = 0;
            const gpu = {
                async requestAdapter() {
                    window.adapterRequests++;
                    return null;
                }
            };
            Object.defineProperty(navigator, 'gpu', { value: gpu });
        }
        const { SharpUpscaler } = await import('/scaler.js');
        const canvas = document.getElementById('client');
        const gl = canvas.getContext('webgl', { alpha: false, preserveDrawingBuffer: false });
        if (!gl) {
            throw new Error('WebGL 1 is required');
        }
        window.scaler = new SharpUpscaler(canvas);
        window.draw = (blue = false) => {
            gl.clearColor(blue ? 0 : 1, 0, blue ? 1 : 0, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.enable(gl.SCISSOR_TEST);
            gl.scissor(0, 0, canvas.width, canvas.height / 2);
            gl.clearColor(0, 1, 0, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.disable(gl.SCISSOR_TEST);
            scaler.present();
        };
    }, noAdapter);
    return page;
}

for (const dpr of [1, 2]) {
    test(dpr === 1 ? '1× keeps native WebGL' : 'missing adapter leaves WebGL active', async (t) => {
        const page = await openClient(t, dpr, true);
        const requests = await page.evaluate(async () => {
            draw();
            await new Promise(requestAnimationFrame);
            draw();
            return window.adapterRequests;
        });
        assert.equal(requests, dpr === 1 ? 0 : 1);
        assert.equal(await page.locator('#client-upscaled').count(), 0);
        assert.ok(await page.locator('#client').isVisible());
    });
}

test('WebGPU preserves a sharp, upright WebGL frame across resizes and display scale changes', async (t) => {
    const page = await openClient(t, 2);
    if (!(await page.evaluate(async () => !!(await navigator.gpu?.requestAdapter())))) {
        return t.skip('No WebGPU adapter in Chrome');
    }

    const session = await page.context().newCDPSession(page);
    const setScale = (deviceScaleFactor) =>
        session.send('Emulation.setDeviceMetricsOverride', { ...page.viewportSize(), deviceScaleFactor, mobile: false });
    for (const [width, height, dpr] of [
        [32, 16, 2],
        [48, 24, 2],
        [48, 24, 1.25]
    ]) {
        await setScale(dpr);
        await page.evaluate(
            ([width, height]) => {
                Object.assign(document.getElementById('client'), { width, height });
            },
            [width, height]
        );
        await page.waitForFunction(() => {
            draw(true);
            return !!document.getElementById('client-upscaled');
        });
        const result = await page.evaluate(() => {
            draw();
            const output = document.getElementById('client-upscaled');
            // Read the two rows touching the boundary before Chrome discards the presented frame.
            // Bilinear scaling blends the colours here. A stale frame would still be blue.
            const ctx = new OffscreenCanvas(1, 2).getContext('2d');
            ctx.drawImage(output, output.width / 2, output.height / 2 - 1, 1, 2, 0, 0, 1, 2);
            return {
                size: [output.width, output.height],
                pointerEvents: getComputedStyle(output).pointerEvents,
                pixels: Array.from(ctx.getImageData(0, 0, 1, 2).data)
            };
        });
        assert.deepEqual(result.size, [dpr * width, dpr * height]);
        assert.equal(result.pointerEvents, 'none');
        assert.deepEqual(result.pixels, [255, 0, 0, 255, 0, 255, 0, 255]);
    }
    await setScale(1);
    await page.evaluate(() => draw());
    assert.equal(await page.locator('#client-upscaled').count(), 0);
    assert.ok(await page.locator('#client').isVisible());
    await setScale(2);
    await page.evaluate(() => draw());
    assert.equal(await page.locator('#client-upscaled').count(), 1);
    await page.evaluate(() => scaler.destroy());
    assert.equal(await page.locator('#client-upscaled').count(), 0);
});

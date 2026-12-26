import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { after, before, test } from 'node:test';
import { registrationSource } from './classic.mjs';

const revisions = readdirSync(new URL('../../../clients/rs3/', import.meta.url));
const outputs = new URL('../../../out/rs3/', import.meta.url);
const { chromium } = createRequire(new URL(revisions[0] + '/package.json', outputs))('playwright-core');
let browser;

before(async () => {
    browser = await chromium.launch({ channel: 'chrome' });
});
after(() => browser?.close());

for (const revision of revisions) {
    test(revision + ' login interface and cache cursor', { timeout: 30000 }, (t) => checkInterface(t, revision));
}

async function checkInterface(t, revision) {
    const source = readFileSync(new URL(revision + '/node_modules/.cache/html5/client.js', outputs), 'utf8');
    const modules = registrationSource(source);
    assert.ok(!source.includes('/customcursor_'));
    assert.ok(
        /\.getInterfaceID\(\) ===\s*\w+\.\w+\.getGraphicsDefaults\(\)\.getLoginInterface\(\)\) \{\s+fitLoginBackground\(/.test(modules),
        'missing login resize'
    );
    assert.ok(/&&\s*!isWideLoginFooter\(/.test(modules), 'missing footer draw check');
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.route('**/*', (route) => route.fulfill({ contentType: 'text/html', body: '<canvas width="320" height="240"></canvas>' }));
    await page.goto('http://127.0.0.1/client.html');
    await page.addScriptTag({
        content:
            '(function(){' +
            modules +
            '\nwindow.api = { fitLoginBackground, isWideLoginFooter, Component, Layer, InterfaceManager, Js5Archive, Packet, ' +
            "CursorType: typeof CursorType === 'undefined' ? undefined : CursorType }; })()"
    });

    await t.test('fractional scaling keeps all 25 tiles touching and leaves the form alone', async () => {
        const result = await page.evaluate(() => {
            // Supply fixture artwork but use the client's component identities
            // and layout accessors, including the original rounding rules.
            const box = (component, x, y, w, h) =>
                Object.assign(component, {
                    getDataX: () => x,
                    getDataY: () => y,
                    getDataWidth: () => w,
                    getDataHeight: () => h
                });
            const tiles = Array.from({ length: 25 }, (_, i) =>
                box(new api.Component({}, 7, i, 12, -1, 5), (i % 5) * 400, Math.floor(i / 5) * 240, 400, 240)
            );
            const background = box(new api.Layer({}, 7, 12, -1, -1, 0), 0, 0, 2000, 1200);
            if (background.getStaticChildrenWithOptionalRenderOrder() !== null) throw new Error('unexpected initial layer children');
            const strip = box(new api.Component({}, 7, 15, 173, -1, 5), 0, 0, 1900, 20);
            const login = {
                getStaticComponent: (i) => {
                    if (i === 12) return background;
                    if (i === 15) return strip;
                    throw new Error('Unexpected login component ' + i);
                }
            };
            background.getStaticChildrenWithOptionalRenderOrder = () => [new api.Component({}, 7, 1, 12, -1, 4)];
            api.fitLoginBackground(login, 2560, 1440);
            if (background.getCurrentWidth() !== 0 || strip.getCurrentWidth() !== 0) throw new Error('resized an untiled form');
            background.getStaticChildrenWithOptionalRenderOrder = () => tiles;
            return [
                [2560, 1440],
                [3441, 1441],
                [1024, 768],
                [1200, 2160]
            ].map(([w, h]) => {
                api.fitLoginBackground(login, w, h);
                const joined = tiles.every(
                    (tile, i) =>
                        (i % 5 === 4 || tile.getCurrentX() + tile.getCurrentWidth() === tiles[i + 1].getCurrentX()) &&
                        (i >= 20 || tile.getCurrentY() + tile.getCurrentHeight() === tiles[i + 5].getCurrentY())
                );
                return (
                    joined &&
                    background.getCurrentWidth() >= w &&
                    background.getCurrentHeight() >= h &&
                    tiles[24].getCurrentX() + tiles[24].getCurrentWidth() === background.getCurrentWidth() &&
                    tiles[24].getCurrentY() + tiles[24].getCurrentHeight() === background.getCurrentHeight() &&
                    strip.getCurrentWidth() === 1900 + Math.max(w - 2000, 0) &&
                    strip.getCurrentX() === Math.floor((w - strip.getCurrentWidth()) / 2)
                );
            });
        });
        assert.deepEqual(result, [true, true, true, true]);
    });

    await t.test('only the wide login footer bypasses the hidden flag', async () => {
        const result = await page.evaluate(() =>
            [
                [7, 173, -1, 2560],
                [7, 173, -1, 2000],
                [8, 173, -1, 2560],
                [7, 172, -1, 2560],
                [7, 173, 1, 2560]
            ].map(([id, parent, child, width]) => {
                const component = new api.Component({}, id, parent, -1, child, 0);
                component.setCurrentWidth(width);
                return api.isWideLoginFooter(component, 7);
            })
        );
        assert.deepEqual(result, [true, false, false, false, false]);
    });

    await t.test('interface draw retries a pending cursor, observes settings, and releases the canvas on reinit', async () => {
        // Recover the original host bindings without exporting the private cursor handler.
        const [, options, setting] = /const enabled = \w+\.(\w+)\(\)\.(\w+)\.getValue\(\) === CustomCursorsOption/.exec(modules);
        const [, canvasGetter] = /cursorRenderer\.update\(\s*\w+\.(\w+)\(\)/.exec(modules);
        const [, provider, lookup] = /\w+\.(\w+)\.(\w+)\(Js5ConfigGroup_\.\w+\.\w+, id\)/.exec(modules) ?? [];
        const result = await page.evaluate(
            ({ options, setting, canvasGetter, provider, lookup }) => {
                const { InterfaceManager, Js5Archive, Packet, CursorType } = api;
                const init = Object.values(Object.getOwnPropertyDescriptors(InterfaceManager)).find(
                    ({ value }) => typeof value === 'function' && value.toString().includes('cursorRenderer.destroy()')
                )?.value;
                const canvas = document.querySelector('canvas');
                const packet = (...bytes) => new Packet(undefined, Uint8Array.from(bytes).buffer);
                const config = () => packet(1, 0, 7, 2, 3, 3, 0);
                let enabled = true;
                let requests = 0;
                const js5ResourceProvider = {
                    getFile(archive, group, file) {
                        if (!CursorType && archive === Js5Archive.JS5_CONFIG && group === 33 && file === 1) return config();
                        if (archive !== Js5Archive.JS5_SPRITES || group !== 7 || file !== 0) throw new Error('unexpected JS5 request');
                        if (++requests === 1) return null;
                        // An opaque 8x8 paletted sprite with a single white palette entry.
                        return packet(0, ...Array(64).fill(1), 255, 255, 255, 0, 8, 0, 8, 1, 0, 0, 0, 0, 0, 8, 0, 8, 0, 1);
                    }
                };
                // Other render calls are inert. The menu always requests cursor 1.
                const stub = new Proxy(() => 1, { get: () => stub });
                const client = new Proxy(
                    {
                        js5ResourceProvider,
                        [options]: () => ({ [setting]: { getValue: () => Number(enabled) } }),
                        [canvasGetter]: () => canvas
                    },
                    { get: (target, key) => target[key] ?? stub }
                );
                if (CursorType) {
                    client[provider] = {
                        [lookup](group, id) {
                            if (group !== 33 || id !== 1) throw new Error('unexpected cursor config');
                            const cursor = new CursorType({ myID: id, myList: {} });
                            cursor.decode(config());
                            return cursor;
                        }
                    };
                }
                init(client);
                InterfaceManager.mainDraw(1);
                const pending = !canvas.style.cursor.includes('data:image');
                InterfaceManager.mainDraw(2);
                const loaded = canvas.style.cursor.includes('data:image');
                enabled = false;
                InterfaceManager.mainDraw(3);
                const cleared = canvas.style.cursor === 'default';
                enabled = true;
                InterfaceManager.mainDraw(4);
                canvas.dispatchEvent(new PointerEvent('pointermove', { clientX: 8, clientY: 8 }));
                const edge = canvas.style.cursor.includes('data:image');
                init(client);
                return { requests, pending, loaded, cleared, edge, released: canvas.style.cursor === '' };
            },
            { options, setting, canvasGetter, provider, lookup }
        );
        assert.deepEqual(result, { requests: 2, pending: true, loaded: true, cleared: true, edge: true, released: true });
    });
}

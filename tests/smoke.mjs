// Boot the browser client against a local Shrine cache. Never submit a login.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';

const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { bundle: { type: 'string' }, screenshot: { type: 'string' }, preferences: { type: 'boolean' } }
});
const url = new URL(positionals[0] ?? 'http://127.0.0.1:18858/html5/');
assert.equal(url.protocol, 'http:');
assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname), 'Use a loopback cache server');

const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio']
});
try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 700 } });
    const errors = [];
    const started = new Set();
    const scripts = new Set();
    let reloading = false;
    page.on('pageerror', (error) => errors.push(error.stack ?? error.message));
    page.on('console', (message) => {
        if (message.type() === 'error') {
            errors.push(message.text());
        }
    });
    page.on('requestfailed', (request) => {
        const target = new URL(request.url());
        // Navigating away cancels in-flight JS5 media downloads from the old page.
        if (reloading && target.pathname === '/ms' && request.failure()?.errorText === 'net::ERR_ABORTED') {
            return;
        }
        if (target.origin === url.origin) {
            errors.push(`${request.failure()?.errorText} ${target.pathname}`);
        }
    });
    page.on('response', (response) => {
        const path = new URL(response.url()).pathname;
        if (response.status() >= 400 || path.endsWith('clienterror.ws')) {
            errors.push(`${response.status()} ${path}`);
        }
    });
    await page.addInitScript(() => {
        // The capability probe exits too quickly to evaluate self.name reliably.
        window.workerNames = new Map();
        window.Worker = class extends Worker {
            constructor(url, options) {
                super(url, options);
                window.workerNames.set(String(url), options?.name);
            }
        };
        document.addEventListener(
            'clientready',
            () => {
                window.firstLoginFrame = true;
            },
            { once: true }
        );
    });
    page.on('worker', (worker) => started.add(worker.url()));

    // Keep the launcher and JS5 traffic on the local server even for a pre-deployment build.
    await page.route('**/*', (route) => {
        const request = new URL(route.request().url());
        if (request.pathname.endsWith('/splash6.gif')) {
            errors.push('Unexpected separate splash image request');
        }
        if (request.origin !== url.origin) {
            return route.abort();
        }
        // Shrine injects its own device script before the HTML5 module.
        if (request.pathname.endsWith('.js') && request.pathname !== '/device.js') {
            scripts.add(request.pathname);
        }
        if (values.bundle && request.pathname === '/html5/client.js') {
            return route.fulfill({ path: values.bundle, contentType: 'text/javascript' });
        }
        return route.continue();
    });
    async function checkBundle() {
        assert.deepEqual([...scripts], ['/html5/client.js']);
        const urls = [...started];
        assert.ok(
            urls.every((url) => url.startsWith('blob:')),
            'Expected embedded workers'
        );
        const names = await page.evaluate((urls) => [...new Set(urls.map((url) => window.workerNames.get(url)))], urls);
        assert.deepEqual(names.sort(), ['AssetWorker', 'AssetWorker2', 'CapabilitiesWorker', 'Js5Worker']);
    }
    await page.goto(url.href);
    const splash = page.locator('#loadingImage img');
    await splash.waitFor({ state: 'attached' });
    const expected = await readFile(new URL('../static/img/game/splash6.gif', import.meta.url), 'base64');
    const matches = await splash.evaluate(async (image, bytes) => {
        await image.decode();
        return (
            image.src === 'data:image/gif;base64,' + bytes &&
            image.naturalWidth === 296 &&
            image.naturalHeight === 176 &&
            getComputedStyle(image.parentElement).backgroundColor === 'rgb(0, 0, 0)'
        );
    }, expected);
    assert.ok(matches, 'Expected the original loading GIF embedded in client.js');
    await waitForLogin(page);
    await checkBundle();
    console.log('Reached the login screen after shader warmup with WebGL and all four workers.');
    if (values.preferences) {
        const preset = await selectPreset(page);
        const audioSlots = () => page.evaluate(() => [12, 13, 14, 15, 16].map((slot) => localStorage.getItem('jagex.0.client.co.' + slot)));
        assert.deepEqual(await audioSlots(), Array(5).fill('128'), 'Expected all five volume sliders to start at 50%');
        reloading = true;
        started.clear();
        scripts.clear();
        await page.reload({ waitUntil: 'domcontentloaded' });
        reloading = false;
        await waitForLogin(page);
        await checkBundle();
        assert.deepEqual(await readGraphics(page), preset.settings, `Expected ${preset.name} settings after reload`);
        assert.deepEqual(await audioSlots(), Array(5).fill('128'), 'Audio defaults changed after reload');
        await page.mouse.click(1124, 68, { delay: 120 });
        await waitForCanvas(page, 'options', preset.x);
        console.log(`${preset.name} stayed selected after reload with all five graphics settings intact.`);
    }
    assert.deepEqual(errors, []);
} finally {
    await browser.close();
}

async function waitForLogin(page) {
    // Shrine's loading message stays in the DOM. The client hides it once
    // configuration, sprites and fonts have arrived from JS5.
    await page.waitForFunction(
        () => !document.getElementById('client') || document.getElementById('loadingImage')?.style.display === 'none',
        null,
        {
            timeout: 60000
        }
    );
    // GameShell catches exceptions and replaces the canvas with an error report.
    if (!(await page.locator('#client').count())) {
        throw new Error(await page.locator('body').innerText());
    }
    await page.waitForFunction(() => {
        const canvas = document.getElementById('client');
        const gl = canvas?.getContext('webgl');
        return gl && !gl.isContextLost() && gl.drawingBufferWidth === canvas.clientWidth;
    });
    // The first draw after LOGINSCREEN and shader warmup signals readiness.
    // Profiling and asset loading also draw on the same canvas.
    await page.waitForFunction(() => window.firstLoginFrame || !document.getElementById('client'), null, { timeout: 90000 });
    assert.equal(await page.evaluate(() => window.firstLoginFrame), true, await page.locator('body').innerText());
    assert.equal(await page.locator('#client').isVisible(), true);
    await waitForCanvas(page, 'login');
}

async function waitForCanvas(page, screen, selectedX) {
    // Check the rendered result too. A valid WebGL context can still display a blank
    // screen while the login sprites are being fetched. Sample Chromium's composited
    // image because WebGL discards its drawing buffer after presentation.
    const deadline = Date.now() + 45000;
    let frame;
    let rendered = false;
    do {
        await page.waitForTimeout(750);
        frame = await page.screenshot();
        if (frame.byteLength < 50000) {
            continue;
        }
        rendered = await page.evaluate(
            async ({ png, screen, selectedX }) => {
                const bytes = Uint8Array.from(atob(png), (byte) => byte.charCodeAt(0));
                const image = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
                const context = new OffscreenCanvas(image.width, image.height).getContext('2d');
                context.drawImage(image, 0, 0);
                image.close();
                function matches(x, y, width, height, test) {
                    const { data } = context.getImageData(x, y, width, height);
                    let count = 0;
                    for (let i = 0; i < data.length; i += 4) {
                        if (test(data[i], data[i + 1], data[i + 2])) {
                            count++;
                        }
                    }
                    return count / (width * height);
                }
                if (screen === 'options') {
                    // The preset buttons have a gold top edge. The selected button
                    // also has a bright strip below its label, even without hover.
                    const gold = (r, g, b) => r > 130 && r > g && g > b;
                    return (
                        matches(460, 269, 30, 1, gold) > 0.8 &&
                        matches(600, 269, 30, 1, gold) > 0.8 &&
                        (selectedX === undefined || matches(selectedX - 12, 288, 24, 4, (r, g) => r > 80 && g > 65) > 0.8)
                    );
                }
                // At 1200x700 the amber login button lies between the two dark
                // form fields and the blue account creation button.
                return (
                    matches(510, 350, 180, 22, (r, g, b) => r > 170 && g > 85 && b < 135) > 0.45 &&
                    matches(475, 295, 235, 20, (r, g, b) => r < 40 && g < 70 && b < 80) > 0.75 &&
                    matches(480, 494, 235, 20, (r, g, b) => b > 85 && b > r + 40 && g > 40) > 0.4
                );
            },
            { png: frame.toString('base64'), screen, selectedX }
        );
    } while (!rendered && Date.now() < deadline);
    if (values.screenshot && screen === 'login') {
        await mkdir(dirname(values.screenshot), { recursive: true });
        await writeFile(values.screenshot, frame);
    }
    assert.ok(rendered, selectedX === undefined ? `Expected the ${screen} screen` : `Expected the selected preset at x=${selectedX}`);
}

function readGraphics(page) {
    // HTML5 presets change hard shadows, water, bloom, draw distance and antialiasing.
    return page.evaluate(() => [9, 19, 3, 5, 2].map((slot) => localStorage.getItem('jagex.0.client.co.' + slot)));
}

async function selectPreset(page) {
    const low = { name: 'Low', x: 475, settings: ['0', '0', '0', '0', '0'] };
    const mid = { name: 'Mid', x: 541, settings: ['0', '1', '0', '1', '0'] };
    const preset = (await readGraphics(page)).every((value) => value === '0') ? mid : low;
    const click = (x, y) => page.mouse.click(x, y, { delay: 120 });
    await click(1124, 68);
    await waitForCanvas(page, 'options');
    await click(preset.x, 281);
    await page.mouse.move(0, 0);
    await waitForCanvas(page, 'options', preset.x);
    assert.deepEqual(await readGraphics(page), preset.settings, `Expected ${preset.name} settings before reload`);
    return preset;
}

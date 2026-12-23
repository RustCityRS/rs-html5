// Run with node --test tests/test-audio.cjs and installed Chrome. No game or sound files required.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { test } = require('node:test');
const { chromium } = require('playwright-core');

function bundle(name) {
    const entry = require.resolve(`../src/jagex7/hal/audio/${name}.ts`);
    return execFileSync('bun', ['build', entry, '--target=browser', '--format=esm'], { encoding: 'utf8' });
}

test('Chrome uses one AudioContext per page and recovers from suspension', async (t) => {
    const modules = { '/renderer.js': bundle('WebAudioRenderer'), '/settings.js': bundle('AudioChannelSettings') };
    const browser = await chromium.launch({ channel: 'chrome', args: ['--mute-audio'] });
    t.after(() => browser.close());
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route('**/*', (route) => {
        const script = modules[new URL(route.request().url()).pathname];
        if (script) {
            return route.fulfill({ contentType: 'text/javascript', body: script });
        }
        return route.fulfill({
            contentType: 'text/html',
            body: `<!doctype html><button>Play</button><script type="module">
                import { WebAudioRenderer } from './renderer.js';
                import { AudioChannelSettings } from './settings.js';
                window.contextCount = 0;
                window.AudioContext = class extends AudioContext {
                    constructor(...args) {
                        super(...args);
                        window.contextCount++;
                    }
                };
                const settings = new AudioChannelSettings();
                settings.setDefaults();
                window.renderer = new WebAudioRenderer({ settings: settings });
                window.audio = renderer.audioContext;
            </script>`
        });
    });

    // Force a real suspension so the result doesn't depend on Chrome's autoplay policy.
    async function resumeAfter(trigger) {
        const time = await page.evaluate(async () => {
            await audio.suspend();
            return audio.currentTime;
        });
        await trigger();
        await page.waitForFunction((start) => audio.state === 'running' && audio.currentTime > start, time, { timeout: 5000 });
    }

    await page.goto('http://127.0.0.1/');
    assert.equal(await page.evaluate(() => window.contextCount), 1);
    assert.equal(await page.evaluate(() => audio.sampleRate), 44100);
    await t.test('pointer input', () => resumeAfter(() => page.getByRole('button').click()));
    await page.reload();
    assert.equal(await page.evaluate(() => window.contextCount), 1);
    await t.test('keyboard input after same-tab reload', () => resumeAfter(() => page.keyboard.press('a')));
    // Headless Chrome keeps background tabs visible. Dispatch each foreground event independently.
    for (const event of ['focus', 'visibilitychange', 'pageshow']) {
        const dispatch = () =>
            page.evaluate((type) => (type === 'visibilitychange' ? document : window).dispatchEvent(new Event(type)), event);
        await t.test(event, () => resumeAfter(dispatch));
    }
    await page.evaluate(() => renderer.shutdown());
    await page.waitForFunction(() => audio.state === 'closed', null, { timeout: 5000 });
    await t.test('gain changes and voice stops return to digital silence without a step', async () => {
        const result = await page.evaluate(async () => {
            const { WebAudioRenderer } = await import('./renderer.js');
            const { AudioChannelSettings } = await import('./settings.js');
            const settings = new AudioChannelSettings();
            settings.setDefaults();
            const rate = 44100;
            const offline = new OfflineAudioContext(1, rate, rate);
            window.AudioContext = class {
                constructor() {
                    return offline;
                }
            };
            const mixer = new WebAudioRenderer({ settings });
            const bus = mixer.getMixer().addBuss(0, undefined, 1);
            mixer.setBussGain(bus.getNodes(), 1);
            const buffer = offline.createBuffer(1, rate, rate);
            buffer.getChannelData(0).fill(0.5);
            const source = mixer.createSource(buffer, 0, 1, 0, false, 0, 0, bus, 1, false, 1);
            const initialGain = mixer.getSourceGain(source);
            const halfVolume = offline.suspend(0.25);
            const mute = offline.suspend(0.4);
            const unmute = offline.suspend(0.6);
            const stop = offline.suspend(0.8);
            const rendered = offline.startRendering();
            await halfVolume;
            mixer.setSourceGain(source, 0.5);
            await offline.resume();
            await mute;
            mixer.setBussGain(bus.getNodes(), 0);
            await offline.resume();
            await unmute;
            mixer.setBussGain(bus.getNodes(), 1);
            await offline.resume();
            await stop;
            mixer.stopSource(source, 0);
            await offline.resume();
            const samples = (await rendered).getChannelData(0);
            let largestStep = 0;
            for (let i = 1; i < samples.length; i++) {
                largestStep = Math.max(largestStep, Math.abs(samples[i] - samples[i - 1]));
            }
            return {
                initialGain,
                largestStep,
                before: samples[5000],
                after: samples[15000],
                muted: samples.subarray(18500, 26000).every((x) => x === 0),
                resumed: samples[30000],
                stopped: samples.subarray(36000).every((x) => x === 0)
            };
        });
        assert.equal(result.initialGain, 1);
        assert.equal(result.before, 0.5);
        assert.equal(result.after, 0.25);
        assert.equal(result.muted, true);
        assert.equal(result.resumed, 0.25);
        assert.equal(result.stopped, true);
        assert.ok(result.largestStep < 0.002, 'Unexpected sample step of ' + result.largestStep);
    });
    assert.deepEqual(errors, []);
});

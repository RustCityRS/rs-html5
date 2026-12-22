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
        if (script) return route.fulfill({ contentType: 'text/javascript', body: script });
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
                const settings = AudioChannelSettings();
                settings.member3018();
                window.renderer = WebAudioRenderer({ member3359: settings });
                window.audio = renderer.member3358;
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
    await page.evaluate(() => renderer.member497());
    await page.waitForFunction(() => audio.state === 'closed', null, { timeout: 5000 });
    assert.deepEqual(errors, []);
});

// Exercise the earlier mixers with a real offline rendering clock. The
// revision-specific method names come from each original SoundManager and
// WebAudioRenderer. The 858 implementation has additional coverage in audio.mjs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { registrationSource } from './classic.mjs';

const root = new URL('../../../out/rs3/', import.meta.url);
const bindings = [
    // Revision, defaults, initialize, renderer, update, source, stop, bus, node
    [780, '_inp', '_efd', '_efc', '_efg', '_joi', '_jop', '_nmf', '_fqg'],
    [783, '_inj', '_eeo', '_een', '_eer', '_jok', '_jot', '_nlw', '_fqd'],
    [789, '_ipe', '_ehk', '_ehj', '_ehm', '_jrd', '_jrl', '_ntf', '_fsp'],
    [822, '_iug', '_eju', '_ejt', '_ejw', '_jvs', '_jwa', '_obd', '_fvx'],
    [831, '_izy', '_eke', '_ekd', '_ekg', '_kbk', '_kbr', '_ogx', '_fwu'],
    [854, '_ixv', '_ehl', '_ehj', '_eho', '_jyx', '_jze', '_ogj', '_fue'],
    [855, '_ixv', '_egu', '_egt', '_egx', '_jzj', '_jzr', '_ohc', '_fue']
];

test('archived Web Audio mixers', { timeout: 60000 }, async (t) => {
    const { chromium } = createRequire(new URL(bindings[0][0] + '/package.json', root))('playwright-core');
    const browser = await chromium.launch({ channel: 'chrome', args: ['--mute-audio'] });
    t.after(() => browser.close());
    for (const [rev, ...methods] of bindings) {
        await t.test(String(rev), async (t) => {
            const script = readFileSync(new URL(rev + '/node_modules/.cache/html5/client.js', root), 'utf8');
            const page = await browser.newPage();
            t.after(() => page.close());
            await page.route('**/*', (route) => route.fulfill({ contentType: 'text/html', body: '<body></body>' }));
            await page.goto('http://127.0.0.1/client.html');
            await page.addScriptTag({
                content: '(function(){\n' + registrationSource(script) +
                    '\nwindow.api = { VolumeOption, AudioChannelSettings, SoundManager };\n})();'
            });
            const result = await page.evaluate(async ([defaults, init, get, tick, play, stop, bus, node]) => {
                const { VolumeOption, AudioChannelSettings, SoundManager } = window.api;
                const volumes = [undefined, NaN, 0, 91, 255].map((value) => new VolumeOption({}, value).getValue());
                const options = [];
                const audio = new OfflineAudioContext(1, 4096, 44100);
                window.AudioContext = function (request) {
                    options.push(request);
                    return audio;
                };
                const settings = AudioChannelSettings();
                settings[defaults]();
                SoundManager[init](settings);
                const mixer = SoundManager[get]();
                const decoded = [];
                const owner = {};
                audio.decodeAudioData = async (id) => {
                    if (id === 0) {
                        throw new Error('invalid packet');
                    }
                    return id;
                };
                for (const [id, voice] of [owner, owner, {}].entries()) {
                    mixer.decodeAudioData(voice, false, id, (n) => decoded.push(n), () => decoded.push('failed'));
                }
                for (let frame = 0; frame < 2; frame++) {
                    SoundManager[tick]();
                    await new Promise((resolve) => setTimeout(resolve, 0));
                }

                const buffer = audio.createBuffer(1, 4096, 44100);
                buffer.getChannelData(0).fill(1);
                const output = { [bus]: () => ({ [node]: () => audio.destination }) };
                const source = mixer[play](buffer, 0, -1, 0, false, 0, 0, output, 1, false, 1);
                const pause = audio.suspend(0.02);
                const rendering = audio.startRendering();
                await pause;
                mixer[stop](source, 0);
                await audio.resume();
                const data = (await rendering).getChannelData(0);
                let step = 0;
                for (let i = 1; i < data.length; ++i) {
                    step = Math.max(step, Math.abs(data[i] - data[i - 1]));
                }
                SoundManager.closeAudio();
                return { volumes, options, decoded, step, first: data[0], last: data.at(-1), disposed: SoundManager[get]() === undefined };
            }, methods);
            assert.deepEqual(result.volumes, [128, 128, 0, 91, 255]);
            assert.deepEqual(result.options, [{ sampleRate: 44100, latencyHint: 'playback' }]);
            assert.deepEqual(result.decoded, ['failed', 2, 1]);
            assert.equal(result.first, 1);
            assert.equal(result.last, 0);
            assert.ok(result.step < 0.01, 'largest sample jump was ' + result.step);
            assert.equal(result.disposed, true);
        });
    }
});

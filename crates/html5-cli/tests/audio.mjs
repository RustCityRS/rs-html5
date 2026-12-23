// Exercise the registered 858 audio modules in Chrome without starting the
// game, connecting to a server or playing anything through the speakers.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { registrationSource } from './classic.mjs';

const build = new URL('../../../out/rs3/858/', import.meta.url);
const { chromium } = createRequire(new URL('package.json', build))('playwright-core');
const script = readFileSync(new URL('node_modules/.cache/html5/client.js', build), 'utf8');
const modules = registrationSource(script);

test('858 audio', { timeout: 30000 }, async (t) => {
    const browser = await chromium.launch({ channel: 'chrome', args: ['--mute-audio'] });
    t.after(() => browser.close());
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route('**/*', (route) =>
        route.fulfill({
            contentType: 'text/html',
            body: '<button>Play</button>'
        })
    );
    await page.goto('http://127.0.0.1/client.html');
    await page.addScriptTag({
        content:
            '(function(){\n' +
            modules +
            '\n' +
            'window.api = { VolumeOption, AudioChannelSettings, AudioChannelConstants, WebAudioRenderer, ' +
            'VoiceInstance, SoundSystem, SoundManager, GraphNode, LocationContainer, LocType, Js5ResourceProvider, SoundInstance };\n' +
            '_kkw._bf(0xa00000);\n})();'
    });
    assert.deepEqual(errors, []);

    await t.test('fresh defaults are 50% and saved settings including mute win', async () => {
        const volumes = await page.evaluate(() => [undefined, NaN, 0, 90, 255].map((value) => new api.VolumeOption({}, value).getValue()));
        assert.deepEqual(volumes, [128, 128, 0, 90, 255]);
    });

    await t.test('one 44.1 kHz clock resumes on input and when returning to the page', async () => {
        const info = await page.evaluate(() => {
            const settings = api.AudioChannelSettings();
            settings._ixv();
            api.SoundManager._ehi(settings);
            window.renderer = api.SoundManager._ehh();
            return [renderer._jzg(), renderer._kbe.sampleRate];
        });
        assert.deepEqual(info, [true, 44100]);
        for (const event of ['pointerdown', 'keydown', 'focus', 'pageshow', 'visibilitychange']) {
            await page.evaluate(() => renderer._kbe.suspend());
            if (event === 'pointerdown') {
                await page.getByRole('button').click();
            } else if (event === 'keydown') {
                await page.keyboard.press('Space');
            } else {
                await page.evaluate((type) => (type === 'visibilitychange' ? document : window).dispatchEvent(new Event(type)), event);
            }
            await page.waitForFunction(() => renderer._kbe.state === 'running', null, { timeout: 3000 });
        }
    });

    await t.test('parallel decodes stay ordered per voice and free failed slots', async () => {
        const trace = await page.evaluate(async () => {
            const packets = [];
            const results = [];
            const voice = {};
            renderer._kbe.decodeAudioData = (index) =>
                new Promise((resolve, reject) => {
                    packets.push(index);
                    if (index === 0) {
                        reject(new Error('damaged packet'));
                    } else {
                        resolve(index);
                    }
                });
            for (const [index, owner] of [voice, voice, {}].entries()) {
                renderer.decodeAudioData(
                    owner,
                    false,
                    index,
                    (id) => results.push(id),
                    () => results.push('failed')
                );
            }
            renderer._ehl();
            const active = renderer._kay();
            await new Promise((resolve) => setTimeout(resolve, 0));
            renderer._ehl();
            await new Promise((resolve) => setTimeout(resolve, 0));
            return { packets, results, active, remaining: renderer._kay() };
        });
        assert.deepEqual(trace, { packets: [0, 2, 1], results: ['failed', 2, 1], active: 2, remaining: 0 });
        await page.evaluate(() => api.SoundManager.closeAudio());
        assert.equal(await page.evaluate(() => api.SoundManager._ehh()), undefined);
        await page.waitForFunction(() => renderer._kbe.state === 'closed');
    });

    await t.test('audible sources fade to zero without a discontinuity', async () => {
        const result = await page.evaluate(async () => {
            const audio = new OfflineAudioContext(1, 4096, 44100);
            const original = window.AudioContext;
            window.AudioContext = function () {
                return audio;
            };
            const settings = api.AudioChannelSettings();
            settings._ixv();
            const mixer = api.WebAudioRenderer({ _ehj: settings });
            window.AudioContext = original;
            const buffer = audio.createBuffer(1, 4096, 44100);
            buffer.getChannelData(0).fill(1);
            const buss = { _ogd: () => ({ getNode: () => audio.destination }) };
            const source = mixer._jzm(buffer, 0, -1, 0, false, 0, 0, buss, 1, false, 1);
            const pause = audio.suspend(0.02);
            const rendered = audio.startRendering();
            await pause;
            mixer._jzv(source, 0);
            await audio.resume();
            const samples = (await rendered).getChannelData(0);
            let step = 0;
            for (let i = 1; i < samples.length; i++) {
                step = Math.max(step, Math.abs(samples[i] - samples[i - 1]));
            }
            return { first: samples[0], last: samples.at(-1), step };
        });
        assert.equal(result.first, 1);
        assert.equal(result.last, 0);
        assert.ok(result.step < 0.01, 'largest sample jump was ' + result.step);
    });

    await t.test('a paused decode and a late packet preserve timing and JS5 buffers', async () => {
        const trace = await page.evaluate(() => {
            const count = 8;
            const groups = Array.from({ length: count }, () => new ArrayBuffer(64));
            groups[0] = new ArrayBuffer(24 + count * 8 + 64);
            const header = new DataView(groups[0]);
            [0x4a414741, 0, 22050 * count, 22050, 2, count].forEach((value, index) => header.setUint32(index * 4, value));
            for (let id = 0; id < count; id++) {
                header.setUint32(24 + id * 8, 64);
                header.setUint32(28 + id * 8, id);
            }
            let now = 0;
            const queue = [];
            const starts = [];
            const renderer = {
                _kba: () => now,
                _kbc: () => true,
                _kaf() {},
                _kaw: () => 1,
                _jzy: (entry) => entry.endTime <= now,
                _jzw: (entry) => entry.endTime > now,
                _jzm(buffer, start, endTime) {
                    starts.push(start);
                    const node = { buffer, _jzl: start, endTime };
                    return { endTime, _mym: () => ({ getNode: () => node }) };
                },
                decodeAudioData(voice, loop, input, success, failure) {
                    if (input.byteLength !== 64) {
                        throw new Error('incorrect packet size ' + input.byteLength);
                    }
                    structuredClone(input, { transfer: [input] });
                    queue.push({ success, failure });
                }
            };
            const voice = api.VoiceInstance();
            voice._bf(3, api.AudioChannelConstants.SAMPLE, renderer, false);
            voice._qhk({ _qgm: () => ({}) });
            voice._usn(undefined, (id) => groups[id], { _ogk: () => 1 }, 1, false, false, 0, 2);
            const tick = () => voice.updateData();
            const decode = () => queue.shift().success({ duration: 1, sampleRate: 22050, length: 22050 });
            voice.start();
            tick();
            tick();
            voice._usr();
            decode();
            decode();
            decode();
            voice._usu();
            tick();
            now = 0.6;
            for (let i = 0; i < 8; i++) {
                tick();
            }
            const expired = queue.length;
            now = 5;
            tick();
            tick();
            tick();
            decode();
            decode();
            return { expired, starts, intact: groups.every((buffer) => buffer.byteLength > 0) };
        });
        assert.deepEqual(trace, { expired: 1, starts: [0, 0.5, 1, 5, 5.5], intact: true });
    });

    await t.test('same-sample ambience is independent at each marker and correct floor', async () => {
        const result = await page.evaluate(() => {
            const { SoundManager, SoundSystem } = api;
            SoundManager._ehi = () => true;
            SoundManager.addBuss = () => {};
            SoundManager._ehq = () => ({ _ofx() {} });
            api.Js5ResourceProvider.getFile = () => null;
            const rates = [];
            SoundManager._ehv = (_, archive, id) => {
                const resource = {
                    _bvd: () => id,
                    updateData() {},
                    _bva() {
                        const sound = api.SoundInstance();
                        sound._qhk(resource);
                        sound._qhb = (rate) => rates.push(rate);
                        return sound;
                    }
                };
                return resource;
            };
            const slider = new api.VolumeOption({});
            SoundSystem._bf(100, 3000000, { _eby: slider, _ecd: slider, _ecf: slider, _ebz: slider, _ecb: slider });
            const config = new api.LocType(42, null, []);
            Object.assign(config, {
                bgsound: 55,
                bgsound_range: 6,
                bgsound_size: 2,
                bgsound_random: Int32Array.of(65535, 81),
                bgsound_minrate: 300,
                bgsound_maxrate: 300
            });
            const marker = { config, angle: 0, level: 2, x: 1, z: 2 };
            const world = {
                _vei: () => ({ getTileLink: () => 0, isRemoveRoofs: () => false }),
                getHeightMap: () => ({ _hee: () => -320 })
            };
            const container = new api.LocationContainer(
                new api.GraphNode(),
                null,
                world,
                50,
                51,
                0,
                0,
                7,
                7,
                [marker, { ...marker, x: 2 }],
                []
            );
            const position = Float32Array.of((50 * 64 + 1.5) * 512, -320, (51 * 64 + 2.5) * 512);
            const update = (level) => {
                SoundSystem.service({ ready: () => false }, { level, _gwe: position });
                container._jf();
                return container._ftb;
            };
            const wrongFloor = update(0);
            position[0] += 12 * 512;
            const distant = update(2);
            position[0] -= 12 * 512;
            return { wrongFloor, distant, audible: update(2), rates };
        });
        assert.deepEqual(result, { wrongFloor: 0, distant: 0, audible: 4, rates: [1, 300 / 255, 1, 300 / 255] });
    });

    await t.test('muting and rapid area changes do not drop or suppress the current song', async () => {
        const trace = await page.evaluate(() => {
            const { SoundManager, SoundSystem } = api;
            const started = [];
            const faded = [];
            SoundManager._ehq = () => ({ _ogm: () => 0 });
            SoundManager._ehv = (_, archive, id) => {
                const resource = {
                    _bvd: () => id,
                    _bux: () => 0,
                    updateData() {},
                    _bva() {
                        const track = api.SoundInstance();
                        track._qhk(resource);
                        const { start, _qhm: stop } = track;
                        track.start = () => {
                            started.push(id);
                            start();
                        };
                        track._qhm = (duration) => {
                            faded.push(id);
                            stop(duration);
                        };
                        return track;
                    }
                };
                return resource;
            };
            SoundSystem.playSong(5);
            SoundSystem.service({ ready: () => false }, { level: 0, _gwe: new Float32Array(3) });
            const muted = faded.length;
            SoundSystem.playSong(5);
            SoundSystem.playSong(9);
            SoundSystem.playSong(5);
            return { started, muted };
        });
        assert.deepEqual(trace, { started: [5, 9, 5], muted: 0 });
    });
    assert.deepEqual(errors, []);
});

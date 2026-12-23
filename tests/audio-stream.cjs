const assert = require('node:assert/strict');
const { before, describe, test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

describe('JS5 music streaming', () => {
    let api;
    before(async () => {
        ({ api } = await loadClient('src', 'jagex7/hal/audio/VoiceInstance.ts', { worker: true }));
    });

    function createStream(playbackRate = 1) {
        // The JAGA header and first packet share a group. Later packets each have their own group.
        const packetCount = 10;
        const packetBytes = 256;
        const sampleRate = 22050;
        const header = new api.Packet(24 + 8 * packetCount + packetBytes);
        for (const value of [0x4a414741, 0, sampleRate * packetCount, 0, 2, packetCount]) {
            header.p4(value);
        }
        for (let id = 0; id < packetCount; id++) {
            header.p4(packetBytes);
            header.p4(id);
        }
        const groups = Array.from({ length: packetCount }, (_, id) => (id === 0 ? header.data : new ArrayBuffer(packetBytes)));
        const getGroup = (id) => groups[id];

        // Control decoder callbacks independently of the audio clock and game ticks.
        let now = 0;
        const pending = [];
        const starts = [];
        const gains = [];
        const renderer = {
            getCurrentTime: () => now,
            decodeAudioData(_voice, _loop, bytes, success, failure) {
                assert.equal(bytes.byteLength, packetBytes);
                // Web Audio detaches each input buffer when it accepts a decode.
                structuredClone(bytes, { transfer: [bytes] });
                pending.push({ success, failure });
            },
            createSource(buffer, start, endTime) {
                starts.push(start);
                const node = { buffer, scheduledStartTime: start, endTime };
                return { node, findNode: () => ({ getNode: () => node }) };
            },
            isSourceFinished: ({ node }) => node.endTime <= now,
            isSourceAudible: ({ node }) => node.endTime > now,
            getSourceGain: () => 1,
            canDecodeLoop: () => true,
            setSourceGain(_source, gain) {
                gains.push(gain);
            },
            stopSource() {
                gains.push(0);
            }
        };
        const voice = new api.VoiceInstance();
        voice.init(3, api.AudioChannelConstants.SAMPLE, renderer, false);
        voice.resetForPlayback({ getResource: () => ({}) });
        const bus = { getEffectivePriority: () => 1 };
        assert.equal(voice.prepare(undefined, getGroup, bus, 1, false, false, 0, playbackRate), true);
        voice.start();

        function tick(time, count = 1) {
            now = time;
            for (let i = 0; i < count; i++) {
                voice.updateData();
            }
        }
        function decode() {
            assert.ok(pending.length > 0, 'expected a pending music packet');
            pending.shift().success({ duration: 1, length: sampleRate, sampleRate });
        }
        tick(0, 3);
        assert.equal(pending.length, 3);
        return { voice, tick, decode, pending, starts, groups, gains };
    }

    test('Chrome can take ownership of a packet without detaching any cached group', () => {
        const { groups } = createStream();
        assert.ok(groups.every((group) => group.byteLength > 0));
    });

    test('packet boundaries and slot expiry follow the playback rate', () => {
        const { tick, decode, pending, starts } = createStream(2);
        decode();
        decode();
        decode();
        tick(0);
        assert.deepEqual(starts, [0, 0.5, 1]);
        tick(0.51, 3);
        assert.equal(pending.length, 1);
        decode();
        assert.deepEqual(starts, [0, 0.5, 1, 1.5]);
    });

    test('a tick during the stop fade cannot restore the previous volume', () => {
        const { voice, tick, decode, gains, pending } = createStream();
        for (let i = 0; i < 3; i++) {
            decode();
        }
        tick(0);
        voice.stop();
        tick(0.001);
        tick(2, 3);
        assert.equal(gains.at(-1), 0);
        assert.equal(pending.length, 0);
    });

    test('a rejected packet retires the voice even if other decodes finish later', () => {
        const { voice, tick, pending, starts, decode } = createStream();
        pending.shift().failure(new Error('corrupt packet'));
        decode();
        decode();
        tick(1, 5);
        assert.ok(voice.isStopped() || voice.isFinished());
        assert.deepEqual(starts, []);
    });

    test('a jingle pause preserves the initial packets decoded during the pause', () => {
        const { voice, tick, decode, starts } = createStream();
        voice.pause();
        for (let i = 0; i < 3; i++) {
            decode();
        }
        tick(3);
        assert.deepEqual(starts, []);
        voice.resume();
        tick(3);
        assert.deepEqual(starts, [3, 4, 5]);
    });

    test('a slow decode releases only one slot for each expired packet', () => {
        const { tick, decode, pending, starts } = createStream();
        for (let i = 0; i < 3; i++) {
            decode();
        }
        tick(0);
        assert.deepEqual(starts, [0, 1, 2]);
        tick(1.1, 12);
        assert.equal(pending.length, 1);
        decode();
        assert.deepEqual(starts, [0, 1, 2, 3]);
    });

    test('after an underrun late packets resume at the current clock and remain contiguous', () => {
        const { voice, tick, decode, starts } = createStream();
        for (let i = 0; i < 3; i++) {
            decode();
        }
        tick(0);
        tick(4, 5);
        assert.ok(voice.getPriority() >= 0, 'the mixer must retain a stream waiting on more packets');
        decode();
        decode();
        assert.deepEqual(starts, [0, 1, 2, 4, 5]);
    });
});

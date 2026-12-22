const assert = require('node:assert/strict');
const { before, describe, test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

describe('JS5 music streaming', () => {
    let api;
    before(async () => {
        ({ api } = await loadClient('src', 'jagex7/hal/audio/VoiceInstance.ts', { worker: true }));
    });

    function createStream() {
        // The JAGA header and first packet share a group. Later packets each have their own group.
        const packetCount = 10;
        const packetBytes = 256;
        const sampleRate = 22050;
        const header = new api.Packet(24 + 8 * packetCount + packetBytes);
        for (const value of [0x4a414741, 0, sampleRate * packetCount, 0, 2, packetCount]) header.p4(value);
        for (let id = 0; id < packetCount; id++) {
            header.p4(packetBytes);
            header.p4(id);
        }
        const getGroup = (id) => (id === 0 ? header.data : new ArrayBuffer(packetBytes));

        // Control decoder callbacks independently of the audio clock and game ticks.
        let now = 0;
        const pending = [];
        const starts = [];
        const renderer = {
            member3254: () => now,
            decodeAudioData(_voice, _loop, bytes, success, failure) {
                assert.equal(bytes.byteLength, packetBytes);
                pending.push({ success, failure });
            },
            member3326(buffer, start, endTime) {
                starts.push(start);
                const node = { buffer, member3295: start, endTime };
                return { node, member3291: () => ({ getNode: () => node }) };
            },
            member3297: ({ node }) => node.endTime <= now,
            member3286: ({ node }) => node.endTime > now,
            member3308: () => 1,
            member3329: () => true,
            member3302() {}
        };
        const voice = api.VoiceInstance();
        voice.init(3, api.AudioChannelConstants.member3010, renderer, false);
        voice.member3303({ member3300: () => ({}) });
        const bus = { member3265: () => 1 };
        assert.equal(voice.member3288(undefined, getGroup, bus, 1, false, false, 0, 1), true);
        voice.start();

        function tick(time, count = 1) {
            now = time;
            for (let i = 0; i < count; i++) voice.updateData();
        }
        function decode() {
            assert.ok(pending.length > 0, 'expected a pending music packet');
            pending.shift().success({ duration: 1, length: sampleRate, sampleRate });
        }
        tick(0, 3);
        assert.equal(pending.length, 3);
        return { voice, tick, decode, pending, starts };
    }

    test('a rejected packet retires the voice even if other decodes finish later', () => {
        const { voice, tick, pending, starts, decode } = createStream();
        pending.shift().failure(new Error('corrupt packet'));
        decode();
        decode();
        tick(1, 5);
        assert.ok(voice.member3304() || voice.member1999());
        assert.deepEqual(starts, []);
    });

    test('a jingle pause preserves the initial packets decoded during the pause', () => {
        const { voice, tick, decode, starts } = createStream();
        voice.member3294();
        for (let i = 0; i < 3; i++) decode();
        tick(3);
        assert.deepEqual(starts, []);
        voice.member3296();
        tick(3);
        assert.deepEqual(starts, [3, 4, 5]);
    });

    test('a slow decode releases only one slot for each expired packet', () => {
        const { tick, decode, pending, starts } = createStream();
        for (let i = 0; i < 3; i++) decode();
        tick(0);
        assert.deepEqual(starts, [0, 1, 2]);
        tick(1.1, 12);
        assert.equal(pending.length, 1);
        decode();
        assert.deepEqual(starts, [0, 1, 2, 3]);
    });

    test('after an underrun late packets resume at the current clock and remain contiguous', () => {
        const { voice, tick, decode, starts } = createStream();
        for (let i = 0; i < 3; i++) decode();
        tick(0);
        tick(4, 5);
        assert.ok(voice.getPriority() >= 0, 'the mixer must retain a stream waiting on more packets');
        decode();
        decode();
        assert.deepEqual(starts, [0, 1, 2, 4, 5]);
    });
});

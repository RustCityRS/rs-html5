import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { load } from './classic.mjs';

// Preserve the original slots for commands with no mapped mnemonic.
const grouped = { 780: '_sip', 783: '_siy', 789: '_sso' };

for (const revision of readdirSync('clients/rs3')) {
    test(revision + ' synth and grouped Vorbis commands use the live stack operands', (t) => {
        const { ClientScriptOpCode: ops, SoundSystem } = load('client', 'ClientScriptOpCode, SoundSystem', revision);
        const synth = ops._sound_synth ?? ops._qoe;
        const [, pointer, stack] = /\.(\w+) -= 3;\s+(?:var|let|const) \w+ = \w+\.(\w+)\[/.exec(synth.execute.toString());
        const [, play] = /SoundSystem\.(\w+)\(/.exec(synth.execute.toString());
        const playback = t.mock.method(SoundSystem, play, () => {});
        const run = (command, args) => {
            const state = { [stack]: [99, ...args, 17], [pointer]: args.length + 1, pos: 0 };
            command.execute(state);
            assert.equal(state[pointer], 1);
        };
        for (const [command, args] of [
            [synth, [42, 2, 8]],
            [ops._sound_synth_volume, [42, 2, 8, 120]],
            [ops._sound_synth_rate, [42, 2, 8, 120, 256]]
        ]) {
            run(command, args);
            const actual = playback.mock.calls.at(-1).arguments;
            assert.deepEqual(Array.from(actual).slice(1, 4), [42, 2, args[3] ?? 255]);
            assert.equal(actual[9], args[4]);
            if (revision !== '780') assert.equal(actual[10], 8);
        }
        assert.equal(playback.mock.callCount(), 3);
        const group = ops._sound_vorbis_volume_rate_group ?? ops[grouped[revision]];
        const [create, enqueue] = [...group.execute.toString().matchAll(/SoundSystem\.(\w+)\(/g)].map((m) => m[1]);
        const sound = {};
        const factory = t.mock.method(SoundSystem, create, () => sound);
        const queue = enqueue && t.mock.method(SoundSystem, enqueue, () => {});
        run(group, [42, 2, 8, 120, 256, 7]);
        assert.equal(factory.mock.callCount(), 1);
        if (revision === '780') assert.equal(factory.mock.calls[0].arguments[11], 7);
        else assert.deepEqual(Array.from(queue.mock.calls[0].arguments), [7, sound, 8]);
    });
}

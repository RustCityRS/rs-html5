const assert = require('node:assert/strict');
const { test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

test('animation frame worker transfers retain transforms and alpha, colour and billboard flags', async () => {
    const {
        api: { AnimBase, AnimFrame, AnimTransformType, Packet }
    } = await loadClient('src', 'jagex7/graphics/runetek5/AnimFrame.ts', { worker: true });
    const packet = (bytes) => new Packet(undefined, Uint8Array.from(bytes).buffer);
    const types = [AnimTransformType.TRANSPARENCY, AnimTransformType.COLOUR, AnimTransformType.BILLBOARD_SCALE];
    // One label per transform, with no special flags or masks.
    const base = new AnimBase(7, packet([0, 3, ...types, ...new Array(9).fill(0), 1, 1, 1, 1, 2, 3]));
    for (let mask = 0; mask < 8; mask++) {
        const flags = types.map((_, i) => (mask >> i) & 1);
        const values = flags.flatMap((flag, i) => (flag ? [65 + i] : []));
        const frame = new AnimFrame(base, packet([1, 0, 7, 0, 3, ...flags, ...values]));
        const transfer = [];
        const wire = frame.serialize(transfer);
        assert.equal(wire.member1850, Boolean(mask & 1));
        assert.equal(wire.member1851, Boolean(mask & 2));
        const data = structuredClone(wire, { transfer });
        assert.equal(wire.transformData.byteLength, 0);
        const copy = new AnimFrame(data);
        assert.equal(copy.isModifiesAlpha(), Boolean(mask & 1));
        assert.equal(copy.modifiesColour, Boolean(mask & 2));
        assert.equal(copy.modifiesBillboard, Boolean(mask & 4));
        assert.deepEqual(Array.from(copy.transformData), Array.from(frame.transformData));
        assert.equal(copy.getTransformCount(), values.length);
    }
});

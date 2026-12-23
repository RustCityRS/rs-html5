const assert = require('node:assert/strict');
const { test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

test('raw model decodes face indices from a separate packet cursor', async () => {
    const { api } = await loadClient('src', 'jagex7/graphics/runetek7/model/ModelRaw.ts', { worker: true });
    const streams = [
        [0, 1, 2], // Vertex flags
        [65],
        [65],
        [],
        [], // Signed X, Y, Z and colour deltas
        Array(12).fill(0), // Three UV pairs
        [1, 1, 1], // UV counts
        [64, 65, 65], // Signed index deltas 0, +1, +1
        [1], // New triangle
        [0, 0, 0] // UV indices
    ];
    const headerSize = 2 + streams.length * 3 + 1 + 6 + streams.length * 2;
    const packet = new api.Packet(headerSize + streams.reduce((total, bytes) => total + bytes.length, 0));
    packet.p1(2);
    packet.p1(1);
    let offset = headerSize;
    for (const bytes of streams) {
        packet.p3(offset);
        offset += bytes.length;
    }
    packet.p1(1); // One mesh with three vertices, one face and material 13
    packet.p2(3);
    packet.p2(1);
    packet.p2(13);
    for (let i = 0; i < streams.length; i++) {
        packet.p2(0);
    }
    for (const bytes of streams) {
        for (const byte of bytes) {
            packet.p1(byte);
        }
    }

    packet.setPos(0);
    const model = new api.ModelRaw({ data: packet });
    assert.equal(model.getVertexCount(), 3);
    assert.equal(model.getFaceCount(), 1);
    assert.deepEqual(
        [0, 1, 2].map((corner) => model.getFaceVertexIndex(0, corner)),
        [0, 1, 2]
    );
    assert.equal(model.getFaceMaterial(0), 13);
    assert.equal(model.getVertexX(1), 1);
    assert.equal(model.getVertexY(2), 1);
});

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

test('ambient loops and random sounds use the map location even without visible geometry', async () => {
    const { api, context } = await loadClient('src', 'boot.ts');
    const {
        BuildCombinedLocationMain,
        GraphNode,
        LocationContainer,
        LocType,
        Packet,
        SoundSystem,
        SoundManager,
        SubBussType,
        Js5ResourceProvider
    } = api;
    let now = 100;
    context.performance = { now: () => now };
    const config = new LocType(41, null, []);
    Object.assign(config, {
        hidden: true,
        ambientSound: 42,
        ambientDistance: 6,
        soundDropoffRange: 2,
        randomSounds: Int32Array.of(65535, 73),
        randomSoundShape: 3,
        randomFilterEnabled: 1,
        soundMinRate: 300,
        soundMaxRate: 300,
        minDelay: 500,
        maxDelay: 500
    });
    const world = {
        getLinkMap: () => ({ getTileLink: () => 0, isRemoveRoofs: () => false }),
        getHeightMap: () => ({ member4086: () => -320 })
    };
    const marker = { type: config.id, config, level: 2, angle: 0, x: 1, z: 2 };
    const container = new LocationContainer(new GraphNode(), null, world, 50, 51, 0, 0, 7, 7, [marker, { ...marker, x: 2 }], []);
    const x = (50 * 64 + 1.5) * 512;
    const z = (51 * 64 + 2.5) * 512;
    const player = { level: 0, position: Float32Array.of(x, -320, z) };
    SoundManager.init = () => true;
    SoundManager.addBuss = () => {};
    SoundManager.getBuss = () => ({ setVolume() {} });
    Js5ResourceProvider.getFile = () => null;
    SoundSystem.init(100, 3000000, {});
    function tick() {
        SoundSystem.service({ ready: () => false }, player);
        container.member4093();
    }
    tick();
    assert.equal(container.member4039, 0, 'the other floor does not reserve voices');
    player.level = 2;
    player.position[0] = x + 10 * 512;
    tick();
    assert.equal(container.member4039, 0, 'out of range');
    player.position[0] = x;
    tick();
    assert.equal(container.member4039, 4, 'each marker owns a loop and a random sound');
    const [loop, random, second] = container.member4040.map((slot) => slot.member4095);
    assert.equal(loop.getResource().getId(), 42);
    assert.equal(loop.playbackRate, 1);
    assert.equal(loop.getBussId(), SubBussType.LOCATION_GENERIC_SUB);
    assert.equal(loop.isLooping(), true);
    assert.equal(loop.referenceDistance, 2 * 512);
    assert.equal(loop.maxDistance, 8 * 512);
    assert.deepEqual(Array.from(loop.getPosition()), [x, -320, z]);
    assert.deepEqual(Array.from(second.getPosition()), [x + 512, -320, z]);
    assert.equal(random.getResource().getId(), 73);
    assert.equal(random.getBussId(), SubBussType.LOCATION_RANDOM_SUB);
    assert.equal(random.isLooping(), false);
    assert.equal(random.highPassEnabled, true);
    assert.equal(random.playbackRate, 300 / 255);
    random.state = api.SoundInstanceState.FINISHED;
    now = 599;
    tick();
    assert.equal(container.member4039, 3);
    now++;
    tick();
    assert.equal(container.member4039, 4);
    assert.equal(container.member4040[0].member4095, loop);

    // Both cache layouts must leave the next geometry field aligned.
    const main = new BuildCombinedLocationMain(1, 2, {}, {}, [], 1, 1, false);
    for (const count of [0, 1]) {
        const wire = new Packet(128);
        wire.p2(count);
        if (count) {
            wire.p2(65535);
            wire.setPos(wire.getPos() + 29);
        }
        wire.p2(count);
        if (count) {
            wire.p1(2);
            wire.p2(41);
            wire.p2(42);
            wire.setPos(wire.getPos() + 35);
        }
        wire.p2(6789);
        wire.setPos(0);
        main.skipCachedSounds(wire);
        assert.equal(wire.g2(), 6789);
    }
});

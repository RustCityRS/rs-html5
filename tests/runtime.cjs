const assert = require('node:assert/strict');
const { before, describe, test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

// Exercise repaired runtime paths that failed in the extracted JavaScript.
// Use an isolated client so shader history, globals and object pools stay local.
describe('HTML5 runtime', () => {
    let api;
    let context;
    before(async () => {
        ({ api, context } = await loadClient('src', 'boot.ts'));
    });

    test('858 particle emitter decodes signed rotations, skipped lists and optional targets', () => {
        const packet = new api.Packet(64);
        packet.p1(1);
        for (const angle of [0, 256, 512, 1024]) {
            packet.p2(angle);
        }
        packet.p1(9);
        packet.p1(1);
        packet.p2(999);
        packet.p1(10);
        packet.p1(2);
        packet.p2(12);
        packet.p2(300);
        packet.p1(22);
        packet.p4(-1);
        packet.p1(29);
        packet.p1(0);
        packet.p2(-512);
        packet.p1(35);
        packet.p1(1);
        packet.p2(-256);
        packet.p2(256);
        packet.p1(4);
        packet.p1(36);
        packet.p1(0);
        const end = packet.getPos();
        packet.setPos(0);
        const emitter = new api.ParticleEmitterRaw(packet);
        assert.equal(packet.getPos(), end);
        assert.equal(emitter.getMaxPitch(), Math.PI);
        assert.equal(emitter.getMinAngularVelocity(), -Math.PI / 2);
        assert.equal(emitter.getMaxAngularVelocity(), -Math.PI / 2);
        assert.equal(emitter.getMinAngle(), -Math.PI / 4);
        assert.equal(emitter.getMaxAngle(), Math.PI / 4);
        assert.equal(emitter.getAngleSteps(), 4);
        assert.deepEqual(Array.from(emitter.getGlobalEffectorIds()), [12, 300]);
        assert.equal(emitter.getSpeedTarget(), undefined);
        assert.equal(emitter.getSizeTarget(), undefined);
        assert.equal(emitter.getSpeedRampPercent(), 100);
        assert.equal(emitter.hidesFace(), true);
    });

    test('858 material keeps texture flags, optional colour slots and signed texture speeds', () => {
        const packet = new api.Packet(48);
        packet.p1(2);
        packet.p4(1 | 2 | 8 | 16);
        packet.p1(2 | (1 << 3));
        packet.p4(1 | 2 | 16 | 32 | 512);
        packet.pFloat(0.5);
        packet.pFloat(1.5);
        packet.p4(0x10203040);
        packet.p4(0x22334455);
        for (const value of [1, 0, 1, 1, 96, 3, -64, 32, 0]) {
            packet.p1(value);
        }
        const end = packet.getPos();
        packet.setPos(0);
        const material = new api.MaterialRaw(42, packet);
        assert.equal(packet.getPos(), end);
        assert.equal(material.getSize(), 256);
        assert.equal(material.hasDiffuseMap(), true);
        assert.equal(material.hasSpecularMap(), true);
        assert.equal(material.hasBloomMap(), true);
        assert.equal(material.hasCubemap(), true);
        assert.equal(material.getRepeatS(), 2);
        assert.equal(material.getRepeatT(), 1);
        assert.equal(material.getSpecularParam2(), 1.5);
        assert.equal(material.getColourSlot0(), 0x10203040);
        assert.equal(material.getColourSlot1(), 0);
        assert.equal(material.getColourSlot4(), 0x22334455);
        assert.equal(material.getAlphaThreshold(), 96);
        assert.equal(material.getSpeedU(), -64);
        assert.equal(material.getSpeedV(), 32);
        assert.equal(new api.MaterialRaw(-1, null).getAlphaThreshold(), 255);
    });

    test('interface rectangle decodes key rates, cursor overrides, parameters and script hooks', () => {
        const packet = new api.Packet(256);
        const events = 1 | (1 << 3) | (5 << 11) | (3 << 18) | (1 << 21);
        for (const value of [72, -5, 17, 100, 45]) {
            packet.p2(value);
        }
        for (const mode of [0, 1, 2, -1]) {
            packet.p1(mode);
        }
        packet.p2(0xffff);
        packet.p1(3);
        packet.p4(0x336699);
        packet.p1(1);
        packet.p1(8);
        packet.p3(events);
        // Operation 1 has a repeat rate of 300. The target key uses the no-repeat sentinel.
        for (const byte of [0x11, 0x2c, 32, 2, 0xbf, 0xff, 65, 1, 0]) {
            packet.p1(byte);
        }
        packet.pjstr('Chest');
        packet.p1(0x22);
        packet.pjstr('Open');
        packet.pjstr('  ');
        packet.p1(3);
        packet.p2(71);
        packet.p1(0);
        packet.p2(72);
        packet.pjstr('');
        for (const value of [5, 7, 1]) {
            packet.p1(value);
        }
        packet.pjstr('Use');
        for (const id of [43, 12, 0xffff, 55]) {
            packet.p2(id);
        }
        packet.p1(1);
        packet.p3(84);
        packet.p4(-15);
        packet.p1(1);
        packet.p3(85);
        packet.pjstr('test', true);

        // onLoad has a script ID followed by a signed integer and a string.
        packet.p1(3);
        packet.p1(0);
        packet.p4(142);
        packet.p1(0);
        packet.p4(-44);
        packet.p1(1);
        packet.pjstr('ready');
        for (let i = 1; i < 21; i++) {
            packet.p1(0);
        }
        packet.p1(1);
        packet.p4(93);
        for (let i = 1; i < 5; i++) {
            packet.p1(0);
        }
        const size = packet.getPos();
        packet.setPos(0);
        const scripts = [];
        const rect = new api.Rectangle({}, 2, 4, undefined, undefined, api.ComponentType.RECTANGLE, 0, packet, 'test', (id) =>
            scripts.push(id)
        );
        assert.equal(packet.getPos(), size);
        assert.equal(rect.getDataX(), -5);
        assert.equal(rect.getLayerID(), -1);
        assert.equal(rect.getAlpha(), 247);
        assert.equal(rect.isHidden(), true);
        assert.equal(rect.isNoClickThrough(), true);
        const keys = rect.getServerKeyProperties();
        assert.deepEqual(Array.from(keys.getOpKey()[0]), [32]);
        assert.deepEqual(Array.from(keys.getOpKeyModifiers()[10]), [1]);
        assert.equal(keys.getOpKeyRate()[0], 300);
        assert.equal(keys.getOpKeyRate()[10], -1);
        assert.equal(rect.getOp(0), 'Open');
        assert.equal(rect.getOp(1), null);
        assert.deepEqual(
            [0, 1, 3].map((i) => rect.getOpCursor(i)),
            [72, -1, 71]
        );
        assert.equal(rect.getParam(84, 0), -15);
        assert.equal(rect.getParam(85, ''), 'test');
        assert.equal(rect.getTargetLeaveCursor(), -1);
        assert.equal(rect.getMouseOverCursor(), 55);
        const properties = rect.getServerActiveProperties();
        assert.equal(properties.getEventField(), events);
        assert.equal(properties.getTargetParamId(), 43);
        assert.equal(properties.getTargetMask(), 5);
        assert.equal(properties.canResume(), true);
        assert.equal(properties.isOpEnabled(2), true);
        assert.equal(properties.serverDraggable(), 3);
        assert.equal(properties.isDragTarget(), true);
        assert.deepEqual(scripts, [142]);
        const hooks = rect.getHooks();
        assert.deepEqual(
            Array.from(hooks.getOnLoad().hookArguments, (argument) => argument.value),
            [-44, 'ready']
        );
        assert.deepEqual(Array.from(hooks.getOnVarTransmitList()), [93]);
    });

    test('bounded pool reuses objects in reverse order and resets them with the new arguments', () => {
        let allocations = 0;
        const released = [];
        const pool = new api.FastPool(
            (x, y) => ({ id: ++allocations, x, y }),
            function () {
                released.push(this.id);
            },
            function (x, y) {
                this.x = x;
                this.y = y;
            },
            2
        );
        const first = pool.get(1, 2);
        const second = pool.get(3, 4);
        const overflow = pool.get(5, 6);
        for (const item of [first, second, overflow]) {
            pool.destruct(item);
        }
        assert.deepEqual(released, [1, 2]);
        assert.equal(pool.get(10, 11), second);
        assert.equal(pool.get(12, 13), first);
        assert.deepEqual([second.x, second.y, first.x, first.y], [10, 11, 12, 13]);
        assert.equal(pool.get(14, 15).id, 4);
    });

    test('recycled bounding boxes recompute their size', () => {
        const box = api.AABB.acquire({ minPoint: [0, 0, 0], maxPoint: [3, 4, 0] });
        assert.equal(box.member1801(), 5);
        box.recycle();
        const reused = api.AABB.acquire({ minPoint: [0, 0, 0], maxPoint: [0, 5, 12] });
        assert.equal(reused, box);
        assert.equal(reused.member1801(), 13);
    });

    test('projectiles can release and reuse their vector, quaternion and matrix buffers', () => {
        const world = {
            getLinkMap: () => ({ isLinkBelow: () => false }),
            getHeightMap: () => ({ member4086: () => 80 })
        };
        const client = { gameStateManager: { getGameCycle: () => 0 } };
        for (const startX of [20, 80, 55]) {
            const node = new api.GraphNode();
            const parent = new api.GraphNode();
            parent.addChild(node);
            const projectile = new api.ProjectileAnimation({
                node,
                parent,
                world,
                client,
                level: 0,
                member6315: 1,
                member873: 0,
                member875: 12,
                member6316: 0,
                member6317: 0,
                member6318: false,
                member6319: 5,
                member6320: 0,
                member6321: 0,
                member6322: startX,
                member6323: 3,
                member6324: 120,
                member6325: 6,
                member6326: 0,
                member1788: 255
            });
            assert.deepEqual(Array.from(node.getWorldTranslation()), [startX, 85, 3]);
            projectile.destroy();
            assert.equal(node.hasParent(), false);
        }
    });

    test('point lights inherit the scene transform and register, fade and unregister', () => {
        const node = new api.GraphNode();
        node.setPosition([4, 5, 6]);
        const source = {
            getLevel: () => 2,
            getRadius: () => 512,
            getRGB: () => 0x884422,
            member4531: () => 2,
            member4540: () => 0.5
        };
        const light = new api.LightSource(node, {}, { allocateLightId: () => 7 }, {}, source);
        assert.deepEqual(Array.from(light.getWorldPosition()), [4, 5, 6]);
        assert.equal(light.getRadius(), 512);
        assert.equal(api.DynamicPointLightManager.get(2).getLength(), 1);
        light.update(4, 0);
        assert.equal(light.colour$1, 0x442211);
        light.member4533(0xabcde1, 5, 6);
        light.update(6, 0);
        assert.equal(light.getRGB(), 0xabcde1);
        light.destroy();
        assert.equal(api.DynamicPointLightManager.get(2), undefined);
    });

    test('terrain heights include additive location offsets and horizontal water with either normal', () => {
        const terrain = Object.create(api.Terrain.prototype);
        terrain.heightMap = [[[], [0, 200]]];
        terrain.member4133(0, 0, 0, 1, 1, 100);
        assert.equal(terrain.member4646(0, 0, 0, false, true), 300);
        terrain.member4134(0, 0, 0, 1, 1, 75);
        assert.equal(terrain.member4646(0, 0, 0, false, true), 225);
        assert.equal(terrain.member4646(0, 0, 0, false, false), 200);

        const water = Object.create(api.WaterContainer.prototype);
        water.patches = [
            { rotation: [0, 0, 0, 1], origin: [0, 1, 0] },
            { rotation: [1, 0, 0, 0], origin: [0, 2, 0] }
        ];
        assert.equal(water.member4519([0, 9, 0]), 2);
        assert.equal(water.member4519([0, 2, 0]), 1);
    });

    test('quest opcode 10, sequence masks, skill thresholds, varbits and quick chat IDs', () => {
        const quest = new api.QuestType(4, {});
        quest.decodeNext({ g1: () => 1, g4: () => 42 }, 10);
        assert.deepEqual(Array.from(quest.opcode10Ids), [42]);
        const sequence = new api.SeqType(2, {});
        assert.equal(sequence.member2894(), undefined);
        const mask = Float32Array.of(0.2);
        sequence.seqGroup = { member2894: () => mask };
        assert.equal(sequence.member2894(), mask);
        const xp = new api.PlayerSkillXPTable();
        assert.equal(xp.getFineXPFromLevel(1), 830);
        assert.equal(xp.getLevelFromFineXP(829), 0);
        assert.equal(xp.getLevelFromFineXP(830), 1);
        assert.equal(api.VarBitTypeEncodingKey.getByID(2), api.VarBitTypeEncodingKey.BITS);
        const category = new api.QuickChatCatType(16, { member8612: () => 10 });
        category.member8620 = Uint16Array.of(3, 1);
        category.member8622 = Uint16Array.of(6, 4);
        category.postDecode();
        assert.deepEqual(Array.from(category.member8620), [13, 11]);
        assert.deepEqual(Array.from(category.member8622), [16, 14]);
    });

    test('180-degree X rotation, viewport unprojection and spline slicing', () => {
        const { mat3, mat4, vec3 } = api;
        const rotation = mat3.member317(undefined, [1, 0, 0, 0, -1, 0, 0, 0, -1]);
        assert.deepEqual(Array.from(rotation), [1, 0, 0, 0]);
        const identity = mat4.identity(mat4.create());
        const center = vec3.member332([10, 5, 0.5], identity, identity, [0, 0, 20, 10]);
        assert.deepEqual(Array.from(center), [0, 0, 0]);
        const spline = new api.BSplineCubic({
            controlPoints: [
                [0, 0, 0],
                [1, 0, 0],
                [2, 0, 0],
                [3, 0, 0]
            ],
            startAngle: 1,
            endAngle: 2
        });
        spline.appendSegment([6, 0, 0], [5, 0, 0], 3);
        const copy = spline.slice(0);
        assert.equal(copy.getSegmentCount(), 2);
        assert.deepEqual(
            [0, 1, 2].map((index) => copy.getAngle(index)),
            [1, 2, 3]
        );
    });

    test('all 32 water feature combinations keep uniforms aligned with their inputs', () => {
        const { EffectType, EffectList, WaterVS, ShaderElement } = api;
        const features = [
            EffectType.member117,
            EffectType.member110,
            EffectType.member96,
            EffectType.SHADOW_MAP,
            EffectType.LIGHT_SCATTERING
        ];
        for (let mask = 0; mask < 32; mask++) {
            const effects = new EffectList(features.filter((_, bit) => mask & (1 << bit)));
            const source = WaterVS.getSource(effects);
            const inputs = WaterVS.getShaderConstants(effects);
            const shadow = Boolean(mask & 8);
            const scattering = Boolean(mask & 16) && !(mask & 7);
            assert.equal(source.includes('uniform mat4 uSunlightViewMatrix;'), shadow);
            assert.equal(inputs.includes(ShaderElement.uSunlightViewMatrix), shadow);
            assert.equal(source.includes('uniform vec3 _o;'), scattering);
            assert.equal(inputs.includes(ShaderElement.member150), scattering);
            assert.match(source, /_baa == 0\.0/);
            assert.match(source, /max\(_gj, 0\.0001\)/);
        }
    });

    test('compile budget defers variants, progress waits 250 ms, and history can pause and resume', () => {
        const { ShaderManager, EffectList, EffectType, ShaderType, LocalStoragePath } = api;
        const attributes = [];
        const bindings = [];
        let now = 0;
        let programs = 0;
        let resume;
        context.performance = { now: () => now };
        context.localStorage = {};
        context.setTimeout = (callback, delay) => {
            assert.equal(delay, 1000);
            resume = callback;
            return 1;
        };
        const noop = () => {};
        const gl = {
            createShader: () => ({}),
            shaderSource: noop,
            compileShader: noop,
            createProgram: () => {
                now += 3;
                return ++programs;
            },
            attachShader: noop,
            linkProgram: noop,
            deleteShader: noop,
            getUniformLocation: () => null,
            getAttribLocation: () => 1,
            enableVertexAttribArray: (index) => attributes.push('+' + index),
            disableVertexAttribArray: (index) => attributes.push('-' + index),
            useProgram: (id) => bindings.push(id)
        };
        const rt7Core = { gl, incrementEnabledVAttAttrCount: noop, incrementDisabledVAttAttrCount: noop };
        LocalStoragePath.init({ id: 1 }, 'test');
        ShaderManager.init({ rt7Core });
        const baseline = programs;
        ShaderManager.mainDraw();
        const id = ShaderType.WATER.id;
        const first = new EffectList([EffectType.SHADOW_MAP]);
        const second = new EffectList([EffectType.LIGHT_SCATTERING]);
        const firstProgram = ShaderManager.getShader(id, first);
        assert.equal(programs, baseline + 1);
        assert.equal(ShaderManager.hasDeferredShaders(), false);
        const fallback = ShaderManager.getShader(id, second);
        assert.equal(programs, baseline + 1);
        assert.ok(fallback.getEffectList().member303(ShaderType.WATER.effectList$1));
        assert.equal(ShaderManager.hasDeferredShaders(), true);
        now += 249;
        assert.equal(ShaderManager.showShaderProgress(), false);
        now++;
        assert.equal(ShaderManager.showShaderProgress(), true);
        assert.equal(ShaderManager.getShader(id, first), firstProgram);

        ShaderManager.bindShader(firstProgram, true);
        ShaderManager.bindShader(firstProgram, true);
        ShaderManager.bindShader(fallback, false);
        ShaderManager.bindShader(firstProgram, true);
        assert.deepEqual(attributes, ['+0', '+1', '+0', '+1']);
        assert.deepEqual(bindings, [firstProgram.member446(), fallback.member446(), firstProgram.member446()]);

        ShaderManager.mainDraw();
        assert.notEqual(ShaderManager.getShader(id, second), fallback);
        assert.equal(programs, baseline + 2);
        assert.equal(ShaderManager.hasDeferredShaders(), false);
        assert.equal(ShaderManager.showShaderProgress(), false);
        assert.equal(ShaderManager.getUsedShaders().getSize(), 2);
        ShaderManager.resetPool();
        ShaderManager.clearShaders();
        ShaderManager.member470(false);
        ShaderManager.init({ rt7Core, member472: true });
        assert.ok(ShaderManager.isWarmingUp());
        assert.equal(ShaderManager.getWarmupPercent(), 0);
        ShaderManager.member470(true);
        resume();
        assert.equal(ShaderManager.isWarmingUp(), false);
        assert.equal(ShaderManager.getWarmupPercent(), 100);
        assert.equal(ShaderManager.getUsedShaders().getSize(), 1);
    });

    test('scene supersampling follows anti-aliasing unless overridden and respects GPU limits', () => {
        class Renderer extends api.RT7Core {
            static maxTargetSize = 8192;
        }
        assert.equal(Renderer.getSceneScale(2560, 1440, true), 2);
        assert.equal(Renderer.getSceneScale(2560, 1440, false), 1);
        Renderer.supersampling = false;
        assert.equal(Renderer.getSceneScale(1200, 700, true), 1);
        Renderer.supersampling = true;
        assert.equal(Renderer.getSceneScale(1200, 700, false), 2);
        assert.equal(Renderer.getSceneScale(3840, 2160, true), 1);
        assert.equal(Renderer.getSceneScale(4120, 600, true), 1);
    });

    test('supersampled scenes preserve logical picking, clip the source and resolve with or without postprocessing', (t) => {
        const noop = () => {};
        let activeTargets = 0;
        let postProcess = false;
        const resolved = [];
        const viewports = [];
        const clips = [];
        const renderer = {
            gl: { clear: noop },
            getSceneScale: () => 2,
            isColourBufferFloatSupported: () => false,
            createTexture: (width, height) => ({
                getWidth: () => width,
                getHeight: () => height,
                isFramebufferFloat: () => false,
                getColorTexture: () => ({}),
                incRefCount: () => activeTargets++,
                decRefCount: () => activeTargets--
            }),
            bindOnscreenFramebuffer: noop,
            setViewport: (...rect) => viewports.push(rect),
            setClipping: (...rect) => clips.push(rect),
            pushViewportClipping: noop,
            popViewportClipping: noop,
            member3221: (_, target, clear, scale, src, dst) => resolved.push([src, dst])
        };
        const effects = {
            getEffect: () => ({ setFrameParity: noop, isEnabled: () => false }),
            isEffectEnabled: () => false,
            member1027: () => (postProcess ? [{ perform: (_, target, src, dst) => resolved.push([src, dst]) }] : [])
        };
        t.mock.method(api.EffectManager, 'member1267', noop);
        const world = new api.World({
            sceneManager: {},
            rt7Core: renderer,
            js5ResourceProvider: {},
            configProvider: {},
            assetBuilder: {},
            worldMapArea: { getBounds: () => ({ displayMinX: 0, displayMinZ: 0, displayMaxX: 63, displayMaxZ: 63 }) },
            effectState: effects,
            rebuildType: 0
        });
        const camera = {
            getViewMatrix: (m) => api.mat4.identity(m),
            getCameraPosition: noop,
            getViewDirection: noop,
            getNear: () => 1,
            getDistanceForLOD: () => 10000,
            getFieldOfView: () => 90,
            getAspectRatio: (width, height) => width / height
        };
        for (postProcess of [false, true]) {
            world.mainDraw(
                1,
                1,
                camera,
                { level: 0, position: [0, 0, 0] },
                4,
                { x: 21, y: 12, w: 801, h: 601 },
                { left: 5, top: 13, right: 23, bottom: 9 }
            );
            assert.deepEqual(structuredClone(world.getViewportSize()), { width: 801, height: 601 });
            assert.deepEqual(viewports.pop(), [0, 0, 1602, 1202]);
            assert.deepEqual(clips.pop(), [0, 0, 1602, 1202]);
            assert.deepEqual(structuredClone(resolved.pop()), [
                [10, 26, 1546, 1158],
                [26, 25, 773, 579]
            ]);
            assert.equal(activeTargets, 1);
        }
        world.destroy();
        assert.equal(activeTargets, 0);
    });

    test('water reflection targets are released on resize and shutdown', () => {
        const noop = () => {};
        let active = 0;
        let created = 0;
        const rt7Core = {
            gl: { createBuffer: () => ({}), bindBuffer: noop, bufferData: noop, deleteBuffer: noop },
            createTexture() {
                created++;
                return { incRefCount: () => active++, decRefCount: () => active-- };
            }
        };
        const reflections = api.ReflectionManager;
        reflections.init({ rt7Core });
        reflections.member1189(1200, 700);
        reflections.member1189(1200, 700);
        assert.equal(created, 3);
        reflections.member1189(2400, 1400);
        assert.equal(created, 6);
        assert.equal(active, 3);
        reflections.member1022();
        assert.equal(active, 0);
    });

    test('HDR textures use one eight-bit intensity per pixel and preserve the lantern alpha gradient', () => {
        // Draynor lamp 2163 uses billboard 84, material 3028 and a grayscale HDR mask of 5.
        const diffuse = Uint8Array.of(255, 255, 255, 240, 255, 255, 255, 17, 128, 64, 32, 255, 255, 255, 255, 0);
        // The last two samples distinguish the blue channel from red and green.
        const mask = Uint8Array.of(5, 5, 5, 255, 5, 5, 5, 255, 10, 36, 0, 255, 97, 1, 255, 255);
        api.TextureManager.init({
            rt7Core: { isTextureFloatSupported: () => true },
            texturesDiffusePngJs5: 43,
            texturesHdrPngJs5: 44,
            js5ResourceProvider: {
                indexReady: () => true,
                fileReady: () => true,
                getFile: (archive) => ({ getData: () => (archive === 44 ? mask : diffuse).buffer })
            }
        });
        const texture = api.TextureManager.getTextureData(0, 3028, 2, true);
        const light = Math.fround(1 + (31 * 5) / 255);
        assert.deepEqual(Array.from(new Float32Array(texture.texels)), [
            light,
            light,
            light,
            Math.fround(240 / 255),
            light,
            light,
            light,
            Math.fround(17 / 255),
            Math.fround(128 / 255),
            Math.fround(64 / 255),
            Math.fround(32 / 255),
            1,
            32,
            32,
            32,
            0
        ]);
        assert.equal(api.TextureManager.getTextureData(0, 3028, 2, false).texels, diffuse.buffer);
    });

    test('atlas uploads batch mipmap regeneration and leave flat UI textures alone', () => {
        const minFilters = [];
        let builds = 0;
        const gl = {
            TEXTURE_MIN_FILTER: 1,
            LINEAR: 2,
            LINEAR_MIPMAP_LINEAR: 3,
            createTexture: () => ({}),
            pixelStorei() {},
            texImage2D() {},
            texSubImage2D() {},
            texParameteri(target, key, value) {
                if (key === this.TEXTURE_MIN_FILTER) {
                    minFilters.push(value);
                }
            },
            hint() {},
            generateMipmap() {
                builds++;
            }
        };
        const renderer = { gl, bindTexture() {}, getTextureAnistropicFilter: () => false, member564: () => false };
        const pixels = new Uint8Array(16 * 16 * 4);
        const atlas = new api.Texture2D(renderer, 16, 16, pixels.buffer, true, true);
        const icon = new api.Texture2D(renderer, 16, 16, pixels.buffer, false, true);
        atlas.uploadState();
        icon.uploadState();
        assert.deepEqual(minFilters, [gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR]);
        for (const texture of [atlas, atlas, icon]) {
            texture.updateRegion(0, 0, 16, 16, false, pixels);
        }
        assert.equal(builds, 1);
        assert.equal(atlas.isMipmapsDirty(), true);
        assert.equal(icon.isMipmapsDirty(), false);
        atlas.generateMipmaps();
        atlas.generateMipmaps();
        assert.equal(builds, 2);
        assert.equal(atlas.isMipmapsDirty(), false);
    });

    test('reserved white atlas slots have valid owners before and after worker serialization', () => {
        api.TextureAtlasSettings.configureOptions(api.TextureAtlasSettings.LOW, 128);
        const atlas = new api.TextureAtlas({ member1348: { id: 7, floatTexels: false, texturesReferences: {} } });
        assert.equal(atlas.isTextureAtlasUsed(), false);
        const snapshot = atlas.createSubTextureAtlas();
        const owners = Array.from(snapshot.slotMetaDatas).filter((_, index) => index % 3 === 0);
        assert.equal(owners.filter((owner) => owner === -1).length, 9);
        assert.ok(owners.every((owner) => owner === -1 || owner === -2));

        const packet = new api.Packet(256);
        atlas.serializeTextureReferences(packet);
        const end = packet.getPos();
        packet.setPos(0);
        const restored = new api.TextureAtlas({ serialisedAtlas: packet });
        assert.equal(packet.getPos(), end);
        assert.equal(restored.getID(), 7);
        assert.equal(restored.isTextureAtlasUsed(), false);
        assert.deepEqual(restored.createSubTextureAtlas().slotMetaDatas, snapshot.slotMetaDatas);
    });

    test('shadow quads release GL buffers and remaps blend across three texture samplers', (t) => {
        let id = 0;
        let weights;
        const draws = [];
        const released = [];
        const requested = [];
        const noop = () => {};
        const gl = {
            createBuffer: () => ++id,
            bindBuffer: noop,
            bufferData: noop,
            deleteBuffer: (buffer) => released.push(buffer),
            drawElements: (_, count) => draws.push(count),
            uniformMatrix4fv: (_location, _transpose, matrix) => assert.equal(matrix.length, 16),
            uniform1i: noop,
            uniform4f: (_, ...values) => {
                weights = values;
            },
            vertexAttribPointer: noop
        };
        const rt7Core = {
            gl,
            setBlendState: noop,
            enableDepth: noop,
            disableDepth: noop,
            bindTexture: noop,
            getCanvasHeight: () => 120,
            getCanvasWidth: () => 240,
            setViewport: (...args) => assert.deepEqual(args, [0, 0, 240, 120]),
            bindOnscreenFramebuffer: noop,
            member587: noop
        };
        t.mock.method(api.ShaderManager, 'getShader', () => ({ getUniformLocation: noop, getAttributeLocation: noop }));
        t.mock.method(api.ShaderManager, 'bindShader', noop);
        const texture = { getTextureId: () => 1, getWidth: () => 240, getHeight: () => 120 };
        const shadows = new api.SunLightShadows({ rt7Core });
        shadows.member986(rt7Core, texture, 1, 0, 0, 0, 0);
        shadows.member986(rt7Core, texture, 1, 0, 0, 0, 0);
        shadows.clearInner();
        assert.deepEqual(draws, [6, 6]);
        assert.deepEqual(released, [1, 2]);
        new api.LightScatteringEffect({ rt7Core }).clearInner();

        const js5ResourceProvider = {
            getFile: (_, spriteId) => {
                requested.push(spriteId);
                return null;
            }
        };
        const effect = new api.ColourCorrectionEffect({ rt7Core, js5ResourceProvider });
        function check(time, expected, ids) {
            requested.length = 0;
            effect.mainLogic(time);
            effect.perform(texture);
            assert.equal(weights.length, expected.length);
            expected.forEach((value, index) => assert.ok(Math.abs(weights[index] - value) < 1e-5));
            assert.deepEqual(requested, ids);
        }
        effect.setColourRemaps([1, 2, -1], [0.5, 0.3, 0], 100);
        check(25, [0.8, 0.125, 0.075, 0], [1, 2]);
        check(75, [0.4, 0.375, 0.225, 0], [1, 2]);
        check(101, [0.2, 0.5, 0.3, 0], [1, 2]);
        effect.setColourRemaps([1, 3, 4], [0.1, 0.4, 0.3], 100);
        const scale = 0.8 / 0.65;
        check(151, [0.2, 0.3 * scale, 0.2 * scale, 0.15 * scale], [1, 3, 2]);
        check(201, [0.2, 0.1, 0.4, 0.3], [1, 3, 4]);
        effect.setColourRemaps([-1, -1, -1], [0, 0, 0], 100);
        check(251, [0.6, 0.05, 0.2, 0.15], [1, 3, 4]);
        check(301, [1, 0, 0, 0], []);
        assert.equal(effect.isNeutralInner(), true);
    });
});

test('all five volume sliders default to 50% and keep saved choices, including zero', async () => {
    const { api, context } = await loadClient('src', 'boot.ts');
    api.LocalStoragePath.init({ id: 0 }, 'client');
    const storage = (context.localStorage = {});
    const slots = [12, 13, 14, 15, 16];
    const levels = (options) =>
        [options.soundVolume, options.backgroundSoundVolume, options.speechVolume, options.musicVolume, options.loginVolume].map((v) =>
            v.getValue()
        );
    const options = new api.ClientOptions();
    const defaults = slots.map(() => 128);
    assert.deepEqual(levels(options), defaults);
    assert.deepEqual(Array.from(options.encode().arr.slice(36, 41)), defaults);
    options.savePreferences();
    assert.deepEqual(
        slots.map((slot) => storage['jagex.0.client.co.' + slot]),
        defaults.map(String)
    );
    options.musicVolume.setValue(null, null, 0);
    options.loginVolume.setValue(null, null, 76);
    options.savePreferences();
    delete storage['jagex.0.client.co.13'];
    assert.deepEqual(levels(new api.ClientOptions()), [128, 128, 128, 0, 76]);
});

test('858 preferences preserve all 29 storage slots and their separate login packet format', async () => {
    const { api, context } = await loadClient('src', 'boot.ts');
    api.LocalStoragePath.init({ id: 0 }, 'client');
    const prefix = 'jagex.0.client.co.';
    const storage = (context.localStorage = {});
    for (let index = 1; index <= 29; index++) {
        storage[prefix + index] = String(index);
    }
    const options = new api.ClientOptions();
    assert.equal(options.bloom.getValue(), 3);
    assert.equal(options.musicVolume.getValue(), 15);
    assert.equal(options.backgroundSoundVolume.getValue(), 13);
    assert.equal(options.getRemoveRoofs(), 20);
    options.setRemoveRoofsOverride(2);
    assert.equal(options.getEffectiveRemoveRoofs(), 2);
    assert.equal(options.getRemoveRoofs(), 20);
    const encoded = options.encode();
    assert.equal(encoded.getSize(), 44);
    assert.equal(encoded.getPos(), 42);
    // Login transmits the stored bloom mode in byte 4, independent of the graphics preset.
    assert.deepEqual(
        Array.from(encoded.arr),
        [
            34, 22, 2, 24, 3, 4, 3, 5, 6, 1, 1, 7, 2, 8, 9, 25, 1, 0, 2, 20, 0, 1, 9, 1, 1, 0, 19, 2, 11, 17, 4, 0, 0, 0, 21, 23, 12, 13,
            14, 15, 16, 1, 0, 0
        ]
    );

    const original = { ...storage };
    // Slot 26 clamps out-of-range texture atlas settings to the default.
    original[prefix + 26] = String(api.TextureAtlasOption.MEDIUM);
    for (const key of Object.keys(storage)) {
        delete storage[key];
    }
    options.savePreferences();
    assert.deepEqual(storage, original);
    assert.deepEqual(Array.from(new api.ClientOptions().encode().arr), Array.from(encoded.arr));
});

test('HTML5 graphics edits survive startup without disabling explicit presets', async () => {
    const { api, context } = await loadClient('src', 'boot.ts');
    api.LocalStoragePath.init({ id: 0 }, 'client');
    const prefix = 'jagex.0.client.co.';
    const storage = (context.localStorage = {});
    let options = new api.ClientOptions();
    const effects = {
        enableEffect() {},
        disableEffect() {},
        getEffect: () => ({ setQuality() {}, member973() {} })
    };
    const bindOptions = () =>
        api.ScriptRunner.init({
            interfaceManager: { getInterfaceList: () => ({}) },
            getOptions: () => options,
            rt7Core: { gl: {} },
            mainLogicManager: { member5985: () => effects, member8962() {} },
            clientWatch: { setDetailsTransmitted() {} }
        });
    const run = (op, ...args) => {
        const state = { intStack: args, intStackPointer: args.length };
        api.ClientScriptOpCode[op].execute(state);
        return state.intStack[0];
    };

    bindOptions();
    assert.equal(run('_autosetup_getlevel'), 2);
    for (const [name, level] of [
        ['min', 2],
        ['low', 2],
        ['high', 4],
        ['medium', 3]
    ]) {
        run('_autosetup_set' + name);
        options = new api.ClientOptions();
        bindOptions();
        assert.equal(run('_autosetup_getlevel'), level);
    }
    run('_detail_grounddecor_on', 0);
    assert.equal(storage[prefix + 7], '0');
    assert.equal(run('_autosetup_getlevel'), 3, 'independent options should leave the profile intact');

    // The HTML5 Low button changes bloom and draw distance from the auto-detected Medium profile.
    run('_detail_bloom', 0);
    options.drawDistance.setValue({}, effects, 0);
    options.savePreferences();
    assert.equal(storage[prefix + 17], '0');
    for (const level of [0, 3]) {
        // Older builds left the auto-detected level behind after the same edits.
        storage[prefix + 17] = String(level);
        options = new api.ClientOptions();
        bindOptions();
        assert.equal(run('_autosetup_getlevel'), 0);
        assert.equal(options.bloom.getValue(), 0);
        assert.equal(options.drawDistance.getValue(), 0);
    }
    run('_autosetup_setmedium');
    assert.equal(storage[prefix + 17], '3');
    assert.equal(options.bloom.getValue(), 1);
    assert.equal(options.drawDistance.getValue(), 2);
});

test('muting the game mixer while area music loads does not discard the song on unmute', async () => {
    const { api, context } = await loadClient('src', 'boot.ts');
    api.LocalStoragePath.init({ id: 0 }, 'client');
    context.localStorage = {};
    const options = new api.ClientOptions();
    const ended = [];
    let gain = 0;
    let voiceRequests = 0;
    const renderer = {
        acquireVoice() {
            voiceRequests++;
            return undefined; // Busy until the login track releases its voice.
        }
    };
    api.SoundManager.init = () => true;
    api.SoundManager.addBuss = () => {};
    api.SoundManager.getBuss = () => ({ setVolume() {}, getEffectiveVolume: () => gain });
    api.SoundManager.createResource = (provider, archive, id, ready) =>
        new api.StreamingSoundResource(provider, archive, id, renderer, ready);
    api.SoundSystem.init(100, 4096, options, undefined, (id) => ended.push(id));
    api.SoundSystem.playSong(37990);
    const tick = () => api.SoundSystem.service({ ready: () => false }, {});
    tick();
    tick();
    gain = 0.5;
    const requestsWhileMuted = voiceRequests;
    tick();
    tick();
    assert.deepEqual(ended, []);
    assert.ok(voiceRequests > requestsWhileMuted, 'the area song should still be waiting for playback');
});

test('returning to a fading area song starts a fresh instance without a stale song-end notification', async () => {
    const { api, context } = await loadClient('src', 'boot.ts');
    api.LocalStoragePath.init({ id: 0 }, 'client');
    context.localStorage = {};
    const ended = [];
    const started = [];
    api.SoundManager.init = () => true;
    api.SoundManager.addBuss = () => {};
    api.SoundManager.getBuss = () => ({ setVolume() {} });
    api.SoundManager.createResource = (provider, archive, id, ready) =>
        new api.StreamingSoundResource(provider, archive, id, { acquireVoice: () => undefined }, ready);
    api.SoundSystem.init(
        100,
        4096,
        new api.ClientOptions(),
        (id) => started.push(id),
        (id) => ended.push(id)
    );
    for (const id of [36067, 37990, 36067, 36067]) {
        api.SoundSystem.playSong(id);
    }
    api.SoundSystem.service({ ready: () => false }, {});
    assert.deepEqual(started, [36067, 37990, 36067]);
    assert.deepEqual(ended, []);
    api.SoundSystem.stopSong(true);
    assert.deepEqual(ended, [36067]);
});

test('config lists split ids, retry pending files and cache missing defaults', async () => {
    const { api } = await loadClient('src', 'boot.ts');
    const calls = [];
    const responses = [null, new api.Packet(undefined, Uint8Array.of(84).buffer), undefined];
    const resources = {
        getIndex: () => ({ getHighestGroupId: () => 3, getGroupFileArrayLength: () => 6 }),
        getFile(_archive, group, file) {
            calls.push([group, file]);
            return responses.shift();
        }
    };
    class TestConfig {
        value = 0;

        constructor(id, list) {
            this.id = id;
            this.list = list;
        }

        decode(packet) {
            this.value = packet.g1();
        }
    }
    const config = new api.ConfigTypeList(resources, { groupId: 1, priority: 0, fileBits: 4 }, TestConfig);
    assert.equal(config.getCapacity(), 54);
    assert.equal(config.list(49), null);
    const first = config.list(49);
    assert.equal(first.id, 49);
    assert.equal(first.list, config);
    assert.equal(first.value, 84);
    assert.equal(config.list(49), first);
    const missing = config.list(50);
    assert.equal(missing.value, 0);
    assert.equal(config.list(50), missing);
    assert.deepEqual(calls, [
        [3, 1],
        [3, 1],
        [3, 2]
    ]);
    config.resetCache();
    assert.notEqual(config.list(49), first);
});

test('NPC builds preserve geometry and recolours across the asset worker boundary', async (t) => {
    const { api: main } = await loadClient('src', 'boot.ts');
    const { api: worker } = await loadClient('src', 'workers/AssetWorker.ts', { worker: true });
    worker.MaterialManager.init({ materialCount: 0, materialArrayLength: 0, materials: [] });
    worker.BillboardManager.init({ member1689: 0, member1898: 0, member1899: [] });

    // One untextured triangle in the version 13 model format.
    const bytes = new main.Packet(41);
    bytes.p1(1);
    bytes.p1(0);
    bytes.p1(13);
    for (const flag of [0, 1, 3]) {
        bytes.p1(flag);
    }
    bytes.p1(1); // Three new indices
    for (const indexDelta of [0, 1, 1]) {
        bytes.p1(64 + indexDelta);
    }
    bytes.p2(23);
    for (const delta of [10, -10, -10]) {
        bytes.p1(64 + delta);
    }
    // Footer with vertex, face and texture counts, flags and encoded section sizes.
    for (const count of [3, 1, 0]) {
        bytes.p2(count);
    }
    for (let i = 0; i < 6; i++) {
        bytes.p1(0);
    }
    for (const size of [2, 1, 0, 3, 0, 0, 0]) {
        bytes.p2(size);
    }

    const models = new main.LRUCache({ cacheSize: 1 });
    const pending = new main.LRUCache({ cacheSize: 1 });
    const npc = new main.NPCType(1, { getBodyModelCache: () => models, getBodyJobCache: () => pending }, []);
    npc.models = [42];
    npc.recolourSource = [23];
    npc.recolourDest = [24];
    npc.resize = [256, 128, 128];
    npc.ambient = 128;
    const job = new main.BuildNPCMain(1, npc);
    pending.put(job, 1, npc.id);

    const work = job.runFirst({ fileReady: () => true, getFile: () => bytes });
    const request = structuredClone(work.request, { transfer: work.requestTransfers });
    const reply = new worker.BuildNPCWorker({ request }).service();
    job.acceptResult(structuredClone(reply.result, { transfer: reply.resultTransfers }));
    job.setStatus(main.AssetJobStatus.FINISHED);

    // Decode the real worker response in NPCType, stopping before WebGL.
    t.mock.method(main.ModelRT7.prototype, 'uploadState', () => {});
    const model = npc.getBodyModel();
    assert.deepEqual(Array.from(model.vertexX), [0, 20, 0]);
    assert.deepEqual(Array.from(model.faceColour), [24]);
    assert.equal(npc.getBodyModelRT7().member2106(), 1);
});

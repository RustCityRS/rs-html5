// 858 f.js. Keep side-effect imports in registration order.
import { BufferHeap } from '../jagex7/core/memory/BufferHeap';
import { BrowserRuntime } from '../jagex7/core/platform/BrowserRuntime';
import '../jagex7/core/debug/Profiler';
import '../jagex7/graphics/runetek7/RenderResourceTracker';
import '../jagex7/graphics/runetek7/effects/EffectType';
import '../jagex7/hal/render/GLType';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderElement';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapColourFS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/ssao/SSAOFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/texturetoquad/TextureToQuadFS';
import '../jagex7/graphics/postprocess/shaders/TemporalAntialiasingFS';
import '../jagex7/graphics/postprocess/shaders/DownsampleFS';
import '../jagex7/graphics/runetek7/materials/shaders/shared/TextureAtlasLookupMode';
import '../jagex7/graphics/runetek7/materials/shaders/shared/DistanceFog';
import '../jagex7/graphics/runetek7/materials/shaders/shared/TextureAtlasLookup';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/billboard/ModelBillboardFS';
import '../jagex7/graphics/postprocess/shaders/CutoutBlurFS';
import '../jagex7/graphics/postprocess/shaders/GaussianBlurAlphaFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapTextureVS';
import '../jagex7/graphics/postprocess/shaders/WobbleFS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/lightscattering/LightScatteringEffectShader';
import '../jagex7/graphics/runetek7/materials/shaders/effects/skybox/SkyBoxFS';
import '../jagex7/graphics/postprocess/shaders/BrightPassFS';
import '../jagex7/graphics/postprocess/shaders/ColourCorrection3FS';
import '../jagex7/graphics/postprocess/shaders/BloomCompositeFS';
import '../jagex7/graphics/shaderlib/utils/UnpackUtils';
import '../jagex7/graphics/runetek7/materials/shaders/basic/water/WaterVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapColourVS';
import '../jagex7/graphics/runetek7/effects/EffectList';
import '../jagex7/graphics/runetek7/materials/shaders/shared/ShadowMapFiltering';
import '../jagex7/graphics/shaderlib/utils/UnpackRGBAUtils';
import '../jagex7/graphics/runetek7/lighting/PointLightConstants';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/geometry/ModelGeometryFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/particles/ParticleVS';
import '../jagex7/graphics/postprocess/shaders/ColourCorrection1FS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/water/WaterFS';
import '../jagex7/glMatrix/mat3';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/GUIFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/GUIVS';
import '../jagex7/graphics/postprocess/shaders/SpriteOutlineFS';
import '../jagex7/glMatrix/vec3';
import '../jagex7/graphics/runetek7/materials/shaders/effects/ssao/SSAOCompositeFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/terrain/TerrainSimpleFS';
import '../jagex7/graphics/postprocess/shaders/DepthOfFieldFS';
import '../jagex7/graphics/postprocess/shaders/WeightedBlurFS';
import '../jagex7/graphics/postprocess/shaders/FullscreenVS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/skybox/SkyBoxVS';
import '../jagex7/graphics/postprocess/shaders/LevelsFS';
import '../jagex7/glMatrix/mat4';
import '../jagex7/graphics/runetek7/animation/AnimationConstants';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/geometry/ModelGeometryVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/terrain/TerrainVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/billboard/ModelBillboardVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapTextureFS';
import '../jagex7/graphics/postprocess/shaders/ColourCorrection2FS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/LineVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/terrain/TerrainFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/LineFS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/shadows/ShadowFilterFS';
import '../jagex7/graphics/postprocess/shaders/GaussianBlurFS';
import '../jagex7/graphics/postprocess/shaders/FXAAFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/particles/ParticleFS';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderType';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderCache';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderHistory';
import '../jagex7/hal/paths/LocalStoragePath';
import '../jagex7/hal/render/shaders/GLProgram';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderManager';
import '../jagex7/core/memory/ArrayBufferRecycler';
import '../jagex7/graphics/runetek7/renderer/QuadBuffers';
import '../jagex7/graphics/runetek7/renderer/ScreenQuad';
import '../jagex7/graphics/runetek7/effects/EffectId';
import '../jagex7/graphics/runetek7/RenderResource';
import '../jagex7/graphics/runetek7/effects/Effect';
import '../jagex7/graphics/runetek7/materials/textures/TextureUnits';
import '../jagex7/hal/render/textures/Texture2D';
import '../jagex7/graphics/postprocess/effects/WobbleEffect';
import '../jagex7/image/SpriteData';
import '../jagex7/image/PalettedSpriteData';
import '../jagex7/image/RAWDecoder';
import '../jagex7/math/Trig';
import '../jagex7/graphics/runetek7/renderer/DrawCommandType';
import '../jagex7/graphics/runetek7/renderer/DrawCommandPool';
import '../jagex7/graphics/runetek7/particles/ParticleConstants';
import '../jagex7/graphics/runetek7/particles/ParticleEmitterTemplate';
import '../jagex7/constants/MapConstants';
import '../jagex7/graphics/runetek7/terrain/TerrainConstants';
import '../jagex7/graphics/runetek7/terrain/HalfSquareTerrainOverlayShape';
import '../jagex7/js5/Js5ArchiveSet';
import '../jagex7/constants/EncodeType';
import '../jagex7/js5/Js5ArchiveSettings';
import '../jagex7/game/runetek5/clientoptions/ClientOption';
import '../jagex7/constants/Priority';
import '../jagex7/game/runetek5/clientoptions/options/DiskCacheSizeOption';
import '../jagex7/game/runetek5/config/Js5Archive';
import '../jagex7/constants/Js5FetchPriority';
import '../jagex7/graphics/runetek7/effects/stippletransparency/CutoutEffect';
import '../jagex7/graphics/postprocess/effects/DepthOfFieldEffect';
import '../jagex7/graphics/runetek7/renderer/DrawCommand';
import '../jagex7/graphics/runetek7/effects/lightscattering/LightScatteringEffect';
import '../jagex7/graphics/runetek7/effects/fog/FogEffect';
import '../jagex7/graphics/postprocess/effects/FXAAQuality';
import '../jagex7/datastructure/LinkedList';
import '../jagex7/graphics/runetek7/effects/shadows/ShadowQuality';
import '../jagex7/datastructure/LRUCache';
import '../jagex7/graphics/runetek7/picking/PickingEffect';
import '../jagex7/graphics/runetek7/effects/water/WaterExtinctionEffect';
import '../jagex7/graphics/postprocess/effects/BloomQuality';
import '../jagex7/graphics/postprocess/effects/BloomEffect';
import '../jagex7/graphics/runetek7/renderer/DrawCommandPriority';
import '../jagex7/graphics/postprocess/effects/FXAAEffect';
import '../jagex7/graphics/postprocess/effects/TemporalAntialiasingEffect';
import '../jagex7/graphics/runetek7/effects/skybox/SkyboxEffect';
import '../jagex7/graphics/runetek7/effects/shadows/SunLightShadows';
import '../jagex7/graphics/runetek7/effects/lighting/PointLightEffect';
import '../jagex7/graphics/postprocess/effects/LevelsEffect';
import '../jagex7/graphics/postprocess/effects/ColourCorrectionEffect';
import '../jagex7/graphics/runetek7/effects/lighting/SSAOEffect';
import '../jagex7/graphics/runetek7/effects/globalenvironmentmapping/GlobalEnvironmentMapping';
import '../jagex7/graphics/runetek7/effects/EffectState';
import '../jagex7/game/runetek5/lod/LODLevel';
import '../jagex7/core/stringtools/CP1252';
import '../jagex7/math/BigInt';
import '../jagex7/bytepacking/Packet';
import '../jagex7/graphics/runetek7/terrain/BasicTerrainOverlayShape';
import '../jagex7/graphics/runetek7/terrain/PlainTerrainOverlayShape';
import '../jagex7/graphics/runetek7/terrain/CornerTriTerrainOverlayShape';
import '../jagex7/graphics/runetek7/terrain/TerrainOverlayShape';
import '../jagex7/game/runetek5/scene/LinkMapConstants';
import '../jagex7/graphics/runetek7/reflection/ReflectionManager';
import '../jagex7/game/runetek5/config/Js5ConfigGroup';
import '../jagex7/graphics/runetek7/effects/EffectManager';
import '../jagex7/graphics/runetek7/constants/AlphaMode';
import '../jagex7/math/rectanglepacker/RectanglePacker';
import '../jagex7/graphics/runetek7/materials/sprites/SpriteAtlasManager';
import '../jagex7/constants/ClientPlatform';
import { TextureAtlasSettings } from '../jagex7/graphics/runetek7/materials/textures/TextureAtlasSettings';
import '../jagex7/graphics/runetek7/materials/textures/TextureAtlas';
import '../jagex7/unidentified/Class139';
import '../jagex7/glMatrix/quat4';
import '../jagex7/graphics/runetek5/MaterialRaw';
import '../jagex7/graphics/runetek5/MaterialRawLoader';
import '../jagex7/math/colour/ColourUtils';
import '../jagex7/graphics/runetek7/constants/BlendMode';
import '../jagex7/graphics/graphicutils/textureatlas/TextureWrapMode';
import '../jagex7/graphics/runetek7/materials/Material';
import { MaterialManager } from '../jagex7/graphics/runetek7/materials/MaterialManager';
import '../jagex7/image/RGBAImage';
import '../jagex7/graphics/runetek7/materials/textures/TextureInfo';
import '../jagex7/graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasesInfo } from '../jagex7/graphics/runetek7/materials/textures/TextureAtlasesInfo';
import '../jagex7/graphics/runetek7/materials/sprites/SpriteAtlasReference';
import '../jagex7/hal/render/textures/TextureCube';
import { TextureManager } from '../jagex7/graphics/runetek7/materials/textures/TextureManager';
import '../jagex7/graphics/runetek7/constants/RenderPassType';
import '../jagex7/math/IntersectionTests';
import '../jagex7/graphics/runetek7/terrain/TerrainPatch';
import '../jagex7/game/runetek5/scene/regions/RegionRotate';
import { BuildTerrainWorker } from '../jagex7/game/runetek5/assetbuilder/jobs/buildterrain/BuildTerrainWorker';
import '../jagex7/graphics/runetek7/model/billboards/BillboardType';
import '../jagex7/graphics/runetek7/effects/EffectListPool';
import '../jagex7/datastructure/FastPool';
import '../jagex7/graphics/runetek7/model/BillboardBatch';
import '../jagex7/graphics/runetek5/ParticleEmitterRaw';
import '../jagex7/core/utils/SortUtils';
import '../jagex7/math/primitives/AABB';
import '../jagex7/graphics/runetek5/AnimTransformType';
import '../jagex7/graphics/runetek5/AnimBase';
import '../jagex7/graphics/runetek5/AnimFrame';
import '../jagex7/graphics/runetek7/model/HillChange';
import '../jagex7/graphics/runetek7/model/ModelRaw';
import '../jagex7/graphics/runetek5/BillboardRaw';
import '../jagex7/graphics/runetek5/BillboardRawLoader';
import { BillboardManager } from '../jagex7/graphics/runetek7/model/billboards/BillboardManager';
import '../jagex7/graphics/runetek7/model/GeometryBatch';
import '../jagex7/graphics/runetek5/ParticleEffectorRaw';
import '../jagex7/graphics/runetek7/animation/AnimationFrameRT7';
import '../jagex7/graphics/runetek7/animation/Animation';
import '../jagex7/graphics/graphicutils/createprimitive/CreateCube';
import '../jagex7/graphics/runetek7/animation/Joint';
import '../jagex7/graphics/runetek7/particles/Particle';
import '../jagex7/datastructure/IndexedList';
import '../jagex7/graphics/runetek5/ParticleRawLoader';
import '../jagex7/graphics/runetek7/particles/ParticleEffectorTemplate';
import { ParticleManager } from '../jagex7/graphics/runetek7/particles/ParticleManager';
import '../jagex7/graphics/runetek7/model/particles/ModelParticleSource';
import '../jagex7/graphics/runetek7/model/billboards/Billboard';
import '../jagex7/graphics/runetek7/model/ModelRT7';
import '../jagex7/graphics/graphicutils/createprimitive/CreateQuad';
import '../jagex7/graphics/runetek7/animation/Skeleton';
import '../jagex7/graphics/runetek7/animation/AnimationManager';
import '../jagex7/graphics/runetek5/model/Model';
import { BuildAnimationWorker } from '../jagex7/game/runetek5/assetbuilder/jobs/buildanimation/BuildAnimationWorker';
import '../jagex7/graphics/runetek7/water/WaterPatchRenderer';
import '../jagex7/graphics/runetek7/water/WaterPatch';
import { BuildNPCWorker } from '../jagex7/game/runetek5/assetbuilder/jobs/buildnpc/BuildNPCWorker';
import { AssetWorkerMessage } from '../jagex7/game/runetek5/assetbuilder/AssetWorkerMessage';
import '../jagex7/game/runetek5/config/loctype/LocShape';
import { BuildSingleLocationWorker } from '../jagex7/game/runetek5/assetbuilder/jobs/buildsinglelocation/BuildSingleLocationWorker';
import { BuildWaterWorker } from '../jagex7/game/runetek5/assetbuilder/jobs/buildwater/BuildWaterWorker';
const console = self.console;
const run = (function () {
    BufferHeap.init(10 * 1024 * 1024);
    const O = 0;
    const WAITING_ON_CONFIG_GROUP = 1;
    const s = 2;
    const J = {} as {
        service: typeof b;
        member2388: typeof n;
        requestConfigList: typeof requestConfigList;
        member1654: typeof C;
        member1645: typeof i;
    };
    const c = false;
    let t;
    let g = 0;
    const workers = [];
    let q;
    let H;
    let o = 0,
        p = 0;
    let r = 0;
    let e = 0;
    let v = 0;
    let h = 0;
    var B = 0;
    const K = 0;
    const A = [];
    self.postMessage = BrowserRuntime.getPrefixedProperty(self, 'postMessage');
    const L = {
        messageType: AssetWorkerMessage.LOG,
        logMessage: null
    };
    console.log = function (R) {
        L.logMessage = R;
        self.postMessage(L);
    };
    const I = {
        messageType: AssetWorkerMessage.ERROR,
        stack: null,
        workerId: -1
    };
    console.error = function (S, R) {
        I.stack = S.stack;
        I.workerId = R;
        self.postMessage(I);
    };
    let N = -1;
    let d = -1;
    var B = 0;
    let m = 0;
    const a = function () {
        if (g === 0 && N !== -1) {
            B += Date.now() - N;
            N = -1;
        } else if (g > 0) {
            d = Date.now();
        } else {
            throw new Error('1800 ' + g);
        }
        clearInterval(q);
        q = undefined;
    };
    const D = function () {
        if (g > 0 && d !== -1) {
            m += Date.now() - d;
            d = -1;
        }
        if (g > 0 && N === -1) {
            N = Date.now();
        }
        if (g < 0) {
            throw new Error('1801 ' + g);
        }
        if (q !== undefined) {
            return;
        }
        q = setInterval(b, 5);
    };
    const E = function (R) {
        const worker = workers[R];
        return 'Worker ' + t + ': ' + worker.name + ' ' + worker.status;
    };
    const setWorkerStatus = function (workerId, status) {
        const job = workers[workerId];
        job.status = status;
    };
    self.onmessage = function (R) {
        const Y = false;
        const S = R.data;
        for (let X = 0; X < S.length; X++) {
            const V = S[X];
            const T = Date.now();
            const U = V.messageType;
            if (U === AssetWorkerMessage.member2313) {
                P(V.member2378);
            } else if (U === AssetWorkerMessage.member2316) {
                MaterialManager.init(V.member2379);
                TextureManager.init({
                    textureFloatSupported: V.textureFloatSupported
                });
            } else if (U === AssetWorkerMessage.member2319) {
                BillboardManager.init(V.member2380);
            } else if (U === AssetWorkerMessage.member2322) {
                ParticleManager.init(V.member2381);
            } else if (U === AssetWorkerMessage.member2323) {
                TextureAtlasSettings.init(V.member2382);
            } else if (U === AssetWorkerMessage.member2318) {
                self.gc?.();
            } else if (U === AssetWorkerMessage.member2320) {
                if (self.requireJS_logConstructionCounts) console.log(self.requireJS_logConstructionCounts());
            } else if (U === AssetWorkerMessage.member2321) {
            } else if (U === AssetWorkerMessage.member2315) {
                var W = workers[V.workerId];
                setWorkerStatus(V.workerId, O);
                W.receiveConfigList(J, V.member2383, V.member2384);
                if (!processWorker(V.workerId) && workers[V.workerId].status === O) {
                    D();
                }
            } else if (U === AssetWorkerMessage.member2317) {
                var W = workers[V.workerId];
                setWorkerStatus(V.workerId, O);
                const textureAtlasesInfo = new TextureAtlasesInfo(V.textureAtlasesInfo);
                W.member1648(textureAtlasesInfo, V.member2383);
                if (!processWorker(V.workerId) && workers[V.workerId].status === O) {
                    D();
                }
            } else if (U === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
                queueWorker(
                    BuildSingleLocationWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_TERRAIN) {
                queueWorker(
                    BuildTerrainWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_ANIMATION) {
                queueWorker(
                    BuildAnimationWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_WATER) {
                queueWorker(
                    BuildWaterWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_NPC_MODEL) {
                queueWorker(
                    BuildNPCWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else {
                throw new Error('1802 ' + U);
            }
            e += Date.now() - T;
        }
    };
    var queueWorker = function (worker, workerId) {
        g++;
        D();
        if (workers[workerId] === undefined) {
            workers[workerId] = worker;
            worker.workerId = workerId;
            setWorkerStatus(workerId, O);
            processWorker(workerId);
        } else {
            throw new Error('1803 ');
        }
    };
    var P = function (R) {
        t = R;
        G.member2378 = t;
        x.member2378 = t;
        F.member2378 = t;
        y.member2378 = t;
        r = Date.now();
        H = r;
        h = Math.floor(r / 1000);
    };
    var G = {
        messageType: AssetWorkerMessage.COMPLETE,
        member2378: -1,
        workerId: -1,
        result: undefined
    };
    var processWorker = function (workerId) {
        const worker = workers[workerId];
        if (worker === undefined) {
            return true;
        }
        if (worker.status !== O) {
            return true;
        }
        const workerName = worker.name;
        const R = worker.service(J, workerId);
        if (R === null) {
            return false;
        }
        G.workerId = worker.workerId;
        G.result = R.member1658;
        self.postMessage(G, R.member1659);
        if (worker.tidyup !== undefined) {
            worker.tidyup();
        }
        workers[worker.workerId] = undefined;
        G.result = undefined;
        if (g === 0) {
            throw new Error('1804 ');
        }
        g--;
        return true;
    };
    var x = {
        messageType: AssetWorkerMessage.member2314,
        member2378: -1,
        member2385: -1,
        activity: -1
    };
    var b = function () {
        try {
            const S = Date.now();
            if (H < S - 1000) {
                o = Math.floor((p * 1000) / (S - H));
                p = 0;
                H = S;
                if (h < Math.floor(S / 1000) - 10) {
                    r = S;
                    e = 0;
                    v = 0;
                    h = Math.floor(S / 1000);
                }
                const W = v + e;
                const V = Math.floor((W / (Date.now() - r)) * 100);
                x.member2385 = o;
                x.activity = V;
                self.postMessage(x);
            }
            let T = true;
            for (let R = 0; R < workers.length; R++) {
                T = processWorker(R) && T;
            }
            if (T) {
                a();
            }
            v += Date.now() - S;
        } catch (worker) {
            console.error(worker);
        }
    };
    J.service = b;
    var F = {
        messageType: AssetWorkerMessage.member2315,
        member2378: -1,
        group: -1,
        configIds: undefined,
        member2383: -1,
        workerId: -1
    };
    const u = [0];
    const n = function (U, S, R, T) {
        F.group = U;
        u[0] = S;
        F.configIds = u;
        F.member2383 = T;
        F.workerId = R;
        postMessage(F);
        setWorkerStatus(R, WAITING_ON_CONFIG_GROUP);
        F.configIds = undefined;
    };
    J.member2388 = n;
    const requestConfigList = function (groupId, configIds, workerId, T) {
        F.group = groupId;
        F.configIds = configIds;
        F.member2383 = T;
        F.workerId = workerId;
        postMessage(F);
        setWorkerStatus(workerId, WAITING_ON_CONFIG_GROUP);
        F.configIds = undefined;
    };
    J.requestConfigList = requestConfigList;
    var y = {
        messageType: AssetWorkerMessage.member2317,
        member2378: -1,
        workerId: -1,
        materialIDList: undefined,
        member2383: -1
    };
    const C = function (R, S, T) {
        y.workerId = S;
        y.materialIDList = R;
        y.member2383 = T;
        postMessage(y);
        setWorkerStatus(S, s);
        y.materialIDList = undefined;
    };
    J.member1654 = C;
    const i = function () {
        return t;
    };
    J.member1645 = i;
    return J;
})();

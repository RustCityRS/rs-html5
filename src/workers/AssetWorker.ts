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
import { BuildTerrainWorker, type TerrainRequest } from '../jagex7/game/runetek5/assetbuilder/jobs/buildterrain/BuildTerrainWorker';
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
import {
    AssetWorkerMessage,
    type WorkerResources,
    type TerrainConfigGroup,
    type TerrainMaterial,
    type AssetResult,
    type AtlasReply
} from '../jagex7/game/runetek5/assetbuilder/AssetWorkerMessage';
import '../jagex7/game/runetek5/config/loctype/LocShape';
import {
    BuildSingleLocationWorker,
    type SingleLocationRequest
} from '../jagex7/game/runetek5/assetbuilder/jobs/buildsinglelocation/BuildSingleLocationWorker';
import { BuildWaterWorker, type WaterRequest } from '../jagex7/game/runetek5/assetbuilder/jobs/buildwater/BuildWaterWorker';

import type { AnimationRequest } from '../jagex7/game/runetek5/assetbuilder/jobs/buildanimation/BuildAnimationMain';
import type { BuildNPCRequest } from '../jagex7/game/runetek5/assetbuilder/jobs/buildnpc/BuildNPCMain';

interface WorkerJob {
    name: string;
    workerId?: number;
    status?: number;
    service(resources: WorkerResources, workerId: number): { result: AssetResult; resultTransfers: ArrayBuffer[] } | null;
    receiveConfigList?(resources: WorkerResources, kind: number, list: TerrainMaterial[]): void;
    receiveTextureAtlases?(atlas: TextureAtlasesInfo, level: number): void;
    tidyup?(): void;
}

type WorkerCommand =
    | { messageType: typeof AssetWorkerMessage.INITIALISE_WORKER; threadIndex: number }
    | {
          messageType: typeof AssetWorkerMessage.MATERIALS;
          materials: ReturnType<typeof MaterialManager.serialize>;
          textureFloatSupported: boolean;
      }
    | { messageType: typeof AssetWorkerMessage.BILLBOARDS; billboards: ReturnType<typeof BillboardManager.serialize> }
    | { messageType: typeof AssetWorkerMessage.PARTICLES; particles: ReturnType<typeof ParticleManager.serialize> }
    | { messageType: typeof AssetWorkerMessage.TEXTURE_ATLAS_SETTINGS; textureAtlasSettings: ReturnType<typeof TextureAtlasSettings.serialize> }
    | { messageType: typeof AssetWorkerMessage.COLLECT_GARBAGE | typeof AssetWorkerMessage.LOG_CONSTRUCTION_COUNTS | typeof AssetWorkerMessage.member2321 }
    | { messageType: typeof AssetWorkerMessage.CONFIG_LIST; workerId: number; level: number; configs: TerrainMaterial[] }
    | AtlasReply
    | { messageType: typeof AssetWorkerMessage.BUILD_SINGLE_LOCATION; workerId: number; request: SingleLocationRequest }
    | { messageType: typeof AssetWorkerMessage.BUILD_TERRAIN; workerId: number; request: TerrainRequest }
    | { messageType: typeof AssetWorkerMessage.BUILD_ANIMATION; workerId: number; request: AnimationRequest }
    | { messageType: typeof AssetWorkerMessage.BUILD_WATER; workerId: number; request: WaterRequest }
    | { messageType: typeof AssetWorkerMessage.BUILD_NPC_MODEL; workerId: number; request: BuildNPCRequest };

const console = self.console;

function startAssetWorker(): void {
    let B: number;

    BufferHeap.init(10 * 1024 * 1024);
    const O = 0;
    const WAITING_ON_CONFIG_GROUP = 1;
    const s = 2;
    const J = {
        service: b,
        member2388(U: TerrainConfigGroup, S: number, R: number, T: number) {
            F.group = U;
            u[0] = S;
            F.configIds = u;
            F.level = T;
            F.workerId = R;
            postMessage(F);
            setWorkerStatus(R, WAITING_ON_CONFIG_GROUP);
            F.configIds = undefined;
        },
        requestConfigList(groupId: TerrainConfigGroup, configIds: number[], workerId: number, T: number) {
            F.group = groupId;
            F.configIds = configIds;
            F.level = T;
            F.workerId = workerId;
            postMessage(F);
            setWorkerStatus(workerId, WAITING_ON_CONFIG_GROUP);
            F.configIds = undefined;
        },
        requestMaterials(R: number[], S: number, T?: number) {
            y.workerId = S;
            y.materialIDList = R;
            y.level = T;
            postMessage(y);
            setWorkerStatus(S, s);
            y.materialIDList = undefined;
        },
        member1645() {
            return t;
        }
    };

    let t: number;
    let g = 0;
    const workers: (WorkerJob | undefined)[] = [];
    let q: number | undefined;
    let H: number;
    let o = 0,
        p = 0;
    let r = 0;
    let e = 0;
    let v = 0;
    let h = 0;
    B = 0;

    self.postMessage = BrowserRuntime.getPrefixedProperty(self, 'postMessage');
    const L: { messageType: number; logMessage: string | null } = {
        messageType: AssetWorkerMessage.LOG,
        logMessage: null
    };
    console.log = (R: string) => {
        L.logMessage = R;
        self.postMessage(L);
    };
    const I: { messageType: number; stack: string | null; workerId: number } = {
        messageType: AssetWorkerMessage.ERROR,
        stack: null,
        workerId: -1
    };
    console.error = (S: Error, R: number) => {
        I.stack = S.stack;
        I.workerId = R;
        self.postMessage(I);
    };
    let N = -1;
    let d = -1;
    B = 0;
    let m = 0;
    function a() {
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
    }
    function D() {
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
    }
    function E(R: number) {
        const worker = workers[R];
        return 'Worker ' + t + ': ' + worker.name + ' ' + worker.status;
    }
    function setWorkerStatus(workerId: number, status: number) {
        const job = workers[workerId];
        job.status = status;
    }
    self.onmessage = (R: MessageEvent<WorkerCommand[]>) => {
        let W;

        const S = R.data;
        for (let X = 0; X < S.length; X++) {
            const V = S[X];
            const T = Date.now();
            const U = V.messageType;
            if (U === AssetWorkerMessage.INITIALISE_WORKER) {
                P(V.threadIndex);
            } else if (U === AssetWorkerMessage.MATERIALS) {
                MaterialManager.init(V.materials);
                TextureManager.init({
                    textureFloatSupported: V.textureFloatSupported
                });
            } else if (U === AssetWorkerMessage.BILLBOARDS) {
                BillboardManager.init(V.billboards);
            } else if (U === AssetWorkerMessage.PARTICLES) {
                ParticleManager.init(V.particles);
            } else if (U === AssetWorkerMessage.TEXTURE_ATLAS_SETTINGS) {
                TextureAtlasSettings.init(V.textureAtlasSettings);
            } else if (U === AssetWorkerMessage.COLLECT_GARBAGE) {
                self.gc?.();
            } else if (U === AssetWorkerMessage.LOG_CONSTRUCTION_COUNTS) {
                if (self.requireJS_logConstructionCounts) {
                    console.log(self.requireJS_logConstructionCounts());
                }
            } else if (U === AssetWorkerMessage.member2321) {
            } else if (U === AssetWorkerMessage.CONFIG_LIST) {
                W = workers[V.workerId];
                setWorkerStatus(V.workerId, O);
                W.receiveConfigList(J, V.level, V.configs);
                if (!processWorker(V.workerId) && workers[V.workerId].status === O) {
                    D();
                }
            } else if (U === AssetWorkerMessage.TEXTURE_ATLASES) {
                W = workers[V.workerId];
                setWorkerStatus(V.workerId, O);
                const textureAtlasesInfo = new TextureAtlasesInfo(V.textureAtlasesInfo);
                W.receiveTextureAtlases(textureAtlasesInfo, V.level);
                if (!processWorker(V.workerId) && workers[V.workerId].status === O) {
                    D();
                }
            } else if (U === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
                queueWorker(
                    new BuildSingleLocationWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_TERRAIN) {
                queueWorker(
                    new BuildTerrainWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_ANIMATION) {
                queueWorker(
                    new BuildAnimationWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_WATER) {
                queueWorker(
                    new BuildWaterWorker({
                        request: V.request
                    }),
                    V.workerId
                );
            } else if (U === AssetWorkerMessage.BUILD_NPC_MODEL) {
                queueWorker(
                    new BuildNPCWorker({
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
    function queueWorker(worker: WorkerJob, workerId: number) {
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
    }
    function P(R: number) {
        t = R;
        G.threadIndex = t;
        x.threadIndex = t;
        F.threadIndex = t;
        y.threadIndex = t;
        r = Date.now();
        H = r;
        h = Math.floor(r / 1000);
    }
    const G: { messageType: number; threadIndex: number; workerId: number; result: AssetResult | undefined } = {
        messageType: AssetWorkerMessage.COMPLETE,
        threadIndex: -1,
        workerId: -1,
        result: undefined
    };
    function processWorker(workerId: number) {
        const worker = workers[workerId];
        if (worker === undefined) {
            return true;
        }
        if (worker.status !== O) {
            return true;
        }

        const R = worker.service(J, workerId);
        if (R === null) {
            return false;
        }
        G.workerId = worker.workerId;
        G.result = R.result;
        self.postMessage(G, R.resultTransfers);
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
    }
    const x = {
        messageType: AssetWorkerMessage.WORKER_ACTIVITY,
        threadIndex: -1,
        member2385: -1,
        activity: -1
    };
    function b() {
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
    }

    const F: {
        messageType: number;
        threadIndex: number;
        group: number;
        configIds: number[] | undefined;
        level: number;
        workerId: number;
    } = {
        messageType: AssetWorkerMessage.CONFIG_LIST,
        threadIndex: -1,
        group: -1,
        configIds: undefined,
        level: -1,
        workerId: -1
    };
    const u = [0];

    const y: { messageType: number; threadIndex: number; workerId: number; materialIDList: number[] | undefined; level: number } = {
        messageType: AssetWorkerMessage.TEXTURE_ATLASES,
        threadIndex: -1,
        workerId: -1,
        materialIDList: undefined,
        level: -1
    };
}

startAssetWorker();

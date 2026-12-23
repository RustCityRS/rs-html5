// 858 g.js. Keep side-effect imports in registration order.
import { BufferHeap } from '../jagex7/core/memory/BufferHeap';
import { BrowserRuntime } from '../jagex7/core/platform/BrowserRuntime';
import '../jagex7/core/debug/Profiler';
import '../jagex7/glMatrix/mat3';
import '../jagex7/glMatrix/vec3';
import '../jagex7/glMatrix/mat4';
import '../jagex7/datastructure/FastPool';
import '../jagex7/math/primitives/AABB';
import '../jagex7/graphics/runetek5/MaterialRaw';
import '../jagex7/constants/Js5FetchPriority';
import '../jagex7/graphics/runetek5/MaterialRawLoader';
import '../jagex7/hal/render/GLType';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderElement';
import '../jagex7/graphics/runetek7/effects/EffectType';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapColourFS';
import '../jagex7/glMatrix/quat4';
import '../jagex7/graphics/runetek7/renderer/DrawCommand';
import '../jagex7/constants/ClientPlatform';
import '../jagex7/graphics/runetek7/RenderResourceTracker';
import '../jagex7/graphics/runetek7/RenderResource';
import '../jagex7/graphics/runetek7/materials/textures/TextureUnits';
import '../jagex7/core/memory/ArrayBufferRecycler';
import '../jagex7/hal/render/textures/Texture2D';
import { TextureAtlasSettings } from '../jagex7/graphics/runetek7/materials/textures/TextureAtlasSettings';
import '../jagex7/graphics/runetek7/constants/AlphaMode';
import '../jagex7/graphics/runetek7/materials/textures/TextureAtlas';
import '../jagex7/math/Trig';
import '../jagex7/graphics/postprocess/shaders/ColourCorrection1FS';
import '../jagex7/graphics/graphicutils/textureatlas/TextureWrapMode';
import '../jagex7/graphics/postprocess/shaders/TemporalAntialiasingFS';
import '../jagex7/graphics/runetek7/renderer/DrawCommandType';
import '../jagex7/graphics/runetek7/renderer/DrawCommandPool';
import '../jagex7/graphics/runetek7/effects/EffectId';
import '../jagex7/graphics/runetek7/effects/EffectList';
import '../jagex7/graphics/runetek7/effects/shadows/ShadowQuality';
import '../jagex7/graphics/runetek7/particles/ParticleConstants';
import '../jagex7/graphics/runetek7/particles/ParticleEmitterTemplate';
import '../jagex7/hal/render/shaders/GLProgram';
import '../jagex7/graphics/runetek7/materials/shaders/effects/lightscattering/LightScatteringEffectShader';
import '../jagex7/graphics/runetek7/animation/AnimationConstants';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/geometry/ModelGeometryVS';
import '../jagex7/graphics/runetek7/materials/shaders/shared/TextureAtlasLookupMode';
import '../jagex7/graphics/runetek7/materials/shaders/shared/TextureAtlasLookup';
import '../jagex7/game/runetek5/clientoptions/ClientOption';
import '../jagex7/game/runetek5/clientoptions/options/DiskCacheSizeOption';
import '../jagex7/constants/EncodeType';
import '../jagex7/js5/Js5ArchiveSet';
import '../jagex7/constants/Priority';
import '../jagex7/js5/Js5ArchiveSettings';
import '../jagex7/game/runetek5/config/Js5Archive';
import '../jagex7/graphics/runetek7/materials/shaders/effects/skybox/SkyBoxVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/terrain/TerrainVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/LineVS';
import '../jagex7/graphics/postprocess/shaders/ColourCorrection3FS';
import '../jagex7/graphics/postprocess/shaders/SpriteOutlineFS';
import '../jagex7/graphics/shaderlib/utils/UnpackUtils';
import '../jagex7/graphics/runetek7/materials/shaders/shared/ShadowMapFiltering';
import '../jagex7/graphics/postprocess/shaders/DepthOfFieldFS';
import '../jagex7/graphics/runetek7/materials/shaders/shared/DistanceFog';
import '../jagex7/graphics/runetek7/materials/shaders/basic/terrain/TerrainSimpleFS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/skybox/SkyBoxFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapTextureVS';
import '../jagex7/graphics/postprocess/shaders/ColourCorrection2FS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/water/WaterVS';
import '../jagex7/graphics/runetek7/lighting/PointLightConstants';
import '../jagex7/graphics/shaderlib/utils/UnpackRGBAUtils';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/geometry/ModelGeometryFS';
import '../jagex7/graphics/postprocess/shaders/FullscreenVS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/billboard/ModelBillboardFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapTextureFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/texturetoquad/TextureToQuadFS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/ssao/SSAOFS';
import '../jagex7/graphics/postprocess/shaders/DownsampleFS';
import '../jagex7/graphics/postprocess/shaders/FXAAFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/GUIFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/water/WaterFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/terrain/TerrainFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/model/billboard/ModelBillboardVS';
import '../jagex7/graphics/postprocess/shaders/WobbleFS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/ssao/SSAOCompositeFS';
import '../jagex7/graphics/runetek7/materials/shaders/effects/shadows/ShadowFilterFS';
import '../jagex7/graphics/postprocess/shaders/BrightPassFS';
import '../jagex7/graphics/postprocess/shaders/LevelsFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/particles/ParticleFS';
import '../jagex7/graphics/postprocess/shaders/GaussianBlurAlphaFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/particles/ParticleVS';
import '../jagex7/graphics/postprocess/shaders/WeightedBlurFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/LineFS';
import '../jagex7/graphics/postprocess/shaders/BloomCompositeFS';
import '../jagex7/graphics/postprocess/shaders/GaussianBlurFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/gui/GUIVS';
import '../jagex7/graphics/postprocess/shaders/CutoutBlurFS';
import '../jagex7/graphics/runetek7/materials/shaders/basic/map/MapColourVS';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderType';
import '../jagex7/hal/paths/LocalStoragePath';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderCache';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderHistory';
import '../jagex7/graphics/runetek7/materials/shaders/ShaderManager';
import '../jagex7/graphics/runetek7/effects/Effect';
import '../jagex7/graphics/runetek7/picking/PickingEffect';
import '../jagex7/graphics/runetek7/renderer/DrawCommandPriority';
import '../jagex7/graphics/runetek7/renderer/QuadBuffers';
import '../jagex7/graphics/runetek7/renderer/ScreenQuad';
import '../jagex7/graphics/postprocess/effects/DepthOfFieldEffect';
import '../jagex7/graphics/runetek7/effects/stippletransparency/CutoutEffect';
import '../jagex7/image/SpriteData';
import '../jagex7/graphics/runetek7/effects/fog/FogEffect';
import '../jagex7/graphics/runetek7/effects/lightscattering/LightScatteringEffect';
import '../jagex7/graphics/postprocess/effects/FXAAQuality';
import '../jagex7/graphics/postprocess/effects/FXAAEffect';
import '../jagex7/graphics/runetek7/effects/globalenvironmentmapping/GlobalEnvironmentMapping';
import '../jagex7/graphics/runetek7/effects/skybox/SkyboxEffect';
import '../jagex7/graphics/postprocess/effects/LevelsEffect';
import '../jagex7/graphics/runetek7/effects/shadows/SunLightShadows';
import '../jagex7/graphics/postprocess/effects/TemporalAntialiasingEffect';
import '../jagex7/graphics/postprocess/effects/BloomQuality';
import '../jagex7/image/PalettedSpriteData';
import '../jagex7/image/RAWDecoder';
import '../jagex7/datastructure/LinkedList';
import '../jagex7/graphics/runetek7/effects/lighting/SSAOEffect';
import '../jagex7/graphics/runetek7/effects/water/WaterExtinctionEffect';
import '../jagex7/datastructure/LRUCache';
import '../jagex7/graphics/postprocess/effects/ColourCorrectionEffect';
import '../jagex7/graphics/runetek7/effects/lighting/PointLightEffect';
import '../jagex7/graphics/postprocess/effects/WobbleEffect';
import '../jagex7/graphics/postprocess/effects/BloomEffect';
import '../jagex7/graphics/runetek7/effects/EffectState';
import '../jagex7/graphics/runetek7/effects/EffectManager';
import '../jagex7/game/runetek5/lod/LODLevel';
import '../jagex7/math/rectanglepacker/RectanglePacker';
import '../jagex7/graphics/runetek7/materials/sprites/SpriteAtlasManager';
import '../jagex7/graphics/runetek7/model/particles/ModelParticleSource';
import '../jagex7/graphics/runetek7/constants/BlendMode';
import '../jagex7/unidentified/Class201';
import '../jagex7/math/colour/ColourUtils';
import '../jagex7/graphics/runetek7/materials/Material';
import { MaterialManager } from '../jagex7/graphics/runetek7/materials/MaterialManager';
import '../jagex7/graphics/runetek7/reflection/ReflectionManager';
import '../jagex7/graphics/runetek5/ParticleEffectorRaw';
import '../jagex7/game/runetek5/config/Js5ConfigGroup';
import '../jagex7/image/RGBAImage';
import '../jagex7/graphics/runetek7/materials/textures/TextureInfo';
import '../jagex7/graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasesInfo } from '../jagex7/graphics/runetek7/materials/textures/TextureAtlasesInfo';
import '../jagex7/graphics/runetek7/particles/ParticleEffectorTemplate';
import '../jagex7/graphics/runetek5/ParticleEmitterRaw';
import '../jagex7/graphics/runetek7/model/HillChange';
import '../jagex7/graphics/runetek5/BillboardRaw';
import '../jagex7/graphics/runetek5/BillboardRawLoader';
import '../jagex7/graphics/runetek7/model/billboards/BillboardType';
import { BillboardManager } from '../jagex7/graphics/runetek7/model/billboards/BillboardManager';
import '../jagex7/graphics/runetek7/model/billboards/Billboard';
import '../jagex7/graphics/runetek7/materials/sprites/SpriteAtlasReference';
import '../jagex7/hal/render/textures/TextureCube';
import { TextureManager } from '../jagex7/graphics/runetek7/materials/textures/TextureManager';
import '../jagex7/graphics/runetek7/model/GeometryBatch';
import '../jagex7/graphics/runetek7/effects/EffectListPool';
import '../jagex7/graphics/runetek5/ParticleRawLoader';
import '../jagex7/graphics/runetek7/particles/Particle';
import '../jagex7/graphics/runetek7/model/BillboardBatch';
import '../jagex7/graphics/runetek7/constants/RenderPassType';
import '../jagex7/datastructure/IndexedList';
import { ParticleManager } from '../jagex7/graphics/runetek7/particles/ParticleManager';
import '../jagex7/graphics/runetek7/model/ModelRT7';
import '../jagex7/constants/MapConstants';
import '../jagex7/game/runetek5/config/loctype/LocShape';
import '../jagex7/math/BigInt';
import '../jagex7/core/stringtools/CP1252';
import '../jagex7/bytepacking/Packet';
import '../jagex7/core/utils/SortUtils';
import '../jagex7/graphics/runetek5/model/Model';
import { BuildCombinedLocationWorker } from '../jagex7/game/runetek5/assetbuilder/jobs/buildcombinedlocation/BuildCombinedLocationWorker';
import '../jagex7/graphics/runetek7/model/ModelRaw';
import { AssetWorkerMessage2 } from '../jagex7/game/runetek5/assetbuilder/AssetWorkerMessage2';
import { AssetTransferBuffer } from '../jagex7/game/runetek5/assetbuilder/AssetTransferBuffer';
import { BuildModelWorker } from '../jagex7/game/runetek5/assetbuilder/jobs/buildmodel/BuildModelWorker';

interface AssetWorkerSetup {
    messageType: number;
    materials?: ReturnType<typeof MaterialManager.serialize>;
    textureFloatSupported?: boolean;
    billboards?: ReturnType<typeof BillboardManager.serialize>;
    particles?: ReturnType<typeof ParticleManager.serialize>;
    textureAtlasSettings?: { atlasConfigMode: number; textureScale: number; member1312: number; member1313: number; member1314: number };
}

type AssetJob = BuildModelWorker | BuildCombinedLocationWorker;
type WorkerMessage = MessageEvent<AssetWorkerSetup | ArrayBuffer>;

const SETUP_MESSAGES = 4;
const HEADER_SIZE = 5;

class AssetWorker2 {
    private readonly jobs: Record<number, AssetJob | undefined> = {};
    private readonly startTime = Date.now();

    private setupCount = 0;

    private readonly transfer = new AssetTransferBuffer((data: ArrayBuffer) => self.postMessage(data, [data]));

    private pendingType: number | undefined;
    private pendingSize: number | undefined;

    private readonly logs: unknown[] = [];

    log(message: unknown): void {
        this.logs.push(message);
    }

    service(): void {
        if (Date.now() - this.startTime > 1000) {
            for (const entry of this.logs) {
                const message = String(entry);
                this.transfer.p1(AssetWorkerMessage2.LOG);
                this.transfer.p4(AssetTransferBuffer.sizejstr(message));
                this.transfer.pjstr(message);
            }
        }
        this.logs.length = 0;
        this.processJobs();
        this.transfer.service();
        this.transfer.member2583();
    }

    onMessage(event: WorkerMessage): void {
        const { data } = event;
        if (!('messageType' in data)) {
            this.transfer.member2586(data);
            return;
        }

        const messageTypeValue = data.messageType;
        if (messageTypeValue === AssetWorkerMessage2.MATERIALS) {
            MaterialManager.init(data.materials);
            TextureManager.init({ textureFloatSupported: data.textureFloatSupported });
        } else if (messageTypeValue === AssetWorkerMessage2.BILLBOARDS) {
            BillboardManager.init(data.billboards);
        } else if (messageTypeValue === AssetWorkerMessage2.PARTICLES) {
            ParticleManager.init(data.particles);
        } else if (messageTypeValue === AssetWorkerMessage2.TEXTURE_ATLAS_SETTINGS) {
            TextureAtlasSettings.init(data.textureAtlasSettings);
        } else {
            throw new Error('2712 ' + data.messageType);
        }
        this.setupCount++;
    }

    private processJobs(): void {
        if (this.setupCount < SETUP_MESSAGES) {
            return;
        }
        const packet = this.transfer;
        for (;;) {
            // A frame can span multiple transfer buffers. Keep its header until the full payload arrives.
            if (this.pendingType === undefined) {
                if (!packet.member2587(HEADER_SIZE)) {
                    return;
                }
                this.pendingType = packet.g1();
                this.pendingSize = packet.g4();
            }
            if (!packet.member2587(this.pendingSize)) {
                return;
            }

            let jobId: number;
            const pendingTypeValue = this.pendingType;
            if (pendingTypeValue === AssetWorkerMessage2.BUILD_MODEL) {
                jobId = packet.g2();
                this.jobs[jobId] = new BuildModelWorker(packet);
            } else if (pendingTypeValue === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                jobId = packet.g2();
                this.jobs[jobId] = new BuildCombinedLocationWorker(packet);
            } else if (pendingTypeValue === AssetWorkerMessage2.TEXTURE_ATLASES) {
                jobId = packet.g2();
                const atlasInfo = new TextureAtlasesInfo({ serialisedPacket: packet });
                this.jobs[jobId]!.member2542(atlasInfo, undefined);
            } else {
                throw new Error('2713 ' + this.pendingType);
            }
            this.serviceJob(jobId);
            this.pendingType = undefined;
            this.pendingSize = undefined;
        }
    }

    private serviceJob(jobId: number): void {
        const job = this.jobs[jobId]!;
        const result = job.service(this, jobId);
        if (result === null) {
            return;
        } // Waiting for texture atlas data.

        const packet = this.transfer;
        if (result === undefined) {
            packet.p1(AssetWorkerMessage2.ERROR);
            packet.p4(2);
            packet.p2(jobId);
        } else {
            // Reserve four bytes for the frame length and backfill it before releasing the buffers.
            packet.member2588();
            packet.p1(AssetWorkerMessage2.COMPLETE);
            packet.member2589(4);
            const start = packet.member2590();
            packet.p2(jobId);
            job.serializeForTransfer(packet);
            const size = packet.member2590() - start;
            packet.member2589(-(size + 4));
            packet.p4(size);
            packet.member2589(size);
            packet.member2591();
        }
        this.jobs[jobId] = undefined;
    }

    // Called by BuildModelWorker to request texture atlas assignments from the main thread.
    member2605(materialIds: ArrayLike<number>, jobId: number): void {
        const packet = this.transfer;
        packet.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        packet.p4(4 + 2 * materialIds.length);
        packet.p2(jobId);
        packet.p2(materialIds.length);
        for (let i = 0; i < materialIds.length; i++) {
            packet.p2(materialIds[i]);
        }
    }
}

BufferHeap.init(10 * 1024 * 1024);
self.postMessage = BrowserRuntime.getPrefixedProperty(self, 'postMessage');
const worker = new AssetWorker2();
self.onmessage = (event: WorkerMessage) => worker.onMessage(event);
self.console.log = self.console.warn = self.console.error = (message: unknown) => worker.log(message);
setInterval(() => worker.service(), 20);

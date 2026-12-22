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
const console = self.console;
BufferHeap.init(10 * 1024 * 1024);
let c;
self.postMessage = BrowserRuntime.getPrefixedProperty(self, 'postMessage');
self.onmessage = function (d) {
    c.member2606(d);
};
console.log = function (d) {
    if (c !== undefined) {
        c.log(d);
    }
};
console.warn = function (d) {
    if (c !== undefined) {
        c.logError(d);
    }
};
console.error = function (d) {
    if (c !== undefined) {
        c.logError(d);
    }
};
const a = function () {
    this.member2608 = {};
    this.member2609 = Date.now();
    this.member2610 = 0;
    this.member2611 = new AssetTransferBuffer(function (d) {
        self.postMessage(d, [d]);
    });
    this.member2612 = undefined;
    this.member2613 = undefined;
    this.member2614 = new Array(20);
    this.member2615 = 0;
    setInterval(b, 20);
};
var b = function () {
    c.member2616();
};
a.prototype.member2616 = function () {
    if (Date.now() - this.member2609 > 1000) {
        for (let d = 0; d < this.member2615; d++) {
            let e = this.member2614[d];
            if (typeof e !== 'string') {
                e = String(e);
            }
            this.member2611.p1(AssetWorkerMessage2.LOG);
            this.member2611.p4(AssetTransferBuffer.sizejstr(e));
            this.member2611.pjstr(e);
        }
    }
    this.member2615 = 0;
    this.member2617();
    this.member2611.service();
    this.member2611.member2583();
};
a.prototype.log = function (d) {
    this.member2614[this.member2615++] = d;
};
a.prototype.logError = function (d) {
    this.member2614[this.member2615++] = d;
};
a.prototype.member2606 = function (d) {
    if (d.data.messageType !== undefined) {
        if (d.data.messageType === AssetWorkerMessage2.member2316) {
            MaterialManager.init(d.data.member2379);
            TextureManager.init({
                textureFloatSupported: d.data.textureFloatSupported
            });
            this.member2610++;
        } else if (d.data.messageType === AssetWorkerMessage2.member2319) {
            BillboardManager.init(d.data.member2380);
            this.member2610++;
        } else if (d.data.messageType === AssetWorkerMessage2.member2322) {
            ParticleManager.init(d.data.member2381);
            this.member2610++;
        } else if (d.data.messageType === AssetWorkerMessage2.member2323) {
            TextureAtlasSettings.init(d.data.member2382);
            this.member2610++;
        } else {
            throw new Error('2712 ' + d.messageType);
        }
        return;
    }
    this.member2611.member2586(d.data);
};
a.prototype.member2617 = function () {
    if (this.member2610 < 4) {
        return;
    }
    while (true) {
        if (this.member2612 === undefined) {
            if (!this.member2611.member2587(5)) {
                break;
            }
            this.member2612 = this.member2611.g1();
            this.member2613 = this.member2611.g4();
        }
        if (!this.member2611.member2587(this.member2613)) {
            break;
        }
        if (this.member2612 === AssetWorkerMessage2.member2568) {
            var e = this.member2611.g2();
            this.member2618(e, new BuildModelWorker(this.member2611));
            this.member2619(e);
        } else if (this.member2612 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
            var e = this.member2611.g2();
            this.member2618(e, new BuildCombinedLocationWorker(this.member2611));
            this.member2619(e);
        } else if (this.member2612 === AssetWorkerMessage2.member2317) {
            var e = this.member2611.g2();
            const textureAtlasesInfo = new TextureAtlasesInfo({
                serialisedPacket: this.member2611
            });
            this.member2608[e].member2542(textureAtlasesInfo);
            this.member2619(e);
        } else {
            throw new Error('2713 ' + this.member2612);
        }
        this.member2612 = undefined;
        this.member2613 = undefined;
    }
};
a.prototype.member2618 = function (e, d) {
    this.member2608[e] = d;
};
a.prototype.member2619 = function (e) {
    const h = this.member2608[e];
    const g = h.service(this, e);
    if (g === null) {
        return;
    } else if (g === undefined) {
        this.member2611.p1(AssetWorkerMessage2.ERROR);
        this.member2611.p4(2);
        this.member2611.p2(e);
        this.member2608[e] = undefined;
        return;
    } else {
        this.member2611.member2588();
        this.member2611.p1(AssetWorkerMessage2.COMPLETE);
        this.member2611.member2589(4);
        const i = this.member2611.member2590();
        this.member2611.p2(e);
        h.serializeForTransfer(this.member2611);
        const d = this.member2611.member2590() - i;
        this.member2611.member2589(-(d + 4));
        this.member2611.p4(d);
        this.member2611.member2589(d);
        this.member2611.member2591();
        this.member2608[e] = undefined;
        return;
    }
};
a.prototype.member2605 = function (e, g) {
    this.member2611.p1(AssetWorkerMessage2.member2317);
    this.member2611.p4(2 + 2 + 2 * e.length);
    this.member2611.p2(g);
    this.member2611.p2(e.length);
    for (let d = 0; d < e.length; d++) {
        this.member2611.p2(e[d]);
    }
};
c = new a();

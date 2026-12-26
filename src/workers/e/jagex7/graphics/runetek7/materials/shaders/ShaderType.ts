import { BloomCompositeFS } from '../../../postprocess/shaders/BloomCompositeFS';
import { BrightPassFS } from '../../../postprocess/shaders/BrightPassFS';
import { ColourCorrection1FS } from '../../../postprocess/shaders/ColourCorrection1FS';
import { ColourCorrection2FS } from '../../../postprocess/shaders/ColourCorrection2FS';
import { ColourCorrection3FS } from '../../../postprocess/shaders/ColourCorrection3FS';
import { CutoutBlurFS } from '../../../postprocess/shaders/CutoutBlurFS';
import { DepthOfFieldFS } from '../../../postprocess/shaders/DepthOfFieldFS';
import { DownsampleFS } from '../../../postprocess/shaders/DownsampleFS';
import { FXAAFS } from '../../../postprocess/shaders/FXAAFS';
import { FullscreenVS } from '../../../postprocess/shaders/FullscreenVS';
import { GaussianBlurAlphaFS } from '../../../postprocess/shaders/GaussianBlurAlphaFS';
import { GaussianBlurFS } from '../../../postprocess/shaders/GaussianBlurFS';
import { LevelsFS } from '../../../postprocess/shaders/LevelsFS';
import { SpriteOutlineFS } from '../../../postprocess/shaders/SpriteOutlineFS';
import { TemporalAntialiasingFS } from '../../../postprocess/shaders/TemporalAntialiasingFS';
import { WeightedBlurFS } from '../../../postprocess/shaders/WeightedBlurFS';
import { WobbleFS } from '../../../postprocess/shaders/WobbleFS';
import { EffectList } from '../../effects/EffectList';
import { EffectType } from '../../effects/EffectType';
import { GUIFS } from './basic/gui/GUIFS';
import { GUIVS } from './basic/gui/GUIVS';
import { LineFS } from './basic/gui/LineFS';
import { LineVS } from './basic/gui/LineVS';
import { MapColourFS } from './basic/map/MapColourFS';
import { MapColourVS } from './basic/map/MapColourVS';
import { MapTextureFS } from './basic/map/MapTextureFS';
import { MapTextureVS } from './basic/map/MapTextureVS';
import { ModelBillboardFS } from './basic/model/billboard/ModelBillboardFS';
import { ModelBillboardVS } from './basic/model/billboard/ModelBillboardVS';
import { ModelGeometryFS } from './basic/model/geometry/ModelGeometryFS';
import { ModelGeometryVS } from './basic/model/geometry/ModelGeometryVS';
import { ParticleFS } from './basic/particles/ParticleFS';
import { ParticleVS } from './basic/particles/ParticleVS';
import { TerrainFS } from './basic/terrain/TerrainFS';
import { TerrainSimpleFS } from './basic/terrain/TerrainSimpleFS';
import { TerrainVS } from './basic/terrain/TerrainVS';
import { TextureToQuadFS } from './basic/texturetoquad/TextureToQuadFS';
import { WaterFS } from './basic/water/WaterFS';
import { WaterVS } from './basic/water/WaterVS';
import { ShadowFilterFS } from './effects/shadows/ShadowFilterFS';
import { SkyBoxFS } from './effects/skybox/SkyBoxFS';
import { SkyBoxVS } from './effects/skybox/SkyBoxVS';
import { SSAOCompositeFS } from './effects/ssao/SSAOCompositeFS';
import { SSAOFS } from './effects/ssao/SSAOFS';

// 783 obf: e.dpp.g
const field_7578 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 783 obf: e.dpp.d
// 783 obf: e.dpp
export class ShaderType {
    private constructor() {}

    // 783 obf: e.dpp._lj
    static readonly MODEL_GEOMETRY: { id: number; field_7043: unknown; field_7044: unknown; effectList$1: unknown } = {
        id: 0,
        field_7043: ModelGeometryVS,
        field_7044: ModelGeometryFS,
        effectList$1: field_7578.derive([EffectType.field_6882, EffectType.field_6871])
    };

    // 783 obf: e.dpp._lr
    static readonly MODEL_BILLBOARD: { id: number; field_7043: unknown; field_7044: unknown; effectList$1: EffectList } = {
        id: 1,
        field_7043: ModelBillboardVS,
        field_7044: ModelBillboardFS,
        effectList$1: field_7578
    };

    // 783 obf: e.dpp._lt
    static readonly TERRAIN: { id: number; field_7043: unknown; field_7044: unknown; effectList$1: unknown } = {
        id: 2,
        field_7043: TerrainVS,
        field_7044: TerrainFS,
        effectList$1: field_7578.derive([EffectType.field_6882, EffectType.field_6872])
    };

    // 783 obf: e.dpp._lv
    static readonly WATER: { id: number; field_7043: unknown; field_7044: unknown; effectList$1: unknown } = {
        id: 3,
        field_7043: WaterVS,
        field_7044: WaterFS,
        effectList$1: field_7578.derive([EffectType.field_6872, EffectType.ENVIRONMENT_CUBE])
    };

    // 783 obf: e.dpp._lw
    static readonly field_7045: { id: number; field_7043: unknown; field_7044: unknown; effectList$1: EffectList } = {
        id: 4,
        field_7043: ParticleVS,
        field_7044: ParticleFS,
        effectList$1: field_7578
    };

    // 783 obf: e.dpp._ly
    static readonly field_7046: { id: number; field_7043: unknown; field_7044: unknown; effectList$1: unknown } = {
        id: 5,
        field_7043: GUIVS,
        field_7044: GUIFS,
        effectList$1: field_7578.derive([EffectType.field_6882])
    };

    // 783 obf: e.dpp._lz
    static readonly field_7047: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 6,
        field_7043: FullscreenVS,
        field_7044: TextureToQuadFS
    };

    // 783 obf: e.dpp._mb
    static readonly field_7048: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 7,
        field_7043: FullscreenVS,
        field_7044: CutoutBlurFS
    };

    // 783 obf: e.dpp._md
    static readonly field_7049: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 8,
        field_7043: FullscreenVS,
        field_7044: WeightedBlurFS
    };

    // 783 obf: e.dpp._mf
    static readonly field_7050: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 9,
        field_7043: FullscreenVS,
        field_7044: GaussianBlurFS
    };

    // 783 obf: e.dpp._mg
    static readonly field_7051: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 10,
        field_7043: FullscreenVS,
        field_7044: BrightPassFS
    };

    // 783 obf: e.dpp._mh
    static readonly field_7052: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 11,
        field_7043: FullscreenVS,
        field_7044: BloomCompositeFS
    };

    // 783 obf: e.dpp._mj
    static readonly field_7053: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 12,
        field_7043: FullscreenVS,
        field_7044: DownsampleFS
    };

    // 783 obf: e.dpp._ml
    static readonly SKYBOX: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 13,
        field_7043: SkyBoxVS,
        field_7044: SkyBoxFS
    };

    // 783 obf: e.dpp._mn
    static readonly LINE: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 14,
        field_7043: LineVS,
        field_7044: LineFS
    };

    // 783 obf: e.dpp._mp
    static readonly field_7054: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 15,
        field_7043: FullscreenVS,
        field_7044: GaussianBlurAlphaFS
    };

    // 783 obf: e.dpp._mt
    static readonly field_7055: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 16,
        field_7043: FullscreenVS,
        field_7044: SpriteOutlineFS
    };

    // 783 obf: e.dpp._mv
    static readonly field_7056: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 17,
        field_7043: TerrainVS,
        field_7044: TerrainSimpleFS
    };

    // 783 obf: e.dpp._mx
    static readonly FXAA: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 18,
        field_7043: FullscreenVS,
        field_7044: FXAAFS
    };

    // 783 obf: e.dpp._my
    static readonly field_7057: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 19,
        field_7043: FullscreenVS,
        field_7044: TemporalAntialiasingFS
    };

    // 783 obf: e.dpp._mz
    static readonly field_7058: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 20,
        field_7043: MapColourVS,
        field_7044: MapColourFS
    };

    // 783 obf: e.dpp._na
    static readonly field_7059: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 21,
        field_7043: MapTextureVS,
        field_7044: MapTextureFS
    };

    // 783 obf: e.dpp._nf
    static readonly field_7060: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 22,
        field_7043: FullscreenVS,
        field_7044: ShadowFilterFS
    };

    // 783 obf: e.dpp._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 23,
        field_7043: FullscreenVS,
        field_7044: ColourCorrection1FS
    };

    // 783 obf: e.dpp._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 24,
        field_7043: FullscreenVS,
        field_7044: ColourCorrection2FS
    };

    // 783 obf: e.dpp._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 25,
        field_7043: FullscreenVS,
        field_7044: ColourCorrection3FS
    };

    // 783 obf: e.dpp._nq
    static readonly LEVELS: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 26,
        field_7043: FullscreenVS,
        field_7044: LevelsFS
    };

    // 783 obf: e.dpp._nu
    static readonly field_7061: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 27,
        field_7043: FullscreenVS,
        field_7044: SSAOCompositeFS
    };

    // 783 obf: e.dpp._nv
    static readonly field_6874: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 28,
        field_7043: FullscreenVS,
        field_7044: SSAOFS
    };

    // 783 obf: e.dpp._ob
    static readonly field_7062: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 29,
        field_7043: FullscreenVS,
        field_7044: DepthOfFieldFS
    };

    // 783 obf: e.dpp._od
    static readonly field_6888: { id: number; field_7043: unknown; field_7044: unknown } = {
        id: 30,
        field_7043: FullscreenVS,
        field_7044: WobbleFS
    };

    // 783 obf: e.dpp._of
    static method_5245: () => number;

    // 783 obf: e.dpp._og
    static method_5246: (arg0: number) => unknown;
}
// 783 obf: e.dpp.c
let field_7580 = -1;
// 783 obf: e.dpp.b
const field_7581: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_7581[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_7580) {
            field_7580 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 783 obf: e.dpp._of
ShaderType.method_5245 = (): number => field_7580;

// 783 obf: e.dpp._og
ShaderType.method_5246 = (arg0: number) => field_7581[arg0];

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

// 822 obf: e.dpp.g
const field_7914 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 822 obf: e.dpp.d
// 822 obf: e.dpp
export class ShaderType {
    private constructor() {}

    // 822 obf: e.dpp._lj
    static readonly MODEL_GEOMETRY: { id: number; field_7381: unknown; field_7382: unknown; effectList$1: unknown } = {
        id: 0,
        field_7381: ModelGeometryVS,
        field_7382: ModelGeometryFS,
        effectList$1: field_7914.derive([EffectType.field_7220, EffectType.field_7209])
    };

    // 822 obf: e.dpp._lr
    static readonly MODEL_BILLBOARD: { id: number; field_7381: unknown; field_7382: unknown; effectList$1: EffectList } = {
        id: 1,
        field_7381: ModelBillboardVS,
        field_7382: ModelBillboardFS,
        effectList$1: field_7914
    };

    // 822 obf: e.dpp._lt
    static readonly TERRAIN: { id: number; field_7381: unknown; field_7382: unknown; effectList$1: unknown } = {
        id: 2,
        field_7381: TerrainVS,
        field_7382: TerrainFS,
        effectList$1: field_7914.derive([EffectType.field_7220, EffectType.field_7210])
    };

    // 822 obf: e.dpp._lv
    static readonly WATER: { id: number; field_7381: unknown; field_7382: unknown; effectList$1: unknown } = {
        id: 3,
        field_7381: WaterVS,
        field_7382: WaterFS,
        effectList$1: field_7914.derive([EffectType.field_7210, EffectType.ENVIRONMENT_CUBE])
    };

    // 822 obf: e.dpp._lw
    static readonly field_7383: { id: number; field_7381: unknown; field_7382: unknown; effectList$1: EffectList } = {
        id: 4,
        field_7381: ParticleVS,
        field_7382: ParticleFS,
        effectList$1: field_7914
    };

    // 822 obf: e.dpp._ly
    static readonly field_7384: { id: number; field_7381: unknown; field_7382: unknown; effectList$1: unknown } = {
        id: 5,
        field_7381: GUIVS,
        field_7382: GUIFS,
        effectList$1: field_7914.derive([EffectType.field_7220])
    };

    // 822 obf: e.dpp._lz
    static readonly field_7385: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 6,
        field_7381: FullscreenVS,
        field_7382: TextureToQuadFS
    };

    // 822 obf: e.dpp._mb
    static readonly field_7386: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 7,
        field_7381: FullscreenVS,
        field_7382: CutoutBlurFS
    };

    // 822 obf: e.dpp._md
    static readonly field_7387: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 8,
        field_7381: FullscreenVS,
        field_7382: WeightedBlurFS
    };

    // 822 obf: e.dpp._mf
    static readonly field_7388: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 9,
        field_7381: FullscreenVS,
        field_7382: GaussianBlurFS
    };

    // 822 obf: e.dpp._mg
    static readonly field_7389: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 10,
        field_7381: FullscreenVS,
        field_7382: BrightPassFS
    };

    // 822 obf: e.dpp._mh
    static readonly field_7390: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 11,
        field_7381: FullscreenVS,
        field_7382: BloomCompositeFS
    };

    // 822 obf: e.dpp._mj
    static readonly field_7391: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 12,
        field_7381: FullscreenVS,
        field_7382: DownsampleFS
    };

    // 822 obf: e.dpp._ml
    static readonly SKYBOX: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 13,
        field_7381: SkyBoxVS,
        field_7382: SkyBoxFS
    };

    // 822 obf: e.dpp._mn
    static readonly LINE: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 14,
        field_7381: LineVS,
        field_7382: LineFS
    };

    // 822 obf: e.dpp._mp
    static readonly field_7392: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 15,
        field_7381: FullscreenVS,
        field_7382: GaussianBlurAlphaFS
    };

    // 822 obf: e.dpp._mt
    static readonly field_7393: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 16,
        field_7381: FullscreenVS,
        field_7382: SpriteOutlineFS
    };

    // 822 obf: e.dpp._mv
    static readonly field_7394: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 17,
        field_7381: TerrainVS,
        field_7382: TerrainSimpleFS
    };

    // 822 obf: e.dpp._mx
    static readonly FXAA: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 18,
        field_7381: FullscreenVS,
        field_7382: FXAAFS
    };

    // 822 obf: e.dpp._my
    static readonly field_7395: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 19,
        field_7381: FullscreenVS,
        field_7382: TemporalAntialiasingFS
    };

    // 822 obf: e.dpp._mz
    static readonly field_7396: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 20,
        field_7381: MapColourVS,
        field_7382: MapColourFS
    };

    // 822 obf: e.dpp._na
    static readonly field_7397: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 21,
        field_7381: MapTextureVS,
        field_7382: MapTextureFS
    };

    // 822 obf: e.dpp._nf
    static readonly field_7398: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 22,
        field_7381: FullscreenVS,
        field_7382: ShadowFilterFS
    };

    // 822 obf: e.dpp._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 23,
        field_7381: FullscreenVS,
        field_7382: ColourCorrection1FS
    };

    // 822 obf: e.dpp._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 24,
        field_7381: FullscreenVS,
        field_7382: ColourCorrection2FS
    };

    // 822 obf: e.dpp._internal_nk
    static readonly COLOUR_REMAPS_3: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 25,
        field_7381: FullscreenVS,
        field_7382: ColourCorrection3FS
    };

    // 822 obf: e.dpp._nq
    static readonly LEVELS: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 26,
        field_7381: FullscreenVS,
        field_7382: LevelsFS
    };

    // 822 obf: e.dpp._nu
    static readonly field_7399: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 27,
        field_7381: FullscreenVS,
        field_7382: SSAOCompositeFS
    };

    // 822 obf: e.dpp._nv
    static readonly field_7212: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 28,
        field_7381: FullscreenVS,
        field_7382: SSAOFS
    };

    // 822 obf: e.dpp._ob
    static readonly field_7400: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 29,
        field_7381: FullscreenVS,
        field_7382: DepthOfFieldFS
    };

    // 822 obf: e.dpp._od
    static readonly field_7226: { id: number; field_7381: unknown; field_7382: unknown } = {
        id: 30,
        field_7381: FullscreenVS,
        field_7382: WobbleFS
    };

    // 822 obf: e.dpp._of
    static method_5480: () => number;

    // 822 obf: e.dpp._og
    static method_5481: (arg0: number) => unknown;
}
// 822 obf: e.dpp.c
let field_7916 = -1;
// 822 obf: e.dpp.b
const field_7917: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_7917[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_7916) {
            field_7916 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 822 obf: e.dpp._of
ShaderType.method_5480 = (): number => field_7916;

// 822 obf: e.dpp._og
ShaderType.method_5481 = (arg0: number) => field_7917[arg0];

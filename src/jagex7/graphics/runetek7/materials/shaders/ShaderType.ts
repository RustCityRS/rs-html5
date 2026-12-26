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

// 858 obf: bootstrap.bnr.g
const field_2790 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 858 obf: bootstrap.bnr.c
// 858 obf: bootstrap.bnr
export class ShaderType {
    private constructor() {}

    // 858 obf: bootstrap.bnr._kc
    static readonly MODEL_GEOMETRY: { id: number; field_292: unknown; field_293: unknown; effectList$1: unknown } = {
        id: 0,
        field_292: ModelGeometryVS,
        field_293: ModelGeometryFS,
        effectList$1: field_2790.derive([EffectType.field_217, EffectType.field_206])
    };

    // 858 obf: bootstrap.bnr._kj
    static readonly MODEL_BILLBOARD: { id: number; field_292: unknown; field_293: unknown; effectList$1: EffectList } = {
        id: 1,
        field_292: ModelBillboardVS,
        field_293: ModelBillboardFS,
        effectList$1: field_2790
    };

    // 858 obf: bootstrap.bnr._km
    static readonly TERRAIN: { id: number; field_292: unknown; field_293: unknown; effectList$1: unknown } = {
        id: 2,
        field_292: TerrainVS,
        field_293: TerrainFS,
        effectList$1: field_2790.derive([EffectType.field_217, EffectType.field_207])
    };

    // 858 obf: bootstrap.bnr._kp
    static readonly WATER: { id: number; field_292: unknown; field_293: unknown; effectList$1: unknown } = {
        id: 3,
        field_292: WaterVS,
        field_293: WaterFS,
        effectList$1: field_2790.derive([EffectType.field_207, EffectType.ENVIRONMENT_CUBE])
    };

    // 858 obf: bootstrap.bnr._kr
    static readonly field_294: { id: number; field_292: unknown; field_293: unknown; effectList$1: EffectList } = {
        id: 4,
        field_292: ParticleVS,
        field_293: ParticleFS,
        effectList$1: field_2790
    };

    // 858 obf: bootstrap.bnr._kt
    static readonly field_295: { id: number; field_292: unknown; field_293: unknown; effectList$1: unknown } = {
        id: 5,
        field_292: GUIVS,
        field_293: GUIFS,
        effectList$1: field_2790.derive([EffectType.field_217])
    };

    // 858 obf: bootstrap.bnr._kv
    static readonly field_296: { id: number; field_292: unknown; field_293: unknown } = {
        id: 6,
        field_292: FullscreenVS,
        field_293: TextureToQuadFS
    };

    // 858 obf: bootstrap.bnr._kw
    static readonly field_297: { id: number; field_292: unknown; field_293: unknown } = {
        id: 7,
        field_292: FullscreenVS,
        field_293: CutoutBlurFS
    };

    // 858 obf: bootstrap.bnr._lc
    static readonly field_298: { id: number; field_292: unknown; field_293: unknown } = {
        id: 8,
        field_292: FullscreenVS,
        field_293: WeightedBlurFS
    };

    // 858 obf: bootstrap.bnr._le
    static readonly field_299: { id: number; field_292: unknown; field_293: unknown } = {
        id: 9,
        field_292: FullscreenVS,
        field_293: GaussianBlurFS
    };

    // 858 obf: bootstrap.bnr._lf
    static readonly field_300: { id: number; field_292: unknown; field_293: unknown } = {
        id: 10,
        field_292: FullscreenVS,
        field_293: BrightPassFS
    };

    // 858 obf: bootstrap.bnr._lg
    static readonly field_301: { id: number; field_292: unknown; field_293: unknown } = {
        id: 11,
        field_292: FullscreenVS,
        field_293: BloomCompositeFS
    };

    // 858 obf: bootstrap.bnr._lk
    static readonly field_302: { id: number; field_292: unknown; field_293: unknown } = {
        id: 12,
        field_292: FullscreenVS,
        field_293: DownsampleFS
    };

    // 858 obf: bootstrap.bnr._ln
    static readonly SKYBOX: { id: number; field_292: unknown; field_293: unknown } = {
        id: 13,
        field_292: SkyBoxVS,
        field_293: SkyBoxFS
    };

    // 858 obf: bootstrap.bnr._lp
    static readonly LINE: { id: number; field_292: unknown; field_293: unknown } = {
        id: 14,
        field_292: LineVS,
        field_293: LineFS
    };

    // 858 obf: bootstrap.bnr._lq
    static readonly field_303: { id: number; field_292: unknown; field_293: unknown } = {
        id: 15,
        field_292: FullscreenVS,
        field_293: GaussianBlurAlphaFS
    };

    // 858 obf: bootstrap.bnr._lu
    static readonly field_304: { id: number; field_292: unknown; field_293: unknown } = {
        id: 16,
        field_292: FullscreenVS,
        field_293: SpriteOutlineFS
    };

    // 858 obf: bootstrap.bnr._lv
    static readonly field_305: { id: number; field_292: unknown; field_293: unknown } = {
        id: 17,
        field_292: TerrainVS,
        field_293: TerrainSimpleFS
    };

    // 858 obf: bootstrap.bnr._lw
    static readonly FXAA: { id: number; field_292: unknown; field_293: unknown } = {
        id: 18,
        field_292: FullscreenVS,
        field_293: FXAAFS
    };

    // 858 obf: bootstrap.bnr._ly
    static readonly field_306: { id: number; field_292: unknown; field_293: unknown } = {
        id: 19,
        field_292: FullscreenVS,
        field_293: TemporalAntialiasingFS
    };

    // 858 obf: bootstrap.bnr._ma
    static readonly field_307: { id: number; field_292: unknown; field_293: unknown } = {
        id: 20,
        field_292: MapColourVS,
        field_293: MapColourFS
    };

    // 858 obf: bootstrap.bnr._mc
    static readonly field_308: { id: number; field_292: unknown; field_293: unknown } = {
        id: 21,
        field_292: MapTextureVS,
        field_293: MapTextureFS
    };

    // 858 obf: bootstrap.bnr._mg
    static readonly field_309: { id: number; field_292: unknown; field_293: unknown } = {
        id: 22,
        field_292: FullscreenVS,
        field_293: ShadowFilterFS
    };

    // 858 obf: bootstrap.bnr._mh
    static readonly COLOUR_REMAPS_1: { id: number; field_292: unknown; field_293: unknown } = {
        id: 23,
        field_292: FullscreenVS,
        field_293: ColourCorrection1FS
    };

    // 858 obf: bootstrap.bnr._mi
    static readonly COLOUR_REMAPS_2: { id: number; field_292: unknown; field_293: unknown } = {
        id: 24,
        field_292: FullscreenVS,
        field_293: ColourCorrection2FS
    };

    // 858 obf: bootstrap.bnr._mk
    static readonly COLOUR_REMAPS_3: { id: number; field_292: unknown; field_293: unknown } = {
        id: 25,
        field_292: FullscreenVS,
        field_293: ColourCorrection3FS
    };

    // 858 obf: bootstrap.bnr._ml
    static readonly LEVELS: { id: number; field_292: unknown; field_293: unknown } = {
        id: 26,
        field_292: FullscreenVS,
        field_293: LevelsFS
    };

    // 858 obf: bootstrap.bnr._mn
    static readonly field_310: { id: number; field_292: unknown; field_293: unknown } = {
        id: 27,
        field_292: FullscreenVS,
        field_293: SSAOCompositeFS
    };

    // 858 obf: bootstrap.bnr._mo
    static readonly field_209: { id: number; field_292: unknown; field_293: unknown } = {
        id: 28,
        field_292: FullscreenVS,
        field_293: SSAOFS
    };

    // 858 obf: bootstrap.bnr._mq
    static readonly field_249: { id: number; field_292: unknown; field_293: unknown } = {
        id: 29,
        field_292: FullscreenVS,
        field_293: DepthOfFieldFS
    };

    // 858 obf: bootstrap.bnr._mu
    static readonly field_223: { id: number; field_292: unknown; field_293: unknown } = {
        id: 30,
        field_292: FullscreenVS,
        field_293: WobbleFS
    };

    // 858 obf: bootstrap.bnr._mw
    static method_152: () => number;

    // 858 obf: bootstrap.bnr._my
    static method_153: (arg0: number) => unknown;
}
// 858 obf: bootstrap.bnr.b
let field_2792 = -1;
// 858 obf: bootstrap.bnr.a
const field_2793: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_2793[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_2792) {
            field_2792 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 858 obf: bootstrap.bnr._mw
ShaderType.method_152 = (): number => field_2792;

// 858 obf: bootstrap.bnr._my
ShaderType.method_153 = (arg0: number) => field_2793[arg0];

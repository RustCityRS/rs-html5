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

// 831 obf: d.dpp.g
const field_7958 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 831 obf: d.dpp.d
// 831 obf: d.dpp
export class ShaderType {
    private constructor() {}

    // 831 obf: d.dpp._lj
    static readonly MODEL_GEOMETRY: { id: number; field_7426: unknown; field_7427: unknown; effectList$1: unknown } = {
        id: 0,
        field_7426: ModelGeometryVS,
        field_7427: ModelGeometryFS,
        effectList$1: field_7958.derive([EffectType.field_7264, EffectType.field_7253])
    };

    // 831 obf: d.dpp._lr
    static readonly MODEL_BILLBOARD: { id: number; field_7426: unknown; field_7427: unknown; effectList$1: EffectList } = {
        id: 1,
        field_7426: ModelBillboardVS,
        field_7427: ModelBillboardFS,
        effectList$1: field_7958
    };

    // 831 obf: d.dpp._lt
    static readonly TERRAIN: { id: number; field_7426: unknown; field_7427: unknown; effectList$1: unknown } = {
        id: 2,
        field_7426: TerrainVS,
        field_7427: TerrainFS,
        effectList$1: field_7958.derive([EffectType.field_7264, EffectType.field_7254])
    };

    // 831 obf: d.dpp._lv
    static readonly WATER: { id: number; field_7426: unknown; field_7427: unknown; effectList$1: unknown } = {
        id: 3,
        field_7426: WaterVS,
        field_7427: WaterFS,
        effectList$1: field_7958.derive([EffectType.field_7254, EffectType.ENVIRONMENT_CUBE])
    };

    // 831 obf: d.dpp._lw
    static readonly field_7428: { id: number; field_7426: unknown; field_7427: unknown; effectList$1: EffectList } = {
        id: 4,
        field_7426: ParticleVS,
        field_7427: ParticleFS,
        effectList$1: field_7958
    };

    // 831 obf: d.dpp._ly
    static readonly field_7429: { id: number; field_7426: unknown; field_7427: unknown; effectList$1: unknown } = {
        id: 5,
        field_7426: GUIVS,
        field_7427: GUIFS,
        effectList$1: field_7958.derive([EffectType.field_7264])
    };

    // 831 obf: d.dpp._lz
    static readonly field_7430: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 6,
        field_7426: FullscreenVS,
        field_7427: TextureToQuadFS
    };

    // 831 obf: d.dpp._mb
    static readonly field_7431: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 7,
        field_7426: FullscreenVS,
        field_7427: CutoutBlurFS
    };

    // 831 obf: d.dpp._md
    static readonly field_7432: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 8,
        field_7426: FullscreenVS,
        field_7427: WeightedBlurFS
    };

    // 831 obf: d.dpp._mf
    static readonly field_7433: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 9,
        field_7426: FullscreenVS,
        field_7427: GaussianBlurFS
    };

    // 831 obf: d.dpp._mg
    static readonly field_7434: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 10,
        field_7426: FullscreenVS,
        field_7427: BrightPassFS
    };

    // 831 obf: d.dpp._mh
    static readonly field_7435: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 11,
        field_7426: FullscreenVS,
        field_7427: BloomCompositeFS
    };

    // 831 obf: d.dpp._mj
    static readonly field_7436: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 12,
        field_7426: FullscreenVS,
        field_7427: DownsampleFS
    };

    // 831 obf: d.dpp._ml
    static readonly SKYBOX: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 13,
        field_7426: SkyBoxVS,
        field_7427: SkyBoxFS
    };

    // 831 obf: d.dpp._mn
    static readonly LINE: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 14,
        field_7426: LineVS,
        field_7427: LineFS
    };

    // 831 obf: d.dpp._mp
    static readonly field_7437: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 15,
        field_7426: FullscreenVS,
        field_7427: GaussianBlurAlphaFS
    };

    // 831 obf: d.dpp._mt
    static readonly field_7438: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 16,
        field_7426: FullscreenVS,
        field_7427: SpriteOutlineFS
    };

    // 831 obf: d.dpp._mv
    static readonly field_7439: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 17,
        field_7426: TerrainVS,
        field_7427: TerrainSimpleFS
    };

    // 831 obf: d.dpp._mx
    static readonly FXAA: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 18,
        field_7426: FullscreenVS,
        field_7427: FXAAFS
    };

    // 831 obf: d.dpp._my
    static readonly field_7440: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 19,
        field_7426: FullscreenVS,
        field_7427: TemporalAntialiasingFS
    };

    // 831 obf: d.dpp._mz
    static readonly field_7441: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 20,
        field_7426: MapColourVS,
        field_7427: MapColourFS
    };

    // 831 obf: d.dpp._na
    static readonly field_7442: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 21,
        field_7426: MapTextureVS,
        field_7427: MapTextureFS
    };

    // 831 obf: d.dpp._nf
    static readonly field_7443: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 22,
        field_7426: FullscreenVS,
        field_7427: ShadowFilterFS
    };

    // 831 obf: d.dpp._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 23,
        field_7426: FullscreenVS,
        field_7427: ColourCorrection1FS
    };

    // 831 obf: d.dpp._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 24,
        field_7426: FullscreenVS,
        field_7427: ColourCorrection2FS
    };

    // 831 obf: d.dpp._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 25,
        field_7426: FullscreenVS,
        field_7427: ColourCorrection3FS
    };

    // 831 obf: d.dpp._nq
    static readonly LEVELS: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 26,
        field_7426: FullscreenVS,
        field_7427: LevelsFS
    };

    // 831 obf: d.dpp._nu
    static readonly field_7444: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 27,
        field_7426: FullscreenVS,
        field_7427: SSAOCompositeFS
    };

    // 831 obf: d.dpp._nv
    static readonly field_7256: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 28,
        field_7426: FullscreenVS,
        field_7427: SSAOFS
    };

    // 831 obf: d.dpp._ob
    static readonly field_7445: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 29,
        field_7426: FullscreenVS,
        field_7427: DepthOfFieldFS
    };

    // 831 obf: d.dpp._od
    static readonly field_7270: { id: number; field_7426: unknown; field_7427: unknown } = {
        id: 30,
        field_7426: FullscreenVS,
        field_7427: WobbleFS
    };

    // 831 obf: d.dpp._internal_of
    static _internal_of: () => number;

    // 831 obf: d.dpp._og
    static method_5458: (arg0: number) => unknown;
}
// 831 obf: d.dpp.c
let field_7960 = -1;
// 831 obf: d.dpp.b
const field_7961: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_7961[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_7960) {
            field_7960 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 831 obf: d.dpp._internal_of
ShaderType._internal_of = (): number => field_7960;

// 831 obf: d.dpp._og
ShaderType.method_5458 = (arg0: number) => field_7961[arg0];

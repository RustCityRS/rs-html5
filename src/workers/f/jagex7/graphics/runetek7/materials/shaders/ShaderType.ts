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

// 855 obf: f.dpp.g
const field_7886 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 855 obf: f.dpp.d
// 855 obf: f.dpp
export class ShaderType {
    private constructor() {}

    // 855 obf: f.dpp._lj
    static readonly MODEL_GEOMETRY: { id: number; field_7349: unknown; field_7350: unknown; effectList$1: unknown } = {
        id: 0,
        field_7349: ModelGeometryVS,
        field_7350: ModelGeometryFS,
        effectList$1: field_7886.derive([EffectType.field_7189, EffectType.field_7178])
    };

    // 855 obf: f.dpp._lr
    static readonly MODEL_BILLBOARD: { id: number; field_7349: unknown; field_7350: unknown; effectList$1: EffectList } = {
        id: 1,
        field_7349: ModelBillboardVS,
        field_7350: ModelBillboardFS,
        effectList$1: field_7886
    };

    // 855 obf: f.dpp._lt
    static readonly TERRAIN: { id: number; field_7349: unknown; field_7350: unknown; effectList$1: unknown } = {
        id: 2,
        field_7349: TerrainVS,
        field_7350: TerrainFS,
        effectList$1: field_7886.derive([EffectType.field_7189, EffectType.field_7179])
    };

    // 855 obf: f.dpp._lv
    static readonly WATER: { id: number; field_7349: unknown; field_7350: unknown; effectList$1: unknown } = {
        id: 3,
        field_7349: WaterVS,
        field_7350: WaterFS,
        effectList$1: field_7886.derive([EffectType.field_7179, EffectType.ENVIRONMENT_CUBE])
    };

    // 855 obf: f.dpp._lw
    static readonly field_7351: { id: number; field_7349: unknown; field_7350: unknown; effectList$1: EffectList } = {
        id: 4,
        field_7349: ParticleVS,
        field_7350: ParticleFS,
        effectList$1: field_7886
    };

    // 855 obf: f.dpp._ly
    static readonly field_7352: { id: number; field_7349: unknown; field_7350: unknown; effectList$1: unknown } = {
        id: 5,
        field_7349: GUIVS,
        field_7350: GUIFS,
        effectList$1: field_7886.derive([EffectType.field_7189])
    };

    // 855 obf: f.dpp._lz
    static readonly field_7353: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 6,
        field_7349: FullscreenVS,
        field_7350: TextureToQuadFS
    };

    // 855 obf: f.dpp._mb
    static readonly field_7354: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 7,
        field_7349: FullscreenVS,
        field_7350: CutoutBlurFS
    };

    // 855 obf: f.dpp._md
    static readonly field_7355: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 8,
        field_7349: FullscreenVS,
        field_7350: WeightedBlurFS
    };

    // 855 obf: f.dpp._mf
    static readonly field_7356: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 9,
        field_7349: FullscreenVS,
        field_7350: GaussianBlurFS
    };

    // 855 obf: f.dpp._mg
    static readonly field_7357: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 10,
        field_7349: FullscreenVS,
        field_7350: BrightPassFS
    };

    // 855 obf: f.dpp._mh
    static readonly field_7358: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 11,
        field_7349: FullscreenVS,
        field_7350: BloomCompositeFS
    };

    // 855 obf: f.dpp._mj
    static readonly field_7359: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 12,
        field_7349: FullscreenVS,
        field_7350: DownsampleFS
    };

    // 855 obf: f.dpp._ml
    static readonly SKYBOX: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 13,
        field_7349: SkyBoxVS,
        field_7350: SkyBoxFS
    };

    // 855 obf: f.dpp._mn
    static readonly LINE: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 14,
        field_7349: LineVS,
        field_7350: LineFS
    };

    // 855 obf: f.dpp._mp
    static readonly field_7360: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 15,
        field_7349: FullscreenVS,
        field_7350: GaussianBlurAlphaFS
    };

    // 855 obf: f.dpp._mt
    static readonly field_7361: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 16,
        field_7349: FullscreenVS,
        field_7350: SpriteOutlineFS
    };

    // 855 obf: f.dpp._mv
    static readonly field_7362: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 17,
        field_7349: TerrainVS,
        field_7350: TerrainSimpleFS
    };

    // 855 obf: f.dpp._mx
    static readonly FXAA: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 18,
        field_7349: FullscreenVS,
        field_7350: FXAAFS
    };

    // 855 obf: f.dpp._my
    static readonly field_7363: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 19,
        field_7349: FullscreenVS,
        field_7350: TemporalAntialiasingFS
    };

    // 855 obf: f.dpp._mz
    static readonly field_7364: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 20,
        field_7349: MapColourVS,
        field_7350: MapColourFS
    };

    // 855 obf: f.dpp._na
    static readonly field_7365: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 21,
        field_7349: MapTextureVS,
        field_7350: MapTextureFS
    };

    // 855 obf: f.dpp._nf
    static readonly field_7366: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 22,
        field_7349: FullscreenVS,
        field_7350: ShadowFilterFS
    };

    // 855 obf: f.dpp._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 23,
        field_7349: FullscreenVS,
        field_7350: ColourCorrection1FS
    };

    // 855 obf: f.dpp._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 24,
        field_7349: FullscreenVS,
        field_7350: ColourCorrection2FS
    };

    // 855 obf: f.dpp._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 25,
        field_7349: FullscreenVS,
        field_7350: ColourCorrection3FS
    };

    // 855 obf: f.dpp._nq
    static readonly LEVELS: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 26,
        field_7349: FullscreenVS,
        field_7350: LevelsFS
    };

    // 855 obf: f.dpp._nu
    static readonly field_7367: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 27,
        field_7349: FullscreenVS,
        field_7350: SSAOCompositeFS
    };

    // 855 obf: f.dpp._nv
    static readonly field_7181: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 28,
        field_7349: FullscreenVS,
        field_7350: SSAOFS
    };

    // 855 obf: f.dpp._internal_ob
    static readonly _internal_ob: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 29,
        field_7349: FullscreenVS,
        field_7350: DepthOfFieldFS
    };

    // 855 obf: f.dpp._internal_od
    static readonly _internal_od: { id: number; field_7349: unknown; field_7350: unknown } = {
        id: 30,
        field_7349: FullscreenVS,
        field_7350: WobbleFS
    };

    // 855 obf: f.dpp._of
    static method_5476: () => number;

    // 855 obf: f.dpp._og
    static method_5477: (arg0: number) => unknown;
}
// 855 obf: f.dpp.c
let field_7888 = -1;
// 855 obf: f.dpp.b
const field_7889: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_7889[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_7888) {
            field_7888 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 855 obf: f.dpp._of
ShaderType.method_5476 = (): number => field_7888;

// 855 obf: f.dpp._og
ShaderType.method_5477 = (arg0: number) => field_7889[arg0];

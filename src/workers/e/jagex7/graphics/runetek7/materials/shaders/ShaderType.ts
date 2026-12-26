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

// 780 obf: e.dpp.g
const field_7550 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 780 obf: e.dpp.d
// 780 obf: e.dpp
export class ShaderType {
    private constructor() {}

    // 780 obf: e.dpp._lj
    static readonly MODEL_GEOMETRY: { id: number; field_7015: unknown; field_7016: unknown; effectList$1: unknown } = {
        id: 0,
        field_7015: ModelGeometryVS,
        field_7016: ModelGeometryFS,
        effectList$1: field_7550.derive([EffectType.field_6855, EffectType.field_6844])
    };

    // 780 obf: e.dpp._lr
    static readonly MODEL_BILLBOARD: { id: number; field_7015: unknown; field_7016: unknown; effectList$1: EffectList } = {
        id: 1,
        field_7015: ModelBillboardVS,
        field_7016: ModelBillboardFS,
        effectList$1: field_7550
    };

    // 780 obf: e.dpp._lt
    static readonly TERRAIN: { id: number; field_7015: unknown; field_7016: unknown; effectList$1: unknown } = {
        id: 2,
        field_7015: TerrainVS,
        field_7016: TerrainFS,
        effectList$1: field_7550.derive([EffectType.field_6855, EffectType.field_6845])
    };

    // 780 obf: e.dpp._lv
    static readonly WATER: { id: number; field_7015: unknown; field_7016: unknown; effectList$1: unknown } = {
        id: 3,
        field_7015: WaterVS,
        field_7016: WaterFS,
        effectList$1: field_7550.derive([EffectType.field_6845, EffectType.ENVIRONMENT_CUBE])
    };

    // 780 obf: e.dpp._lw
    static readonly field_7017: { id: number; field_7015: unknown; field_7016: unknown; effectList$1: EffectList } = {
        id: 4,
        field_7015: ParticleVS,
        field_7016: ParticleFS,
        effectList$1: field_7550
    };

    // 780 obf: e.dpp._ly
    static readonly field_7018: { id: number; field_7015: unknown; field_7016: unknown; effectList$1: unknown } = {
        id: 5,
        field_7015: GUIVS,
        field_7016: GUIFS,
        effectList$1: field_7550.derive([EffectType.field_6855])
    };

    // 780 obf: e.dpp._lz
    static readonly field_7019: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 6,
        field_7015: FullscreenVS,
        field_7016: TextureToQuadFS
    };

    // 780 obf: e.dpp._mb
    static readonly field_7020: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 7,
        field_7015: FullscreenVS,
        field_7016: CutoutBlurFS
    };

    // 780 obf: e.dpp._md
    static readonly field_7021: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 8,
        field_7015: FullscreenVS,
        field_7016: WeightedBlurFS
    };

    // 780 obf: e.dpp._mf
    static readonly field_7022: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 9,
        field_7015: FullscreenVS,
        field_7016: GaussianBlurFS
    };

    // 780 obf: e.dpp._mg
    static readonly field_7023: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 10,
        field_7015: FullscreenVS,
        field_7016: BrightPassFS
    };

    // 780 obf: e.dpp._mh
    static readonly field_7024: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 11,
        field_7015: FullscreenVS,
        field_7016: BloomCompositeFS
    };

    // 780 obf: e.dpp._mj
    static readonly field_7025: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 12,
        field_7015: FullscreenVS,
        field_7016: DownsampleFS
    };

    // 780 obf: e.dpp._ml
    static readonly SKYBOX: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 13,
        field_7015: SkyBoxVS,
        field_7016: SkyBoxFS
    };

    // 780 obf: e.dpp._mn
    static readonly LINE: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 14,
        field_7015: LineVS,
        field_7016: LineFS
    };

    // 780 obf: e.dpp._mp
    static readonly field_7026: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 15,
        field_7015: FullscreenVS,
        field_7016: GaussianBlurAlphaFS
    };

    // 780 obf: e.dpp._mt
    static readonly field_7027: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 16,
        field_7015: FullscreenVS,
        field_7016: SpriteOutlineFS
    };

    // 780 obf: e.dpp._mv
    static readonly field_7028: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 17,
        field_7015: TerrainVS,
        field_7016: TerrainSimpleFS
    };

    // 780 obf: e.dpp._mx
    static readonly FXAA: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 18,
        field_7015: FullscreenVS,
        field_7016: FXAAFS
    };

    // 780 obf: e.dpp._my
    static readonly field_7029: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 19,
        field_7015: FullscreenVS,
        field_7016: TemporalAntialiasingFS
    };

    // 780 obf: e.dpp._internal_mz
    static readonly _internal_mz: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 20,
        field_7015: MapColourVS,
        field_7016: MapColourFS
    };

    // 780 obf: e.dpp._na
    static readonly field_7030: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 21,
        field_7015: MapTextureVS,
        field_7016: MapTextureFS
    };

    // 780 obf: e.dpp._nf
    static readonly field_7031: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 22,
        field_7015: FullscreenVS,
        field_7016: ShadowFilterFS
    };

    // 780 obf: e.dpp._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 23,
        field_7015: FullscreenVS,
        field_7016: ColourCorrection1FS
    };

    // 780 obf: e.dpp._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 24,
        field_7015: FullscreenVS,
        field_7016: ColourCorrection2FS
    };

    // 780 obf: e.dpp._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 25,
        field_7015: FullscreenVS,
        field_7016: ColourCorrection3FS
    };

    // 780 obf: e.dpp._nq
    static readonly LEVELS: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 26,
        field_7015: FullscreenVS,
        field_7016: LevelsFS
    };

    // 780 obf: e.dpp._nu
    static readonly field_7032: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 27,
        field_7015: FullscreenVS,
        field_7016: SSAOCompositeFS
    };

    // 780 obf: e.dpp._nv
    static readonly field_6847: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 28,
        field_7015: FullscreenVS,
        field_7016: SSAOFS
    };

    // 780 obf: e.dpp._ob
    static readonly field_7033: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 29,
        field_7015: FullscreenVS,
        field_7016: DepthOfFieldFS
    };

    // 780 obf: e.dpp._od
    static readonly field_6861: { id: number; field_7015: unknown; field_7016: unknown } = {
        id: 30,
        field_7015: FullscreenVS,
        field_7016: WobbleFS
    };

    // 780 obf: e.dpp._of
    static method_5215: () => number;

    // 780 obf: e.dpp._og
    static method_5216: (arg0: number) => unknown;
}
// 780 obf: e.dpp.c
let field_7552 = -1;
// 780 obf: e.dpp.b
const field_7553: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_7553[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_7552) {
            field_7552 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 780 obf: e.dpp._of
ShaderType.method_5215 = (): number => field_7552;

// 780 obf: e.dpp._og
ShaderType.method_5216 = (arg0: number) => field_7553[arg0];

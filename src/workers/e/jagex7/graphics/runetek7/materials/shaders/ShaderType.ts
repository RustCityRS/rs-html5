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

// 789 obf: e.dpp.g
const field_7687 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 789 obf: e.dpp.d
// 789 obf: e.dpp
export class ShaderType {
    private constructor() {}

    // 789 obf: e.dpp._lj
    static readonly MODEL_GEOMETRY: { id: number; field_7158: unknown; field_7159: unknown; effectList$1: unknown } = {
        id: 0,
        field_7158: ModelGeometryVS,
        field_7159: ModelGeometryFS,
        effectList$1: field_7687.derive([EffectType.field_6997, EffectType.field_6986])
    };

    // 789 obf: e.dpp._lr
    static readonly MODEL_BILLBOARD: { id: number; field_7158: unknown; field_7159: unknown; effectList$1: EffectList } = {
        id: 1,
        field_7158: ModelBillboardVS,
        field_7159: ModelBillboardFS,
        effectList$1: field_7687
    };

    // 789 obf: e.dpp._lt
    static readonly TERRAIN: { id: number; field_7158: unknown; field_7159: unknown; effectList$1: unknown } = {
        id: 2,
        field_7158: TerrainVS,
        field_7159: TerrainFS,
        effectList$1: field_7687.derive([EffectType.field_6997, EffectType.field_6987])
    };

    // 789 obf: e.dpp._lv
    static readonly WATER: { id: number; field_7158: unknown; field_7159: unknown; effectList$1: unknown } = {
        id: 3,
        field_7158: WaterVS,
        field_7159: WaterFS,
        effectList$1: field_7687.derive([EffectType.field_6987, EffectType.ENVIRONMENT_CUBE])
    };

    // 789 obf: e.dpp._lw
    static readonly field_7160: { id: number; field_7158: unknown; field_7159: unknown; effectList$1: EffectList } = {
        id: 4,
        field_7158: ParticleVS,
        field_7159: ParticleFS,
        effectList$1: field_7687
    };

    // 789 obf: e.dpp._ly
    static readonly field_7161: { id: number; field_7158: unknown; field_7159: unknown; effectList$1: unknown } = {
        id: 5,
        field_7158: GUIVS,
        field_7159: GUIFS,
        effectList$1: field_7687.derive([EffectType.field_6997])
    };

    // 789 obf: e.dpp._lz
    static readonly field_7162: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 6,
        field_7158: FullscreenVS,
        field_7159: TextureToQuadFS
    };

    // 789 obf: e.dpp._mb
    static readonly field_7163: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 7,
        field_7158: FullscreenVS,
        field_7159: CutoutBlurFS
    };

    // 789 obf: e.dpp._md
    static readonly field_7164: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 8,
        field_7158: FullscreenVS,
        field_7159: WeightedBlurFS
    };

    // 789 obf: e.dpp._mf
    static readonly field_7165: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 9,
        field_7158: FullscreenVS,
        field_7159: GaussianBlurFS
    };

    // 789 obf: e.dpp._mg
    static readonly field_7166: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 10,
        field_7158: FullscreenVS,
        field_7159: BrightPassFS
    };

    // 789 obf: e.dpp._mh
    static readonly field_7167: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 11,
        field_7158: FullscreenVS,
        field_7159: BloomCompositeFS
    };

    // 789 obf: e.dpp._mj
    static readonly field_7168: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 12,
        field_7158: FullscreenVS,
        field_7159: DownsampleFS
    };

    // 789 obf: e.dpp._ml
    static readonly SKYBOX: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 13,
        field_7158: SkyBoxVS,
        field_7159: SkyBoxFS
    };

    // 789 obf: e.dpp._mn
    static readonly LINE: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 14,
        field_7158: LineVS,
        field_7159: LineFS
    };

    // 789 obf: e.dpp._mp
    static readonly field_7169: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 15,
        field_7158: FullscreenVS,
        field_7159: GaussianBlurAlphaFS
    };

    // 789 obf: e.dpp._mt
    static readonly field_7170: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 16,
        field_7158: FullscreenVS,
        field_7159: SpriteOutlineFS
    };

    // 789 obf: e.dpp._mv
    static readonly field_7171: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 17,
        field_7158: TerrainVS,
        field_7159: TerrainSimpleFS
    };

    // 789 obf: e.dpp._mx
    static readonly FXAA: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 18,
        field_7158: FullscreenVS,
        field_7159: FXAAFS
    };

    // 789 obf: e.dpp._my
    static readonly field_7172: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 19,
        field_7158: FullscreenVS,
        field_7159: TemporalAntialiasingFS
    };

    // 789 obf: e.dpp._mz
    static readonly field_7173: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 20,
        field_7158: MapColourVS,
        field_7159: MapColourFS
    };

    // 789 obf: e.dpp._na
    static readonly field_7174: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 21,
        field_7158: MapTextureVS,
        field_7159: MapTextureFS
    };

    // 789 obf: e.dpp._nf
    static readonly field_7175: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 22,
        field_7158: FullscreenVS,
        field_7159: ShadowFilterFS
    };

    // 789 obf: e.dpp._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 23,
        field_7158: FullscreenVS,
        field_7159: ColourCorrection1FS
    };

    // 789 obf: e.dpp._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 24,
        field_7158: FullscreenVS,
        field_7159: ColourCorrection2FS
    };

    // 789 obf: e.dpp._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 25,
        field_7158: FullscreenVS,
        field_7159: ColourCorrection3FS
    };

    // 789 obf: e.dpp._nq
    static readonly LEVELS: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 26,
        field_7158: FullscreenVS,
        field_7159: LevelsFS
    };

    // 789 obf: e.dpp._nu
    static readonly field_7176: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 27,
        field_7158: FullscreenVS,
        field_7159: SSAOCompositeFS
    };

    // 789 obf: e.dpp._nv
    static readonly field_6989: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 28,
        field_7158: FullscreenVS,
        field_7159: SSAOFS
    };

    // 789 obf: e.dpp._ob
    static readonly field_7177: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 29,
        field_7158: FullscreenVS,
        field_7159: DepthOfFieldFS
    };

    // 789 obf: e.dpp._od
    static readonly field_7003: { id: number; field_7158: unknown; field_7159: unknown } = {
        id: 30,
        field_7158: FullscreenVS,
        field_7159: WobbleFS
    };

    // 789 obf: e.dpp._of
    static method_5328: () => number;

    // 789 obf: e.dpp._og
    static method_5329: (arg0: number) => unknown;
}
// 789 obf: e.dpp.c
let field_7689 = -1;
// 789 obf: e.dpp.b
const field_7690: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_7690[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_7689) {
            field_7689 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 789 obf: e.dpp._of
ShaderType.method_5328 = (): number => field_7689;

// 789 obf: e.dpp._og
ShaderType.method_5329 = (arg0: number) => field_7690[arg0];

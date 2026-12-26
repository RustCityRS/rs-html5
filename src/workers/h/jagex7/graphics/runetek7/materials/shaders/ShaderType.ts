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

// 855 obf: h.fpu.g
const field_9449 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 855 obf: h.fpu.d
// 855 obf: h.fpu
export class ShaderType {
    private constructor() {}

    // 855 obf: h.fpu._lj
    static readonly MODEL_GEOMETRY: { id: number; field_8783: unknown; field_8784: unknown; effectList$1: unknown } = {
        id: 0,
        field_8783: ModelGeometryVS,
        field_8784: ModelGeometryFS,
        effectList$1: field_9449.derive([EffectType.field_8656, EffectType.field_8645])
    };

    // 855 obf: h.fpu._lr
    static readonly MODEL_BILLBOARD: { id: number; field_8783: unknown; field_8784: unknown; effectList$1: EffectList } = {
        id: 1,
        field_8783: ModelBillboardVS,
        field_8784: ModelBillboardFS,
        effectList$1: field_9449
    };

    // 855 obf: h.fpu._lt
    static readonly TERRAIN: { id: number; field_8783: unknown; field_8784: unknown; effectList$1: unknown } = {
        id: 2,
        field_8783: TerrainVS,
        field_8784: TerrainFS,
        effectList$1: field_9449.derive([EffectType.field_8656, EffectType.field_8646])
    };

    // 855 obf: h.fpu._lv
    static readonly WATER: { id: number; field_8783: unknown; field_8784: unknown; effectList$1: unknown } = {
        id: 3,
        field_8783: WaterVS,
        field_8784: WaterFS,
        effectList$1: field_9449.derive([EffectType.field_8646, EffectType.ENVIRONMENT_CUBE])
    };

    // 855 obf: h.fpu._lw
    static readonly field_8819: { id: number; field_8783: unknown; field_8784: unknown; effectList$1: EffectList } = {
        id: 4,
        field_8783: ParticleVS,
        field_8784: ParticleFS,
        effectList$1: field_9449
    };

    // 855 obf: h.fpu._ly
    static readonly field_8689: { id: number; field_8783: unknown; field_8784: unknown; effectList$1: unknown } = {
        id: 5,
        field_8783: GUIVS,
        field_8784: GUIFS,
        effectList$1: field_9449.derive([EffectType.field_8656])
    };

    // 855 obf: h.fpu._lz
    static readonly field_8820: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 6,
        field_8783: FullscreenVS,
        field_8784: TextureToQuadFS
    };

    // 855 obf: h.fpu._mb
    static readonly field_8821: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 7,
        field_8783: FullscreenVS,
        field_8784: CutoutBlurFS
    };

    // 855 obf: h.fpu._md
    static readonly field_8822: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 8,
        field_8783: FullscreenVS,
        field_8784: WeightedBlurFS
    };

    // 855 obf: h.fpu._mf
    static readonly field_8823: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 9,
        field_8783: FullscreenVS,
        field_8784: GaussianBlurFS
    };

    // 855 obf: h.fpu._mg
    static readonly field_8824: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 10,
        field_8783: FullscreenVS,
        field_8784: BrightPassFS
    };

    // 855 obf: h.fpu._mh
    static readonly field_8825: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 11,
        field_8783: FullscreenVS,
        field_8784: BloomCompositeFS
    };

    // 855 obf: h.fpu._mj
    static readonly field_8826: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 12,
        field_8783: FullscreenVS,
        field_8784: DownsampleFS
    };

    // 855 obf: h.fpu._ml
    static readonly SKYBOX: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 13,
        field_8783: SkyBoxVS,
        field_8784: SkyBoxFS
    };

    // 855 obf: h.fpu._mn
    static readonly LINE: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 14,
        field_8783: LineVS,
        field_8784: LineFS
    };

    // 855 obf: h.fpu._mp
    static readonly field_8827: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 15,
        field_8783: FullscreenVS,
        field_8784: GaussianBlurAlphaFS
    };

    // 855 obf: h.fpu._mt
    static readonly field_8828: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 16,
        field_8783: FullscreenVS,
        field_8784: SpriteOutlineFS
    };

    // 855 obf: h.fpu._mv
    static readonly field_8829: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 17,
        field_8783: TerrainVS,
        field_8784: TerrainSimpleFS
    };

    // 855 obf: h.fpu._mx
    static readonly FXAA: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 18,
        field_8783: FullscreenVS,
        field_8784: FXAAFS
    };

    // 855 obf: h.fpu._my
    static readonly field_8720: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 19,
        field_8783: FullscreenVS,
        field_8784: TemporalAntialiasingFS
    };

    // 855 obf: h.fpu._mz
    static readonly field_8830: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 20,
        field_8783: MapColourVS,
        field_8784: MapColourFS
    };

    // 855 obf: h.fpu._na
    static readonly field_8831: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 21,
        field_8783: MapTextureVS,
        field_8784: MapTextureFS
    };

    // 855 obf: h.fpu._nf
    static readonly field_8832: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 22,
        field_8783: FullscreenVS,
        field_8784: ShadowFilterFS
    };

    // 855 obf: h.fpu._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 23,
        field_8783: FullscreenVS,
        field_8784: ColourCorrection1FS
    };

    // 855 obf: h.fpu._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 24,
        field_8783: FullscreenVS,
        field_8784: ColourCorrection2FS
    };

    // 855 obf: h.fpu._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 25,
        field_8783: FullscreenVS,
        field_8784: ColourCorrection3FS
    };

    // 855 obf: h.fpu._nq
    static readonly LEVELS: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 26,
        field_8783: FullscreenVS,
        field_8784: LevelsFS
    };

    // 855 obf: h.fpu._nu
    static readonly field_8833: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 27,
        field_8783: FullscreenVS,
        field_8784: SSAOCompositeFS
    };

    // 855 obf: h.fpu._nv
    static readonly field_8648: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 28,
        field_8783: FullscreenVS,
        field_8784: SSAOFS
    };

    // 855 obf: h.fpu._ob
    static readonly field_8721: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 29,
        field_8783: FullscreenVS,
        field_8784: DepthOfFieldFS
    };

    // 855 obf: h.fpu._od
    static readonly field_8662: { id: number; field_8783: unknown; field_8784: unknown } = {
        id: 30,
        field_8783: FullscreenVS,
        field_8784: WobbleFS
    };

    // 855 obf: h.fpu._of
    static method_6533: () => number;

    // 855 obf: h.fpu._og
    static method_6534: (arg0: number) => unknown;
}
// 855 obf: h.fpu.c
let field_9451 = -1;
// 855 obf: h.fpu.b
const field_9452: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_9452[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_9451) {
            field_9451 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 855 obf: h.fpu._of
ShaderType.method_6533 = (): number => field_9451;

// 855 obf: h.fpu._og
ShaderType.method_6534 = (arg0: number) => field_9452[arg0];

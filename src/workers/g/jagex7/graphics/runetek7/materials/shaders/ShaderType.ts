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

// 780 obf: g.fpu.g
const field_9107 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 780 obf: g.fpu.d
// 780 obf: g.fpu
export class ShaderType {
    private constructor() {}

    // 780 obf: g.fpu._lj
    static readonly MODEL_GEOMETRY: { id: number; field_8447: unknown; field_8448: unknown; effectList$1: unknown } = {
        id: 0,
        field_8447: ModelGeometryVS,
        field_8448: ModelGeometryFS,
        effectList$1: field_9107.derive([EffectType.field_8320, EffectType.field_8309])
    };

    // 780 obf: g.fpu._lr
    static readonly MODEL_BILLBOARD: { id: number; field_8447: unknown; field_8448: unknown; effectList$1: EffectList } = {
        id: 1,
        field_8447: ModelBillboardVS,
        field_8448: ModelBillboardFS,
        effectList$1: field_9107
    };

    // 780 obf: g.fpu._lt
    static readonly TERRAIN: { id: number; field_8447: unknown; field_8448: unknown; effectList$1: unknown } = {
        id: 2,
        field_8447: TerrainVS,
        field_8448: TerrainFS,
        effectList$1: field_9107.derive([EffectType.field_8320, EffectType.field_8310])
    };

    // 780 obf: g.fpu._lv
    static readonly WATER: { id: number; field_8447: unknown; field_8448: unknown; effectList$1: unknown } = {
        id: 3,
        field_8447: WaterVS,
        field_8448: WaterFS,
        effectList$1: field_9107.derive([EffectType.field_8310, EffectType.ENVIRONMENT_CUBE])
    };

    // 780 obf: g.fpu._lw
    static readonly field_8483: { id: number; field_8447: unknown; field_8448: unknown; effectList$1: EffectList } = {
        id: 4,
        field_8447: ParticleVS,
        field_8448: ParticleFS,
        effectList$1: field_9107
    };

    // 780 obf: g.fpu._ly
    static readonly field_8353: { id: number; field_8447: unknown; field_8448: unknown; effectList$1: unknown } = {
        id: 5,
        field_8447: GUIVS,
        field_8448: GUIFS,
        effectList$1: field_9107.derive([EffectType.field_8320])
    };

    // 780 obf: g.fpu._lz
    static readonly field_8484: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 6,
        field_8447: FullscreenVS,
        field_8448: TextureToQuadFS
    };

    // 780 obf: g.fpu._mb
    static readonly field_8485: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 7,
        field_8447: FullscreenVS,
        field_8448: CutoutBlurFS
    };

    // 780 obf: g.fpu._md
    static readonly field_8486: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 8,
        field_8447: FullscreenVS,
        field_8448: WeightedBlurFS
    };

    // 780 obf: g.fpu._mf
    static readonly field_8487: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 9,
        field_8447: FullscreenVS,
        field_8448: GaussianBlurFS
    };

    // 780 obf: g.fpu._mg
    static readonly field_8488: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 10,
        field_8447: FullscreenVS,
        field_8448: BrightPassFS
    };

    // 780 obf: g.fpu._mh
    static readonly field_8489: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 11,
        field_8447: FullscreenVS,
        field_8448: BloomCompositeFS
    };

    // 780 obf: g.fpu._mj
    static readonly field_8490: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 12,
        field_8447: FullscreenVS,
        field_8448: DownsampleFS
    };

    // 780 obf: g.fpu._ml
    static readonly SKYBOX: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 13,
        field_8447: SkyBoxVS,
        field_8448: SkyBoxFS
    };

    // 780 obf: g.fpu._mn
    static readonly LINE: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 14,
        field_8447: LineVS,
        field_8448: LineFS
    };

    // 780 obf: g.fpu._mp
    static readonly field_8491: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 15,
        field_8447: FullscreenVS,
        field_8448: GaussianBlurAlphaFS
    };

    // 780 obf: g.fpu._mt
    static readonly field_8492: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 16,
        field_8447: FullscreenVS,
        field_8448: SpriteOutlineFS
    };

    // 780 obf: g.fpu._mv
    static readonly field_8493: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 17,
        field_8447: TerrainVS,
        field_8448: TerrainSimpleFS
    };

    // 780 obf: g.fpu._mx
    static readonly FXAA: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 18,
        field_8447: FullscreenVS,
        field_8448: FXAAFS
    };

    // 780 obf: g.fpu._my
    static readonly field_8384: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 19,
        field_8447: FullscreenVS,
        field_8448: TemporalAntialiasingFS
    };

    // 780 obf: g.fpu._mz
    static readonly field_8494: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 20,
        field_8447: MapColourVS,
        field_8448: MapColourFS
    };

    // 780 obf: g.fpu._na
    static readonly field_8495: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 21,
        field_8447: MapTextureVS,
        field_8448: MapTextureFS
    };

    // 780 obf: g.fpu._nf
    static readonly field_8496: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 22,
        field_8447: FullscreenVS,
        field_8448: ShadowFilterFS
    };

    // 780 obf: g.fpu._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 23,
        field_8447: FullscreenVS,
        field_8448: ColourCorrection1FS
    };

    // 780 obf: g.fpu._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 24,
        field_8447: FullscreenVS,
        field_8448: ColourCorrection2FS
    };

    // 780 obf: g.fpu._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 25,
        field_8447: FullscreenVS,
        field_8448: ColourCorrection3FS
    };

    // 780 obf: g.fpu._nq
    static readonly LEVELS: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 26,
        field_8447: FullscreenVS,
        field_8448: LevelsFS
    };

    // 780 obf: g.fpu._nu
    static readonly field_8497: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 27,
        field_8447: FullscreenVS,
        field_8448: SSAOCompositeFS
    };

    // 780 obf: g.fpu._nv
    static readonly field_8312: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 28,
        field_8447: FullscreenVS,
        field_8448: SSAOFS
    };

    // 780 obf: g.fpu._ob
    static readonly field_8385: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 29,
        field_8447: FullscreenVS,
        field_8448: DepthOfFieldFS
    };

    // 780 obf: g.fpu._od
    static readonly field_8326: { id: number; field_8447: unknown; field_8448: unknown } = {
        id: 30,
        field_8447: FullscreenVS,
        field_8448: WobbleFS
    };

    // 780 obf: g.fpu._of
    static method_6278: () => number;

    // 780 obf: g.fpu._og
    static method_6279: (arg0: number) => unknown;
}
// 780 obf: g.fpu.c
let field_9109 = -1;
// 780 obf: g.fpu.b
const field_9110: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_9110[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_9109) {
            field_9109 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 780 obf: g.fpu._of
ShaderType.method_6278 = (): number => field_9109;

// 780 obf: g.fpu._og
ShaderType.method_6279 = (arg0: number) => field_9110[arg0];

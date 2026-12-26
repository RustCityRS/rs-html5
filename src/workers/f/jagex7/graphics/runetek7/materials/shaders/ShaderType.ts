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

// 831 obf: f.fpu.g
const field_9519 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 831 obf: f.fpu.d
// 831 obf: f.fpu
export class ShaderType {
    private constructor() {}

    // 831 obf: f.fpu._lj
    static readonly MODEL_GEOMETRY: { id: number; field_8853: unknown; field_8854: unknown; effectList$1: unknown } = {
        id: 0,
        field_8853: ModelGeometryVS,
        field_8854: ModelGeometryFS,
        effectList$1: field_9519.derive([EffectType.field_8728, EffectType.field_8717])
    };

    // 831 obf: f.fpu._lr
    static readonly MODEL_BILLBOARD: { id: number; field_8853: unknown; field_8854: unknown; effectList$1: EffectList } = {
        id: 1,
        field_8853: ModelBillboardVS,
        field_8854: ModelBillboardFS,
        effectList$1: field_9519
    };

    // 831 obf: f.fpu._lt
    static readonly TERRAIN: { id: number; field_8853: unknown; field_8854: unknown; effectList$1: unknown } = {
        id: 2,
        field_8853: TerrainVS,
        field_8854: TerrainFS,
        effectList$1: field_9519.derive([EffectType.field_8728, EffectType.field_8718])
    };

    // 831 obf: f.fpu._lv
    static readonly WATER: { id: number; field_8853: unknown; field_8854: unknown; effectList$1: unknown } = {
        id: 3,
        field_8853: WaterVS,
        field_8854: WaterFS,
        effectList$1: field_9519.derive([EffectType.field_8718, EffectType.ENVIRONMENT_CUBE])
    };

    // 831 obf: f.fpu._lw
    static readonly field_8889: { id: number; field_8853: unknown; field_8854: unknown; effectList$1: EffectList } = {
        id: 4,
        field_8853: ParticleVS,
        field_8854: ParticleFS,
        effectList$1: field_9519
    };

    // 831 obf: f.fpu._ly
    static readonly field_8761: { id: number; field_8853: unknown; field_8854: unknown; effectList$1: unknown } = {
        id: 5,
        field_8853: GUIVS,
        field_8854: GUIFS,
        effectList$1: field_9519.derive([EffectType.field_8728])
    };

    // 831 obf: f.fpu._lz
    static readonly field_8890: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 6,
        field_8853: FullscreenVS,
        field_8854: TextureToQuadFS
    };

    // 831 obf: f.fpu._mb
    static readonly field_8891: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 7,
        field_8853: FullscreenVS,
        field_8854: CutoutBlurFS
    };

    // 831 obf: f.fpu._md
    static readonly field_8892: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 8,
        field_8853: FullscreenVS,
        field_8854: WeightedBlurFS
    };

    // 831 obf: f.fpu._mf
    static readonly field_8893: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 9,
        field_8853: FullscreenVS,
        field_8854: GaussianBlurFS
    };

    // 831 obf: f.fpu._mg
    static readonly field_8894: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 10,
        field_8853: FullscreenVS,
        field_8854: BrightPassFS
    };

    // 831 obf: f.fpu._mh
    static readonly field_8895: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 11,
        field_8853: FullscreenVS,
        field_8854: BloomCompositeFS
    };

    // 831 obf: f.fpu._mj
    static readonly field_8896: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 12,
        field_8853: FullscreenVS,
        field_8854: DownsampleFS
    };

    // 831 obf: f.fpu._ml
    static readonly SKYBOX: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 13,
        field_8853: SkyBoxVS,
        field_8854: SkyBoxFS
    };

    // 831 obf: f.fpu._mn
    static readonly LINE: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 14,
        field_8853: LineVS,
        field_8854: LineFS
    };

    // 831 obf: f.fpu._mp
    static readonly field_8897: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 15,
        field_8853: FullscreenVS,
        field_8854: GaussianBlurAlphaFS
    };

    // 831 obf: f.fpu._mt
    static readonly field_8898: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 16,
        field_8853: FullscreenVS,
        field_8854: SpriteOutlineFS
    };

    // 831 obf: f.fpu._mv
    static readonly field_8899: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 17,
        field_8853: TerrainVS,
        field_8854: TerrainSimpleFS
    };

    // 831 obf: f.fpu._mx
    static readonly FXAA: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 18,
        field_8853: FullscreenVS,
        field_8854: FXAAFS
    };

    // 831 obf: f.fpu._my
    static readonly field_8790: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 19,
        field_8853: FullscreenVS,
        field_8854: TemporalAntialiasingFS
    };

    // 831 obf: f.fpu._mz
    static readonly field_8900: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 20,
        field_8853: MapColourVS,
        field_8854: MapColourFS
    };

    // 831 obf: f.fpu._na
    static readonly field_8901: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 21,
        field_8853: MapTextureVS,
        field_8854: MapTextureFS
    };

    // 831 obf: f.fpu._nf
    static readonly field_8902: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 22,
        field_8853: FullscreenVS,
        field_8854: ShadowFilterFS
    };

    // 831 obf: f.fpu._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 23,
        field_8853: FullscreenVS,
        field_8854: ColourCorrection1FS
    };

    // 831 obf: f.fpu._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 24,
        field_8853: FullscreenVS,
        field_8854: ColourCorrection2FS
    };

    // 831 obf: f.fpu._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 25,
        field_8853: FullscreenVS,
        field_8854: ColourCorrection3FS
    };

    // 831 obf: f.fpu._nq
    static readonly LEVELS: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 26,
        field_8853: FullscreenVS,
        field_8854: LevelsFS
    };

    // 831 obf: f.fpu._nu
    static readonly field_8903: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 27,
        field_8853: FullscreenVS,
        field_8854: SSAOCompositeFS
    };

    // 831 obf: f.fpu._nv
    static readonly field_8720: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 28,
        field_8853: FullscreenVS,
        field_8854: SSAOFS
    };

    // 831 obf: f.fpu._ob
    static readonly field_8791: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 29,
        field_8853: FullscreenVS,
        field_8854: DepthOfFieldFS
    };

    // 831 obf: f.fpu._od
    static readonly field_8734: { id: number; field_8853: unknown; field_8854: unknown } = {
        id: 30,
        field_8853: FullscreenVS,
        field_8854: WobbleFS
    };

    // 831 obf: f.fpu._of
    static method_6521: () => number;

    // 831 obf: f.fpu._og
    static method_6522: (arg0: number) => unknown;
}
// 831 obf: f.fpu.c
let field_9521 = -1;
// 831 obf: f.fpu.b
const field_9522: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_9522[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_9521) {
            field_9521 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 831 obf: f.fpu._of
ShaderType.method_6521 = (): number => field_9521;

// 831 obf: f.fpu._og
ShaderType.method_6522 = (arg0: number) => field_9522[arg0];

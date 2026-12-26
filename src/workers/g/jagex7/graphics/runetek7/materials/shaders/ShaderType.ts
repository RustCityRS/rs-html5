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

// 783 obf: g.fpu.g
const field_9136 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 783 obf: g.fpu.d
// 783 obf: g.fpu
export class ShaderType {
    private constructor() {}

    // 783 obf: g.fpu._lj
    static readonly MODEL_GEOMETRY: { id: number; field_8475: unknown; field_8476: unknown; effectList$1: unknown } = {
        id: 0,
        field_8475: ModelGeometryVS,
        field_8476: ModelGeometryFS,
        effectList$1: field_9136.derive([EffectType.field_8348, EffectType.field_8337])
    };

    // 783 obf: g.fpu._lr
    static readonly MODEL_BILLBOARD: { id: number; field_8475: unknown; field_8476: unknown; effectList$1: EffectList } = {
        id: 1,
        field_8475: ModelBillboardVS,
        field_8476: ModelBillboardFS,
        effectList$1: field_9136
    };

    // 783 obf: g.fpu._lt
    static readonly TERRAIN: { id: number; field_8475: unknown; field_8476: unknown; effectList$1: unknown } = {
        id: 2,
        field_8475: TerrainVS,
        field_8476: TerrainFS,
        effectList$1: field_9136.derive([EffectType.field_8348, EffectType.field_8338])
    };

    // 783 obf: g.fpu._lv
    static readonly WATER: { id: number; field_8475: unknown; field_8476: unknown; effectList$1: unknown } = {
        id: 3,
        field_8475: WaterVS,
        field_8476: WaterFS,
        effectList$1: field_9136.derive([EffectType.field_8338, EffectType.ENVIRONMENT_CUBE])
    };

    // 783 obf: g.fpu._lw
    static readonly field_8511: { id: number; field_8475: unknown; field_8476: unknown; effectList$1: EffectList } = {
        id: 4,
        field_8475: ParticleVS,
        field_8476: ParticleFS,
        effectList$1: field_9136
    };

    // 783 obf: g.fpu._ly
    static readonly field_8381: { id: number; field_8475: unknown; field_8476: unknown; effectList$1: unknown } = {
        id: 5,
        field_8475: GUIVS,
        field_8476: GUIFS,
        effectList$1: field_9136.derive([EffectType.field_8348])
    };

    // 783 obf: g.fpu._lz
    static readonly field_8512: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 6,
        field_8475: FullscreenVS,
        field_8476: TextureToQuadFS
    };

    // 783 obf: g.fpu._mb
    static readonly field_8513: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 7,
        field_8475: FullscreenVS,
        field_8476: CutoutBlurFS
    };

    // 783 obf: g.fpu._md
    static readonly field_8514: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 8,
        field_8475: FullscreenVS,
        field_8476: WeightedBlurFS
    };

    // 783 obf: g.fpu._mf
    static readonly field_8515: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 9,
        field_8475: FullscreenVS,
        field_8476: GaussianBlurFS
    };

    // 783 obf: g.fpu._mg
    static readonly field_8516: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 10,
        field_8475: FullscreenVS,
        field_8476: BrightPassFS
    };

    // 783 obf: g.fpu._mh
    static readonly field_8517: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 11,
        field_8475: FullscreenVS,
        field_8476: BloomCompositeFS
    };

    // 783 obf: g.fpu._mj
    static readonly field_8518: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 12,
        field_8475: FullscreenVS,
        field_8476: DownsampleFS
    };

    // 783 obf: g.fpu._ml
    static readonly SKYBOX: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 13,
        field_8475: SkyBoxVS,
        field_8476: SkyBoxFS
    };

    // 783 obf: g.fpu._mn
    static readonly LINE: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 14,
        field_8475: LineVS,
        field_8476: LineFS
    };

    // 783 obf: g.fpu._mp
    static readonly field_8519: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 15,
        field_8475: FullscreenVS,
        field_8476: GaussianBlurAlphaFS
    };

    // 783 obf: g.fpu._mt
    static readonly field_8520: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 16,
        field_8475: FullscreenVS,
        field_8476: SpriteOutlineFS
    };

    // 783 obf: g.fpu._mv
    static readonly field_8521: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 17,
        field_8475: TerrainVS,
        field_8476: TerrainSimpleFS
    };

    // 783 obf: g.fpu._mx
    static readonly FXAA: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 18,
        field_8475: FullscreenVS,
        field_8476: FXAAFS
    };

    // 783 obf: g.fpu._my
    static readonly field_8412: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 19,
        field_8475: FullscreenVS,
        field_8476: TemporalAntialiasingFS
    };

    // 783 obf: g.fpu._mz
    static readonly field_8522: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 20,
        field_8475: MapColourVS,
        field_8476: MapColourFS
    };

    // 783 obf: g.fpu._na
    static readonly field_8523: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 21,
        field_8475: MapTextureVS,
        field_8476: MapTextureFS
    };

    // 783 obf: g.fpu._nf
    static readonly field_8524: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 22,
        field_8475: FullscreenVS,
        field_8476: ShadowFilterFS
    };

    // 783 obf: g.fpu._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 23,
        field_8475: FullscreenVS,
        field_8476: ColourCorrection1FS
    };

    // 783 obf: g.fpu._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 24,
        field_8475: FullscreenVS,
        field_8476: ColourCorrection2FS
    };

    // 783 obf: g.fpu._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 25,
        field_8475: FullscreenVS,
        field_8476: ColourCorrection3FS
    };

    // 783 obf: g.fpu._nq
    static readonly LEVELS: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 26,
        field_8475: FullscreenVS,
        field_8476: LevelsFS
    };

    // 783 obf: g.fpu._nu
    static readonly field_8525: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 27,
        field_8475: FullscreenVS,
        field_8476: SSAOCompositeFS
    };

    // 783 obf: g.fpu._nv
    static readonly field_8340: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 28,
        field_8475: FullscreenVS,
        field_8476: SSAOFS
    };

    // 783 obf: g.fpu._ob
    static readonly field_8413: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 29,
        field_8475: FullscreenVS,
        field_8476: DepthOfFieldFS
    };

    // 783 obf: g.fpu._od
    static readonly field_8354: { id: number; field_8475: unknown; field_8476: unknown } = {
        id: 30,
        field_8475: FullscreenVS,
        field_8476: WobbleFS
    };

    // 783 obf: g.fpu._of
    static method_6305: () => number;

    // 783 obf: g.fpu._og
    static method_6306: (arg0: number) => unknown;
}
// 783 obf: g.fpu.c
let field_9138 = -1;
// 783 obf: g.fpu.b
const field_9139: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_9139[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_9138) {
            field_9138 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 783 obf: g.fpu._of
ShaderType.method_6305 = (): number => field_9138;

// 783 obf: g.fpu._og
ShaderType.method_6306 = (arg0: number) => field_9139[arg0];

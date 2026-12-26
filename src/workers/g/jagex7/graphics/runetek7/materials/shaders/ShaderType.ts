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

// 854 obf: g.fpu.g
const field_9455 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 854 obf: g.fpu.d
// 854 obf: g.fpu
export class ShaderType {
    private constructor() {}

    // 854 obf: g.fpu._lj
    static readonly MODEL_GEOMETRY: { id: number; field_8789: unknown; field_8790: unknown; effectList$1: unknown } = {
        id: 0,
        field_8789: ModelGeometryVS,
        field_8790: ModelGeometryFS,
        effectList$1: field_9455.derive([EffectType.field_8663, EffectType.field_8652])
    };

    // 854 obf: g.fpu._lr
    static readonly MODEL_BILLBOARD: { id: number; field_8789: unknown; field_8790: unknown; effectList$1: EffectList } = {
        id: 1,
        field_8789: ModelBillboardVS,
        field_8790: ModelBillboardFS,
        effectList$1: field_9455
    };

    // 854 obf: g.fpu._lt
    static readonly TERRAIN: { id: number; field_8789: unknown; field_8790: unknown; effectList$1: unknown } = {
        id: 2,
        field_8789: TerrainVS,
        field_8790: TerrainFS,
        effectList$1: field_9455.derive([EffectType.field_8663, EffectType.field_8653])
    };

    // 854 obf: g.fpu._lv
    static readonly WATER: { id: number; field_8789: unknown; field_8790: unknown; effectList$1: unknown } = {
        id: 3,
        field_8789: WaterVS,
        field_8790: WaterFS,
        effectList$1: field_9455.derive([EffectType.field_8653, EffectType.ENVIRONMENT_CUBE])
    };

    // 854 obf: g.fpu._lw
    static readonly field_8825: { id: number; field_8789: unknown; field_8790: unknown; effectList$1: EffectList } = {
        id: 4,
        field_8789: ParticleVS,
        field_8790: ParticleFS,
        effectList$1: field_9455
    };

    // 854 obf: g.fpu._ly
    static readonly field_8695: { id: number; field_8789: unknown; field_8790: unknown; effectList$1: unknown } = {
        id: 5,
        field_8789: GUIVS,
        field_8790: GUIFS,
        effectList$1: field_9455.derive([EffectType.field_8663])
    };

    // 854 obf: g.fpu._lz
    static readonly field_8826: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 6,
        field_8789: FullscreenVS,
        field_8790: TextureToQuadFS
    };

    // 854 obf: g.fpu._mb
    static readonly field_8827: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 7,
        field_8789: FullscreenVS,
        field_8790: CutoutBlurFS
    };

    // 854 obf: g.fpu._md
    static readonly field_8828: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 8,
        field_8789: FullscreenVS,
        field_8790: WeightedBlurFS
    };

    // 854 obf: g.fpu._mf
    static readonly field_8829: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 9,
        field_8789: FullscreenVS,
        field_8790: GaussianBlurFS
    };

    // 854 obf: g.fpu._mg
    static readonly field_8830: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 10,
        field_8789: FullscreenVS,
        field_8790: BrightPassFS
    };

    // 854 obf: g.fpu._mh
    static readonly field_8831: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 11,
        field_8789: FullscreenVS,
        field_8790: BloomCompositeFS
    };

    // 854 obf: g.fpu._mj
    static readonly field_8832: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 12,
        field_8789: FullscreenVS,
        field_8790: DownsampleFS
    };

    // 854 obf: g.fpu._ml
    static readonly SKYBOX: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 13,
        field_8789: SkyBoxVS,
        field_8790: SkyBoxFS
    };

    // 854 obf: g.fpu._mn
    static readonly LINE: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 14,
        field_8789: LineVS,
        field_8790: LineFS
    };

    // 854 obf: g.fpu._mp
    static readonly field_8833: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 15,
        field_8789: FullscreenVS,
        field_8790: GaussianBlurAlphaFS
    };

    // 854 obf: g.fpu._mt
    static readonly field_8834: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 16,
        field_8789: FullscreenVS,
        field_8790: SpriteOutlineFS
    };

    // 854 obf: g.fpu._mv
    static readonly field_8835: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 17,
        field_8789: TerrainVS,
        field_8790: TerrainSimpleFS
    };

    // 854 obf: g.fpu._mx
    static readonly FXAA: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 18,
        field_8789: FullscreenVS,
        field_8790: FXAAFS
    };

    // 854 obf: g.fpu._my
    static readonly field_8726: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 19,
        field_8789: FullscreenVS,
        field_8790: TemporalAntialiasingFS
    };

    // 854 obf: g.fpu._mz
    static readonly field_8836: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 20,
        field_8789: MapColourVS,
        field_8790: MapColourFS
    };

    // 854 obf: g.fpu._na
    static readonly field_8837: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 21,
        field_8789: MapTextureVS,
        field_8790: MapTextureFS
    };

    // 854 obf: g.fpu._nf
    static readonly field_8838: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 22,
        field_8789: FullscreenVS,
        field_8790: ShadowFilterFS
    };

    // 854 obf: g.fpu._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 23,
        field_8789: FullscreenVS,
        field_8790: ColourCorrection1FS
    };

    // 854 obf: g.fpu._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 24,
        field_8789: FullscreenVS,
        field_8790: ColourCorrection2FS
    };

    // 854 obf: g.fpu._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 25,
        field_8789: FullscreenVS,
        field_8790: ColourCorrection3FS
    };

    // 854 obf: g.fpu._nq
    static readonly LEVELS: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 26,
        field_8789: FullscreenVS,
        field_8790: LevelsFS
    };

    // 854 obf: g.fpu._nu
    static readonly field_8839: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 27,
        field_8789: FullscreenVS,
        field_8790: SSAOCompositeFS
    };

    // 854 obf: g.fpu._nv
    static readonly field_8655: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 28,
        field_8789: FullscreenVS,
        field_8790: SSAOFS
    };

    // 854 obf: g.fpu._ob
    static readonly field_8727: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 29,
        field_8789: FullscreenVS,
        field_8790: DepthOfFieldFS
    };

    // 854 obf: g.fpu._od
    static readonly field_8669: { id: number; field_8789: unknown; field_8790: unknown } = {
        id: 30,
        field_8789: FullscreenVS,
        field_8790: WobbleFS
    };

    // 854 obf: g.fpu._of
    static method_6528: () => number;

    // 854 obf: g.fpu._og
    static method_6529: (arg0: number) => unknown;
}
// 854 obf: g.fpu.c
let field_9457 = -1;
// 854 obf: g.fpu.b
const field_9458: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_9458[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_9457) {
            field_9457 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 854 obf: g.fpu._of
ShaderType.method_6528 = (): number => field_9457;

// 854 obf: g.fpu._og
ShaderType.method_6529 = (arg0: number) => field_9458[arg0];

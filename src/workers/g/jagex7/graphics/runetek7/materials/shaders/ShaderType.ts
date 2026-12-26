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

// 858 obf: g.fpu.g
const field_7733 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 858 obf: g.fpu.d
// 858 obf: g.fpu
export class ShaderType {
    private constructor() {}

    // 858 obf: g.fpu._lj
    static readonly MODEL_GEOMETRY: { id: number; field_7067: unknown; field_7068: unknown; effectList$1: unknown } = {
        id: 0,
        field_7067: ModelGeometryVS,
        field_7068: ModelGeometryFS,
        effectList$1: field_7733.derive([EffectType.field_6940, EffectType.field_6929])
    };

    // 858 obf: g.fpu._lr
    static readonly MODEL_BILLBOARD: { id: number; field_7067: unknown; field_7068: unknown; effectList$1: EffectList } = {
        id: 1,
        field_7067: ModelBillboardVS,
        field_7068: ModelBillboardFS,
        effectList$1: field_7733
    };

    // 858 obf: g.fpu._lt
    static readonly TERRAIN: { id: number; field_7067: unknown; field_7068: unknown; effectList$1: unknown } = {
        id: 2,
        field_7067: TerrainVS,
        field_7068: TerrainFS,
        effectList$1: field_7733.derive([EffectType.field_6940, EffectType.field_6930])
    };

    // 858 obf: g.fpu._lv
    static readonly WATER: { id: number; field_7067: unknown; field_7068: unknown; effectList$1: unknown } = {
        id: 3,
        field_7067: WaterVS,
        field_7068: WaterFS,
        effectList$1: field_7733.derive([EffectType.field_6930, EffectType.ENVIRONMENT_CUBE])
    };

    // 858 obf: g.fpu._lw
    static readonly field_7103: { id: number; field_7067: unknown; field_7068: unknown; effectList$1: EffectList } = {
        id: 4,
        field_7067: ParticleVS,
        field_7068: ParticleFS,
        effectList$1: field_7733
    };

    // 858 obf: g.fpu._ly
    static readonly field_6973: { id: number; field_7067: unknown; field_7068: unknown; effectList$1: unknown } = {
        id: 5,
        field_7067: GUIVS,
        field_7068: GUIFS,
        effectList$1: field_7733.derive([EffectType.field_6940])
    };

    // 858 obf: g.fpu._lz
    static readonly field_7104: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 6,
        field_7067: FullscreenVS,
        field_7068: TextureToQuadFS
    };

    // 858 obf: g.fpu._mb
    static readonly field_7105: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 7,
        field_7067: FullscreenVS,
        field_7068: CutoutBlurFS
    };

    // 858 obf: g.fpu._md
    static readonly field_7106: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 8,
        field_7067: FullscreenVS,
        field_7068: WeightedBlurFS
    };

    // 858 obf: g.fpu._mf
    static readonly field_7107: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 9,
        field_7067: FullscreenVS,
        field_7068: GaussianBlurFS
    };

    // 858 obf: g.fpu._mg
    static readonly field_7108: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 10,
        field_7067: FullscreenVS,
        field_7068: BrightPassFS
    };

    // 858 obf: g.fpu._mh
    static readonly field_7109: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 11,
        field_7067: FullscreenVS,
        field_7068: BloomCompositeFS
    };

    // 858 obf: g.fpu._mj
    static readonly field_7110: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 12,
        field_7067: FullscreenVS,
        field_7068: DownsampleFS
    };

    // 858 obf: g.fpu._ml
    static readonly SKYBOX: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 13,
        field_7067: SkyBoxVS,
        field_7068: SkyBoxFS
    };

    // 858 obf: g.fpu._mn
    static readonly LINE: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 14,
        field_7067: LineVS,
        field_7068: LineFS
    };

    // 858 obf: g.fpu._mp
    static readonly field_7111: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 15,
        field_7067: FullscreenVS,
        field_7068: GaussianBlurAlphaFS
    };

    // 858 obf: g.fpu._mt
    static readonly field_7112: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 16,
        field_7067: FullscreenVS,
        field_7068: SpriteOutlineFS
    };

    // 858 obf: g.fpu._mv
    static readonly field_7113: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 17,
        field_7067: TerrainVS,
        field_7068: TerrainSimpleFS
    };

    // 858 obf: g.fpu._mx
    static readonly FXAA: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 18,
        field_7067: FullscreenVS,
        field_7068: FXAAFS
    };

    // 858 obf: g.fpu._my
    static readonly field_7004: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 19,
        field_7067: FullscreenVS,
        field_7068: TemporalAntialiasingFS
    };

    // 858 obf: g.fpu._mz
    static readonly field_7114: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 20,
        field_7067: MapColourVS,
        field_7068: MapColourFS
    };

    // 858 obf: g.fpu._na
    static readonly field_7115: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 21,
        field_7067: MapTextureVS,
        field_7068: MapTextureFS
    };

    // 858 obf: g.fpu._nf
    static readonly field_7116: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 22,
        field_7067: FullscreenVS,
        field_7068: ShadowFilterFS
    };

    // 858 obf: g.fpu._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 23,
        field_7067: FullscreenVS,
        field_7068: ColourCorrection1FS
    };

    // 858 obf: g.fpu._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 24,
        field_7067: FullscreenVS,
        field_7068: ColourCorrection2FS
    };

    // 858 obf: g.fpu._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 25,
        field_7067: FullscreenVS,
        field_7068: ColourCorrection3FS
    };

    // 858 obf: g.fpu._nq
    static readonly LEVELS: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 26,
        field_7067: FullscreenVS,
        field_7068: LevelsFS
    };

    // 858 obf: g.fpu._nu
    static readonly field_7117: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 27,
        field_7067: FullscreenVS,
        field_7068: SSAOCompositeFS
    };

    // 858 obf: g.fpu._nv
    static readonly field_6932: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 28,
        field_7067: FullscreenVS,
        field_7068: SSAOFS
    };

    // 858 obf: g.fpu._ob
    static readonly field_7005: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 29,
        field_7067: FullscreenVS,
        field_7068: DepthOfFieldFS
    };

    // 858 obf: g.fpu._od
    static readonly field_6946: { id: number; field_7067: unknown; field_7068: unknown } = {
        id: 30,
        field_7067: FullscreenVS,
        field_7068: WobbleFS
    };

    // 858 obf: g.fpu._of
    static method_5345: () => number;

    // 858 obf: g.fpu._og
    static method_5346: (arg0: number) => unknown;
}
// 858 obf: g.fpu.c
let field_7735 = -1;
// 858 obf: g.fpu.b
const field_7736: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_7736[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_7735) {
            field_7735 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 858 obf: g.fpu._of
ShaderType.method_5345 = (): number => field_7735;

// 858 obf: g.fpu._og
ShaderType.method_5346 = (arg0: number) => field_7736[arg0];

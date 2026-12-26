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

// 858 obf: f.dpp.g
const field_6170 = new EffectList([
    EffectType.TEXTURE_ATLAS,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 858 obf: f.dpp.d
// 858 obf: f.dpp
export class ShaderType {
    private constructor() {}

    // 858 obf: f.dpp._lj
    static readonly MODEL_GEOMETRY: { id: number; field_5630: unknown; field_5631: unknown; effectList$1: unknown } = {
        id: 0,
        field_5630: ModelGeometryVS,
        field_5631: ModelGeometryFS,
        effectList$1: field_6170.derive([EffectType.field_5468, EffectType.field_5457])
    };

    // 858 obf: f.dpp._lr
    static readonly MODEL_BILLBOARD: { id: number; field_5630: unknown; field_5631: unknown; effectList$1: EffectList } = {
        id: 1,
        field_5630: ModelBillboardVS,
        field_5631: ModelBillboardFS,
        effectList$1: field_6170
    };

    // 858 obf: f.dpp._lt
    static readonly TERRAIN: { id: number; field_5630: unknown; field_5631: unknown; effectList$1: unknown } = {
        id: 2,
        field_5630: TerrainVS,
        field_5631: TerrainFS,
        effectList$1: field_6170.derive([EffectType.field_5468, EffectType.field_5458])
    };

    // 858 obf: f.dpp._lv
    static readonly WATER: { id: number; field_5630: unknown; field_5631: unknown; effectList$1: unknown } = {
        id: 3,
        field_5630: WaterVS,
        field_5631: WaterFS,
        effectList$1: field_6170.derive([EffectType.field_5458, EffectType.ENVIRONMENT_CUBE])
    };

    // 858 obf: f.dpp._lw
    static readonly field_5632: { id: number; field_5630: unknown; field_5631: unknown; effectList$1: EffectList } = {
        id: 4,
        field_5630: ParticleVS,
        field_5631: ParticleFS,
        effectList$1: field_6170
    };

    // 858 obf: f.dpp._ly
    static readonly field_5633: { id: number; field_5630: unknown; field_5631: unknown; effectList$1: unknown } = {
        id: 5,
        field_5630: GUIVS,
        field_5631: GUIFS,
        effectList$1: field_6170.derive([EffectType.field_5468])
    };

    // 858 obf: f.dpp._lz
    static readonly field_5634: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 6,
        field_5630: FullscreenVS,
        field_5631: TextureToQuadFS
    };

    // 858 obf: f.dpp._mb
    static readonly field_5635: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 7,
        field_5630: FullscreenVS,
        field_5631: CutoutBlurFS
    };

    // 858 obf: f.dpp._md
    static readonly field_5636: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 8,
        field_5630: FullscreenVS,
        field_5631: WeightedBlurFS
    };

    // 858 obf: f.dpp._mf
    static readonly field_5637: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 9,
        field_5630: FullscreenVS,
        field_5631: GaussianBlurFS
    };

    // 858 obf: f.dpp._mg
    static readonly field_5638: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 10,
        field_5630: FullscreenVS,
        field_5631: BrightPassFS
    };

    // 858 obf: f.dpp._mh
    static readonly field_5639: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 11,
        field_5630: FullscreenVS,
        field_5631: BloomCompositeFS
    };

    // 858 obf: f.dpp._mj
    static readonly field_5640: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 12,
        field_5630: FullscreenVS,
        field_5631: DownsampleFS
    };

    // 858 obf: f.dpp._ml
    static readonly SKYBOX: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 13,
        field_5630: SkyBoxVS,
        field_5631: SkyBoxFS
    };

    // 858 obf: f.dpp._mn
    static readonly LINE: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 14,
        field_5630: LineVS,
        field_5631: LineFS
    };

    // 858 obf: f.dpp._mp
    static readonly field_5641: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 15,
        field_5630: FullscreenVS,
        field_5631: GaussianBlurAlphaFS
    };

    // 858 obf: f.dpp._mt
    static readonly field_5642: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 16,
        field_5630: FullscreenVS,
        field_5631: SpriteOutlineFS
    };

    // 858 obf: f.dpp._mv
    static readonly field_5643: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 17,
        field_5630: TerrainVS,
        field_5631: TerrainSimpleFS
    };

    // 858 obf: f.dpp._mx
    static readonly FXAA: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 18,
        field_5630: FullscreenVS,
        field_5631: FXAAFS
    };

    // 858 obf: f.dpp._my
    static readonly field_5644: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 19,
        field_5630: FullscreenVS,
        field_5631: TemporalAntialiasingFS
    };

    // 858 obf: f.dpp._mz
    static readonly field_5645: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 20,
        field_5630: MapColourVS,
        field_5631: MapColourFS
    };

    // 858 obf: f.dpp._na
    static readonly field_5646: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 21,
        field_5630: MapTextureVS,
        field_5631: MapTextureFS
    };

    // 858 obf: f.dpp._nf
    static readonly field_5647: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 22,
        field_5630: FullscreenVS,
        field_5631: ShadowFilterFS
    };

    // 858 obf: f.dpp._nh
    static readonly COLOUR_REMAPS_1: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 23,
        field_5630: FullscreenVS,
        field_5631: ColourCorrection1FS
    };

    // 858 obf: f.dpp._ni
    static readonly COLOUR_REMAPS_2: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 24,
        field_5630: FullscreenVS,
        field_5631: ColourCorrection2FS
    };

    // 858 obf: f.dpp._nk
    static readonly COLOUR_REMAPS_3: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 25,
        field_5630: FullscreenVS,
        field_5631: ColourCorrection3FS
    };

    // 858 obf: f.dpp._nq
    static readonly LEVELS: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 26,
        field_5630: FullscreenVS,
        field_5631: LevelsFS
    };

    // 858 obf: f.dpp._nu
    static readonly field_5648: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 27,
        field_5630: FullscreenVS,
        field_5631: SSAOCompositeFS
    };

    // 858 obf: f.dpp._nv
    static readonly field_5460: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 28,
        field_5630: FullscreenVS,
        field_5631: SSAOFS
    };

    // 858 obf: f.dpp._ob
    static readonly field_5649: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 29,
        field_5630: FullscreenVS,
        field_5631: DepthOfFieldFS
    };

    // 858 obf: f.dpp._od
    static readonly field_5474: { id: number; field_5630: unknown; field_5631: unknown } = {
        id: 30,
        field_5630: FullscreenVS,
        field_5631: WobbleFS
    };

    // 858 obf: f.dpp._of
    static method_4275: () => number;

    // 858 obf: f.dpp._og
    static method_4276: (arg0: number) => unknown;
}
// 858 obf: f.dpp.c
let field_6172 = -1;
// 858 obf: f.dpp.b
const field_6173: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_6173[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_6172) {
            field_6172 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 858 obf: f.dpp._of
ShaderType.method_4275 = (): number => field_6172;

// 858 obf: f.dpp._og
ShaderType.method_4276 = (arg0: number) => field_6173[arg0];

// 858 f.dpp, g.fpu, bootstrap.bnr (module 63)
import type { ShaderDefinition } from './ShaderManager';
import { EffectList } from '../../effects/EffectList';
import { EffectType } from '../../effects/EffectType';
import { ModelGeometryVS } from './basic/model/geometry/ModelGeometryVS';
import { ModelGeometryFS } from './basic/model/geometry/ModelGeometryFS';
import { ModelBillboardVS } from './basic/model/billboard/ModelBillboardVS';
import { ModelBillboardFS } from './basic/model/billboard/ModelBillboardFS';
import { TerrainVS } from './basic/terrain/TerrainVS';
import { TerrainFS } from './basic/terrain/TerrainFS';
import { WaterVS } from './basic/water/WaterVS';
import { WaterFS } from './basic/water/WaterFS';
import { ParticleVS } from './basic/particles/ParticleVS';
import { ParticleFS } from './basic/particles/ParticleFS';
import { GUIVS } from './basic/gui/GUIVS';
import { GUIFS } from './basic/gui/GUIFS';
import { FullscreenVS } from '../../../postprocess/shaders/FullscreenVS';
import { TextureToQuadFS } from './basic/texturetoquad/TextureToQuadFS';
import { CutoutBlurFS } from '../../../postprocess/shaders/CutoutBlurFS';
import { WeightedBlurFS } from '../../../postprocess/shaders/WeightedBlurFS';
import { GaussianBlurFS } from '../../../postprocess/shaders/GaussianBlurFS';
import { BrightPassFS } from '../../../postprocess/shaders/BrightPassFS';
import { BloomCompositeFS } from '../../../postprocess/shaders/BloomCompositeFS';
import { DownsampleFS } from '../../../postprocess/shaders/DownsampleFS';
import { SkyBoxVS } from './effects/skybox/SkyBoxVS';
import { SkyBoxFS } from './effects/skybox/SkyBoxFS';
import { LineVS } from './basic/gui/LineVS';
import { LineFS } from './basic/gui/LineFS';
import { GaussianBlurAlphaFS } from '../../../postprocess/shaders/GaussianBlurAlphaFS';
import { SpriteOutlineFS } from '../../../postprocess/shaders/SpriteOutlineFS';
import { TerrainSimpleFS } from './basic/terrain/TerrainSimpleFS';
import { FXAAFS } from '../../../postprocess/shaders/FXAAFS';
import { TemporalAntialiasingFS } from '../../../postprocess/shaders/TemporalAntialiasingFS';
import { MapColourVS } from './basic/map/MapColourVS';
import { MapColourFS } from './basic/map/MapColourFS';
import { MapTextureVS } from './basic/map/MapTextureVS';
import { MapTextureFS } from './basic/map/MapTextureFS';
import { ShadowFilterFS } from './effects/shadows/ShadowFilterFS';
import { ColourCorrection1FS } from '../../../postprocess/shaders/ColourCorrection1FS';
import { ColourCorrection2FS } from '../../../postprocess/shaders/ColourCorrection2FS';
import { ColourCorrection3FS } from '../../../postprocess/shaders/ColourCorrection3FS';
import { LevelsFS } from '../../../postprocess/shaders/LevelsFS';
import { SSAOCompositeFS } from './effects/ssao/SSAOCompositeFS';
import { SSAOFS } from './effects/ssao/SSAOFS';
import { DepthOfFieldFS } from '../../../postprocess/shaders/DepthOfFieldFS';
import { WobbleFS } from '../../../postprocess/shaders/WobbleFS';

const atlasEffectList = new EffectList([EffectType.TEXTURE_ATLAS]);
const ShaderTypeEntries = {
    MODEL_GEOMETRY: {
        id: 0,
        vertexShader: ModelGeometryVS,
        fragmentShader: ModelGeometryFS,
        effectList$1: atlasEffectList.derive([EffectType.member109, EffectType.member88])
    },
    MODEL_BILLBOARD: {
        id: 1,
        vertexShader: ModelBillboardVS,
        fragmentShader: ModelBillboardFS,
        effectList$1: atlasEffectList
    },
    TERRAIN: {
        id: 2,
        vertexShader: TerrainVS,
        fragmentShader: TerrainFS,
        effectList$1: atlasEffectList.derive([EffectType.member109, EffectType.member89])
    },
    WATER: {
        id: 3,
        vertexShader: WaterVS,
        fragmentShader: WaterFS,
        effectList$1: atlasEffectList.derive([EffectType.member89, EffectType.ENVIRONMENT_CUBE])
    },
    member392: {
        id: 4,
        vertexShader: ParticleVS,
        fragmentShader: ParticleFS,
        effectList$1: atlasEffectList
    },
    member393: {
        id: 5,
        vertexShader: GUIVS,
        fragmentShader: GUIFS,
        effectList$1: atlasEffectList.derive([EffectType.member109])
    },
    member394: {
        id: 6,
        vertexShader: FullscreenVS,
        fragmentShader: TextureToQuadFS
    },
    member395: {
        id: 7,
        vertexShader: FullscreenVS,
        fragmentShader: CutoutBlurFS
    },
    member396: {
        id: 8,
        vertexShader: FullscreenVS,
        fragmentShader: WeightedBlurFS
    },
    member397: {
        id: 9,
        vertexShader: FullscreenVS,
        fragmentShader: GaussianBlurFS
    },
    member398: {
        id: 10,
        vertexShader: FullscreenVS,
        fragmentShader: BrightPassFS
    },
    member399: {
        id: 11,
        vertexShader: FullscreenVS,
        fragmentShader: BloomCompositeFS
    },
    member400: {
        id: 12,
        vertexShader: FullscreenVS,
        fragmentShader: DownsampleFS
    },
    SKYBOX: {
        id: 13,
        vertexShader: SkyBoxVS,
        fragmentShader: SkyBoxFS
    },
    LINE: {
        id: 14,
        vertexShader: LineVS,
        fragmentShader: LineFS
    },
    member403: {
        id: 15,
        vertexShader: FullscreenVS,
        fragmentShader: GaussianBlurAlphaFS
    },
    member404: {
        id: 16,
        vertexShader: FullscreenVS,
        fragmentShader: SpriteOutlineFS
    },
    member405: {
        id: 17,
        vertexShader: TerrainVS,
        fragmentShader: TerrainSimpleFS
    },
    FXAA: {
        id: 18,
        vertexShader: FullscreenVS,
        fragmentShader: FXAAFS
    },
    member407: {
        id: 19,
        vertexShader: FullscreenVS,
        fragmentShader: TemporalAntialiasingFS
    },
    member408: {
        id: 20,
        vertexShader: MapColourVS,
        fragmentShader: MapColourFS
    },
    member409: {
        id: 21,
        vertexShader: MapTextureVS,
        fragmentShader: MapTextureFS
    },
    member410: {
        id: 22,
        vertexShader: FullscreenVS,
        fragmentShader: ShadowFilterFS
    },
    COLOUR_REMAPS_1: {
        id: 23,
        vertexShader: FullscreenVS,
        fragmentShader: ColourCorrection1FS
    },
    COLOUR_REMAPS_2: {
        id: 24,
        vertexShader: FullscreenVS,
        fragmentShader: ColourCorrection2FS
    },
    COLOUR_REMAPS_3: {
        id: 25,
        vertexShader: FullscreenVS,
        fragmentShader: ColourCorrection3FS
    },
    LEVELS: {
        id: 26,
        vertexShader: FullscreenVS,
        fragmentShader: LevelsFS
    },
    member415: {
        id: 27,
        vertexShader: FullscreenVS,
        fragmentShader: SSAOCompositeFS
    },
    member96: {
        id: 28,
        vertexShader: FullscreenVS,
        fragmentShader: SSAOFS
    },
    member416: {
        id: 29,
        vertexShader: FullscreenVS,
        fragmentShader: DepthOfFieldFS
    },
    member117: {
        id: 30,
        vertexShader: FullscreenVS,
        fragmentShader: WobbleFS
    }
};

let maxShaderId = -1;
const definitionsById: Record<number, ShaderDefinition> = {};
for (const definition of Object.values(ShaderTypeEntries)) {
    if (definition !== undefined && definition.id !== undefined) {
        definitionsById[definition.id] = definition;
        if (definition.id > maxShaderId) {
            maxShaderId = definition.id;
        }
    }
}

export const ShaderType = {
    ...ShaderTypeEntries,
    member417(): number {
        return maxShaderId;
    },
    getById(id: number): ShaderDefinition | undefined {
        return definitionsById[id];
    }
};

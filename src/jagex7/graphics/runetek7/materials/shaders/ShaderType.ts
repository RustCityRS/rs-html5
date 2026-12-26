import { class_41 } from '../../../../unidentified/class_41';
import { class_53 } from '../../../../unidentified/class_53';
import { class_88 } from '../../../../unidentified/class_88';
import { class_42 } from '../../../../unidentified/class_42';
import { class_52 } from '../../../../unidentified/class_52';
import { class_117 } from '../../../../unidentified/class_117';
import { class_85 } from '../../../../unidentified/class_85';
import { class_39 } from '../../../../unidentified/class_39';
import { class_98 } from '../../../../unidentified/class_98';
import { class_95 } from '../../../../unidentified/class_95';
import { class_123 } from '../../../../unidentified/class_123';
import { class_59 } from '../../../../unidentified/class_59';
import { class_100 } from '../../../../unidentified/class_100';
import { class_10 } from '../../../../unidentified/class_10';
import { class_33 } from '../../../../unidentified/class_33';
import { class_17 } from '../../../../unidentified/class_17';
import { class_91 } from '../../../../unidentified/class_91';
import { class_103 } from '../../../../unidentified/class_103';
import { class_32 } from '../../../../unidentified/class_32';
import { class_47 } from '../../../../unidentified/class_47';
import { class_121 } from '../../../../unidentified/class_121';
import { class_6 } from '../../../../unidentified/class_6';
import { class_124 } from '../../../../unidentified/class_124';
import { class_94 } from '../../../../unidentified/class_94';
import { class_48 } from '../../../../unidentified/class_48';
import { ColourCorrection1FS } from '../../../postprocess/shaders/ColourCorrection1FS';
import { ColourCorrection2FS } from '../../../postprocess/shaders/ColourCorrection2FS';
import { ColourCorrection3FS } from '../../../postprocess/shaders/ColourCorrection3FS';
import { FullscreenVS } from '../../../postprocess/shaders/FullscreenVS';
import { EffectList } from '../../effects/EffectList';
import { EffectType } from '../../effects/EffectType';
import { ModelBillboardFS } from './basic/model/billboard/ModelBillboardFS';
import { ModelBillboardVS } from './basic/model/billboard/ModelBillboardVS';
import { ModelGeometryFS } from './basic/model/geometry/ModelGeometryFS';
import { ModelGeometryVS } from './basic/model/geometry/ModelGeometryVS';
import { ParticleFS } from './basic/particles/ParticleFS';
import { ParticleVS } from './basic/particles/ParticleVS';
import { TerrainFS } from './basic/terrain/TerrainFS';
import { TerrainSimpleFS } from './basic/terrain/TerrainSimpleFS';
import { TerrainVS } from './basic/terrain/TerrainVS';
import { WaterFS } from './basic/water/WaterFS';
import { WaterVS } from './basic/water/WaterVS';
import { SkyBoxFS } from './effects/skybox/SkyBoxFS';
import { SkyBoxVS } from './effects/skybox/SkyBoxVS';

// 854 obf: bootstrap.blb.g
const field_4459 = new EffectList([
    EffectType.field_309,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 854 obf: bootstrap.blb.c
// 854 obf: bootstrap.blb
export class ShaderType {
    private constructor() {}

    // 854 obf: bootstrap.blb._kp
    static readonly field_372: { id: number; field_373: unknown; field_374: unknown; field_375: unknown } = {
        id: 0,
        field_373: ModelGeometryVS,
        field_374: ModelGeometryFS,
        field_375: field_4459.method_249([EffectType.field_322, EffectType.field_304])
    };

    // 854 obf: bootstrap.blb._kv
    static readonly field_376: { id: number; field_373: unknown; field_374: unknown; field_375: EffectList } = {
        id: 1,
        field_373: ModelBillboardVS,
        field_374: ModelBillboardFS,
        field_375: field_4459
    };

    // 854 obf: bootstrap.blb._kw
    static readonly field_377: { id: number; field_373: unknown; field_374: unknown; field_375: unknown } = {
        id: 2,
        field_373: TerrainVS,
        field_374: TerrainFS,
        field_375: field_4459.method_249([EffectType.field_322, EffectType.field_305])
    };

    // 854 obf: bootstrap.blb._lc
    static readonly field_378: { id: number; field_373: unknown; field_374: unknown; field_375: unknown } = {
        id: 3,
        field_373: WaterVS,
        field_374: WaterFS,
        field_375: field_4459.method_249([EffectType.field_305, EffectType.field_316])
    };

    // 854 obf: bootstrap.blb._le
    static readonly field_379: { id: number; field_373: unknown; field_374: unknown; field_375: EffectList } = {
        id: 4,
        field_373: ParticleVS,
        field_374: ParticleFS,
        field_375: field_4459
    };

    // 854 obf: bootstrap.blb._lf
    static readonly field_249: { id: number; field_373: unknown; field_374: unknown; field_375: unknown } = {
        id: 5,
        field_373: class_103,
        field_374: class_98,
        field_375: field_4459.method_249([EffectType.field_322])
    };

    // 854 obf: bootstrap.blb._lh
    static readonly field_380: { id: number; field_373: unknown; field_374: unknown } = {
        id: 6,
        field_373: FullscreenVS,
        field_374: class_47
    };

    // 854 obf: bootstrap.blb._lk
    static readonly field_381: { id: number; field_373: unknown; field_374: unknown } = {
        id: 7,
        field_373: FullscreenVS,
        field_374: class_10
    };

    // 854 obf: bootstrap.blb._lm
    static readonly field_382: { id: number; field_373: unknown; field_374: unknown } = {
        id: 8,
        field_373: FullscreenVS,
        field_374: class_33
    };

    // 854 obf: bootstrap.blb._lo
    static readonly field_383: { id: number; field_373: unknown; field_374: unknown } = {
        id: 9,
        field_373: FullscreenVS,
        field_374: class_6
    };

    // 854 obf: bootstrap.blb._lp
    static readonly field_384: { id: number; field_373: unknown; field_374: unknown } = {
        id: 10,
        field_373: FullscreenVS,
        field_374: class_94
    };

    // 854 obf: bootstrap.blb._lr
    static readonly field_385: { id: number; field_373: unknown; field_374: unknown } = {
        id: 11,
        field_373: FullscreenVS,
        field_374: class_39
    };

    // 854 obf: bootstrap.blb._lt
    static readonly field_386: { id: number; field_373: unknown; field_374: unknown } = {
        id: 12,
        field_373: FullscreenVS,
        field_374: class_117
    };

    // 854 obf: bootstrap.blb._lu
    static readonly field_93: { id: number; field_373: unknown; field_374: unknown } = {
        id: 13,
        field_373: SkyBoxVS,
        field_374: SkyBoxFS
    };

    // 854 obf: bootstrap.blb._lw
    static readonly field_387: { id: number; field_373: unknown; field_374: unknown } = {
        id: 14,
        field_373: class_100,
        field_374: class_88
    };

    // 854 obf: bootstrap.blb._ly
    static readonly field_388: { id: number; field_373: unknown; field_374: unknown } = {
        id: 15,
        field_373: FullscreenVS,
        field_374: class_123
    };

    // 854 obf: bootstrap.blb._ma
    static readonly field_389: { id: number; field_373: unknown; field_374: unknown } = {
        id: 16,
        field_373: FullscreenVS,
        field_374: class_41
    };

    // 854 obf: bootstrap.blb._mb
    static readonly field_390: { id: number; field_373: unknown; field_374: unknown } = {
        id: 17,
        field_373: TerrainVS,
        field_374: TerrainSimpleFS
    };

    // 854 obf: bootstrap.blb._mc
    static readonly FXAA: { id: number; field_373: unknown; field_374: unknown } = {
        id: 18,
        field_373: FullscreenVS,
        field_374: class_95
    };

    // 854 obf: bootstrap.blb._md
    static readonly field_97: { id: number; field_373: unknown; field_374: unknown } = {
        id: 19,
        field_373: FullscreenVS,
        field_374: class_48
    };

    // 854 obf: bootstrap.blb._mg
    static readonly field_391: { id: number; field_373: unknown; field_374: unknown } = {
        id: 20,
        field_373: class_59,
        field_374: class_124
    };

    // 854 obf: bootstrap.blb._mh
    static readonly field_392: { id: number; field_373: unknown; field_374: unknown } = {
        id: 21,
        field_373: class_91,
        field_374: class_42
    };

    // 854 obf: bootstrap.blb._mi
    static readonly field_393: { id: number; field_373: unknown; field_374: unknown } = {
        id: 22,
        field_373: FullscreenVS,
        field_374: class_85
    };

    // 854 obf: bootstrap.blb._mj
    static readonly field_394: { id: number; field_373: unknown; field_374: unknown } = {
        id: 23,
        field_373: FullscreenVS,
        field_374: ColourCorrection1FS
    };

    // 854 obf: bootstrap.blb._ml
    static readonly field_395: { id: number; field_373: unknown; field_374: unknown } = {
        id: 24,
        field_373: FullscreenVS,
        field_374: ColourCorrection2FS
    };

    // 854 obf: bootstrap.blb._mn
    static readonly field_396: { id: number; field_373: unknown; field_374: unknown } = {
        id: 25,
        field_373: FullscreenVS,
        field_374: ColourCorrection3FS
    };

    // 854 obf: bootstrap.blb._mp
    static readonly field_91: { id: number; field_373: unknown; field_374: unknown } = {
        id: 26,
        field_373: FullscreenVS,
        field_374: class_52
    };

    // 854 obf: bootstrap.blb._mq
    static readonly field_397: { id: number; field_373: unknown; field_374: unknown } = {
        id: 27,
        field_373: FullscreenVS,
        field_374: class_32
    };

    // 854 obf: bootstrap.blb._mu
    static readonly field_86: { id: number; field_373: unknown; field_374: unknown } = {
        id: 28,
        field_373: FullscreenVS,
        field_374: class_17
    };

    // 854 obf: bootstrap.blb._mv
    static readonly field_98: { id: number; field_373: unknown; field_374: unknown } = {
        id: 29,
        field_373: FullscreenVS,
        field_374: class_53
    };

    // 854 obf: bootstrap.blb._mz
    static readonly field_99: { id: number; field_373: unknown; field_374: unknown } = {
        id: 30,
        field_373: FullscreenVS,
        field_374: class_121
    };

    // 854 obf: bootstrap.blb._ng
    static method_251: () => number;

    // 854 obf: bootstrap.blb._ni
    static method_252: (arg0: number) => unknown;
}
// 854 obf: bootstrap.blb.b
let field_4461 = -1;
// 854 obf: bootstrap.blb.a
const field_4462: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_4462[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_4461) {
            field_4461 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 854 obf: bootstrap.blb._ng
ShaderType.method_251 = (): number => field_4461;

// 854 obf: bootstrap.blb._ni
ShaderType.method_252 = (arg0: number) => field_4462[arg0];

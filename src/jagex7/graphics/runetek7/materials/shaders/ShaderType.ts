import { class_38 } from '../../../../unidentified/class_38';
import { class_83 } from '../../../../unidentified/class_83';
import { class_100 } from '../../../../unidentified/class_100';
import { class_136 } from '../../../../unidentified/class_136';
import { class_57 } from '../../../../unidentified/class_57';
import { class_54 } from '../../../../unidentified/class_54';
import { class_91 } from '../../../../unidentified/class_91';
import { class_61 } from '../../../../unidentified/class_61';
import { class_48 } from '../../../../unidentified/class_48';
import { class_108 } from '../../../../unidentified/class_108';
import { class_77 } from '../../../../unidentified/class_77';
import { class_12 } from '../../../../unidentified/class_12';
import { class_121 } from '../../../../unidentified/class_121';
import { class_96 } from '../../../../unidentified/class_96';
import { class_147 } from '../../../../unidentified/class_147';
import { class_27 } from '../../../../unidentified/class_27';
import { class_112 } from '../../../../unidentified/class_112';
import { class_84 } from '../../../../unidentified/class_84';
import { class_64 } from '../../../../unidentified/class_64';
import { class_134 } from '../../../../unidentified/class_134';
import { class_142 } from '../../../../unidentified/class_142';
import { class_99 } from '../../../../unidentified/class_99';
import { class_46 } from '../../../../unidentified/class_46';
import { class_113 } from '../../../../unidentified/class_113';
import { class_35 } from '../../../../unidentified/class_35';
import { class_14 } from '../../../../unidentified/class_14';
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

// 822 obf: bootstrap.yw.g
const field_4497 = new EffectList([
    EffectType.field_124,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 822 obf: bootstrap.yw.c
// 822 obf: bootstrap.yw
export class ShaderType {
    private constructor() {}

    // 822 obf: bootstrap.yw._ko
    static readonly field_451: { id: number; field_452: unknown; field_453: unknown; field_454: unknown } = {
        id: 0,
        field_452: ModelGeometryVS,
        field_453: ModelGeometryFS,
        field_454: field_4497.method_268([EffectType.field_140, EffectType.field_119])
    };

    // 822 obf: bootstrap.yw._kt
    static readonly field_455: { id: number; field_452: unknown; field_453: unknown; field_454: EffectList } = {
        id: 1,
        field_452: ModelBillboardVS,
        field_453: ModelBillboardFS,
        field_454: field_4497
    };

    // 822 obf: bootstrap.yw._ku
    static readonly field_442: { id: number; field_452: unknown; field_453: unknown; field_454: unknown } = {
        id: 2,
        field_452: TerrainVS,
        field_453: TerrainFS,
        field_454: field_4497.method_268([EffectType.field_140, EffectType.field_120])
    };

    // 822 obf: bootstrap.yw._kv
    static readonly field_443: { id: number; field_452: unknown; field_453: unknown; field_454: unknown } = {
        id: 3,
        field_452: WaterVS,
        field_453: WaterFS,
        field_454: field_4497.method_268([EffectType.field_120, EffectType.field_134])
    };

    // 822 obf: bootstrap.yw._kw
    static readonly field_456: { id: number; field_452: unknown; field_453: unknown; field_454: EffectList } = {
        id: 4,
        field_452: ParticleVS,
        field_453: ParticleFS,
        field_454: field_4497
    };

    // 822 obf: bootstrap.yw._kz
    static readonly field_220: { id: number; field_452: unknown; field_453: unknown; field_454: unknown } = {
        id: 5,
        field_452: class_48,
        field_453: class_121,
        field_454: field_4497.method_268([EffectType.field_140])
    };

    // 822 obf: bootstrap.yw._lc
    static readonly field_457: { id: number; field_452: unknown; field_453: unknown } = {
        id: 6,
        field_452: FullscreenVS,
        field_453: class_96
    };

    // 822 obf: bootstrap.yw._le
    static readonly field_458: { id: number; field_452: unknown; field_453: unknown } = {
        id: 7,
        field_452: FullscreenVS,
        field_453: class_64
    };

    // 822 obf: bootstrap.yw._lf
    static readonly field_459: { id: number; field_452: unknown; field_453: unknown } = {
        id: 8,
        field_452: FullscreenVS,
        field_453: class_136
    };

    // 822 obf: bootstrap.yw._lg
    static readonly field_460: { id: number; field_452: unknown; field_453: unknown } = {
        id: 9,
        field_452: FullscreenVS,
        field_453: class_91
    };

    // 822 obf: bootstrap.yw._lh
    static readonly field_461: { id: number; field_452: unknown; field_453: unknown } = {
        id: 10,
        field_452: FullscreenVS,
        field_453: class_12
    };

    // 822 obf: bootstrap.yw._lk
    static readonly field_462: { id: number; field_452: unknown; field_453: unknown } = {
        id: 11,
        field_452: FullscreenVS,
        field_453: class_147
    };

    // 822 obf: bootstrap.yw._lm
    static readonly field_463: { id: number; field_452: unknown; field_453: unknown } = {
        id: 12,
        field_452: FullscreenVS,
        field_453: class_83
    };

    // 822 obf: bootstrap.yw._lo
    static readonly field_389: { id: number; field_452: unknown; field_453: unknown } = {
        id: 13,
        field_452: class_54,
        field_453: SkyBoxFS
    };

    // 822 obf: bootstrap.yw._lq
    static readonly field_464: { id: number; field_452: unknown; field_453: unknown } = {
        id: 14,
        field_452: class_112,
        field_453: class_14
    };

    // 822 obf: bootstrap.yw._lu
    static readonly field_465: { id: number; field_452: unknown; field_453: unknown } = {
        id: 15,
        field_452: FullscreenVS,
        field_453: class_134
    };

    // 822 obf: bootstrap.yw._lv
    static readonly field_466: { id: number; field_452: unknown; field_453: unknown } = {
        id: 16,
        field_452: FullscreenVS,
        field_453: class_77
    };

    // 822 obf: bootstrap.yw._lw
    static readonly field_467: { id: number; field_452: unknown; field_453: unknown } = {
        id: 17,
        field_452: TerrainVS,
        field_453: TerrainSimpleFS
    };

    // 822 obf: bootstrap.yw._lz
    static readonly FXAA: { id: number; field_452: unknown; field_453: unknown } = {
        id: 18,
        field_452: FullscreenVS,
        field_453: class_61
    };

    // 822 obf: bootstrap.yw._mb
    static readonly field_392: { id: number; field_452: unknown; field_453: unknown } = {
        id: 19,
        field_452: FullscreenVS,
        field_453: class_27
    };

    // 822 obf: bootstrap.yw._mc
    static readonly field_468: { id: number; field_452: unknown; field_453: unknown } = {
        id: 20,
        field_452: class_113,
        field_453: class_100
    };

    // 822 obf: bootstrap.yw._mg
    static readonly field_469: { id: number; field_452: unknown; field_453: unknown } = {
        id: 21,
        field_452: class_84,
        field_453: class_38
    };

    // 822 obf: bootstrap.yw._mi
    static readonly field_470: { id: number; field_452: unknown; field_453: unknown } = {
        id: 22,
        field_452: FullscreenVS,
        field_453: class_57
    };

    // 822 obf: bootstrap.yw._mj
    static readonly field_471: { id: number; field_452: unknown; field_453: unknown } = {
        id: 23,
        field_452: FullscreenVS,
        field_453: ColourCorrection1FS
    };

    // 822 obf: bootstrap.yw._mk
    static readonly field_472: { id: number; field_452: unknown; field_453: unknown } = {
        id: 24,
        field_452: FullscreenVS,
        field_453: ColourCorrection2FS
    };

    // 822 obf: bootstrap.yw._ml
    static readonly field_473: { id: number; field_452: unknown; field_453: unknown } = {
        id: 25,
        field_452: FullscreenVS,
        field_453: ColourCorrection3FS
    };

    // 822 obf: bootstrap.yw._mn
    static readonly field_387: { id: number; field_452: unknown; field_453: unknown } = {
        id: 26,
        field_452: FullscreenVS,
        field_453: class_99
    };

    // 822 obf: bootstrap.yw._mp
    static readonly field_474: { id: number; field_452: unknown; field_453: unknown } = {
        id: 27,
        field_452: FullscreenVS,
        field_453: class_35
    };

    // 822 obf: bootstrap.yw._mq
    static readonly field_127: { id: number; field_452: unknown; field_453: unknown } = {
        id: 28,
        field_452: FullscreenVS,
        field_453: class_108
    };

    // 822 obf: bootstrap.yw._mu
    static readonly field_393: { id: number; field_452: unknown; field_453: unknown } = {
        id: 29,
        field_452: FullscreenVS,
        field_453: class_142
    };

    // 822 obf: bootstrap.yw._mv
    static readonly field_148: { id: number; field_452: unknown; field_453: unknown } = {
        id: 30,
        field_452: FullscreenVS,
        field_453: class_46
    };

    // 822 obf: bootstrap.yw._mz
    static method_273: () => number;

    // 822 obf: bootstrap.yw._na
    static method_274: (arg0: number) => unknown;
}
// 822 obf: bootstrap.yw.b
let field_4499 = -1;
// 822 obf: bootstrap.yw.a
const field_4500: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_4500[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_4499) {
            field_4499 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 822 obf: bootstrap.yw._mz
ShaderType.method_273 = (): number => field_4499;

// 822 obf: bootstrap.yw._na
ShaderType.method_274 = (arg0: number) => field_4500[arg0];

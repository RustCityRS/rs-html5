import { class_59 } from '../../../../unidentified/class_59';
import { class_47 } from '../../../../unidentified/class_47';
import { class_57 } from '../../../../unidentified/class_57';
import { class_58 } from '../../../../unidentified/class_58';
import { class_108 } from '../../../../unidentified/class_108';
import { class_149 } from '../../../../unidentified/class_149';
import { class_152 } from '../../../../unidentified/class_152';
import { class_101 } from '../../../../unidentified/class_101';
import { class_74 } from '../../../../unidentified/class_74';
import { class_159 } from '../../../../unidentified/class_159';
import { class_9 } from '../../../../unidentified/class_9';
import { class_121 } from '../../../../unidentified/class_121';
import { class_125 } from '../../../../unidentified/class_125';
import { class_132 } from '../../../../unidentified/class_132';
import { class_153 } from '../../../../unidentified/class_153';
import { class_145 } from '../../../../unidentified/class_145';
import { class_4 } from '../../../../unidentified/class_4';
import { class_82 } from '../../../../unidentified/class_82';
import { class_19 } from '../../../../unidentified/class_19';
import { class_78 } from '../../../../unidentified/class_78';
import { class_37 } from '../../../../unidentified/class_37';
import { class_20 } from '../../../../unidentified/class_20';
import { class_35 } from '../../../../unidentified/class_35';
import { class_79 } from '../../../../unidentified/class_79';
import { class_27 } from '../../../../unidentified/class_27';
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

// 780 obf: bootstrap.bmb.f
const field_4577 = new EffectList([
    EffectType.field_288,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 780 obf: bootstrap.bmb.d
// 780 obf: bootstrap.bmb
export class ShaderType {
    private constructor() {}

    // 780 obf: bootstrap.bmb._jv
    static readonly field_769: { id: number; field_267: unknown; field_268: unknown; field_770: unknown } = {
        id: 0,
        field_267: ModelGeometryVS,
        field_268: ModelGeometryFS,
        field_770: field_4577.method_257([EffectType.field_304, EffectType.field_283])
    };

    // 780 obf: bootstrap.bmb._ki
    static readonly field_771: { id: number; field_267: unknown; field_268: unknown; field_770: EffectList } = {
        id: 1,
        field_267: ModelBillboardVS,
        field_268: ModelBillboardFS,
        field_770: field_4577
    };

    // 780 obf: bootstrap.bmb._kj
    static readonly field_512: { id: number; field_267: unknown; field_268: unknown; field_770: unknown } = {
        id: 2,
        field_267: TerrainVS,
        field_268: TerrainFS,
        field_770: field_4577.method_257([EffectType.field_304, EffectType.field_284])
    };

    // 780 obf: bootstrap.bmb._kl
    static readonly field_514: { id: number; field_267: unknown; field_268: unknown; field_770: unknown } = {
        id: 3,
        field_267: WaterVS,
        field_268: WaterFS,
        field_770: field_4577.method_257([EffectType.field_284, EffectType.field_298])
    };

    // 780 obf: bootstrap.bmb._kp
    static readonly field_772: { id: number; field_267: unknown; field_268: unknown; field_770: EffectList } = {
        id: 4,
        field_267: ParticleVS,
        field_268: ParticleFS,
        field_770: field_4577
    };

    // 780 obf: bootstrap.bmb._kq
    static readonly field_773: { id: number; field_267: unknown; field_268: unknown; field_770: unknown } = {
        id: 5,
        field_267: class_79,
        field_268: class_82,
        field_770: field_4577.method_257([EffectType.field_304])
    };

    // 780 obf: bootstrap.bmb._kr
    static readonly field_774: { id: number; field_267: unknown; field_268: unknown } = {
        id: 6,
        field_267: FullscreenVS,
        field_268: class_149
    };

    // 780 obf: bootstrap.bmb._ku
    static readonly field_775: { id: number; field_267: unknown; field_268: unknown } = {
        id: 7,
        field_267: FullscreenVS,
        field_268: class_58
    };

    // 780 obf: bootstrap.bmb._kw
    static readonly field_776: { id: number; field_267: unknown; field_268: unknown } = {
        id: 8,
        field_267: FullscreenVS,
        field_268: class_108
    };

    // 780 obf: bootstrap.bmb._lc
    static readonly field_777: { id: number; field_267: unknown; field_268: unknown } = {
        id: 9,
        field_267: FullscreenVS,
        field_268: class_4
    };

    // 780 obf: bootstrap.bmb._ld
    static readonly field_778: { id: number; field_267: unknown; field_268: unknown } = {
        id: 10,
        field_267: FullscreenVS,
        field_268: class_48
    };

    // 780 obf: bootstrap.bmb._lf
    static readonly field_779: { id: number; field_267: unknown; field_268: unknown } = {
        id: 11,
        field_267: FullscreenVS,
        field_268: class_35
    };

    // 780 obf: bootstrap.bmb._lg
    static readonly field_780: { id: number; field_267: unknown; field_268: unknown } = {
        id: 12,
        field_267: FullscreenVS,
        field_268: class_47
    };

    // 780 obf: bootstrap.bmb._lj
    static readonly field_391: { id: number; field_267: unknown; field_268: unknown } = {
        id: 13,
        field_267: class_20,
        field_268: SkyBoxFS
    };

    // 780 obf: bootstrap.bmb._ln
    static readonly field_781: { id: number; field_267: unknown; field_268: unknown } = {
        id: 14,
        field_267: class_59,
        field_268: class_153
    };

    // 780 obf: bootstrap.bmb._lo
    static readonly field_782: { id: number; field_267: unknown; field_268: unknown } = {
        id: 15,
        field_267: FullscreenVS,
        field_268: class_121
    };

    // 780 obf: bootstrap.bmb._lq
    static readonly field_783: { id: number; field_267: unknown; field_268: unknown } = {
        id: 16,
        field_267: FullscreenVS,
        field_268: class_74
    };

    // 780 obf: bootstrap.bmb._ls
    static readonly field_784: { id: number; field_267: unknown; field_268: unknown } = {
        id: 17,
        field_267: TerrainVS,
        field_268: TerrainSimpleFS
    };

    // 780 obf: bootstrap.bmb._lu
    static readonly FXAA: { id: number; field_267: unknown; field_268: unknown } = {
        id: 18,
        field_267: FullscreenVS,
        field_268: class_125
    };

    // 780 obf: bootstrap.bmb._lv
    static readonly field_394: { id: number; field_267: unknown; field_268: unknown } = {
        id: 19,
        field_267: FullscreenVS,
        field_268: class_57
    };

    // 780 obf: bootstrap.bmb._lw
    static readonly field_785: { id: number; field_267: unknown; field_268: unknown } = {
        id: 20,
        field_267: class_27,
        field_268: class_159
    };

    // 780 obf: bootstrap.bmb._ly
    static readonly field_786: { id: number; field_267: unknown; field_268: unknown } = {
        id: 21,
        field_267: class_9,
        field_268: class_101
    };

    // 780 obf: bootstrap.bmb._ma
    static readonly field_787: { id: number; field_267: unknown; field_268: unknown } = {
        id: 22,
        field_267: FullscreenVS,
        field_268: class_37
    };

    // 780 obf: bootstrap.bmb._mb
    static readonly field_788: { id: number; field_267: unknown; field_268: unknown } = {
        id: 23,
        field_267: FullscreenVS,
        field_268: ColourCorrection1FS
    };

    // 780 obf: bootstrap.bmb._mc
    static readonly field_789: { id: number; field_267: unknown; field_268: unknown } = {
        id: 24,
        field_267: FullscreenVS,
        field_268: ColourCorrection2FS
    };

    // 780 obf: bootstrap.bmb._mf
    static readonly field_790: { id: number; field_267: unknown; field_268: unknown } = {
        id: 25,
        field_267: FullscreenVS,
        field_268: ColourCorrection3FS
    };

    // 780 obf: bootstrap.bmb._mg
    static readonly field_389: { id: number; field_267: unknown; field_268: unknown } = {
        id: 26,
        field_267: FullscreenVS,
        field_268: class_19
    };

    // 780 obf: bootstrap.bmb._mh
    static readonly field_791: { id: number; field_267: unknown; field_268: unknown } = {
        id: 27,
        field_267: FullscreenVS,
        field_268: class_145
    };

    // 780 obf: bootstrap.bmb._mj
    static readonly field_291: { id: number; field_267: unknown; field_268: unknown } = {
        id: 28,
        field_267: FullscreenVS,
        field_268: class_132
    };

    // 780 obf: bootstrap.bmb._mk
    static readonly field_395: { id: number; field_267: unknown; field_268: unknown } = {
        id: 29,
        field_267: FullscreenVS,
        field_268: class_78
    };

    // 780 obf: bootstrap.bmb._ml
    static readonly field_312: { id: number; field_267: unknown; field_268: unknown } = {
        id: 30,
        field_267: FullscreenVS,
        field_268: class_152
    };

    // 780 obf: bootstrap.bmb._mn
    static method_548: () => number;

    // 780 obf: bootstrap.bmb._mo
    static method_549: (arg0: number) => unknown;
}
// 780 obf: bootstrap.bmb.c
let field_4579 = -1;
// 780 obf: bootstrap.bmb.b
const field_4580: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_4580[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_4579) {
            field_4579 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 780 obf: bootstrap.bmb._mn
ShaderType.method_548 = (): number => field_4579;

// 780 obf: bootstrap.bmb._mo
ShaderType.method_549 = (arg0: number) => field_4580[arg0];

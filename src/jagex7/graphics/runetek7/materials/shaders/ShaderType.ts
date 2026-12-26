import { class_27 } from '../../../../unidentified/class_27';
import { class_157 } from '../../../../unidentified/class_157';
import { class_59 } from '../../../../unidentified/class_59';
import { class_101 } from '../../../../unidentified/class_101';
import { class_10 } from '../../../../unidentified/class_10';
import { class_127 } from '../../../../unidentified/class_127';
import { class_99 } from '../../../../unidentified/class_99';
import { class_46 } from '../../../../unidentified/class_46';
import { class_48 } from '../../../../unidentified/class_48';
import { class_61 } from '../../../../unidentified/class_61';
import { class_133 } from '../../../../unidentified/class_133';
import { class_39 } from '../../../../unidentified/class_39';
import { class_69 } from '../../../../unidentified/class_69';
import { class_34 } from '../../../../unidentified/class_34';
import { class_16 } from '../../../../unidentified/class_16';
import { class_161 } from '../../../../unidentified/class_161';
import { class_124 } from '../../../../unidentified/class_124';
import { class_32 } from '../../../../unidentified/class_32';
import { class_134 } from '../../../../unidentified/class_134';
import { class_92 } from '../../../../unidentified/class_92';
import { class_111 } from '../../../../unidentified/class_111';
import { class_41 } from '../../../../unidentified/class_41';
import { class_153 } from '../../../../unidentified/class_153';
import { class_24 } from '../../../../unidentified/class_24';
import { class_2 } from '../../../../unidentified/class_2';
import { class_110 } from '../../../../unidentified/class_110';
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

// 789 obf: bootstrap.gp.e
const field_4546 = new EffectList([
    EffectType.field_597,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 789 obf: bootstrap.gp.c
// 789 obf: bootstrap.gp
export class ShaderType {
    private constructor() {}

    // 789 obf: bootstrap.gp._kh
    static readonly field_660: { id: number; field_661: unknown; field_662: unknown; field_663: unknown } = {
        id: 0,
        field_661: ModelGeometryVS,
        field_662: ModelGeometryFS,
        field_663: field_4546.method_449([EffectType.field_610, EffectType.field_592])
    };

    // 789 obf: bootstrap.gp._kq
    static readonly field_664: { id: number; field_661: unknown; field_662: unknown; field_663: EffectList } = {
        id: 1,
        field_661: ModelBillboardVS,
        field_662: ModelBillboardFS,
        field_663: field_4546
    };

    // 789 obf: bootstrap.gp._kr
    static readonly field_665: { id: number; field_661: unknown; field_662: unknown; field_663: unknown } = {
        id: 2,
        field_661: TerrainVS,
        field_662: TerrainFS,
        field_663: field_4546.method_449([EffectType.field_610, EffectType.field_593])
    };

    // 789 obf: bootstrap.gp._kt
    static readonly field_666: { id: number; field_661: unknown; field_662: unknown; field_663: unknown } = {
        id: 3,
        field_661: WaterVS,
        field_662: WaterFS,
        field_663: field_4546.method_449([EffectType.field_593, EffectType.field_604])
    };

    // 789 obf: bootstrap.gp._ku
    static readonly field_667: { id: number; field_661: unknown; field_662: unknown; field_663: EffectList } = {
        id: 4,
        field_661: ParticleVS,
        field_662: ParticleFS,
        field_663: field_4546
    };

    // 789 obf: bootstrap.gp._kv
    static readonly field_246: { id: number; field_661: unknown; field_662: unknown; field_663: unknown } = {
        id: 5,
        field_661: class_46,
        field_662: class_157,
        field_663: field_4546.method_449([EffectType.field_610])
    };

    // 789 obf: bootstrap.gp._lc
    static readonly field_668: { id: number; field_661: unknown; field_662: unknown } = {
        id: 6,
        field_661: FullscreenVS,
        field_662: class_32
    };

    // 789 obf: bootstrap.gp._le
    static readonly field_669: { id: number; field_661: unknown; field_662: unknown } = {
        id: 7,
        field_661: FullscreenVS,
        field_662: class_10
    };

    // 789 obf: bootstrap.gp._lg
    static readonly field_670: { id: number; field_661: unknown; field_662: unknown } = {
        id: 8,
        field_661: FullscreenVS,
        field_662: class_16
    };

    // 789 obf: bootstrap.gp._lj
    static readonly field_671: { id: number; field_661: unknown; field_662: unknown } = {
        id: 9,
        field_661: FullscreenVS,
        field_662: class_133
    };

    // 789 obf: bootstrap.gp._lk
    static readonly field_672: { id: number; field_661: unknown; field_662: unknown } = {
        id: 10,
        field_661: FullscreenVS,
        field_662: class_41
    };

    // 789 obf: bootstrap.gp._lm
    static readonly field_673: { id: number; field_661: unknown; field_662: unknown } = {
        id: 11,
        field_661: FullscreenVS,
        field_662: class_69
    };

    // 789 obf: bootstrap.gp._ln
    static readonly field_674: { id: number; field_661: unknown; field_662: unknown } = {
        id: 12,
        field_661: FullscreenVS,
        field_662: class_61
    };

    // 789 obf: bootstrap.gp._lp
    static readonly field_546: { id: number; field_661: unknown; field_662: unknown } = {
        id: 13,
        field_661: class_161,
        field_662: SkyBoxFS
    };

    // 789 obf: bootstrap.gp._lq
    static readonly field_675: { id: number; field_661: unknown; field_662: unknown } = {
        id: 14,
        field_661: class_134,
        field_662: class_124
    };

    // 789 obf: bootstrap.gp._ls
    static readonly field_676: { id: number; field_661: unknown; field_662: unknown } = {
        id: 15,
        field_661: FullscreenVS,
        field_662: class_24
    };

    // 789 obf: bootstrap.gp._lu
    static readonly field_677: { id: number; field_661: unknown; field_662: unknown } = {
        id: 16,
        field_661: FullscreenVS,
        field_662: class_101
    };

    // 789 obf: bootstrap.gp._lv
    static readonly field_678: { id: number; field_661: unknown; field_662: unknown } = {
        id: 17,
        field_661: TerrainVS,
        field_662: TerrainSimpleFS
    };

    // 789 obf: bootstrap.gp._lw
    static readonly FXAA: { id: number; field_661: unknown; field_662: unknown } = {
        id: 18,
        field_661: FullscreenVS,
        field_662: class_92
    };

    // 789 obf: bootstrap.gp._lz
    static readonly field_550: { id: number; field_661: unknown; field_662: unknown } = {
        id: 19,
        field_661: FullscreenVS,
        field_662: class_110
    };

    // 789 obf: bootstrap.gp._ma
    static readonly field_679: { id: number; field_661: unknown; field_662: unknown } = {
        id: 20,
        field_661: class_2,
        field_662: class_99
    };

    // 789 obf: bootstrap.gp._mc
    static readonly field_680: { id: number; field_661: unknown; field_662: unknown } = {
        id: 21,
        field_661: class_153,
        field_662: class_59
    };

    // 789 obf: bootstrap.gp._md
    static readonly field_681: { id: number; field_661: unknown; field_662: unknown } = {
        id: 22,
        field_661: FullscreenVS,
        field_662: class_34
    };

    // 789 obf: bootstrap.gp._mf
    static readonly field_682: { id: number; field_661: unknown; field_662: unknown } = {
        id: 23,
        field_661: FullscreenVS,
        field_662: ColourCorrection1FS
    };

    // 789 obf: bootstrap.gp._mg
    static readonly field_683: { id: number; field_661: unknown; field_662: unknown } = {
        id: 24,
        field_661: FullscreenVS,
        field_662: ColourCorrection2FS
    };

    // 789 obf: bootstrap.gp._mh
    static readonly field_684: { id: number; field_661: unknown; field_662: unknown } = {
        id: 25,
        field_661: FullscreenVS,
        field_662: ColourCorrection3FS
    };

    // 789 obf: bootstrap.gp._mi
    static readonly field_98: { id: number; field_661: unknown; field_662: unknown } = {
        id: 26,
        field_661: FullscreenVS,
        field_662: class_111
    };

    // 789 obf: bootstrap.gp._mj
    static readonly field_685: { id: number; field_661: unknown; field_662: unknown } = {
        id: 27,
        field_661: FullscreenVS,
        field_662: class_127
    };

    // 789 obf: bootstrap.gp._ml
    static readonly field_541: { id: number; field_661: unknown; field_662: unknown } = {
        id: 28,
        field_661: FullscreenVS,
        field_662: class_39
    };

    // 789 obf: bootstrap.gp._mo
    static readonly field_551: { id: number; field_661: unknown; field_662: unknown } = {
        id: 29,
        field_661: FullscreenVS,
        field_662: class_27
    };

    // 789 obf: bootstrap.gp._mq
    static readonly field_552: { id: number; field_661: unknown; field_662: unknown } = {
        id: 30,
        field_661: FullscreenVS,
        field_662: class_48
    };

    // 789 obf: bootstrap.gp._mu
    static method_469: () => number;

    // 789 obf: bootstrap.gp._mv
    static method_470: (arg0: number) => unknown;
}
// 789 obf: bootstrap.gp.b
let field_4548 = -1;
// 789 obf: bootstrap.gp.a
const field_4549: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_4549[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_4548) {
            field_4548 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 789 obf: bootstrap.gp._mu
ShaderType.method_469 = (): number => field_4548;

// 789 obf: bootstrap.gp._mv
ShaderType.method_470 = (arg0: number) => field_4549[arg0];

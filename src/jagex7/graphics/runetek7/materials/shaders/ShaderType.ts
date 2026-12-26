import { class_104 } from '../../../../unidentified/class_104';
import { class_23 } from '../../../../unidentified/class_23';
import { class_91 } from '../../../../unidentified/class_91';
import { class_53 } from '../../../../unidentified/class_53';
import { class_2 } from '../../../../unidentified/class_2';
import { class_52 } from '../../../../unidentified/class_52';
import { class_54 } from '../../../../unidentified/class_54';
import { class_56 } from '../../../../unidentified/class_56';
import { class_12 } from '../../../../unidentified/class_12';
import { class_11 } from '../../../../unidentified/class_11';
import { class_40 } from '../../../../unidentified/class_40';
import { class_45 } from '../../../../unidentified/class_45';
import { class_46 } from '../../../../unidentified/class_46';
import { class_39 } from '../../../../unidentified/class_39';
import { class_29 } from '../../../../unidentified/class_29';
import { class_9 } from '../../../../unidentified/class_9';
import { class_35 } from '../../../../unidentified/class_35';
import { class_48 } from '../../../../unidentified/class_48';
import { class_93 } from '../../../../unidentified/class_93';
import { class_102 } from '../../../../unidentified/class_102';
import { class_99 } from '../../../../unidentified/class_99';
import { class_72 } from '../../../../unidentified/class_72';
import { class_109 } from '../../../../unidentified/class_109';
import { class_112 } from '../../../../unidentified/class_112';
import { class_51 } from '../../../../unidentified/class_51';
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

// 855 obf: bootstrap.bcx.g
const field_4567 = new EffectList([
    EffectType.field_626,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 855 obf: bootstrap.bcx.d
// 855 obf: bootstrap.bcx
export class ShaderType {
    private constructor() {}

    // 855 obf: bootstrap.bcx._kl
    static readonly field_695: { id: number; field_696: unknown; field_697: unknown; field_698: unknown } = {
        id: 0,
        field_696: ModelGeometryVS,
        field_697: ModelGeometryFS,
        field_698: field_4567.method_387([EffectType.field_641, EffectType.field_621])
    };

    // 855 obf: bootstrap.bcx._ku
    static readonly field_699: { id: number; field_696: unknown; field_697: unknown; field_698: EffectList } = {
        id: 1,
        field_696: ModelBillboardVS,
        field_697: ModelBillboardFS,
        field_698: field_4567
    };

    // 855 obf: bootstrap.bcx._kv
    static readonly field_700: { id: number; field_696: unknown; field_697: unknown; field_698: unknown } = {
        id: 2,
        field_696: TerrainVS,
        field_697: TerrainFS,
        field_698: field_4567.method_387([EffectType.field_641, EffectType.field_622])
    };

    // 855 obf: bootstrap.bcx._ld
    static readonly field_701: { id: number; field_696: unknown; field_697: unknown; field_698: unknown } = {
        id: 3,
        field_696: WaterVS,
        field_697: WaterFS,
        field_698: field_4567.method_387([EffectType.field_622, EffectType.field_635])
    };

    // 855 obf: bootstrap.bcx._lf
    static readonly field_702: { id: number; field_696: unknown; field_697: unknown; field_698: EffectList } = {
        id: 4,
        field_696: ParticleVS,
        field_697: ParticleFS,
        field_698: field_4567
    };

    // 855 obf: bootstrap.bcx._lh
    static readonly field_98: { id: number; field_696: unknown; field_697: unknown; field_698: unknown } = {
        id: 5,
        field_696: class_112,
        field_697: class_99,
        field_698: field_4567.method_387([EffectType.field_641])
    };

    // 855 obf: bootstrap.bcx._lj
    static readonly field_703: { id: number; field_696: unknown; field_697: unknown } = {
        id: 6,
        field_696: FullscreenVS,
        field_697: class_35
    };

    // 855 obf: bootstrap.bcx._lk
    static readonly field_704: { id: number; field_696: unknown; field_697: unknown } = {
        id: 7,
        field_696: FullscreenVS,
        field_697: class_104
    };

    // 855 obf: bootstrap.bcx._ln
    static readonly field_705: { id: number; field_696: unknown; field_697: unknown } = {
        id: 8,
        field_696: FullscreenVS,
        field_697: class_54
    };

    // 855 obf: bootstrap.bcx._lo
    static readonly field_706: { id: number; field_696: unknown; field_697: unknown } = {
        id: 9,
        field_696: FullscreenVS,
        field_697: class_48
    };

    // 855 obf: bootstrap.bcx._lq
    static readonly field_707: { id: number; field_696: unknown; field_697: unknown } = {
        id: 10,
        field_696: FullscreenVS,
        field_697: class_9
    };

    // 855 obf: bootstrap.bcx._lr
    static readonly field_708: { id: number; field_696: unknown; field_697: unknown } = {
        id: 11,
        field_696: FullscreenVS,
        field_697: class_12
    };

    // 855 obf: bootstrap.bcx._lt
    static readonly field_709: { id: number; field_696: unknown; field_697: unknown } = {
        id: 12,
        field_696: FullscreenVS,
        field_697: class_56
    };

    // 855 obf: bootstrap.bcx._lu
    static readonly field_710: { id: number; field_696: unknown; field_697: unknown } = {
        id: 13,
        field_696: SkyBoxVS,
        field_697: SkyBoxFS
    };

    // 855 obf: bootstrap.bcx._lv
    static readonly field_711: { id: number; field_696: unknown; field_697: unknown } = {
        id: 14,
        field_696: class_46,
        field_697: class_52
    };

    // 855 obf: bootstrap.bcx._lw
    static readonly field_712: { id: number; field_696: unknown; field_697: unknown } = {
        id: 15,
        field_696: FullscreenVS,
        field_697: class_11
    };

    // 855 obf: bootstrap.bcx._ly
    static readonly field_713: { id: number; field_696: unknown; field_697: unknown } = {
        id: 16,
        field_696: FullscreenVS,
        field_697: class_93
    };

    // 855 obf: bootstrap.bcx._ma
    static readonly field_714: { id: number; field_696: unknown; field_697: unknown } = {
        id: 17,
        field_696: TerrainVS,
        field_697: TerrainSimpleFS
    };

    // 855 obf: bootstrap.bcx._mc
    static readonly FXAA: { id: number; field_696: unknown; field_697: unknown } = {
        id: 18,
        field_696: FullscreenVS,
        field_697: class_109
    };

    // 855 obf: bootstrap.bcx._mf
    static readonly field_715: { id: number; field_696: unknown; field_697: unknown } = {
        id: 19,
        field_696: FullscreenVS,
        field_697: class_2
    };

    // 855 obf: bootstrap.bcx._mg
    static readonly field_716: { id: number; field_696: unknown; field_697: unknown } = {
        id: 20,
        field_696: class_23,
        field_697: class_72
    };

    // 855 obf: bootstrap.bcx._mh
    static readonly field_717: { id: number; field_696: unknown; field_697: unknown } = {
        id: 21,
        field_696: class_91,
        field_697: class_29
    };

    // 855 obf: bootstrap.bcx._mi
    static readonly field_718: { id: number; field_696: unknown; field_697: unknown } = {
        id: 22,
        field_696: FullscreenVS,
        field_697: class_51
    };

    // 855 obf: bootstrap.bcx._mj
    static readonly field_719: { id: number; field_696: unknown; field_697: unknown } = {
        id: 23,
        field_696: FullscreenVS,
        field_697: ColourCorrection1FS
    };

    // 855 obf: bootstrap.bcx._mk
    static readonly field_720: { id: number; field_696: unknown; field_697: unknown } = {
        id: 24,
        field_696: FullscreenVS,
        field_697: ColourCorrection2FS
    };

    // 855 obf: bootstrap.bcx._mn
    static readonly field_721: { id: number; field_696: unknown; field_697: unknown } = {
        id: 25,
        field_696: FullscreenVS,
        field_697: ColourCorrection3FS
    };

    // 855 obf: bootstrap.bcx._mp
    static readonly field_722: { id: number; field_696: unknown; field_697: unknown } = {
        id: 26,
        field_696: FullscreenVS,
        field_697: class_40
    };

    // 855 obf: bootstrap.bcx._mu
    static readonly field_723: { id: number; field_696: unknown; field_697: unknown } = {
        id: 27,
        field_696: FullscreenVS,
        field_697: class_45
    };

    // 855 obf: bootstrap.bcx._mw
    static readonly field_628: { id: number; field_696: unknown; field_697: unknown } = {
        id: 28,
        field_696: FullscreenVS,
        field_697: class_39
    };

    // 855 obf: bootstrap.bcx._my
    static readonly field_724: { id: number; field_696: unknown; field_697: unknown } = {
        id: 29,
        field_696: FullscreenVS,
        field_697: class_53
    };

    // 855 obf: bootstrap.bcx._mz
    static readonly field_649: { id: number; field_696: unknown; field_697: unknown } = {
        id: 30,
        field_696: FullscreenVS,
        field_697: class_102
    };

    // 855 obf: bootstrap.bcx._nc
    static method_389: () => number;

    // 855 obf: bootstrap.bcx._ng
    static method_390: (arg0: number) => unknown;
}
// 855 obf: bootstrap.bcx.c
let field_4569 = -1;
// 855 obf: bootstrap.bcx.b
const field_4570: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_4570[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_4569) {
            field_4569 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 855 obf: bootstrap.bcx._nc
ShaderType.method_389 = (): number => field_4569;

// 855 obf: bootstrap.bcx._ng
ShaderType.method_390 = (arg0: number) => field_4570[arg0];

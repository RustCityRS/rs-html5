import { class_47 } from '../../../../unidentified/class_47';
import { class_86 } from '../../../../unidentified/class_86';
import { class_107 } from '../../../../unidentified/class_107';
import { class_127 } from '../../../../unidentified/class_127';
import { class_10 } from '../../../../unidentified/class_10';
import { class_17 } from '../../../../unidentified/class_17';
import { class_73 } from '../../../../unidentified/class_73';
import { class_136 } from '../../../../unidentified/class_136';
import { class_113 } from '../../../../unidentified/class_113';
import { class_26 } from '../../../../unidentified/class_26';
import { class_109 } from '../../../../unidentified/class_109';
import { class_42 } from '../../../../unidentified/class_42';
import { class_59 } from '../../../../unidentified/class_59';
import { class_9 } from '../../../../unidentified/class_9';
import { class_16 } from '../../../../unidentified/class_16';
import { class_20 } from '../../../../unidentified/class_20';
import { class_61 } from '../../../../unidentified/class_61';
import { class_103 } from '../../../../unidentified/class_103';
import { class_22 } from '../../../../unidentified/class_22';
import { class_57 } from '../../../../unidentified/class_57';
import { class_12 } from '../../../../unidentified/class_12';
import { class_6 } from '../../../../unidentified/class_6';
import { class_101 } from '../../../../unidentified/class_101';
import { class_85 } from '../../../../unidentified/class_85';
import { class_117 } from '../../../../unidentified/class_117';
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

// 831 obf: bootstrap.bse.g
const field_4666 = new EffectList([
    EffectType.field_666,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 831 obf: bootstrap.bse.d
// 831 obf: bootstrap.bse
export class ShaderType {
    private constructor() {}

    // 831 obf: bootstrap.bse._kp
    static readonly field_972: { id: number; field_973: unknown; field_974: unknown; field_975: unknown } = {
        id: 0,
        field_973: ModelGeometryVS,
        field_974: ModelGeometryFS,
        field_975: field_4666.method_391([EffectType.field_680, EffectType.field_661])
    };

    // 831 obf: bootstrap.bse._ku
    static readonly field_976: { id: number; field_973: unknown; field_974: unknown; field_975: EffectList } = {
        id: 1,
        field_973: ModelBillboardVS,
        field_974: ModelBillboardFS,
        field_975: field_4666
    };

    // 831 obf: bootstrap.bse._kv
    static readonly field_977: { id: number; field_973: unknown; field_974: unknown; field_975: unknown } = {
        id: 2,
        field_973: TerrainVS,
        field_974: TerrainFS,
        field_975: field_4666.method_391([EffectType.field_680, EffectType.field_662])
    };

    // 831 obf: bootstrap.bse._lc
    static readonly field_978: { id: number; field_973: unknown; field_974: unknown; field_975: unknown } = {
        id: 3,
        field_973: WaterVS,
        field_974: WaterFS,
        field_975: field_4666.method_391([EffectType.field_662, EffectType.field_674])
    };

    // 831 obf: bootstrap.bse._le
    static readonly field_979: { id: number; field_973: unknown; field_974: unknown; field_975: EffectList } = {
        id: 4,
        field_973: ParticleVS,
        field_974: ParticleFS,
        field_975: field_4666
    };

    // 831 obf: bootstrap.bse._lg
    static readonly field_980: { id: number; field_973: unknown; field_974: unknown; field_975: unknown } = {
        id: 5,
        field_973: class_103,
        field_974: class_22,
        field_975: field_4666.method_391([EffectType.field_680])
    };

    // 831 obf: bootstrap.bse._lk
    static readonly field_981: { id: number; field_973: unknown; field_974: unknown } = {
        id: 6,
        field_973: FullscreenVS,
        field_974: class_117
    };

    // 831 obf: bootstrap.bse._lm
    static readonly field_982: { id: number; field_973: unknown; field_974: unknown } = {
        id: 7,
        field_973: FullscreenVS,
        field_974: class_107
    };

    // 831 obf: bootstrap.bse._lo
    static readonly field_983: { id: number; field_973: unknown; field_974: unknown } = {
        id: 8,
        field_973: FullscreenVS,
        field_974: class_47
    };

    // 831 obf: bootstrap.bse._lp
    static readonly field_984: { id: number; field_973: unknown; field_974: unknown } = {
        id: 9,
        field_973: FullscreenVS,
        field_974: class_12
    };

    // 831 obf: bootstrap.bse._lq
    static readonly field_985: { id: number; field_973: unknown; field_974: unknown } = {
        id: 10,
        field_973: FullscreenVS,
        field_974: class_101
    };

    // 831 obf: bootstrap.bse._lt
    static readonly field_986: { id: number; field_973: unknown; field_974: unknown } = {
        id: 11,
        field_973: FullscreenVS,
        field_974: class_113
    };

    // 831 obf: bootstrap.bse._lv
    static readonly field_987: { id: number; field_973: unknown; field_974: unknown } = {
        id: 12,
        field_973: FullscreenVS,
        field_974: class_136
    };

    // 831 obf: bootstrap.bse._lw
    static readonly field_651: { id: number; field_973: unknown; field_974: unknown } = {
        id: 13,
        field_973: SkyBoxVS,
        field_974: SkyBoxFS
    };

    // 831 obf: bootstrap.bse._lz
    static readonly field_988: { id: number; field_973: unknown; field_974: unknown } = {
        id: 14,
        field_973: class_86,
        field_974: class_42
    };

    // 831 obf: bootstrap.bse._mb
    static readonly field_989: { id: number; field_973: unknown; field_974: unknown } = {
        id: 15,
        field_973: FullscreenVS,
        field_974: class_9
    };

    // 831 obf: bootstrap.bse._mc
    static readonly field_990: { id: number; field_973: unknown; field_974: unknown } = {
        id: 16,
        field_973: FullscreenVS,
        field_974: class_109
    };

    // 831 obf: bootstrap.bse._md
    static readonly field_991: { id: number; field_973: unknown; field_974: unknown } = {
        id: 17,
        field_973: TerrainVS,
        field_974: TerrainSimpleFS
    };

    // 831 obf: bootstrap.bse._mf
    static readonly FXAA: { id: number; field_973: unknown; field_974: unknown } = {
        id: 18,
        field_973: FullscreenVS,
        field_974: class_85
    };

    // 831 obf: bootstrap.bse._mg
    static readonly field_655: { id: number; field_973: unknown; field_974: unknown } = {
        id: 19,
        field_973: FullscreenVS,
        field_974: class_16
    };

    // 831 obf: bootstrap.bse._mh
    static readonly field_992: { id: number; field_973: unknown; field_974: unknown } = {
        id: 20,
        field_973: class_20,
        field_974: class_17
    };

    // 831 obf: bootstrap.bse._mi
    static readonly field_993: { id: number; field_973: unknown; field_974: unknown } = {
        id: 21,
        field_973: class_127,
        field_974: class_73
    };

    // 831 obf: bootstrap.bse._mj
    static readonly field_994: { id: number; field_973: unknown; field_974: unknown } = {
        id: 22,
        field_973: FullscreenVS,
        field_974: class_61
    };

    // 831 obf: bootstrap.bse._ml
    static readonly field_995: { id: number; field_973: unknown; field_974: unknown } = {
        id: 23,
        field_973: FullscreenVS,
        field_974: ColourCorrection1FS
    };

    // 831 obf: bootstrap.bse._mo
    static readonly field_996: { id: number; field_973: unknown; field_974: unknown } = {
        id: 24,
        field_973: FullscreenVS,
        field_974: ColourCorrection2FS
    };

    // 831 obf: bootstrap.bse._mq
    static readonly field_997: { id: number; field_973: unknown; field_974: unknown } = {
        id: 25,
        field_973: FullscreenVS,
        field_974: ColourCorrection3FS
    };

    // 831 obf: bootstrap.bse._mv
    static readonly field_649: { id: number; field_973: unknown; field_974: unknown } = {
        id: 26,
        field_973: FullscreenVS,
        field_974: class_57
    };

    // 831 obf: bootstrap.bse._mw
    static readonly field_998: { id: number; field_973: unknown; field_974: unknown } = {
        id: 27,
        field_973: FullscreenVS,
        field_974: class_26
    };

    // 831 obf: bootstrap.bse._my
    static readonly field_644: { id: number; field_973: unknown; field_974: unknown } = {
        id: 28,
        field_973: FullscreenVS,
        field_974: class_59
    };

    // 831 obf: bootstrap.bse._na
    static readonly field_656: { id: number; field_973: unknown; field_974: unknown } = {
        id: 29,
        field_973: FullscreenVS,
        field_974: class_10
    };

    // 831 obf: bootstrap.bse._nf
    static readonly field_657: { id: number; field_973: unknown; field_974: unknown } = {
        id: 30,
        field_973: FullscreenVS,
        field_974: class_6
    };

    // 831 obf: bootstrap.bse._nh
    static method_392: () => number;

    // 831 obf: bootstrap.bse._ni
    static method_393: (arg0: number) => unknown;
}
// 831 obf: bootstrap.bse.c
let field_4668 = -1;
// 831 obf: bootstrap.bse.b
const field_4669: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_4669[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_4668) {
            field_4668 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 831 obf: bootstrap.bse._nh
ShaderType.method_392 = (): number => field_4668;

// 831 obf: bootstrap.bse._ni
ShaderType.method_393 = (arg0: number) => field_4669[arg0];

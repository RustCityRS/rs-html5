import { class_82 } from '../../../../unidentified/class_82';
import { class_53 } from '../../../../unidentified/class_53';
import { class_115 } from '../../../../unidentified/class_115';
import { class_162 } from '../../../../unidentified/class_162';
import { class_141 } from '../../../../unidentified/class_141';
import { class_62 } from '../../../../unidentified/class_62';
import { class_70 } from '../../../../unidentified/class_70';
import { class_129 } from '../../../../unidentified/class_129';
import { class_100 } from '../../../../unidentified/class_100';
import { class_147 } from '../../../../unidentified/class_147';
import { class_17 } from '../../../../unidentified/class_17';
import { class_134 } from '../../../../unidentified/class_134';
import { class_93 } from '../../../../unidentified/class_93';
import { class_47 } from '../../../../unidentified/class_47';
import { class_64 } from '../../../../unidentified/class_64';
import { class_113 } from '../../../../unidentified/class_113';
import { class_135 } from '../../../../unidentified/class_135';
import { class_55 } from '../../../../unidentified/class_55';
import { class_63 } from '../../../../unidentified/class_63';
import { class_160 } from '../../../../unidentified/class_160';
import { class_125 } from '../../../../unidentified/class_125';
import { class_56 } from '../../../../unidentified/class_56';
import { class_148 } from '../../../../unidentified/class_148';
import { class_37 } from '../../../../unidentified/class_37';
import { class_167 } from '../../../../unidentified/class_167';
import { class_107 } from '../../../../unidentified/class_107';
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

// 783 obf: bootstrap.ih.f
const field_4527 = new EffectList([
    EffectType.field_400,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_U: number }).TEXTUREWRAP_REPEAT_U,
    (EffectType as typeof EffectType & { TEXTUREWRAP_REPEAT_V: number }).TEXTUREWRAP_REPEAT_V
]);
// 783 obf: bootstrap.ih.c
// 783 obf: bootstrap.ih
export class ShaderType {
    private constructor() {}

    // 783 obf: bootstrap.ih._ka
    static readonly field_880: { id: number; field_829: unknown; field_830: unknown; field_881: unknown } = {
        id: 0,
        field_829: ModelGeometryVS,
        field_830: ModelGeometryFS,
        field_881: field_4527.method_678([EffectType.field_413, EffectType.field_395])
    };

    // 783 obf: bootstrap.ih._kl
    static readonly field_882: { id: number; field_829: unknown; field_830: unknown; field_881: EffectList } = {
        id: 1,
        field_829: ModelBillboardVS,
        field_830: ModelBillboardFS,
        field_881: field_4527
    };

    // 783 obf: bootstrap.ih._ko
    static readonly field_883: { id: number; field_829: unknown; field_830: unknown; field_881: unknown } = {
        id: 2,
        field_829: TerrainVS,
        field_830: TerrainFS,
        field_881: field_4527.method_678([EffectType.field_413, EffectType.field_396])
    };

    // 783 obf: bootstrap.ih._kq
    static readonly field_884: { id: number; field_829: unknown; field_830: unknown; field_881: unknown } = {
        id: 3,
        field_829: WaterVS,
        field_830: WaterFS,
        field_881: field_4527.method_678([EffectType.field_396, EffectType.field_407])
    };

    // 783 obf: bootstrap.ih._kr
    static readonly field_885: { id: number; field_829: unknown; field_830: unknown; field_881: EffectList } = {
        id: 4,
        field_829: ParticleVS,
        field_830: ParticleFS,
        field_881: field_4527
    };

    // 783 obf: bootstrap.ih._ku
    static readonly field_146: { id: number; field_829: unknown; field_830: unknown; field_881: unknown } = {
        id: 5,
        field_829: class_141,
        field_830: class_129,
        field_881: field_4527.method_678([EffectType.field_413])
    };

    // 783 obf: bootstrap.ih._kw
    static readonly field_886: { id: number; field_829: unknown; field_830: unknown } = {
        id: 6,
        field_829: FullscreenVS,
        field_830: class_53
    };

    // 783 obf: bootstrap.ih._lc
    static readonly field_887: { id: number; field_829: unknown; field_830: unknown } = {
        id: 7,
        field_829: FullscreenVS,
        field_830: class_82
    };

    // 783 obf: bootstrap.ih._le
    static readonly field_888: { id: number; field_829: unknown; field_830: unknown } = {
        id: 8,
        field_829: FullscreenVS,
        field_830: class_147
    };

    // 783 obf: bootstrap.ih._lg
    static readonly field_889: { id: number; field_829: unknown; field_830: unknown } = {
        id: 9,
        field_829: FullscreenVS,
        field_830: class_160
    };

    // 783 obf: bootstrap.ih._lj
    static readonly field_890: { id: number; field_829: unknown; field_830: unknown } = {
        id: 10,
        field_829: FullscreenVS,
        field_830: class_100
    };

    // 783 obf: bootstrap.ih._ln
    static readonly field_891: { id: number; field_829: unknown; field_830: unknown } = {
        id: 11,
        field_829: FullscreenVS,
        field_830: class_135
    };

    // 783 obf: bootstrap.ih._lo
    static readonly field_892: { id: number; field_829: unknown; field_830: unknown } = {
        id: 12,
        field_829: FullscreenVS,
        field_830: class_63
    };

    // 783 obf: bootstrap.ih._lq
    static readonly field_375: { id: number; field_829: unknown; field_830: unknown } = {
        id: 13,
        field_829: class_125,
        field_830: SkyBoxFS
    };

    // 783 obf: bootstrap.ih._ls
    static readonly field_77: { id: number; field_829: unknown; field_830: unknown } = {
        id: 14,
        field_829: class_115,
        field_830: class_37
    };

    // 783 obf: bootstrap.ih._lu
    static readonly field_893: { id: number; field_829: unknown; field_830: unknown } = {
        id: 15,
        field_829: FullscreenVS,
        field_830: class_93
    };

    // 783 obf: bootstrap.ih._lv
    static readonly field_894: { id: number; field_829: unknown; field_830: unknown } = {
        id: 16,
        field_829: FullscreenVS,
        field_830: class_162
    };

    // 783 obf: bootstrap.ih._lw
    static readonly field_895: { id: number; field_829: unknown; field_830: unknown } = {
        id: 17,
        field_829: TerrainVS,
        field_830: TerrainSimpleFS
    };

    // 783 obf: bootstrap.ih._ly
    static readonly FXAA: { id: number; field_829: unknown; field_830: unknown } = {
        id: 18,
        field_829: FullscreenVS,
        field_830: class_70
    };

    // 783 obf: bootstrap.ih._ma
    static readonly field_379: { id: number; field_829: unknown; field_830: unknown } = {
        id: 19,
        field_829: FullscreenVS,
        field_830: class_55
    };

    // 783 obf: bootstrap.ih._mc
    static readonly field_896: { id: number; field_829: unknown; field_830: unknown } = {
        id: 20,
        field_829: class_134,
        field_830: class_107
    };

    // 783 obf: bootstrap.ih._md
    static readonly field_897: { id: number; field_829: unknown; field_830: unknown } = {
        id: 21,
        field_829: class_17,
        field_830: class_62
    };

    // 783 obf: bootstrap.ih._mf
    static readonly field_898: { id: number; field_829: unknown; field_830: unknown } = {
        id: 22,
        field_829: FullscreenVS,
        field_830: class_56
    };

    // 783 obf: bootstrap.ih._mh
    static readonly field_899: { id: number; field_829: unknown; field_830: unknown } = {
        id: 23,
        field_829: FullscreenVS,
        field_830: ColourCorrection1FS
    };

    // 783 obf: bootstrap.ih._mi
    static readonly field_900: { id: number; field_829: unknown; field_830: unknown } = {
        id: 24,
        field_829: FullscreenVS,
        field_830: ColourCorrection2FS
    };

    // 783 obf: bootstrap.ih._mj
    static readonly field_901: { id: number; field_829: unknown; field_830: unknown } = {
        id: 25,
        field_829: FullscreenVS,
        field_830: ColourCorrection3FS
    };

    // 783 obf: bootstrap.ih._mk
    static readonly field_373: { id: number; field_829: unknown; field_830: unknown } = {
        id: 26,
        field_829: FullscreenVS,
        field_830: class_167
    };

    // 783 obf: bootstrap.ih._ml
    static readonly field_902: { id: number; field_829: unknown; field_830: unknown } = {
        id: 27,
        field_829: FullscreenVS,
        field_830: class_113
    };

    // 783 obf: bootstrap.ih._mn
    static readonly field_369: { id: number; field_829: unknown; field_830: unknown } = {
        id: 28,
        field_829: FullscreenVS,
        field_830: class_148
    };

    // 783 obf: bootstrap.ih._mo
    static readonly field_380: { id: number; field_829: unknown; field_830: unknown } = {
        id: 29,
        field_829: FullscreenVS,
        field_830: class_64
    };

    // 783 obf: bootstrap.ih._mp
    static readonly field_381: { id: number; field_829: unknown; field_830: unknown } = {
        id: 30,
        field_829: FullscreenVS,
        field_830: class_47
    };

    // 783 obf: bootstrap.ih._mq
    static method_679: () => number;

    // 783 obf: bootstrap.ih._mu
    static method_680: (arg0: number) => unknown;
}
// 783 obf: bootstrap.ih.b
let field_4529 = -1;
// 783 obf: bootstrap.ih.a
const field_4530: Record<number, { id: number }> = {};
for (const var1 in ShaderType) {
    const var2 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var1];
    if (var2 !== undefined && (var2 as typeof var2 & { id: unknown }).id !== undefined) {
        field_4530[(var2 as typeof var2 & { id: number }).id] = var2 as { id: number };
        if ((var2 as typeof var2 & { id: number }).id > field_4529) {
            field_4529 = (var2 as typeof var2 & { id: number }).id;
        }
    }
}

// 783 obf: bootstrap.ih._mq
ShaderType.method_679 = (): number => field_4529;

// 783 obf: bootstrap.ih._mu
ShaderType.method_680 = (arg0: number) => field_4530[arg0];

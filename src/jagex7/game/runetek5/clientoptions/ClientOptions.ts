import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { ComAppOptions } from '../../../framework/sysinitparams/ComAppOptions';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_163 } from '../../../unidentified/class_163';
import { class_20 } from '../../../unidentified/class_20';
import { class_37 } from '../../../unidentified/class_37';
import { class_77 } from '../../../unidentified/class_77';
import { class_74 } from '../../../unidentified/class_74';
import { class_129 } from '../../../unidentified/class_129';
import { class_102 } from '../../../unidentified/class_102';
import { class_156 } from '../../../unidentified/class_156';
import { class_130 } from '../../../unidentified/class_130';
import { class_158 } from '../../../unidentified/class_158';
import { class_123 } from '../../../unidentified/class_123';
import { class_174 } from '../../../unidentified/class_174';
import { class_42 } from '../../../unidentified/class_42';
import { GraphicsAutoSetup } from './GraphicsAutoSetup';
import { AnimationDetailOption } from './options/AnimationDetailOption';
import { AntialiasingOption } from './options/AntialiasingOption';
import { AntialiasingQualityOption } from './options/AntialiasingQualityOption';
import { AutoSetupOption } from './options/AutoSetupOption';
import { BrightnessOption } from './options/BrightnessOption';
import { CustomCursorsOption } from './options/CustomCursorsOption';
import { DiskCacheSizeOption } from './options/DiskCacheSizeOption';
import { DrawDistanceOption } from './options/DrawDistanceOption';
import { HardShadowsOption } from './options/HardShadowsOption';
import { LockedClientOption } from './options/LockedClientOption';
import { Option18 } from './options/Option18';
import { RemoveRoofsOption } from './options/RemoveRoofsOption';
import { VolumeOption } from './options/VolumeOption';

// 789 obf: bootstrap.kg
export interface ClientOptions {
    // 789 obf: bootstrap.kg._eah
    field_1110: AnimationDetailOption;
    // 789 obf: bootstrap.kg._eaj
    field_1111: class_42;
    // 789 obf: bootstrap.kg._eal
    field_1112: AntialiasingOption;
    // 789 obf: bootstrap.kg._ean
    field_1113: AntialiasingQualityOption;
    // 789 obf: bootstrap.kg._eao
    field_1114: class_74;
    // 789 obf: bootstrap.kg._eap
    field_1115: BrightnessOption;
    // 789 obf: bootstrap.kg._eaq
    field_1116: Option18;
    // 789 obf: bootstrap.kg._ear
    field_1117: DrawDistanceOption;
    // 789 obf: bootstrap.kg._eas
    field_1118: class_174;
    // 789 obf: bootstrap.kg._eau
    field_1119: class_130;
    // 789 obf: bootstrap.kg._eaw
    field_1120: class_20;
    // 789 obf: bootstrap.kg._eaz
    field_1121: HardShadowsOption;
    // 789 obf: bootstrap.kg._eay
    field_1122: class_123;
    // 789 obf: bootstrap.kg._eba
    field_1123: class_156;
    // 789 obf: bootstrap.kg._ebc
    field_1124: class_129;
    // 789 obf: bootstrap.kg._ebd
    field_1125: class_37;
    // 789 obf: bootstrap.kg._ebf
    field_1126: class_158;
    // 789 obf: bootstrap.kg._ebh
    field_1127: class_77;
    // 789 obf: bootstrap.kg._ebi
    field_1128: class_163;

    // 789 obf: bootstrap.kg._eaa
    method_1048: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 789 obf: bootstrap.kg._eab
    method_1049: () => unknown;

    // 789 obf: bootstrap.kg._eac
    method_1050: (arg0: unknown) => void;

    // 789 obf: bootstrap.kg._ead
    method_1051: () => unknown;
    // 789 obf: bootstrap.kg._ebj
    field_1129: CustomCursorsOption;
    // 789 obf: bootstrap.kg._ebo
    field_1130: VolumeOption;
    // 789 obf: bootstrap.kg._ebq
    field_1131: VolumeOption;
    // 789 obf: bootstrap.kg._ebs
    field_1132: VolumeOption;
    // 789 obf: bootstrap.kg._ebt
    field_1133: VolumeOption;
    // 789 obf: bootstrap.kg._ebu
    field_1134: VolumeOption;
    // 789 obf: bootstrap.kg._ebl
    field_1135: AutoSetupOption;
    // 789 obf: bootstrap.kg._ebm
    field_1109: DiskCacheSizeOption;
    // 789 obf: bootstrap.kg._ebn
    field_1136: class_102;

    // 789 obf: bootstrap.kg._eae
    method_1052: () => boolean;

    // 789 obf: bootstrap.kg._eaf
    method_1053: (arg0: boolean) => void;

    // 789 obf: bootstrap.kg._ebw
    method_1054: () => void;

    // 789 obf: bootstrap.kg._eby
    method_1046: () => Packet;

    // 789 obf: bootstrap.kg._ebz
    method_1055: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.kg._eca
    method_1056: () => number[];

    // 789 obf: bootstrap.kg._ecb
    method_1057: (
        renderer: {
            // 789 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 789 obf: bootstrap.kg._ecd
    method_1058: (
        renderer: {
            // 789 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 789 obf: bootstrap.kg._ecf
    method_1059: (
        renderer: {
            // 789 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 789 obf: bootstrap.kg._ecg
    method_1060: (
        renderer: {
            // 789 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 789 obf: bootstrap.kg._eci
    method_1061: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 789 obf: bootstrap.kg._ecj
    method_1062: (
        arg0: {
            // 789 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 789 obf: bootstrap.kg.a
// 789 obf: bootstrap.kg
export const ClientOptions = () => {
    let var1: ClientOptions;

    var1 = {} as ClientOptions;
    const var2 = ComAppOptions.field_1107;
    const var3 = 23;
    const var4 = ComAppOptions.field_1108;

    let var5: string;
    let var6: string;
    let var7: string;
    let var8: string;
    let var9: string;
    let var10: string;
    let var11: string;
    let var12: string;
    let var13: string;
    let var14: string;
    let var15: string;
    let var16: string;
    let var17: string;
    let var18: string;
    let var19: string;
    let var20: string;
    let var21: string;
    let var22: string;
    let var23: string;
    let var24: string;
    let var25: string;
    let var26: string;
    let var27: string;
    let var28: string;
    let var29: string;
    let var30: string;
    let var31: string;
    let var32: string;
    let var33: string;
    let var34: boolean | undefined = undefined;
    const var35 = 20;
    const var36 = {} as {
        // 789 obf: bootstrap._eah
        field_1110: AnimationDetailOption;
        // 789 obf: bootstrap._eaj
        field_1111: class_42;
        // 789 obf: bootstrap._eal
        field_1112: AntialiasingOption;
        // 789 obf: bootstrap._ean
        field_1113: AntialiasingQualityOption;
        // 789 obf: bootstrap._eao
        field_1114: class_74;
        // 789 obf: bootstrap._eap
        field_1115: BrightnessOption;
        // 789 obf: bootstrap._eaq
        field_1116: Option18;
        // 789 obf: bootstrap._ear
        field_1117: DrawDistanceOption;
        // 789 obf: bootstrap._eas
        field_1118: class_174;
        // 789 obf: bootstrap._eau
        field_1119: class_130;
        // 789 obf: bootstrap._eaw
        field_1120: class_20;
        // 789 obf: bootstrap._eax
        field_1137: RemoveRoofsOption;
        // 789 obf: bootstrap._eay
        field_1122: class_123;
        // 789 obf: bootstrap._eaz
        field_1121: HardShadowsOption;
        // 789 obf: bootstrap._eba
        field_1123: class_156;
        // 789 obf: bootstrap._ebc
        field_1124: class_129;
        // 789 obf: bootstrap._ebd
        field_1125: class_37;
        // 789 obf: bootstrap._ebf
        field_1126: class_158;
        // 789 obf: bootstrap._ebh
        field_1127: class_77;
        // 789 obf: bootstrap._ebi
        field_1128: class_163;
        // 789 obf: bootstrap._ebj
        field_1129: CustomCursorsOption;
        // 789 obf: bootstrap._ebl
        field_1135: AutoSetupOption;
        // 789 obf: bootstrap._ebm
        field_1109: DiskCacheSizeOption;
        // 789 obf: bootstrap._ebn
        field_1136: class_102;
        // 789 obf: bootstrap._ebo
        field_1130: VolumeOption;
        // 789 obf: bootstrap._ebq
        field_1131: VolumeOption;
        // 789 obf: bootstrap._ebs
        field_1132: VolumeOption;
        // 789 obf: bootstrap._ebt
        field_1133: VolumeOption;
        // 789 obf: bootstrap._ebu
        field_1134: VolumeOption;
    };
    var1.field_1110;
    var1.field_1111;
    var1.field_1112;
    var1.field_1113;
    var1.field_1114;
    var1.field_1115;
    var1.field_1116;
    var1.field_1117;
    var1.field_1118;
    var1.field_1119;
    var1.field_1120;
    var1.field_1121;
    var1.field_1122;
    var1.field_1123;
    var1.field_1124;
    var1.field_1125;
    var1.field_1126;
    var1.field_1127;
    var1.field_1128;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 789 obf: bootstrap.kg._eaa
    Object.defineProperty(var1, 'method_1048', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 789 obf: bootstrap.kg._eab
    var1.method_1049 = () => {
        return var37.getValue();
    };

    // 789 obf: bootstrap.kg._eac
    var1.method_1050 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 789 obf: bootstrap.kg._ead
    var1.method_1051 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1129;
    var1.field_1130;
    var1.field_1131;
    var1.field_1132;
    var1.field_1133;
    var1.field_1134;
    var1.field_1135;
    var1.field_1109;
    var1.field_1136;
    let var39 = false;

    // 789 obf: bootstrap.kg._eae
    var1.method_1052 = (): boolean => {
        return var39;
    };

    // 789 obf: bootstrap.kg._eaf
    var1.method_1053 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: unknown = LocalStoragePath.method_472('co');
    var5 = var40 + '1';
    var6 = var40 + '2';
    var8 = var40 + '3';
    var9 = var40 + '4';
    var10 = var40 + '5';
    var11 = var40 + '6';
    var12 = var40 + '7';
    var28 = var40 + '8';
    var13 = var40 + '9';
    var17 = var40 + '10';
    var19 = var40 + '11';
    var20 = var40 + '12';
    var21 = var40 + '13';
    var22 = var40 + '14';
    var23 = var40 + '15';
    var24 = var40 + '16';
    var25 = var40 + '17';
    var26 = var40 + '18';
    var27 = var40 + '19';
    var29 = var40 + '20';
    var30 = var40 + '21';
    var31 = var40 + '22';
    var32 = var40 + '23';
    var7 = var40 + '24';
    var14 = var40 + '25';
    var18 = var40 + '26';
    var16 = var40 + '27';
    var15 = var40 + '28';
    var33 = var40 + '29';
    var34 = localStorage[var5] === undefined;
    var1.field_1110 = var36.field_1110 = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1111 = var36.field_1111 = new class_42(var1, parseInt(localStorage[var5]));
    var1.field_1112 = var36.field_1112 = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.field_1113 = var36.field_1113 = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.field_1114 = var36.field_1114 = new class_74(var1, Number.parseInt(localStorage[var8], 10));
    var1.field_1115 = var36.field_1115 = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1116 = var36.field_1116 = new Option18(var1, parseInt(localStorage[var26]));
    var1.field_1117 = var36.field_1117 = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.field_1118 = var36.field_1118 = new class_174(var1, parseInt(localStorage[var11]));
    var1.field_1119 = var36.field_1119 = new class_130(var1, parseInt(localStorage[var12]));
    var1.field_1120 = var36.field_1120 = new class_20(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1137 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.field_1122 = var36.field_1122 = new class_123(var1, parseInt(localStorage[var14]));
    var1.field_1121 = var36.field_1121 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1123 = var36.field_1123 = new class_156(var1, parseInt(localStorage[var15]));
    var1.field_1124 = var36.field_1124 = new class_129(var1, parseInt(localStorage[var16]));
    var1.field_1125 = var36.field_1125 = new class_37(var1, parseInt(localStorage[var17]));
    var1.field_1126 = var36.field_1126 = new class_158(var1, parseInt(localStorage[var18]));
    var1.field_1127 = var36.field_1127 = new class_77(var1, parseInt(localStorage[var27]));
    var1.field_1128 = var36.field_1128 = new class_163(var1, parseInt(localStorage[var33]));
    var1.field_1129 = var36.field_1129 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1135 = var36.field_1135 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_1109 = var36.field_1109 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1136 = var36.field_1136 = new class_102(var1, parseInt(localStorage[var32]));
    var1.field_1130 = var36.field_1130 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1131 = var36.field_1131 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1132 = var36.field_1132 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1133 = var36.field_1133 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1134 = var36.field_1134 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 789 obf: bootstrap.kg._ebw
    var1.method_1054 = (): void => {
        localStorage[var31] = var1.field_1110.getValue();
        localStorage[var5] = var1.field_1111.getValue();
        localStorage[var6] = var1.field_1112.getValue();
        localStorage[var7] = var1.field_1113.getValue();
        localStorage[var8] = var1.field_1114.getValue();
        localStorage[var9] = var1.field_1115.getValue();
        localStorage[var26] = var1.field_1116.getValue();
        localStorage[var10] = var1.field_1117.getValue();
        localStorage[var11] = var1.field_1118.getValue();
        localStorage[var12] = var1.field_1119.getValue();
        localStorage[var28] = var1.field_1120.getValue();
        localStorage[var13] = var1.field_1121.getValue();
        localStorage[var15] = var1.field_1123.getValue();
        localStorage[var16] = var1.field_1124.getValue();
        localStorage[var17] = var1.field_1125.getValue();
        localStorage[var18] = var1.field_1126.getValue();
        localStorage[var27] = var1.field_1127.getValue();
        localStorage[var33] = var1.field_1128.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.field_1122.getValue();
        localStorage[var19] = var1.field_1129.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1135.getValue();
        localStorage[var30] = var1.field_1109.getValue();
        localStorage[var32] = var1.field_1136.getValue();
        localStorage[var20] = var1.field_1130.getValue();
        localStorage[var21] = var1.field_1131.getValue();
        localStorage[var22] = var1.field_1132.getValue();
        localStorage[var23] = var1.field_1133.getValue();
        localStorage[var24] = var1.field_1134.getValue();
    };

    // 789 obf: bootstrap.kg._eby
    var1.method_1046 = () => {
        const var1_2 = new Packet(var4);
        var1_2.method_187(var2);
        var1_2.method_187(var1.field_1110.getValue());
        var1_2.method_187(var1.field_1112.getValue());
        var1_2.method_187(var1.field_1113.getValue());
        var1_2.method_187(var1.field_1114.getValue());
        var1_2.method_187(var1.field_1115.getValue());
        var1_2.method_187(LockedClientOption.getBuildAreaValue());
        var1_2.method_187(var1.field_1117.getValue());
        var1_2.method_187(var1.field_1118.getValue());
        var1_2.method_187(LockedClientOption.getFogOnValue());
        var1_2.method_187(LockedClientOption.getGroundBlendingValue());
        var1_2.method_187(var1.field_1119.getValue());
        var1_2.method_187(LockedClientOption.getIdleAnimsValue());
        var1_2.method_187(var1.field_1120.getValue());
        var1_2.method_187(var1.field_1121.getValue());
        var1_2.method_187(var1.field_1122.getValue());
        var1_2.method_187(var1.field_1126.getValue());
        var1_2.method_187(LockedClientOption.getOrthographicValue());
        var1_2.method_187(LockedClientOption.getParticlesValue());
        var1_2.method_187(var37.getValue());
        var1_2.method_187(LockedClientOption.getMaxScreenSizeValue());
        var1_2.method_187(LockedClientOption.getSkyDetailValue());
        var1_2.method_187(var1.field_1121.getValue());
        var1_2.method_187(LockedClientOption.getTexturingValue());
        var1_2.method_187(LockedClientOption.getDefaultToolkitValue());
        var1_2.method_187(LockedClientOption.method_1042());
        var1_2.method_187(var1.field_1127.getValue());
        var1_2.method_187(LockedClientOption.method_1044());
        var1_2.method_187(var1.field_1129.getValue());
        var1_2.method_187(var1.field_1135.getValue());
        var1_2.method_187(LockedClientOption.getCPUUsageValue());
        var1_2.method_187(LockedClientOption.getLoadingScreenValue());
        var1_2.method_187(LockedClientOption.getSafeModeValue());
        var1_2.method_187(LockedClientOption.method_1045());
        var1_2.method_187(var1.field_1109.getValue());
        var1_2.method_187(var1.field_1136.getValue());
        var1_2.method_187(var1.field_1130.getValue());
        var1_2.method_187(var1.field_1131.getValue());
        var1_2.method_187(var1.field_1132.getValue());
        var1_2.method_187(var1.field_1133.getValue());
        var1_2.method_187(var1.field_1134.getValue());
        var1_2.method_187(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 789 obf: bootstrap.kg._ebz
    var1.method_1055 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_210: (arg0: unknown, arg1: unknown) => void }).method_210(arg0, arg1);
        }
    };

    // 789 obf: bootstrap.kg._eca
    var1.method_1056 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.field_1121.getValue() === HardShadowsOption.field_718) {
                var1_2.push(EffectType.field_251);
                var1_2.push(EffectType.field_611);
            }
            if (var1.field_1127.getValue() === class_77.LOW) {
                var1_2.push(EffectType.field_613);
                var1_2.push(EffectType.field_614);
            }
            if (var1.field_1120.getValue() === class_20.LOW) {
                var1_2.push(EffectType.field_595);
            }
        }
        return var1_2;
    };
    const presets: Record<
        number,
        (
            | AnimationDetailOption
            | AntialiasingOption
            | AntialiasingQualityOption
            | class_74
            | number
            | DrawDistanceOption
            | class_20
            | HardShadowsOption
            | class_77
        )[][]
    > = {};
    function reconcilePreset(): void {
        const level = var1.field_1135.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1135.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 789 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) {
        if (renderer.gl === undefined) {
            return;
        }
        for (const [option, value] of presets[level]) {
            (
                option as typeof option & {
                    setValue: (
                        arg0: {
                            // 789 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | class_20
                            | class_77
                            | class_74
                            | HardShadowsOption
                            | AnimationDetailOption
                            | DrawDistanceOption
                            | AntialiasingQualityOption
                            | AntialiasingOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1135.setValue(renderer, effects, level);
        var1.method_1054();
    }
    presets[AutoSetupOption.field_748] = [
        [var1.field_1110, AnimationDetailOption.HIGH],
        [var1.field_1112, AntialiasingOption.FXAA],
        [var1.field_1113, AntialiasingQualityOption.field_731],
        [var1.field_1114, BloomQuality.field_731],
        [var1.field_1117, DrawDistanceOption.HIGH],
        [var1.field_1120, class_20.HIGH],
        [var1.field_1121, 1],
        [var1.field_1127, class_77.HIGH]
    ];
    var1.method_1057 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_748, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.field_1110, AnimationDetailOption.HIGH],
        [var1.field_1112, AntialiasingOption.FXAA],
        [var1.field_1113, AntialiasingQualityOption.field_213],
        [var1.field_1120, class_20.HIGH],
        [var1.field_1114, BloomQuality.field_213],
        [var1.field_1121, 1],
        [var1.field_1127, class_77.HIGH],
        [var1.field_1117, DrawDistanceOption.HIGH]
    ];
    var1.method_1058 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.field_213] = [
        [var1.field_1110, AnimationDetailOption.HIGH],
        [var1.field_1112, AntialiasingOption.field_718],
        [var1.field_1113, AntialiasingQualityOption.LOW],
        [var1.field_1120, class_20.HIGH],
        [var1.field_1114, BloomQuality.LOW],
        [var1.field_1121, HardShadowsOption.field_718],
        [var1.field_1127, class_77.LOW],
        [var1.field_1117, DrawDistanceOption.field_213]
    ];
    var1.method_1059 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_213, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.field_1110, AnimationDetailOption.LOW],
        [var1.field_1112, AntialiasingOption.field_718],
        [var1.field_1113, AntialiasingQualityOption.LOW],
        [var1.field_1120, class_20.LOW],
        [var1.field_1114, BloomQuality.field_718],
        [var1.field_1121, HardShadowsOption.field_718],
        [var1.field_1127, class_77.LOW],
        [var1.field_1117, DrawDistanceOption.field_1100]
    ];
    var1.method_1060 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 789 obf: bootstrap.kg._eci
    Object.defineProperty(var1, 'method_1061', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_27(arg0);
            GraphicsAutoSetup.method_1039();
        }
    });

    // 789 obf: bootstrap.kg._ecj
    Object.defineProperty(var1, 'method_1062', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 789 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_1037() < 8192) {
                var1.method_1060(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_1040(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_544);
            const var3 = GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_1095);
            const var4 = GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_1096);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.method_1058(arg0, arg1);
            } else {
                var1.method_1059(arg0, arg1);
            }
        }
    });
    return var1;
};

import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { ComAppOptions } from '../../../framework/sysinitparams/ComAppOptions';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_101 } from '../../../unidentified/class_101';
import { class_151 } from '../../../unidentified/class_151';
import { class_72 } from '../../../unidentified/class_72';
import { class_98 } from '../../../unidentified/class_98';
import { class_154 } from '../../../unidentified/class_154';
import { class_148 } from '../../../unidentified/class_148';
import { class_138 } from '../../../unidentified/class_138';
import { class_24 } from '../../../unidentified/class_24';
import { GraphicsAutoSetup } from './GraphicsAutoSetup';
import { AnimationDetailOption } from './options/AnimationDetailOption';
import { AnisotropicFilteringOption } from './options/AnisotropicFilteringOption';
import { AntialiasingOption } from './options/AntialiasingOption';
import { AntialiasingQualityOption } from './options/AntialiasingQualityOption';
import { AutoSetupOption } from './options/AutoSetupOption';
import { BloomOption } from './options/BloomOption';
import { BrightnessOption } from './options/BrightnessOption';
import { CustomCursorsOption } from './options/CustomCursorsOption';
import { DiskCacheSizeOption } from './options/DiskCacheSizeOption';
import { DrawDistanceOption } from './options/DrawDistanceOption';
import { HardShadowsOption } from './options/HardShadowsOption';
import { LightDetailOption } from './options/LightDetailOption';
import { LockedClientOption } from './options/LockedClientOption';
import { Option18 } from './options/Option18';
import { RemoveRoofsOption } from './options/RemoveRoofsOption';
import { ShadowQualityOption } from './options/ShadowQualityOption';
import { VolumeOption } from './options/VolumeOption';
import { WaterDetailOption } from './options/WaterDetailOption';

// 822 obf: bootstrap.bve
export interface ClientOptions {
    // 822 obf: bootstrap.bve._ecx
    field_1026: AnimationDetailOption;
    // 822 obf: bootstrap.bve._ecz
    field_1027: AnisotropicFilteringOption;
    // 822 obf: bootstrap.bve._edb
    field_1028: AntialiasingOption;
    // 822 obf: bootstrap.bve._edc
    field_1029: AntialiasingQualityOption;
    // 822 obf: bootstrap.bve._edd
    field_1030: BloomOption;
    // 822 obf: bootstrap.bve._ede
    field_1031: BrightnessOption;
    // 822 obf: bootstrap.bve._edf
    field_1032: Option18;
    // 822 obf: bootstrap.bve._edg
    field_1033: DrawDistanceOption;
    // 822 obf: bootstrap.bve._edi
    field_1034: class_24;
    // 822 obf: bootstrap.bve._edj
    field_1035: class_72;
    // 822 obf: bootstrap.bve._edl
    field_1036: LightDetailOption;
    // 822 obf: bootstrap.bve._edq
    field_1037: HardShadowsOption;
    // 822 obf: bootstrap.bve._edo
    field_1038: ShadowQualityOption;
    // 822 obf: bootstrap.bve._eds
    field_1039: class_98;
    // 822 obf: bootstrap.bve._edt
    field_1040: class_148;
    // 822 obf: bootstrap.bve._edv
    field_1041: class_151;
    // 822 obf: bootstrap.bve._edw
    field_1042: class_138;
    // 822 obf: bootstrap.bve._edx
    field_1043: WaterDetailOption;
    // 822 obf: bootstrap.bve._edz
    field_1044: class_101;

    // 822 obf: bootstrap.bve._ecn
    method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 822 obf: bootstrap.bve._ecp
    method_1029: () => unknown;

    // 822 obf: bootstrap.bve._ecr
    method_1030: (arg0: unknown) => void;

    // 822 obf: bootstrap.bve._ecs
    method_1031: () => unknown;
    // 822 obf: bootstrap.bve._eea
    field_1045: CustomCursorsOption;
    // 822 obf: bootstrap.bve._eeg
    field_1046: VolumeOption;
    // 822 obf: bootstrap.bve._eei
    field_1047: VolumeOption;
    // 822 obf: bootstrap.bve._eej
    field_1048: VolumeOption;
    // 822 obf: bootstrap.bve._eek
    field_1049: VolumeOption;
    // 822 obf: bootstrap.bve._eel
    field_1050: VolumeOption;
    // 822 obf: bootstrap.bve._eeb
    field_1051: AutoSetupOption;
    // 822 obf: bootstrap.bve._eed
    field_1023: DiskCacheSizeOption;
    // 822 obf: bootstrap.bve._eee
    field_1052: class_154;

    // 822 obf: bootstrap.bve._ecu
    method_1032: () => boolean;

    // 822 obf: bootstrap.bve._ecv
    method_1033: (arg0: boolean) => void;

    // 822 obf: bootstrap.bve._eem
    method_1034: () => void;

    // 822 obf: bootstrap.bve._eeo
    method_1026: () => Packet;

    // 822 obf: bootstrap.bve._eep
    method_1035: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap.bve._eeq
    method_1036: () => number[];

    // 822 obf: bootstrap.bve._eer
    method_1037: (
        renderer: {
            // 822 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 822 obf: bootstrap.bve._eet
    method_1038: (
        renderer: {
            // 822 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 822 obf: bootstrap.bve._eev
    method_1039: (
        renderer: {
            // 822 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 822 obf: bootstrap.bve._eew
    method_1040: (
        renderer: {
            // 822 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 822 obf: bootstrap.bve._eey
    method_1041: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 822 obf: bootstrap.bve._eez
    method_1042: (
        arg0: {
            // 822 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 822 obf: bootstrap.bve.a
// 822 obf: bootstrap.bve
export const ClientOptions = () => {
    let var1: ClientOptions;

    var1 = {} as ClientOptions;
    const var2 = ComAppOptions.field_1021;
    const var3 = 23;
    const var4 = ComAppOptions.field_1022;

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
        // 822 obf: bootstrap._ecx
        field_1026: AnimationDetailOption;
        // 822 obf: bootstrap._ecz
        field_1027: AnisotropicFilteringOption;
        // 822 obf: bootstrap._edb
        field_1028: AntialiasingOption;
        // 822 obf: bootstrap._edc
        field_1029: AntialiasingQualityOption;
        // 822 obf: bootstrap._edd
        field_1030: BloomOption;
        // 822 obf: bootstrap._ede
        field_1031: BrightnessOption;
        // 822 obf: bootstrap._edf
        field_1032: Option18;
        // 822 obf: bootstrap._edg
        field_1033: DrawDistanceOption;
        // 822 obf: bootstrap._edi
        field_1034: class_24;
        // 822 obf: bootstrap._edj
        field_1035: class_72;
        // 822 obf: bootstrap._edl
        field_1036: LightDetailOption;
        // 822 obf: bootstrap._edm
        field_1053: RemoveRoofsOption;
        // 822 obf: bootstrap._edo
        field_1038: ShadowQualityOption;
        // 822 obf: bootstrap._edq
        field_1037: HardShadowsOption;
        // 822 obf: bootstrap._eds
        field_1039: class_98;
        // 822 obf: bootstrap._edt
        field_1040: class_148;
        // 822 obf: bootstrap._edv
        field_1041: class_151;
        // 822 obf: bootstrap._edw
        field_1042: class_138;
        // 822 obf: bootstrap._edx
        field_1043: WaterDetailOption;
        // 822 obf: bootstrap._edz
        field_1044: class_101;
        // 822 obf: bootstrap._eea
        field_1045: CustomCursorsOption;
        // 822 obf: bootstrap._eeb
        field_1051: AutoSetupOption;
        // 822 obf: bootstrap._eed
        field_1023: DiskCacheSizeOption;
        // 822 obf: bootstrap._eee
        field_1052: class_154;
        // 822 obf: bootstrap._eeg
        field_1046: VolumeOption;
        // 822 obf: bootstrap._eei
        field_1047: VolumeOption;
        // 822 obf: bootstrap._eej
        field_1048: VolumeOption;
        // 822 obf: bootstrap._eek
        field_1049: VolumeOption;
        // 822 obf: bootstrap._eel
        field_1050: VolumeOption;
    };
    var1.field_1026;
    var1.field_1027;
    var1.field_1028;
    var1.field_1029;
    var1.field_1030;
    var1.field_1031;
    var1.field_1032;
    var1.field_1033;
    var1.field_1034;
    var1.field_1035;
    var1.field_1036;
    var1.field_1037;
    var1.field_1038;
    var1.field_1039;
    var1.field_1040;
    var1.field_1041;
    var1.field_1042;
    var1.field_1043;
    var1.field_1044;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 822 obf: bootstrap.bve._ecn
    Object.defineProperty(var1, 'method_1028', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 822 obf: bootstrap.bve._ecp
    var1.method_1029 = () => {
        return var37.getValue();
    };

    // 822 obf: bootstrap.bve._ecr
    var1.method_1030 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 822 obf: bootstrap.bve._ecs
    var1.method_1031 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1045;
    var1.field_1046;
    var1.field_1047;
    var1.field_1048;
    var1.field_1049;
    var1.field_1050;
    var1.field_1051;
    var1.field_1023;
    var1.field_1052;
    let var39 = false;

    // 822 obf: bootstrap.bve._ecu
    var1.method_1032 = (): boolean => {
        return var39;
    };

    // 822 obf: bootstrap.bve._ecv
    var1.method_1033 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: unknown = LocalStoragePath.method_263('co');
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
    var1.field_1026 = var36.field_1026 = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1027 = var36.field_1027 = new AnisotropicFilteringOption(var1, parseInt(localStorage[var5]));
    var1.field_1028 = var36.field_1028 = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.field_1029 = var36.field_1029 = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.field_1030 = var36.field_1030 = new BloomOption(var1, Number.parseInt(localStorage[var8], 10));
    var1.field_1031 = var36.field_1031 = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1032 = var36.field_1032 = new Option18(var1, parseInt(localStorage[var26]));
    var1.field_1033 = var36.field_1033 = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.field_1034 = var36.field_1034 = new class_24(var1, parseInt(localStorage[var11]));
    var1.field_1035 = var36.field_1035 = new class_72(var1, parseInt(localStorage[var12]));
    var1.field_1036 = var36.field_1036 = new LightDetailOption(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1053 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.field_1038 = var36.field_1038 = new ShadowQualityOption(var1, parseInt(localStorage[var14]));
    var1.field_1037 = var36.field_1037 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1039 = var36.field_1039 = new class_98(var1, parseInt(localStorage[var15]));
    var1.field_1040 = var36.field_1040 = new class_148(var1, parseInt(localStorage[var16]));
    var1.field_1041 = var36.field_1041 = new class_151(var1, parseInt(localStorage[var17]));
    var1.field_1042 = var36.field_1042 = new class_138(var1, parseInt(localStorage[var18]));
    var1.field_1043 = var36.field_1043 = new WaterDetailOption(var1, parseInt(localStorage[var27]));
    var1.field_1044 = var36.field_1044 = new class_101(var1, parseInt(localStorage[var33]));
    var1.field_1045 = var36.field_1045 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1051 = var36.field_1051 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_1023 = var36.field_1023 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1052 = var36.field_1052 = new class_154(var1, parseInt(localStorage[var32]));
    var1.field_1046 = var36.field_1046 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1047 = var36.field_1047 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1048 = var36.field_1048 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1049 = var36.field_1049 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1050 = var36.field_1050 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 822 obf: bootstrap.bve._eem
    var1.method_1034 = (): void => {
        localStorage[var31] = var1.field_1026.getValue();
        localStorage[var5] = var1.field_1027.getValue();
        localStorage[var6] = var1.field_1028.getValue();
        localStorage[var7] = var1.field_1029.getValue();
        localStorage[var8] = var1.field_1030.getValue();
        localStorage[var9] = var1.field_1031.getValue();
        localStorage[var26] = var1.field_1032.getValue();
        localStorage[var10] = var1.field_1033.getValue();
        localStorage[var11] = var1.field_1034.getValue();
        localStorage[var12] = var1.field_1035.getValue();
        localStorage[var28] = var1.field_1036.getValue();
        localStorage[var13] = var1.field_1037.getValue();
        localStorage[var15] = var1.field_1039.getValue();
        localStorage[var16] = var1.field_1040.getValue();
        localStorage[var17] = var1.field_1041.getValue();
        localStorage[var18] = var1.field_1042.getValue();
        localStorage[var27] = var1.field_1043.getValue();
        localStorage[var33] = var1.field_1044.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.field_1038.getValue();
        localStorage[var19] = var1.field_1045.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1051.getValue();
        localStorage[var30] = var1.field_1023.getValue();
        localStorage[var32] = var1.field_1052.getValue();
        localStorage[var20] = var1.field_1046.getValue();
        localStorage[var21] = var1.field_1047.getValue();
        localStorage[var22] = var1.field_1048.getValue();
        localStorage[var23] = var1.field_1049.getValue();
        localStorage[var24] = var1.field_1050.getValue();
    };

    // 822 obf: bootstrap.bve._eeo
    var1.method_1026 = () => {
        const var1_2 = new Packet(var4);
        var1_2.method_119(var2);
        var1_2.method_119(var1.field_1026.getValue());
        var1_2.method_119(var1.field_1028.getValue());
        var1_2.method_119(var1.field_1029.getValue());
        var1_2.method_119(var1.field_1030.getValue());
        var1_2.method_119(var1.field_1031.getValue());
        var1_2.method_119(LockedClientOption.getBuildAreaValue());
        var1_2.method_119(var1.field_1033.getValue());
        var1_2.method_119(var1.field_1034.getValue());
        var1_2.method_119(LockedClientOption.getFogOnValue());
        var1_2.method_119(LockedClientOption.getGroundBlendingValue());
        var1_2.method_119(var1.field_1035.getValue());
        var1_2.method_119(LockedClientOption.getIdleAnimsValue());
        var1_2.method_119(var1.field_1036.getValue());
        var1_2.method_119(var1.field_1037.getValue());
        var1_2.method_119(var1.field_1038.getValue());
        var1_2.method_119(var1.field_1042.getValue());
        var1_2.method_119(LockedClientOption.getOrthographicValue());
        var1_2.method_119(LockedClientOption.getParticlesValue());
        var1_2.method_119(var37.getValue());
        var1_2.method_119(LockedClientOption.getMaxScreenSizeValue());
        var1_2.method_119(LockedClientOption.getSkyDetailValue());
        var1_2.method_119(var1.field_1037.getValue());
        var1_2.method_119(LockedClientOption.getTexturingValue());
        var1_2.method_119(LockedClientOption.getDefaultToolkitValue());
        var1_2.method_119(LockedClientOption.method_1022());
        var1_2.method_119(var1.field_1043.getValue());
        var1_2.method_119(LockedClientOption.method_1024());
        var1_2.method_119(var1.field_1045.getValue());
        var1_2.method_119(var1.field_1051.getValue());
        var1_2.method_119(LockedClientOption.getCPUUsageValue());
        var1_2.method_119(LockedClientOption.getLoadingScreenValue());
        var1_2.method_119(LockedClientOption.getSafeModeValue());
        var1_2.method_119(LockedClientOption.method_1025());
        var1_2.method_119(var1.field_1023.getValue());
        var1_2.method_119(var1.field_1052.getValue());
        var1_2.method_119(var1.field_1046.getValue());
        var1_2.method_119(var1.field_1047.getValue());
        var1_2.method_119(var1.field_1048.getValue());
        var1_2.method_119(var1.field_1049.getValue());
        var1_2.method_119(var1.field_1050.getValue());
        var1_2.method_119(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 822 obf: bootstrap.bve._eep
    var1.method_1035 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_209: (arg0: unknown, arg1: unknown) => void }).method_209(arg0, arg1);
        }
    };

    // 822 obf: bootstrap.bve._eeq
    var1.method_1036 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.field_1037.getValue() === HardShadowsOption.field_526) {
                var1_2.push(EffectType.field_126);
                var1_2.push(EffectType.field_141);
            }
            if (var1.field_1043.getValue() === WaterDetailOption.LOW) {
                var1_2.push(EffectType.field_143);
                var1_2.push(EffectType.field_144);
            }
            if (var1.field_1036.getValue() === LightDetailOption.LOW) {
                var1_2.push(EffectType.field_122);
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
            | BloomOption
            | number
            | DrawDistanceOption
            | LightDetailOption
            | HardShadowsOption
            | WaterDetailOption
        )[][]
    > = {};
    function reconcilePreset(): void {
        const level = var1.field_1051.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1051.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 822 obf: bootstrap.gl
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
                            // 822 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | WaterDetailOption
                            | AntialiasingOption
                            | HardShadowsOption
                            | AntialiasingQualityOption
                            | LightDetailOption
                            | AnimationDetailOption
                            | BloomOption
                            | DrawDistanceOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1051.setValue(renderer, effects, level);
        var1.method_1034();
    }
    presets[AutoSetupOption.field_557] = [
        [var1.field_1026, AnimationDetailOption.HIGH],
        [var1.field_1028, AntialiasingOption.FXAA],
        [var1.field_1029, AntialiasingQualityOption.field_397],
        [var1.field_1030, BloomQuality.field_397],
        [var1.field_1033, DrawDistanceOption.HIGH],
        [var1.field_1036, LightDetailOption.HIGH],
        [var1.field_1037, 1],
        [var1.field_1043, WaterDetailOption.HIGH]
    ];
    var1.method_1037 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_557, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.field_1026, AnimationDetailOption.HIGH],
        [var1.field_1028, AntialiasingOption.FXAA],
        [var1.field_1029, AntialiasingQualityOption.field_206],
        [var1.field_1036, LightDetailOption.HIGH],
        [var1.field_1030, BloomQuality.field_206],
        [var1.field_1037, 1],
        [var1.field_1043, WaterDetailOption.HIGH],
        [var1.field_1033, DrawDistanceOption.HIGH]
    ];
    var1.method_1038 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.field_206] = [
        [var1.field_1026, AnimationDetailOption.HIGH],
        [var1.field_1028, AntialiasingOption.field_526],
        [var1.field_1029, AntialiasingQualityOption.LOW],
        [var1.field_1036, LightDetailOption.HIGH],
        [var1.field_1030, BloomQuality.LOW],
        [var1.field_1037, HardShadowsOption.field_526],
        [var1.field_1043, WaterDetailOption.LOW],
        [var1.field_1033, DrawDistanceOption.field_206]
    ];
    var1.method_1039 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_206, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.field_1026, AnimationDetailOption.LOW],
        [var1.field_1028, AntialiasingOption.field_526],
        [var1.field_1029, AntialiasingQualityOption.LOW],
        [var1.field_1036, LightDetailOption.LOW],
        [var1.field_1030, BloomQuality.field_526],
        [var1.field_1037, HardShadowsOption.field_526],
        [var1.field_1043, WaterDetailOption.LOW],
        [var1.field_1033, DrawDistanceOption.field_1024]
    ];
    var1.method_1040 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 822 obf: bootstrap.bve._eey
    Object.defineProperty(var1, 'method_1041', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_1(arg0);
            GraphicsAutoSetup.method_1019();
        }
    });

    // 822 obf: bootstrap.bve._eez
    Object.defineProperty(var1, 'method_1042', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 822 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_1017() < 8192) {
                var1.method_1040(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_1020(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_386);
            const var3 = GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_1008);
            const var4 = GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_1009);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.method_1038(arg0, arg1);
            } else {
                var1.method_1039(arg0, arg1);
            }
        }
    });
    return var1;
};

import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { ComAppOptions } from '../../../framework/sysinitparams/ComAppOptions';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_124 } from '../../../unidentified/class_124';
import { class_129 } from '../../../unidentified/class_129';
import { class_80 } from '../../../unidentified/class_80';
import { class_58 } from '../../../unidentified/class_58';
import { class_49 } from '../../../unidentified/class_49';
import { class_92 } from '../../../unidentified/class_92';
import { class_31 } from '../../../unidentified/class_31';
import { class_138 } from '../../../unidentified/class_138';
import { GraphicsAutoSetup } from './GraphicsAutoSetup';
import { AnimationDetailOption } from './options/AnimationDetailOption';
import { AnisotropicFilteringOption } from './options/AnisotropicFilteringOption';
import { AntialiasingOption } from './options/AntialiasingOption';
import { AntialiasingQualityOption } from './options/AntialiasingQualityOption';
import { AutoSetupOption } from './options/AutoSetupOption';
import { BloomOption } from './options/BloomOption';
import { BrightnessOption } from './options/BrightnessOption';
import { ConsoleOption } from './options/ConsoleOption';
import { CustomCursorsOption } from './options/CustomCursorsOption';
import { DiskCacheSizeOption } from './options/DiskCacheSizeOption';
import { DrawDistanceOption } from './options/DrawDistanceOption';
import { HardShadowsOption } from './options/HardShadowsOption';
import { LightDetailOption } from './options/LightDetailOption';
import { LockedClientOption } from './options/LockedClientOption';
import { Option18 } from './options/Option18';
import { RemoveRoofsOption } from './options/RemoveRoofsOption';
import { VolumeOption } from './options/VolumeOption';
import { WaterDetailOption } from './options/WaterDetailOption';

// 831 obf: bootstrap.ve
export interface ClientOptions {
    // 831 obf: bootstrap.ve._edb
    field_1878: AnimationDetailOption;
    // 831 obf: bootstrap.ve._edc
    field_1879: AnisotropicFilteringOption;
    // 831 obf: bootstrap.ve._ede
    field_1880: AntialiasingOption;
    // 831 obf: bootstrap.ve._edg
    field_1881: AntialiasingQualityOption;
    // 831 obf: bootstrap.ve._edi
    field_1882: BloomOption;
    // 831 obf: bootstrap.ve._edj
    field_1883: BrightnessOption;
    // 831 obf: bootstrap.ve._edl
    field_1884: Option18;
    // 831 obf: bootstrap.ve._edm
    field_1885: DrawDistanceOption;
    // 831 obf: bootstrap.ve._edo
    field_1886: class_80;
    // 831 obf: bootstrap.ve._edq
    field_1887: class_124;
    // 831 obf: bootstrap.ve._edr
    field_1888: LightDetailOption;
    // 831 obf: bootstrap.ve._edv
    field_1889: HardShadowsOption;
    // 831 obf: bootstrap.ve._edt
    field_1890: class_31;
    // 831 obf: bootstrap.ve._edw
    field_1891: class_58;
    // 831 obf: bootstrap.ve._edx
    field_1892: class_49;
    // 831 obf: bootstrap.ve._edz
    field_1893: class_92;
    // 831 obf: bootstrap.ve._eeb
    field_1894: class_138;
    // 831 obf: bootstrap.ve._eed
    field_1895: WaterDetailOption;
    // 831 obf: bootstrap.ve._eee
    field_1896: class_129;

    // 831 obf: bootstrap.ve._ecs
    method_1422: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 831 obf: bootstrap.ve._ect
    method_1423: () => unknown;

    // 831 obf: bootstrap.ve._ecv
    method_1424: (arg0: unknown) => void;

    // 831 obf: bootstrap.ve._ecw
    method_1425: () => unknown;
    // 831 obf: bootstrap.ve._eeg
    field_1897: CustomCursorsOption;
    // 831 obf: bootstrap.ve._eem
    field_1898: VolumeOption;
    // 831 obf: bootstrap.ve._eeo
    field_1899: VolumeOption;
    // 831 obf: bootstrap.ve._eep
    field_1900: VolumeOption;
    // 831 obf: bootstrap.ve._eer
    field_1901: VolumeOption;
    // 831 obf: bootstrap.ve._ees
    field_1902: VolumeOption;
    // 831 obf: bootstrap.ve._eeh
    field_1903: AutoSetupOption;
    // 831 obf: bootstrap.ve._eei
    field_1869: DiskCacheSizeOption;
    // 831 obf: bootstrap.ve._eek
    field_1904: ConsoleOption;

    // 831 obf: bootstrap.ve._ecy
    method_1426: () => boolean;

    // 831 obf: bootstrap.ve._eda
    method_1427: (arg0: boolean) => void;

    // 831 obf: bootstrap.ve._eeu
    method_1428: () => void;

    // 831 obf: bootstrap.ve._eev
    method_1421: () => Packet;

    // 831 obf: bootstrap.ve._eew
    method_1429: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.ve._eey
    method_1430: () => number[];

    // 831 obf: bootstrap.ve._eez
    method_1431: (
        renderer: {
            // 831 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 831 obf: bootstrap.ve._efb
    method_1432: (
        renderer: {
            // 831 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 831 obf: bootstrap.ve._efc
    method_1433: (
        renderer: {
            // 831 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 831 obf: bootstrap.ve._efe
    method_1434: (
        renderer: {
            // 831 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 831 obf: bootstrap.ve._efg
    method_1435: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 831 obf: bootstrap.ve._efh
    method_1436: (
        arg0: {
            // 831 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 831 obf: bootstrap.ve.a
// 831 obf: bootstrap.ve
export const ClientOptions = () => {
    let var1: ClientOptions;

    var1 = {} as ClientOptions;
    const var2 = ComAppOptions.field_1867;
    const var3 = 23;
    const var4 = ComAppOptions.field_1868;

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
        // 831 obf: bootstrap._edb
        field_1878: AnimationDetailOption;
        // 831 obf: bootstrap._edc
        field_1879: AnisotropicFilteringOption;
        // 831 obf: bootstrap._ede
        field_1880: AntialiasingOption;
        // 831 obf: bootstrap._edg
        field_1881: AntialiasingQualityOption;
        // 831 obf: bootstrap._edi
        field_1882: BloomOption;
        // 831 obf: bootstrap._edj
        field_1883: BrightnessOption;
        // 831 obf: bootstrap._edl
        field_1884: Option18;
        // 831 obf: bootstrap._edm
        field_1885: DrawDistanceOption;
        // 831 obf: bootstrap._edo
        field_1886: class_80;
        // 831 obf: bootstrap._edq
        field_1887: class_124;
        // 831 obf: bootstrap._edr
        field_1888: LightDetailOption;
        // 831 obf: bootstrap._eds
        field_1905: RemoveRoofsOption;
        // 831 obf: bootstrap._edt
        field_1890: class_31;
        // 831 obf: bootstrap._edv
        field_1889: HardShadowsOption;
        // 831 obf: bootstrap._edw
        field_1891: class_58;
        // 831 obf: bootstrap._edx
        field_1892: class_49;
        // 831 obf: bootstrap._edz
        field_1893: class_92;
        // 831 obf: bootstrap._eeb
        field_1894: class_138;
        // 831 obf: bootstrap._eed
        field_1895: WaterDetailOption;
        // 831 obf: bootstrap._eee
        field_1896: class_129;
        // 831 obf: bootstrap._eeg
        field_1897: CustomCursorsOption;
        // 831 obf: bootstrap._eeh
        field_1903: AutoSetupOption;
        // 831 obf: bootstrap._eei
        field_1869: DiskCacheSizeOption;
        // 831 obf: bootstrap._eek
        field_1904: ConsoleOption;
        // 831 obf: bootstrap._eem
        field_1898: VolumeOption;
        // 831 obf: bootstrap._eeo
        field_1899: VolumeOption;
        // 831 obf: bootstrap._eep
        field_1900: VolumeOption;
        // 831 obf: bootstrap._eer
        field_1901: VolumeOption;
        // 831 obf: bootstrap._ees
        field_1902: VolumeOption;
    };
    var1.field_1878;
    var1.field_1879;
    var1.field_1880;
    var1.field_1881;
    var1.field_1882;
    var1.field_1883;
    var1.field_1884;
    var1.field_1885;
    var1.field_1886;
    var1.field_1887;
    var1.field_1888;
    var1.field_1889;
    var1.field_1890;
    var1.field_1891;
    var1.field_1892;
    var1.field_1893;
    var1.field_1894;
    var1.field_1895;
    var1.field_1896;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 831 obf: bootstrap.ve._ecs
    Object.defineProperty(var1, 'method_1422', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 831 obf: bootstrap.ve._ect
    var1.method_1423 = () => {
        return var37.getValue();
    };

    // 831 obf: bootstrap.ve._ecv
    var1.method_1424 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 831 obf: bootstrap.ve._ecw
    var1.method_1425 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1897;
    var1.field_1898;
    var1.field_1899;
    var1.field_1900;
    var1.field_1901;
    var1.field_1902;
    var1.field_1903;
    var1.field_1869;
    var1.field_1904;
    let var39 = false;

    // 831 obf: bootstrap.ve._ecy
    var1.method_1426 = (): boolean => {
        return var39;
    };

    // 831 obf: bootstrap.ve._eda
    var1.method_1427 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: unknown = LocalStoragePath.method_61('co');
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
    var1.field_1878 = var36.field_1878 = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1879 = var36.field_1879 = new AnisotropicFilteringOption(var1, parseInt(localStorage[var5]));
    var1.field_1880 = var36.field_1880 = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.field_1881 = var36.field_1881 = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.field_1882 = var36.field_1882 = new BloomOption(var1, Number.parseInt(localStorage[var8], 10));
    var1.field_1883 = var36.field_1883 = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1884 = var36.field_1884 = new Option18(var1, parseInt(localStorage[var26]));
    var1.field_1885 = var36.field_1885 = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.field_1886 = var36.field_1886 = new class_80(var1, parseInt(localStorage[var11]));
    var1.field_1887 = var36.field_1887 = new class_124(var1, parseInt(localStorage[var12]));
    var1.field_1888 = var36.field_1888 = new LightDetailOption(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1905 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.field_1890 = var36.field_1890 = new class_31(var1, parseInt(localStorage[var14]));
    var1.field_1889 = var36.field_1889 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1891 = var36.field_1891 = new class_58(var1, parseInt(localStorage[var15]));
    var1.field_1892 = var36.field_1892 = new class_49(var1, parseInt(localStorage[var16]));
    var1.field_1893 = var36.field_1893 = new class_92(var1, parseInt(localStorage[var17]));
    var1.field_1894 = var36.field_1894 = new class_138(var1, parseInt(localStorage[var18]));
    var1.field_1895 = var36.field_1895 = new WaterDetailOption(var1, parseInt(localStorage[var27]));
    var1.field_1896 = var36.field_1896 = new class_129(var1, parseInt(localStorage[var33]));
    var1.field_1897 = var36.field_1897 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1903 = var36.field_1903 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_1869 = var36.field_1869 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1904 = var36.field_1904 = new ConsoleOption(var1, parseInt(localStorage[var32]));
    var1.field_1898 = var36.field_1898 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1899 = var36.field_1899 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1900 = var36.field_1900 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1901 = var36.field_1901 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1902 = var36.field_1902 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 831 obf: bootstrap.ve._eeu
    var1.method_1428 = (): void => {
        localStorage[var31] = var1.field_1878.getValue();
        localStorage[var5] = var1.field_1879.getValue();
        localStorage[var6] = var1.field_1880.getValue();
        localStorage[var7] = var1.field_1881.getValue();
        localStorage[var8] = var1.field_1882.getValue();
        localStorage[var9] = var1.field_1883.getValue();
        localStorage[var26] = var1.field_1884.getValue();
        localStorage[var10] = var1.field_1885.getValue();
        localStorage[var11] = var1.field_1886.getValue();
        localStorage[var12] = var1.field_1887.getValue();
        localStorage[var28] = var1.field_1888.getValue();
        localStorage[var13] = var1.field_1889.getValue();
        localStorage[var15] = var1.field_1891.getValue();
        localStorage[var16] = var1.field_1892.getValue();
        localStorage[var17] = var1.field_1893.getValue();
        localStorage[var18] = var1.field_1894.getValue();
        localStorage[var27] = var1.field_1895.getValue();
        localStorage[var33] = var1.field_1896.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.field_1890.getValue();
        localStorage[var19] = var1.field_1897.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1903.getValue();
        localStorage[var30] = var1.field_1869.getValue();
        localStorage[var32] = var1.field_1904.getValue();
        localStorage[var20] = var1.field_1898.getValue();
        localStorage[var21] = var1.field_1899.getValue();
        localStorage[var22] = var1.field_1900.getValue();
        localStorage[var23] = var1.field_1901.getValue();
        localStorage[var24] = var1.field_1902.getValue();
    };

    // 831 obf: bootstrap.ve._eev
    var1.method_1421 = () => {
        const var1_2 = new Packet(var4);
        var1_2.method_210(var2);
        var1_2.method_210(var1.field_1878.getValue());
        var1_2.method_210(var1.field_1880.getValue());
        var1_2.method_210(var1.field_1881.getValue());
        var1_2.method_210(var1.field_1882.getValue());
        var1_2.method_210(var1.field_1883.getValue());
        var1_2.method_210(LockedClientOption.getBuildAreaValue());
        var1_2.method_210(var1.field_1885.getValue());
        var1_2.method_210(var1.field_1886.getValue());
        var1_2.method_210(LockedClientOption.getFogOnValue());
        var1_2.method_210(LockedClientOption.getGroundBlendingValue());
        var1_2.method_210(var1.field_1887.getValue());
        var1_2.method_210(LockedClientOption.getIdleAnimsValue());
        var1_2.method_210(var1.field_1888.getValue());
        var1_2.method_210(var1.field_1889.getValue());
        var1_2.method_210(var1.field_1890.getValue());
        var1_2.method_210(var1.field_1894.getValue());
        var1_2.method_210(LockedClientOption.getOrthographicValue());
        var1_2.method_210(LockedClientOption.getParticlesValue());
        var1_2.method_210(var37.getValue());
        var1_2.method_210(LockedClientOption.getMaxScreenSizeValue());
        var1_2.method_210(LockedClientOption.getSkyDetailValue());
        var1_2.method_210(var1.field_1889.getValue());
        var1_2.method_210(LockedClientOption.getTexturingValue());
        var1_2.method_210(LockedClientOption.getDefaultToolkitValue());
        var1_2.method_210(LockedClientOption.method_1381());
        var1_2.method_210(var1.field_1895.getValue());
        var1_2.method_210(LockedClientOption.method_1383());
        var1_2.method_210(var1.field_1897.getValue());
        var1_2.method_210(var1.field_1903.getValue());
        var1_2.method_210(LockedClientOption.getCPUUsageValue());
        var1_2.method_210(LockedClientOption.getLoadingScreenValue());
        var1_2.method_210(LockedClientOption.getSafeModeValue());
        var1_2.method_210(LockedClientOption.method_1384());
        var1_2.method_210(var1.field_1869.getValue());
        var1_2.method_210(var1.field_1904.getValue());
        var1_2.method_210(var1.field_1898.getValue());
        var1_2.method_210(var1.field_1899.getValue());
        var1_2.method_210(var1.field_1900.getValue());
        var1_2.method_210(var1.field_1901.getValue());
        var1_2.method_210(var1.field_1902.getValue());
        var1_2.method_210(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 831 obf: bootstrap.ve._eew
    var1.method_1429 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_141: (arg0: unknown, arg1: unknown) => void }).method_141(arg0, arg1);
        }
    };

    // 831 obf: bootstrap.ve._eey
    var1.method_1430 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.field_1889.getValue() === HardShadowsOption.field_1103) {
                var1_2.push(EffectType.field_668);
                var1_2.push(EffectType.field_681);
            }
            if (var1.field_1895.getValue() === WaterDetailOption.LOW) {
                var1_2.push(EffectType.field_683);
                var1_2.push(EffectType.field_684);
            }
            if (var1.field_1888.getValue() === LightDetailOption.LOW) {
                var1_2.push(EffectType.field_664);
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
        const level = var1.field_1903.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1903.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 831 obf: bootstrap.gl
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
                            // 831 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | DrawDistanceOption
                            | AntialiasingQualityOption
                            | LightDetailOption
                            | HardShadowsOption
                            | BloomOption
                            | WaterDetailOption
                            | AntialiasingOption
                            | AnimationDetailOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1903.setValue(renderer, effects, level);
        var1.method_1428();
    }
    presets[AutoSetupOption.field_1114] = [
        [var1.field_1878, AnimationDetailOption.HIGH],
        [var1.field_1880, AntialiasingOption.FXAA],
        [var1.field_1881, AntialiasingQualityOption.field_1104],
        [var1.field_1882, BloomQuality.field_1104],
        [var1.field_1885, DrawDistanceOption.HIGH],
        [var1.field_1888, LightDetailOption.HIGH],
        [var1.field_1889, 1],
        [var1.field_1895, WaterDetailOption.HIGH]
    ];
    var1.method_1431 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_1114, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.field_1878, AnimationDetailOption.HIGH],
        [var1.field_1880, AntialiasingOption.FXAA],
        [var1.field_1881, AntialiasingQualityOption.field_891],
        [var1.field_1888, LightDetailOption.HIGH],
        [var1.field_1882, BloomQuality.field_891],
        [var1.field_1889, 1],
        [var1.field_1895, WaterDetailOption.HIGH],
        [var1.field_1885, DrawDistanceOption.HIGH]
    ];
    var1.method_1432 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.field_891] = [
        [var1.field_1878, AnimationDetailOption.HIGH],
        [var1.field_1880, AntialiasingOption.field_1103],
        [var1.field_1881, AntialiasingQualityOption.LOW],
        [var1.field_1888, LightDetailOption.HIGH],
        [var1.field_1882, BloomQuality.LOW],
        [var1.field_1889, HardShadowsOption.field_1103],
        [var1.field_1895, WaterDetailOption.LOW],
        [var1.field_1885, DrawDistanceOption.field_891]
    ];
    var1.method_1433 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_891, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.field_1878, AnimationDetailOption.LOW],
        [var1.field_1880, AntialiasingOption.field_1103],
        [var1.field_1881, AntialiasingQualityOption.LOW],
        [var1.field_1888, LightDetailOption.LOW],
        [var1.field_1882, BloomQuality.field_1103],
        [var1.field_1889, HardShadowsOption.field_1103],
        [var1.field_1895, WaterDetailOption.LOW],
        [var1.field_1885, DrawDistanceOption.field_1624]
    ];
    var1.method_1434 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 831 obf: bootstrap.ve._efg
    Object.defineProperty(var1, 'method_1435', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_21(arg0);
            GraphicsAutoSetup.method_1418();
        }
    });

    // 831 obf: bootstrap.ve._efh
    Object.defineProperty(var1, 'method_1436', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 831 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_1416() < 8192) {
                var1.method_1434(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_1419(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_648);
            const var3 = GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_1860);
            const var4 = GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_1861);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.method_1432(arg0, arg1);
            } else {
                var1.method_1433(arg0, arg1);
            }
        }
    });
    return var1;
};

import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { ComAppOptions } from '../../../framework/sysinitparams/ComAppOptions';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_82 } from '../../../unidentified/class_82';
import { class_67 } from '../../../unidentified/class_67';
import { class_69 } from '../../../unidentified/class_69';
import { class_74 } from '../../../unidentified/class_74';
import { class_94 } from '../../../unidentified/class_94';
import { class_3 } from '../../../unidentified/class_3';
import { class_95 } from '../../../unidentified/class_95';
import { class_78 } from '../../../unidentified/class_78';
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

// 855 obf: bootstrap.bxq
export interface ClientOptions {
    // 855 obf: bootstrap.bxq._dzt
    field_1902: AnimationDetailOption;
    // 855 obf: bootstrap.bxq._dzu
    field_1903: AnisotropicFilteringOption;
    // 855 obf: bootstrap.bxq._dzv
    field_1904: AntialiasingOption;
    // 855 obf: bootstrap.bxq._dzx
    field_1905: AntialiasingQualityOption;
    // 855 obf: bootstrap.bxq._dzy
    field_1906: BloomOption;
    // 855 obf: bootstrap.bxq._dzz
    field_1907: BrightnessOption;
    // 855 obf: bootstrap.bxq._eab
    field_1908: Option18;
    // 855 obf: bootstrap.bxq._eac
    field_1909: DrawDistanceOption;
    // 855 obf: bootstrap.bxq._eae
    field_1910: class_74;
    // 855 obf: bootstrap.bxq._eaf
    field_1911: class_69;
    // 855 obf: bootstrap.bxq._eag
    field_1912: LightDetailOption;
    // 855 obf: bootstrap.bxq._eaj
    field_1913: HardShadowsOption;
    // 855 obf: bootstrap.bxq._eai
    field_1914: class_67;
    // 855 obf: bootstrap.bxq._eal
    field_1915: class_82;
    // 855 obf: bootstrap.bxq._eam
    field_1916: class_95;
    // 855 obf: bootstrap.bxq._eao
    field_1917: class_94;
    // 855 obf: bootstrap.bxq._eap
    field_1918: class_3;
    // 855 obf: bootstrap.bxq._eaq
    field_1919: WaterDetailOption;
    // 855 obf: bootstrap.bxq._ear
    field_1920: class_78;

    // 855 obf: bootstrap.bxq._dzl
    method_1639: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 855 obf: bootstrap.bxq._dzm
    method_1640: () => unknown;

    // 855 obf: bootstrap.bxq._dzn
    method_1641: (arg0: unknown) => void;

    // 855 obf: bootstrap.bxq._dzp
    method_1642: () => unknown;
    // 855 obf: bootstrap.bxq._eat
    field_1921: CustomCursorsOption;
    // 855 obf: bootstrap.bxq._eba
    field_1922: VolumeOption;
    // 855 obf: bootstrap.bxq._ebb
    field_1923: VolumeOption;
    // 855 obf: bootstrap.bxq._ebd
    field_1924: VolumeOption;
    // 855 obf: bootstrap.bxq._ebe
    field_1925: VolumeOption;
    // 855 obf: bootstrap.bxq._ebg
    field_1926: VolumeOption;
    // 855 obf: bootstrap.bxq._eav
    field_1927: AutoSetupOption;
    // 855 obf: bootstrap.bxq._eax
    field_1867: DiskCacheSizeOption;
    // 855 obf: bootstrap.bxq._eaz
    field_1928: ConsoleOption;

    // 855 obf: bootstrap.bxq._dzq
    method_1316: () => boolean;

    // 855 obf: bootstrap.bxq._dzs
    method_1643: (arg0: boolean) => void;

    // 855 obf: bootstrap.bxq._ebi
    method_1644: () => void;

    // 855 obf: bootstrap.bxq._ebk
    encode$0: () => Packet;

    // 855 obf: bootstrap.bxq._ebm
    method_1645: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.bxq._ebo
    method_1646: () => number[];

    // 855 obf: bootstrap.bxq._ebq
    method_1647: (
        renderer: {
            // 855 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 855 obf: bootstrap.bxq._ebr
    method_1648: (
        renderer: {
            // 855 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 855 obf: bootstrap.bxq._ebt
    method_1649: (
        renderer: {
            // 855 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 855 obf: bootstrap.bxq._ebu
    method_1650: (
        renderer: {
            // 855 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 855 obf: bootstrap.bxq._ebw
    method_1651: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 855 obf: bootstrap.bxq._eby
    method_1652: (
        arg0: {
            // 855 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 855 obf: bootstrap.bxq.a
// 855 obf: bootstrap.bxq
export const ClientOptions = () => {
    let var1: ClientOptions;

    var1 = {} as ClientOptions;
    const var2 = ComAppOptions.field_1865;
    const var3 = 23;
    const var4 = ComAppOptions.field_1866;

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
        // 855 obf: bootstrap._dzt
        field_1902: AnimationDetailOption;
        // 855 obf: bootstrap._dzu
        field_1903: AnisotropicFilteringOption;
        // 855 obf: bootstrap._dzv
        field_1904: AntialiasingOption;
        // 855 obf: bootstrap._dzx
        field_1905: AntialiasingQualityOption;
        // 855 obf: bootstrap._dzy
        field_1906: BloomOption;
        // 855 obf: bootstrap._dzz
        field_1907: BrightnessOption;
        // 855 obf: bootstrap._eab
        field_1908: Option18;
        // 855 obf: bootstrap._eac
        field_1909: DrawDistanceOption;
        // 855 obf: bootstrap._eae
        field_1910: class_74;
        // 855 obf: bootstrap._eaf
        field_1911: class_69;
        // 855 obf: bootstrap._eag
        field_1912: LightDetailOption;
        // 855 obf: bootstrap._eah
        field_1929: RemoveRoofsOption;
        // 855 obf: bootstrap._eai
        field_1914: class_67;
        // 855 obf: bootstrap._eaj
        field_1913: HardShadowsOption;
        // 855 obf: bootstrap._eal
        field_1915: class_82;
        // 855 obf: bootstrap._eam
        field_1916: class_95;
        // 855 obf: bootstrap._eao
        field_1917: class_94;
        // 855 obf: bootstrap._eap
        field_1918: class_3;
        // 855 obf: bootstrap._eaq
        field_1919: WaterDetailOption;
        // 855 obf: bootstrap._ear
        field_1920: class_78;
        // 855 obf: bootstrap._eat
        field_1921: CustomCursorsOption;
        // 855 obf: bootstrap._eav
        field_1927: AutoSetupOption;
        // 855 obf: bootstrap._eax
        field_1867: DiskCacheSizeOption;
        // 855 obf: bootstrap._eaz
        field_1928: ConsoleOption;
        // 855 obf: bootstrap._eba
        field_1922: VolumeOption;
        // 855 obf: bootstrap._ebb
        field_1923: VolumeOption;
        // 855 obf: bootstrap._ebd
        field_1924: VolumeOption;
        // 855 obf: bootstrap._ebe
        field_1925: VolumeOption;
        // 855 obf: bootstrap._ebg
        field_1926: VolumeOption;
    };
    var1.field_1902;
    var1.field_1903;
    var1.field_1904;
    var1.field_1905;
    var1.field_1906;
    var1.field_1907;
    var1.field_1908;
    var1.field_1909;
    var1.field_1910;
    var1.field_1911;
    var1.field_1912;
    var1.field_1913;
    var1.field_1914;
    var1.field_1915;
    var1.field_1916;
    var1.field_1917;
    var1.field_1918;
    var1.field_1919;
    var1.field_1920;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 855 obf: bootstrap.bxq._dzl
    Object.defineProperty(var1, 'method_1639', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 855 obf: bootstrap.bxq._dzm
    var1.method_1640 = () => {
        return var37.getValue();
    };

    // 855 obf: bootstrap.bxq._dzn
    var1.method_1641 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 855 obf: bootstrap.bxq._dzp
    var1.method_1642 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1921;
    var1.field_1922;
    var1.field_1923;
    var1.field_1924;
    var1.field_1925;
    var1.field_1926;
    var1.field_1927;
    var1.field_1867;
    var1.field_1928;
    let var39 = false;

    // 855 obf: bootstrap.bxq._dzq
    var1.method_1316 = (): boolean => {
        return var39;
    };

    // 855 obf: bootstrap.bxq._dzs
    var1.method_1643 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: unknown = LocalStoragePath.method_250('co');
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
    var1.field_1902 = var36.field_1902 = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1903 = var36.field_1903 = new AnisotropicFilteringOption(var1, parseInt(localStorage[var5]));
    var1.field_1904 = var36.field_1904 = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.field_1905 = var36.field_1905 = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.field_1906 = var36.field_1906 = new BloomOption(var1, Number.parseInt(localStorage[var8], 10));
    var1.field_1907 = var36.field_1907 = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1908 = var36.field_1908 = new Option18(var1, parseInt(localStorage[var26]));
    var1.field_1909 = var36.field_1909 = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.field_1910 = var36.field_1910 = new class_74(var1, parseInt(localStorage[var11]));
    var1.field_1911 = var36.field_1911 = new class_69(var1, parseInt(localStorage[var12]));
    var1.field_1912 = var36.field_1912 = new LightDetailOption(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1929 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.field_1914 = var36.field_1914 = new class_67(var1, parseInt(localStorage[var14]));
    var1.field_1913 = var36.field_1913 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1915 = var36.field_1915 = new class_82(var1, parseInt(localStorage[var15]));
    var1.field_1916 = var36.field_1916 = new class_95(var1, parseInt(localStorage[var16]));
    var1.field_1917 = var36.field_1917 = new class_94(var1, parseInt(localStorage[var17]));
    var1.field_1918 = var36.field_1918 = new class_3(var1, parseInt(localStorage[var18]));
    var1.field_1919 = var36.field_1919 = new WaterDetailOption(var1, parseInt(localStorage[var27]));
    var1.field_1920 = var36.field_1920 = new class_78(var1, parseInt(localStorage[var33]));
    var1.field_1921 = var36.field_1921 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1927 = var36.field_1927 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_1867 = var36.field_1867 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1928 = var36.field_1928 = new ConsoleOption(var1, parseInt(localStorage[var32]));
    var1.field_1922 = var36.field_1922 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1923 = var36.field_1923 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1924 = var36.field_1924 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1925 = var36.field_1925 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1926 = var36.field_1926 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 855 obf: bootstrap.bxq._ebi
    var1.method_1644 = (): void => {
        localStorage[var31] = var1.field_1902.getValue();
        localStorage[var5] = var1.field_1903.getValue();
        localStorage[var6] = var1.field_1904.getValue();
        localStorage[var7] = var1.field_1905.getValue();
        localStorage[var8] = var1.field_1906.getValue();
        localStorage[var9] = var1.field_1907.getValue();
        localStorage[var26] = var1.field_1908.getValue();
        localStorage[var10] = var1.field_1909.getValue();
        localStorage[var11] = var1.field_1910.getValue();
        localStorage[var12] = var1.field_1911.getValue();
        localStorage[var28] = var1.field_1912.getValue();
        localStorage[var13] = var1.field_1913.getValue();
        localStorage[var15] = var1.field_1915.getValue();
        localStorage[var16] = var1.field_1916.getValue();
        localStorage[var17] = var1.field_1917.getValue();
        localStorage[var18] = var1.field_1918.getValue();
        localStorage[var27] = var1.field_1919.getValue();
        localStorage[var33] = var1.field_1920.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.field_1914.getValue();
        localStorage[var19] = var1.field_1921.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1927.getValue();
        localStorage[var30] = var1.field_1867.getValue();
        localStorage[var32] = var1.field_1928.getValue();
        localStorage[var20] = var1.field_1922.getValue();
        localStorage[var21] = var1.field_1923.getValue();
        localStorage[var22] = var1.field_1924.getValue();
        localStorage[var23] = var1.field_1925.getValue();
        localStorage[var24] = var1.field_1926.getValue();
    };

    // 855 obf: bootstrap.bxq._ebk
    var1.encode$0 = () => {
        const var1_2 = Packet(var4);
        var1_2.method_179(var2);
        var1_2.method_179(var1.field_1902.getValue());
        var1_2.method_179(var1.field_1904.getValue());
        var1_2.method_179(var1.field_1905.getValue());
        var1_2.method_179(var1.field_1906.getValue());
        var1_2.method_179(var1.field_1907.getValue());
        var1_2.method_179(LockedClientOption.getBuildAreaValue());
        var1_2.method_179(var1.field_1909.getValue());
        var1_2.method_179(var1.field_1910.getValue());
        var1_2.method_179(LockedClientOption.getFogOnValue());
        var1_2.method_179(LockedClientOption.getGroundBlendingValue());
        var1_2.method_179(var1.field_1911.getValue());
        var1_2.method_179(LockedClientOption.getIdleAnimsValue());
        var1_2.method_179(var1.field_1912.getValue());
        var1_2.method_179(var1.field_1913.getValue());
        var1_2.method_179(var1.field_1914.getValue());
        var1_2.method_179(var1.field_1918.getValue());
        var1_2.method_179(LockedClientOption.getOrthographicValue());
        var1_2.method_179(LockedClientOption.getParticlesValue());
        var1_2.method_179(var37.getValue());
        var1_2.method_179(LockedClientOption.getMaxScreenSizeValue());
        var1_2.method_179(LockedClientOption.getSkyDetailValue());
        var1_2.method_179(var1.field_1913.getValue());
        var1_2.method_179(LockedClientOption.getTexturingValue());
        var1_2.method_179(LockedClientOption.getDefaultToolkitValue());
        var1_2.method_179(LockedClientOption.method_1619());
        var1_2.method_179(var1.field_1919.getValue());
        var1_2.method_179(LockedClientOption.method_1621());
        var1_2.method_179(var1.field_1921.getValue());
        var1_2.method_179(var1.field_1927.getValue());
        var1_2.method_179(LockedClientOption.getCPUUsageValue());
        var1_2.method_179(LockedClientOption.getLoadingScreenValue());
        var1_2.method_179(LockedClientOption.getSafeModeValue());
        var1_2.method_179(LockedClientOption.method_1622());
        var1_2.method_179(var1.field_1867.getValue());
        var1_2.method_179(var1.field_1928.getValue());
        var1_2.method_179(var1.field_1922.getValue());
        var1_2.method_179(var1.field_1923.getValue());
        var1_2.method_179(var1.field_1924.getValue());
        var1_2.method_179(var1.field_1925.getValue());
        var1_2.method_179(var1.field_1926.getValue());
        var1_2.method_179(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 855 obf: bootstrap.bxq._ebm
    var1.method_1645 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_130: (arg0: unknown, arg1: unknown) => void }).method_130(arg0, arg1);
        }
    };

    // 855 obf: bootstrap.bxq._ebo
    var1.method_1646 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.field_1913.getValue() === HardShadowsOption.field_838) {
                var1_2.push(EffectType.field_103);
                var1_2.push(EffectType.field_642);
            }
            if (var1.field_1919.getValue() === WaterDetailOption.LOW) {
                var1_2.push(EffectType.field_644);
                var1_2.push(EffectType.field_645);
            }
            if (var1.field_1912.getValue() === LightDetailOption.LOW) {
                var1_2.push(EffectType.field_624);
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
        const level = var1.field_1927.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1927.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 855 obf: bootstrap.gl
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
                            // 855 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | WaterDetailOption
                            | BloomOption
                            | AntialiasingOption
                            | AntialiasingQualityOption
                            | HardShadowsOption
                            | LightDetailOption
                            | DrawDistanceOption
                            | AnimationDetailOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1927.setValue(renderer, effects, level);
        var1.method_1644();
    }
    presets[AutoSetupOption.field_828] = [
        [var1.field_1902, AnimationDetailOption.HIGH],
        [var1.field_1904, AntialiasingOption.FXAA],
        [var1.field_1905, AntialiasingQualityOption.field_810],
        [var1.field_1906, BloomQuality.field_810],
        [var1.field_1909, DrawDistanceOption.HIGH],
        [var1.field_1912, LightDetailOption.HIGH],
        [var1.field_1913, 1],
        [var1.field_1919, WaterDetailOption.HIGH]
    ];
    var1.method_1647 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_828, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.field_1902, AnimationDetailOption.HIGH],
        [var1.field_1904, AntialiasingOption.FXAA],
        [var1.field_1905, AntialiasingQualityOption.field_84],
        [var1.field_1912, LightDetailOption.HIGH],
        [var1.field_1906, BloomQuality.field_84],
        [var1.field_1913, 1],
        [var1.field_1919, WaterDetailOption.HIGH],
        [var1.field_1909, DrawDistanceOption.HIGH]
    ];
    var1.method_1648 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.field_84] = [
        [var1.field_1902, AnimationDetailOption.HIGH],
        [var1.field_1904, AntialiasingOption.field_838],
        [var1.field_1905, AntialiasingQualityOption.LOW],
        [var1.field_1912, LightDetailOption.HIGH],
        [var1.field_1906, BloomQuality.LOW],
        [var1.field_1913, HardShadowsOption.field_838],
        [var1.field_1919, WaterDetailOption.LOW],
        [var1.field_1909, DrawDistanceOption.field_84]
    ];
    var1.method_1649 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_84, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.field_1902, AnimationDetailOption.LOW],
        [var1.field_1904, AntialiasingOption.field_838],
        [var1.field_1905, AntialiasingQualityOption.LOW],
        [var1.field_1912, LightDetailOption.LOW],
        [var1.field_1906, BloomQuality.field_838],
        [var1.field_1913, HardShadowsOption.field_838],
        [var1.field_1919, WaterDetailOption.LOW],
        [var1.field_1909, DrawDistanceOption.field_1883]
    ];
    var1.method_1650 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 855 obf: bootstrap.bxq._ebw
    Object.defineProperty(var1, 'method_1651', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_1(arg0);
            GraphicsAutoSetup.method_1636();
        }
    });

    // 855 obf: bootstrap.bxq._eby
    Object.defineProperty(var1, 'method_1652', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 855 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_1634() < 8192) {
                var1.method_1650(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_1637(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_744);
            const var3 = GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_1894);
            const var4 = GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_1895);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.method_1648(arg0, arg1);
            } else {
                var1.method_1649(arg0, arg1);
            }
        }
    });
    return var1;
};

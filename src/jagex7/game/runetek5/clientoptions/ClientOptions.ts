import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { ComAppOptions } from '../../../framework/sysinitparams/ComAppOptions';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_19 } from '../../../unidentified/class_19';
import { class_15 } from '../../../unidentified/class_15';
import { class_75 } from '../../../unidentified/class_75';
import { class_115 } from '../../../unidentified/class_115';
import { class_31 } from '../../../unidentified/class_31';
import { class_70 } from '../../../unidentified/class_70';
import { class_110 } from '../../../unidentified/class_110';
import { class_63 } from '../../../unidentified/class_63';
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

// 854 obf: bootstrap.bnx
export interface ClientOptions {
    // 854 obf: bootstrap.bnx._eak
    field_1408: AnimationDetailOption;
    // 854 obf: bootstrap.bnx._eam
    field_1409: AnisotropicFilteringOption;
    // 854 obf: bootstrap.bnx._eao
    field_1410: AntialiasingOption;
    // 854 obf: bootstrap.bnx._eap
    field_1411: AntialiasingQualityOption;
    // 854 obf: bootstrap.bnx._eaq
    field_1412: BloomOption;
    // 854 obf: bootstrap.bnx._eas
    field_1413: BrightnessOption;
    // 854 obf: bootstrap.bnx._eat
    field_1414: Option18;
    // 854 obf: bootstrap.bnx._eav
    field_1415: DrawDistanceOption;
    // 854 obf: bootstrap.bnx._eaw
    field_1416: class_15;
    // 854 obf: bootstrap.bnx._eay
    field_1417: class_70;
    // 854 obf: bootstrap.bnx._eaz
    field_1418: LightDetailOption;
    // 854 obf: bootstrap.bnx._ebd
    field_1419: HardShadowsOption;
    // 854 obf: bootstrap.bnx._ebc
    field_1420: class_110;
    // 854 obf: bootstrap.bnx._ebe
    field_1421: class_75;
    // 854 obf: bootstrap.bnx._ebg
    field_1422: class_19;
    // 854 obf: bootstrap.bnx._ebh
    field_1423: class_115;
    // 854 obf: bootstrap.bnx._ebi
    field_1424: class_63;
    // 854 obf: bootstrap.bnx._ebk
    field_1425: WaterDetailOption;
    // 854 obf: bootstrap.bnx._ebl
    field_1426: class_31;

    // 854 obf: bootstrap.bnx._eab
    method_1353: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 854 obf: bootstrap.bnx._ead
    method_1354: () => unknown;

    // 854 obf: bootstrap.bnx._eae
    method_1355: (arg0: unknown) => void;

    // 854 obf: bootstrap.bnx._eaf
    method_1356: () => unknown;
    // 854 obf: bootstrap.bnx._ebn
    field_1427: CustomCursorsOption;
    // 854 obf: bootstrap.bnx._ebt
    field_1428: VolumeOption;
    // 854 obf: bootstrap.bnx._ebu
    field_1429: VolumeOption;
    // 854 obf: bootstrap.bnx._ebv
    field_1430: VolumeOption;
    // 854 obf: bootstrap.bnx._ebw
    field_1431: VolumeOption;
    // 854 obf: bootstrap.bnx._ebx
    field_1432: VolumeOption;
    // 854 obf: bootstrap.bnx._ebo
    field_1433: AutoSetupOption;
    // 854 obf: bootstrap.bnx._ebq
    field_974: DiskCacheSizeOption;
    // 854 obf: bootstrap.bnx._ebr
    field_1434: ConsoleOption;

    // 854 obf: bootstrap.bnx._eah
    method_1357: () => boolean;

    // 854 obf: bootstrap.bnx._eai
    method_1358: (arg0: boolean) => void;

    // 854 obf: bootstrap.bnx._ebz
    method_1359: () => void;

    // 854 obf: bootstrap.bnx._ecb
    encode$0: () => Packet;

    // 854 obf: bootstrap.bnx._ecc
    method_1360: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.bnx._ece
    method_1361: () => number[];

    // 854 obf: bootstrap.bnx._ecg
    method_1362: (
        renderer: {
            // 854 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 854 obf: bootstrap.bnx._ech
    method_1363: (
        renderer: {
            // 854 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 854 obf: bootstrap.bnx._eci
    method_1364: (
        renderer: {
            // 854 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 854 obf: bootstrap.bnx._eck
    method_1365: (
        renderer: {
            // 854 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 854 obf: bootstrap.bnx._ecm
    method_1366: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 854 obf: bootstrap.bnx._ecn
    method_1367: (
        arg0: {
            // 854 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 854 obf: bootstrap.bnx.a
// 854 obf: bootstrap.bnx
export const ClientOptions = () => {
    let var1: ClientOptions;

    var1 = {} as ClientOptions;
    const var2 = ComAppOptions.field_972;
    const var3 = 23;
    const var4 = ComAppOptions.field_973;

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
        // 854 obf: bootstrap._eak
        field_1408: AnimationDetailOption;
        // 854 obf: bootstrap._eam
        field_1409: AnisotropicFilteringOption;
        // 854 obf: bootstrap._eao
        field_1410: AntialiasingOption;
        // 854 obf: bootstrap._eap
        field_1411: AntialiasingQualityOption;
        // 854 obf: bootstrap._eaq
        field_1412: BloomOption;
        // 854 obf: bootstrap._eas
        field_1413: BrightnessOption;
        // 854 obf: bootstrap._eat
        field_1414: Option18;
        // 854 obf: bootstrap._eav
        field_1415: DrawDistanceOption;
        // 854 obf: bootstrap._eaw
        field_1416: class_15;
        // 854 obf: bootstrap._eay
        field_1417: class_70;
        // 854 obf: bootstrap._eaz
        field_1418: LightDetailOption;
        // 854 obf: bootstrap._eba
        field_1435: RemoveRoofsOption;
        // 854 obf: bootstrap._ebc
        field_1420: class_110;
        // 854 obf: bootstrap._ebd
        field_1419: HardShadowsOption;
        // 854 obf: bootstrap._ebe
        field_1421: class_75;
        // 854 obf: bootstrap._ebg
        field_1422: class_19;
        // 854 obf: bootstrap._ebh
        field_1423: class_115;
        // 854 obf: bootstrap._ebi
        field_1424: class_63;
        // 854 obf: bootstrap._ebk
        field_1425: WaterDetailOption;
        // 854 obf: bootstrap._ebl
        field_1426: class_31;
        // 854 obf: bootstrap._ebn
        field_1427: CustomCursorsOption;
        // 854 obf: bootstrap._ebo
        field_1433: AutoSetupOption;
        // 854 obf: bootstrap._ebq
        field_974: DiskCacheSizeOption;
        // 854 obf: bootstrap._ebr
        field_1434: ConsoleOption;
        // 854 obf: bootstrap._ebt
        field_1428: VolumeOption;
        // 854 obf: bootstrap._ebu
        field_1429: VolumeOption;
        // 854 obf: bootstrap._ebv
        field_1430: VolumeOption;
        // 854 obf: bootstrap._ebw
        field_1431: VolumeOption;
        // 854 obf: bootstrap._ebx
        field_1432: VolumeOption;
    };
    var1.field_1408;
    var1.field_1409;
    var1.field_1410;
    var1.field_1411;
    var1.field_1412;
    var1.field_1413;
    var1.field_1414;
    var1.field_1415;
    var1.field_1416;
    var1.field_1417;
    var1.field_1418;
    var1.field_1419;
    var1.field_1420;
    var1.field_1421;
    var1.field_1422;
    var1.field_1423;
    var1.field_1424;
    var1.field_1425;
    var1.field_1426;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 854 obf: bootstrap.bnx._eab
    Object.defineProperty(var1, 'method_1353', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 854 obf: bootstrap.bnx._ead
    var1.method_1354 = () => {
        return var37.getValue();
    };

    // 854 obf: bootstrap.bnx._eae
    var1.method_1355 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 854 obf: bootstrap.bnx._eaf
    var1.method_1356 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1427;
    var1.field_1428;
    var1.field_1429;
    var1.field_1430;
    var1.field_1431;
    var1.field_1432;
    var1.field_1433;
    var1.field_974;
    var1.field_1434;
    let var39 = false;

    // 854 obf: bootstrap.bnx._eah
    var1.method_1357 = (): boolean => {
        return var39;
    };

    // 854 obf: bootstrap.bnx._eai
    var1.method_1358 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: unknown = LocalStoragePath.method_258('co');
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
    var1.field_1408 = var36.field_1408 = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1409 = var36.field_1409 = new AnisotropicFilteringOption(var1, parseInt(localStorage[var5]));
    var1.field_1410 = var36.field_1410 = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.field_1411 = var36.field_1411 = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.field_1412 = var36.field_1412 = new BloomOption(var1, Number.parseInt(localStorage[var8], 10));
    var1.field_1413 = var36.field_1413 = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1414 = var36.field_1414 = new Option18(var1, parseInt(localStorage[var26]));
    var1.field_1415 = var36.field_1415 = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.field_1416 = var36.field_1416 = new class_15(var1, parseInt(localStorage[var11]));
    var1.field_1417 = var36.field_1417 = new class_70(var1, parseInt(localStorage[var12]));
    var1.field_1418 = var36.field_1418 = new LightDetailOption(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1435 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.field_1420 = var36.field_1420 = new class_110(var1, parseInt(localStorage[var14]));
    var1.field_1419 = var36.field_1419 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1421 = var36.field_1421 = new class_75(var1, parseInt(localStorage[var15]));
    var1.field_1422 = var36.field_1422 = new class_19(var1, parseInt(localStorage[var16]));
    var1.field_1423 = var36.field_1423 = new class_115(var1, parseInt(localStorage[var17]));
    var1.field_1424 = var36.field_1424 = new class_63(var1, parseInt(localStorage[var18]));
    var1.field_1425 = var36.field_1425 = new WaterDetailOption(var1, parseInt(localStorage[var27]));
    var1.field_1426 = var36.field_1426 = new class_31(var1, parseInt(localStorage[var33]));
    var1.field_1427 = var36.field_1427 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1433 = var36.field_1433 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_974 = var36.field_974 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1434 = var36.field_1434 = new ConsoleOption(var1, parseInt(localStorage[var32]));
    var1.field_1428 = var36.field_1428 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1429 = var36.field_1429 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1430 = var36.field_1430 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1431 = var36.field_1431 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1432 = var36.field_1432 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 854 obf: bootstrap.bnx._ebz
    var1.method_1359 = (): void => {
        localStorage[var31] = var1.field_1408.getValue();
        localStorage[var5] = var1.field_1409.getValue();
        localStorage[var6] = var1.field_1410.getValue();
        localStorage[var7] = var1.field_1411.getValue();
        localStorage[var8] = var1.field_1412.getValue();
        localStorage[var9] = var1.field_1413.getValue();
        localStorage[var26] = var1.field_1414.getValue();
        localStorage[var10] = var1.field_1415.getValue();
        localStorage[var11] = var1.field_1416.getValue();
        localStorage[var12] = var1.field_1417.getValue();
        localStorage[var28] = var1.field_1418.getValue();
        localStorage[var13] = var1.field_1419.getValue();
        localStorage[var15] = var1.field_1421.getValue();
        localStorage[var16] = var1.field_1422.getValue();
        localStorage[var17] = var1.field_1423.getValue();
        localStorage[var18] = var1.field_1424.getValue();
        localStorage[var27] = var1.field_1425.getValue();
        localStorage[var33] = var1.field_1426.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.field_1420.getValue();
        localStorage[var19] = var1.field_1427.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1433.getValue();
        localStorage[var30] = var1.field_974.getValue();
        localStorage[var32] = var1.field_1434.getValue();
        localStorage[var20] = var1.field_1428.getValue();
        localStorage[var21] = var1.field_1429.getValue();
        localStorage[var22] = var1.field_1430.getValue();
        localStorage[var23] = var1.field_1431.getValue();
        localStorage[var24] = var1.field_1432.getValue();
    };

    // 854 obf: bootstrap.bnx._ecb
    var1.encode$0 = () => {
        const var1_2 = Packet(var4);
        var1_2.method_149(var2);
        var1_2.method_149(var1.field_1408.getValue());
        var1_2.method_149(var1.field_1410.getValue());
        var1_2.method_149(var1.field_1411.getValue());
        var1_2.method_149(var1.field_1412.getValue());
        var1_2.method_149(var1.field_1413.getValue());
        var1_2.method_149(LockedClientOption.getBuildAreaValue());
        var1_2.method_149(var1.field_1415.getValue());
        var1_2.method_149(var1.field_1416.getValue());
        var1_2.method_149(LockedClientOption.getFogOnValue());
        var1_2.method_149(LockedClientOption.getGroundBlendingValue());
        var1_2.method_149(var1.field_1417.getValue());
        var1_2.method_149(LockedClientOption.getIdleAnimsValue());
        var1_2.method_149(var1.field_1418.getValue());
        var1_2.method_149(var1.field_1419.getValue());
        var1_2.method_149(var1.field_1420.getValue());
        var1_2.method_149(var1.field_1424.getValue());
        var1_2.method_149(LockedClientOption.getOrthographicValue());
        var1_2.method_149(LockedClientOption.getParticlesValue());
        var1_2.method_149(var37.getValue());
        var1_2.method_149(LockedClientOption.getMaxScreenSizeValue());
        var1_2.method_149(LockedClientOption.getSkyDetailValue());
        var1_2.method_149(var1.field_1419.getValue());
        var1_2.method_149(LockedClientOption.getTexturingValue());
        var1_2.method_149(LockedClientOption.getDefaultToolkitValue());
        var1_2.method_149(LockedClientOption.method_1342());
        var1_2.method_149(var1.field_1425.getValue());
        var1_2.method_149(LockedClientOption.method_1344());
        var1_2.method_149(var1.field_1427.getValue());
        var1_2.method_149(var1.field_1433.getValue());
        var1_2.method_149(LockedClientOption.getCPUUsageValue());
        var1_2.method_149(LockedClientOption.getLoadingScreenValue());
        var1_2.method_149(LockedClientOption.getSafeModeValue());
        var1_2.method_149(LockedClientOption.method_1345());
        var1_2.method_149(var1.field_974.getValue());
        var1_2.method_149(var1.field_1434.getValue());
        var1_2.method_149(var1.field_1428.getValue());
        var1_2.method_149(var1.field_1429.getValue());
        var1_2.method_149(var1.field_1430.getValue());
        var1_2.method_149(var1.field_1431.getValue());
        var1_2.method_149(var1.field_1432.getValue());
        var1_2.method_149(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 854 obf: bootstrap.bnx._ecc
    var1.method_1360 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_528: (arg0: unknown, arg1: unknown) => void }).method_528(arg0, arg1);
        }
    };

    // 854 obf: bootstrap.bnx._ece
    var1.method_1361 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.field_1419.getValue() === HardShadowsOption.field_568) {
                var1_2.push(EffectType.field_253);
                var1_2.push(EffectType.field_323);
            }
            if (var1.field_1425.getValue() === WaterDetailOption.LOW) {
                var1_2.push(EffectType.field_325);
                var1_2.push(EffectType.field_326);
            }
            if (var1.field_1418.getValue() === LightDetailOption.LOW) {
                var1_2.push(EffectType.field_307);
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
        const level = var1.field_1433.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1433.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 854 obf: bootstrap.gl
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
                            // 854 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | HardShadowsOption
                            | AnimationDetailOption
                            | LightDetailOption
                            | AntialiasingOption
                            | BloomOption
                            | AntialiasingQualityOption
                            | WaterDetailOption
                            | DrawDistanceOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1433.setValue(renderer, effects, level);
        var1.method_1359();
    }
    presets[AutoSetupOption.field_738] = [
        [var1.field_1408, AnimationDetailOption.HIGH],
        [var1.field_1410, AntialiasingOption.FXAA],
        [var1.field_1411, AntialiasingQualityOption.field_569],
        [var1.field_1412, BloomQuality.field_569],
        [var1.field_1415, DrawDistanceOption.HIGH],
        [var1.field_1418, LightDetailOption.HIGH],
        [var1.field_1419, 1],
        [var1.field_1425, WaterDetailOption.HIGH]
    ];
    var1.method_1362 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_738, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.field_1408, AnimationDetailOption.HIGH],
        [var1.field_1410, AntialiasingOption.FXAA],
        [var1.field_1411, AntialiasingQualityOption.field_458],
        [var1.field_1418, LightDetailOption.HIGH],
        [var1.field_1412, BloomQuality.field_458],
        [var1.field_1419, 1],
        [var1.field_1425, WaterDetailOption.HIGH],
        [var1.field_1415, DrawDistanceOption.HIGH]
    ];
    var1.method_1363 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.field_458] = [
        [var1.field_1408, AnimationDetailOption.HIGH],
        [var1.field_1410, AntialiasingOption.field_568],
        [var1.field_1411, AntialiasingQualityOption.LOW],
        [var1.field_1418, LightDetailOption.HIGH],
        [var1.field_1412, BloomQuality.LOW],
        [var1.field_1419, HardShadowsOption.field_568],
        [var1.field_1425, WaterDetailOption.LOW],
        [var1.field_1415, DrawDistanceOption.field_458]
    ];
    var1.method_1364 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_458, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.field_1408, AnimationDetailOption.LOW],
        [var1.field_1410, AntialiasingOption.field_568],
        [var1.field_1411, AntialiasingQualityOption.LOW],
        [var1.field_1418, LightDetailOption.LOW],
        [var1.field_1412, BloomQuality.field_568],
        [var1.field_1419, HardShadowsOption.field_568],
        [var1.field_1425, WaterDetailOption.LOW],
        [var1.field_1415, DrawDistanceOption.field_975]
    ];
    var1.method_1365 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 854 obf: bootstrap.bnx._ecm
    Object.defineProperty(var1, 'method_1366', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_1(arg0);
            GraphicsAutoSetup.method_1350();
        }
    });

    // 854 obf: bootstrap.bnx._ecn
    Object.defineProperty(var1, 'method_1367', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 854 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_1348() < 8192) {
                var1.method_1365(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_1351(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_90);
            const var3 = GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_1399);
            const var4 = GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_1400);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.method_1363(arg0, arg1);
            } else {
                var1.method_1364(arg0, arg1);
            }
        }
    });
    return var1;
};

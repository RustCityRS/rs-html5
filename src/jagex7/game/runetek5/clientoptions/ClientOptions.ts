import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_34 } from '../../../unidentified/class_34';
import { class_33 } from '../../../unidentified/class_33';
import { class_111 } from '../../../unidentified/class_111';
import { class_26 } from '../../../unidentified/class_26';
import { class_170 } from '../../../unidentified/class_170';
import { class_52 } from '../../../unidentified/class_52';
import { class_46 } from '../../../unidentified/class_46';
import { class_143 } from '../../../unidentified/class_143';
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

// 780 obf: bootstrap.xk
export interface ClientOptions {
    // 780 obf: bootstrap.xk._dyi
    field_1303: AnimationDetailOption;
    // 780 obf: bootstrap.xk._dyk
    field_1304: AnisotropicFilteringOption;
    // 780 obf: bootstrap.xk._dym
    field_1305: AntialiasingOption;
    // 780 obf: bootstrap.xk._dyo
    field_1306: AntialiasingQualityOption;
    // 780 obf: bootstrap.xk._dyp
    field_1307: BloomOption;
    // 780 obf: bootstrap.xk._dyq
    field_1308: BrightnessOption;
    // 780 obf: bootstrap.xk._dys
    field_1309: Option18;
    // 780 obf: bootstrap.xk._dyu
    field_1310: DrawDistanceOption;
    // 780 obf: bootstrap.xk._dyw
    field_1311: class_52;
    // 780 obf: bootstrap.xk._dyx
    field_1312: class_26;
    // 780 obf: bootstrap.xk._dyz
    field_1313: LightDetailOption;
    // 780 obf: bootstrap.xk._dzc
    field_1314: HardShadowsOption;
    // 780 obf: bootstrap.xk._dzb
    field_1315: ShadowQualityOption;
    // 780 obf: bootstrap.xk._dzd
    field_1316: class_46;
    // 780 obf: bootstrap.xk._dze
    field_1317: class_170;
    // 780 obf: bootstrap.xk._dzf
    field_1318: class_143;
    // 780 obf: bootstrap.xk._dzg
    field_1319: class_33;
    // 780 obf: bootstrap.xk._dzh
    field_1320: WaterDetailOption;
    // 780 obf: bootstrap.xk._dzi
    field_1321: class_34;

    // 780 obf: bootstrap.xk._dxz
    method_1317: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 780 obf: bootstrap.xk._dya
    method_1318: () => unknown;

    // 780 obf: bootstrap.xk._dyc
    method_1319: (arg0: unknown) => void;

    // 780 obf: bootstrap.xk._dyd
    method_1320: () => unknown;
    // 780 obf: bootstrap.xk._dzk
    field_1322: CustomCursorsOption;
    // 780 obf: bootstrap.xk._dzo
    field_1323: VolumeOption;
    // 780 obf: bootstrap.xk._dzq
    field_1324: VolumeOption;
    // 780 obf: bootstrap.xk._dzs
    field_1325: VolumeOption;
    // 780 obf: bootstrap.xk._dzu
    field_1326: VolumeOption;
    // 780 obf: bootstrap.xk._dzw
    field_1327: VolumeOption;
    // 780 obf: bootstrap.xk._dzl
    field_1328: AutoSetupOption;
    // 780 obf: bootstrap.xk._dzm
    field_1329: DiskCacheSizeOption;
    // 780 obf: bootstrap.xk._dzn
    field_1330: class_111;

    // 780 obf: bootstrap.xk._dyf
    method_1321: () => boolean;

    // 780 obf: bootstrap.xk._dyg
    method_1322: (arg0: boolean) => void;

    // 780 obf: bootstrap.xk._dzy
    method_1323: () => void;

    // 780 obf: bootstrap.xk._dzz
    method_1324: () => Packet;

    // 780 obf: bootstrap.xk._eaa
    method_1325: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.xk._eac
    method_1326: () => number[];

    // 780 obf: bootstrap.xk._ead
    method_1327: (
        renderer: {
            // 780 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 780 obf: bootstrap.xk._eaf
    method_1328: (
        renderer: {
            // 780 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 780 obf: bootstrap.xk._eag
    method_1329: (
        renderer: {
            // 780 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 780 obf: bootstrap.xk._eah
    method_1330: (
        renderer: {
            // 780 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 780 obf: bootstrap.xk._eaj
    method_1331: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 780 obf: bootstrap.xk._eak
    method_1332: (
        arg0: {
            // 780 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 780 obf: bootstrap.xk.a
// 780 obf: bootstrap.xk
export const ClientOptions = () => {
    let var1: ClientOptions;

    var1 = {} as ClientOptions;
    const var2 = 34;
    const var3 = 23;
    const var4 = 44;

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
        // 780 obf: bootstrap._dyi
        field_1303: AnimationDetailOption;
        // 780 obf: bootstrap._dyk
        field_1304: AnisotropicFilteringOption;
        // 780 obf: bootstrap._dym
        field_1305: AntialiasingOption;
        // 780 obf: bootstrap._dyo
        field_1306: AntialiasingQualityOption;
        // 780 obf: bootstrap._dyp
        field_1307: BloomOption;
        // 780 obf: bootstrap._dyq
        field_1308: BrightnessOption;
        // 780 obf: bootstrap._dys
        field_1309: Option18;
        // 780 obf: bootstrap._dyu
        field_1310: DrawDistanceOption;
        // 780 obf: bootstrap._dyw
        field_1311: class_52;
        // 780 obf: bootstrap._dyx
        field_1312: class_26;
        // 780 obf: bootstrap._dyz
        field_1313: LightDetailOption;
        // 780 obf: bootstrap._dza
        field_1331: RemoveRoofsOption;
        // 780 obf: bootstrap._dzb
        field_1315: ShadowQualityOption;
        // 780 obf: bootstrap._dzc
        field_1314: HardShadowsOption;
        // 780 obf: bootstrap._dzd
        field_1316: class_46;
        // 780 obf: bootstrap._dze
        field_1317: class_170;
        // 780 obf: bootstrap._dzf
        field_1318: class_143;
        // 780 obf: bootstrap._dzg
        field_1319: class_33;
        // 780 obf: bootstrap._dzh
        field_1320: WaterDetailOption;
        // 780 obf: bootstrap._dzi
        field_1321: class_34;
        // 780 obf: bootstrap._dzk
        field_1322: CustomCursorsOption;
        // 780 obf: bootstrap._dzl
        field_1328: AutoSetupOption;
        // 780 obf: bootstrap._dzm
        field_1329: DiskCacheSizeOption;
        // 780 obf: bootstrap._dzn
        field_1330: class_111;
        // 780 obf: bootstrap._dzo
        field_1323: VolumeOption;
        // 780 obf: bootstrap._dzq
        field_1324: VolumeOption;
        // 780 obf: bootstrap._dzs
        field_1325: VolumeOption;
        // 780 obf: bootstrap._dzu
        field_1326: VolumeOption;
        // 780 obf: bootstrap._dzw
        field_1327: VolumeOption;
    };
    var1.field_1303;
    var1.field_1304;
    var1.field_1305;
    var1.field_1306;
    var1.field_1307;
    var1.field_1308;
    var1.field_1309;
    var1.field_1310;
    var1.field_1311;
    var1.field_1312;
    var1.field_1313;
    var1.field_1314;
    var1.field_1315;
    var1.field_1316;
    var1.field_1317;
    var1.field_1318;
    var1.field_1319;
    var1.field_1320;
    var1.field_1321;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 780 obf: bootstrap.xk._dxz
    Object.defineProperty(var1, 'method_1317', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 780 obf: bootstrap.xk._dya
    var1.method_1318 = () => {
        return var37.getValue();
    };

    // 780 obf: bootstrap.xk._dyc
    var1.method_1319 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 780 obf: bootstrap.xk._dyd
    var1.method_1320 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1322;
    var1.field_1323;
    var1.field_1324;
    var1.field_1325;
    var1.field_1326;
    var1.field_1327;
    var1.field_1328;
    var1.field_1329;
    var1.field_1330;
    let var39 = false;

    // 780 obf: bootstrap.xk._dyf
    var1.method_1321 = (): boolean => {
        return var39;
    };

    // 780 obf: bootstrap.xk._dyg
    var1.method_1322 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: unknown = LocalStoragePath.method_441('co');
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
    var1.field_1303 = var36.field_1303 = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1304 = var36.field_1304 = new AnisotropicFilteringOption(var1, parseInt(localStorage[var5]));
    var1.field_1305 = var36.field_1305 = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.field_1306 = var36.field_1306 = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.field_1307 = var36.field_1307 = new BloomOption(var1, Number.parseInt(localStorage[var8], 10));
    var1.field_1308 = var36.field_1308 = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1309 = var36.field_1309 = new Option18(var1, parseInt(localStorage[var26]));
    var1.field_1310 = var36.field_1310 = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.field_1311 = var36.field_1311 = new class_52(var1, parseInt(localStorage[var11]));
    var1.field_1312 = var36.field_1312 = new class_26(var1, parseInt(localStorage[var12]));
    var1.field_1313 = var36.field_1313 = new LightDetailOption(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1331 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.field_1315 = var36.field_1315 = new ShadowQualityOption(var1, parseInt(localStorage[var14]));
    var1.field_1314 = var36.field_1314 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1316 = var36.field_1316 = new class_46(var1, parseInt(localStorage[var15]));
    var1.field_1317 = var36.field_1317 = new class_170(var1, parseInt(localStorage[var16]));
    var1.field_1318 = var36.field_1318 = new class_143(var1, parseInt(localStorage[var17]));
    var1.field_1319 = var36.field_1319 = new class_33(var1, parseInt(localStorage[var18]));
    var1.field_1320 = var36.field_1320 = new WaterDetailOption(var1, parseInt(localStorage[var27]));
    var1.field_1321 = var36.field_1321 = new class_34(var1, parseInt(localStorage[var33]));
    var1.field_1322 = var36.field_1322 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1328 = var36.field_1328 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_1329 = var36.field_1329 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1330 = var36.field_1330 = new class_111(var1, parseInt(localStorage[var32]));
    var1.field_1323 = var36.field_1323 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1324 = var36.field_1324 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1325 = var36.field_1325 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1326 = var36.field_1326 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1327 = var36.field_1327 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 780 obf: bootstrap.xk._dzy
    var1.method_1323 = (): void => {
        localStorage[var31] = var1.field_1303.getValue();
        localStorage[var5] = var1.field_1304.getValue();
        localStorage[var6] = var1.field_1305.getValue();
        localStorage[var7] = var1.field_1306.getValue();
        localStorage[var8] = var1.field_1307.getValue();
        localStorage[var9] = var1.field_1308.getValue();
        localStorage[var26] = var1.field_1309.getValue();
        localStorage[var10] = var1.field_1310.getValue();
        localStorage[var11] = var1.field_1311.getValue();
        localStorage[var12] = var1.field_1312.getValue();
        localStorage[var28] = var1.field_1313.getValue();
        localStorage[var13] = var1.field_1314.getValue();
        localStorage[var15] = var1.field_1316.getValue();
        localStorage[var16] = var1.field_1317.getValue();
        localStorage[var17] = var1.field_1318.getValue();
        localStorage[var18] = var1.field_1319.getValue();
        localStorage[var27] = var1.field_1320.getValue();
        localStorage[var33] = var1.field_1321.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.field_1315.getValue();
        localStorage[var19] = var1.field_1322.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1328.getValue();
        localStorage[var30] = var1.field_1329.getValue();
        localStorage[var32] = var1.field_1330.getValue();
        localStorage[var20] = var1.field_1323.getValue();
        localStorage[var21] = var1.field_1324.getValue();
        localStorage[var22] = var1.field_1325.getValue();
        localStorage[var23] = var1.field_1326.getValue();
        localStorage[var24] = var1.field_1327.getValue();
    };

    // 780 obf: bootstrap.xk._dzz
    var1.method_1324 = () => {
        const var1_2 = new Packet(var4);
        var1_2.method_286(var2);
        var1_2.method_286(var1.field_1303.getValue());
        var1_2.method_286(var1.field_1305.getValue());
        var1_2.method_286(var1.field_1306.getValue());
        var1_2.method_286(var1.field_1307.getValue());
        var1_2.method_286(var1.field_1308.getValue());
        var1_2.method_286(LockedClientOption.getBuildAreaValue());
        var1_2.method_286(var1.field_1310.getValue());
        var1_2.method_286(var1.field_1311.getValue());
        var1_2.method_286(LockedClientOption.getFogOnValue());
        var1_2.method_286(LockedClientOption.getGroundBlendingValue());
        var1_2.method_286(var1.field_1312.getValue());
        var1_2.method_286(LockedClientOption.getIdleAnimsValue());
        var1_2.method_286(var1.field_1313.getValue());
        var1_2.method_286(var1.field_1314.getValue());
        var1_2.method_286(var1.field_1315.getValue());
        var1_2.method_286(var1.field_1319.getValue());
        var1_2.method_286(LockedClientOption.getOrthographicValue());
        var1_2.method_286(LockedClientOption.getParticlesValue());
        var1_2.method_286(var37.getValue());
        var1_2.method_286(LockedClientOption.getMaxScreenSizeValue());
        var1_2.method_286(LockedClientOption.getSkyDetailValue());
        var1_2.method_286(var1.field_1314.getValue());
        var1_2.method_286(LockedClientOption.getTexturingValue());
        var1_2.method_286(LockedClientOption.getDefaultToolkitValue());
        var1_2.method_286(LockedClientOption.method_65());
        var1_2.method_286(var1.field_1320.getValue());
        var1_2.method_286(LockedClientOption.method_67());
        var1_2.method_286(var1.field_1322.getValue());
        var1_2.method_286(var1.field_1328.getValue());
        var1_2.method_286(LockedClientOption.getCPUUsageValue());
        var1_2.method_286(LockedClientOption.getLoadingScreenValue());
        var1_2.method_286(LockedClientOption.getSafeModeValue());
        var1_2.method_286(LockedClientOption.method_68());
        var1_2.method_286(var1.field_1329.getValue());
        var1_2.method_286(var1.field_1330.getValue());
        var1_2.method_286(var1.field_1323.getValue());
        var1_2.method_286(var1.field_1324.getValue());
        var1_2.method_286(var1.field_1325.getValue());
        var1_2.method_286(var1.field_1326.getValue());
        var1_2.method_286(var1.field_1327.getValue());
        var1_2.method_286(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 780 obf: bootstrap.xk._eaa
    var1.method_1325 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_131: (arg0: unknown, arg1: unknown) => void }).method_131(arg0, arg1);
        }
    };

    // 780 obf: bootstrap.xk._eac
    var1.method_1326 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.field_1314.getValue() === HardShadowsOption.field_264) {
                var1_2.push(EffectType.field_290);
                var1_2.push(EffectType.field_305);
            }
            if (var1.field_1320.getValue() === WaterDetailOption.LOW) {
                var1_2.push(EffectType.field_307);
                var1_2.push(EffectType.field_308);
            }
            if (var1.field_1313.getValue() === LightDetailOption.LOW) {
                var1_2.push(EffectType.field_286);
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
        const level = var1.field_1328.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1328.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 780 obf: bootstrap.gl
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
                            // 780 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | LightDetailOption
                            | DrawDistanceOption
                            | AntialiasingOption
                            | HardShadowsOption
                            | AnimationDetailOption
                            | BloomOption
                            | WaterDetailOption
                            | AntialiasingQualityOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1328.setValue(renderer, effects, level);
        var1.method_1323();
    }
    presets[AutoSetupOption.field_870] = [
        [var1.field_1303, AnimationDetailOption.HIGH],
        [var1.field_1305, AntialiasingOption.FXAA],
        [var1.field_1306, AntialiasingQualityOption.field_862],
        [var1.field_1307, BloomQuality.field_862],
        [var1.field_1310, DrawDistanceOption.HIGH],
        [var1.field_1313, LightDetailOption.HIGH],
        [var1.field_1314, 1],
        [var1.field_1320, WaterDetailOption.HIGH]
    ];
    var1.method_1327 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_870, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.field_1303, AnimationDetailOption.HIGH],
        [var1.field_1305, AntialiasingOption.FXAA],
        [var1.field_1306, AntialiasingQualityOption.field_538],
        [var1.field_1313, LightDetailOption.HIGH],
        [var1.field_1307, BloomQuality.field_538],
        [var1.field_1314, 1],
        [var1.field_1320, WaterDetailOption.HIGH],
        [var1.field_1310, DrawDistanceOption.HIGH]
    ];
    var1.method_1328 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.field_538] = [
        [var1.field_1303, AnimationDetailOption.HIGH],
        [var1.field_1305, AntialiasingOption.field_264],
        [var1.field_1306, AntialiasingQualityOption.LOW],
        [var1.field_1313, LightDetailOption.HIGH],
        [var1.field_1307, BloomQuality.LOW],
        [var1.field_1314, HardShadowsOption.field_264],
        [var1.field_1320, WaterDetailOption.LOW],
        [var1.field_1310, DrawDistanceOption.field_538]
    ];
    var1.method_1329 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_538, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.field_1303, AnimationDetailOption.LOW],
        [var1.field_1305, AntialiasingOption.field_264],
        [var1.field_1306, AntialiasingQualityOption.LOW],
        [var1.field_1313, LightDetailOption.LOW],
        [var1.field_1307, BloomQuality.field_264],
        [var1.field_1314, HardShadowsOption.field_264],
        [var1.field_1320, WaterDetailOption.LOW],
        [var1.field_1310, DrawDistanceOption.field_539]
    ];
    var1.method_1330 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 780 obf: bootstrap.xk._eaj
    Object.defineProperty(var1, 'method_1331', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_7(arg0);
            GraphicsAutoSetup.method_1314();
        }
    });

    // 780 obf: bootstrap.xk._eak
    Object.defineProperty(var1, 'method_1332', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 780 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_1312() < 8192) {
                var1.method_1330(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_1315(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_388);
            const var3 = GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_1292);
            const var4 = GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_1293);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.method_1328(arg0, arg1);
            } else {
                var1.method_1329(arg0, arg1);
            }
        }
    });
    return var1;
};

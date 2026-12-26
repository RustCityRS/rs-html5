import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_126 } from '../../../unidentified/class_126';
import { class_88 } from '../../../unidentified/class_88';
import { class_96 } from '../../../unidentified/class_96';
import { class_50 } from '../../../unidentified/class_50';
import { class_94 } from '../../../unidentified/class_94';
import { class_57 } from '../../../unidentified/class_57';
import { class_143 } from '../../../unidentified/class_143';
import { class_61 } from '../../../unidentified/class_61';
import { class_165 } from '../../../unidentified/class_165';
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
import { VolumeOption } from './options/VolumeOption';
import { WaterDetailOption } from './options/WaterDetailOption';

// 783 obf: bootstrap.bfd
export interface ClientOptions {
    // 783 obf: bootstrap.bfd._dxo
    field_1603: AnimationDetailOption;
    // 783 obf: bootstrap.bfd._dxq
    field_1604: AnisotropicFilteringOption;
    // 783 obf: bootstrap.bfd._dxr
    field_1605: AntialiasingOption;
    // 783 obf: bootstrap.bfd._dxt
    field_1606: AntialiasingQualityOption;
    // 783 obf: bootstrap.bfd._dxu
    field_1607: BloomOption;
    // 783 obf: bootstrap.bfd._dxv
    field_1608: BrightnessOption;
    // 783 obf: bootstrap.bfd._dxx
    field_1609: Option18;
    // 783 obf: bootstrap.bfd._dxy
    field_1610: DrawDistanceOption;
    // 783 obf: bootstrap.bfd._dxz
    field_1611: class_94;
    // 783 obf: bootstrap.bfd._dyb
    field_1612: class_165;
    // 783 obf: bootstrap.bfd._dyd
    field_1613: LightDetailOption;
    // 783 obf: bootstrap.bfd._dyi
    field_1614: HardShadowsOption;
    // 783 obf: bootstrap.bfd._dyg
    field_1615: class_143;
    // 783 obf: bootstrap.bfd._dyk
    field_1616: class_61;
    // 783 obf: bootstrap.bfd._dyl
    field_1617: class_57;
    // 783 obf: bootstrap.bfd._dym
    field_1618: class_88;
    // 783 obf: bootstrap.bfd._dyn
    field_1619: class_96;
    // 783 obf: bootstrap.bfd._dyo
    field_1620: WaterDetailOption;
    // 783 obf: bootstrap.bfd._dyp
    field_1621: class_126;

    // 783 obf: bootstrap.bfd._dxg
    method_1581: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 783 obf: bootstrap.bfd._dxi
    method_1582: () => unknown;

    // 783 obf: bootstrap.bfd._dxj
    method_1583: (arg0: unknown) => void;

    // 783 obf: bootstrap.bfd._dxl
    method_1584: () => unknown;
    // 783 obf: bootstrap.bfd._dyr
    field_1622: CustomCursorsOption;
    // 783 obf: bootstrap.bfd._dyw
    field_1623: VolumeOption;
    // 783 obf: bootstrap.bfd._dyx
    field_1624: VolumeOption;
    // 783 obf: bootstrap.bfd._dyy
    field_1625: VolumeOption;
    // 783 obf: bootstrap.bfd._dyz
    field_1626: VolumeOption;
    // 783 obf: bootstrap.bfd._dza
    field_1627: VolumeOption;
    // 783 obf: bootstrap.bfd._dys
    field_1628: AutoSetupOption;
    // 783 obf: bootstrap.bfd._dyu
    field_1629: DiskCacheSizeOption;
    // 783 obf: bootstrap.bfd._dyv
    field_1630: class_50;

    // 783 obf: bootstrap.bfd._dxm
    method_1585: () => boolean;

    // 783 obf: bootstrap.bfd._dxn
    method_1586: (arg0: boolean) => void;

    // 783 obf: bootstrap.bfd._dzb
    method_1587: () => void;

    // 783 obf: bootstrap.bfd._dzc
    method_1588: () => Packet;

    // 783 obf: bootstrap.bfd._dzd
    method_1589: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.bfd._dzf
    method_1590: () => number[];

    // 783 obf: bootstrap.bfd._dzg
    method_1591: (
        renderer: {
            // 783 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 783 obf: bootstrap.bfd._dzi
    method_1592: (
        renderer: {
            // 783 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 783 obf: bootstrap.bfd._dzk
    method_1593: (
        renderer: {
            // 783 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 783 obf: bootstrap.bfd._dzm
    method_1594: (
        renderer: {
            // 783 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 783 obf: bootstrap.bfd._dzn
    method_1595: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 783 obf: bootstrap.bfd._dzp
    method_1596: (
        arg0: {
            // 783 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 783 obf: bootstrap.bfd.a
// 783 obf: bootstrap.bfd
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
        // 783 obf: bootstrap._dxo
        field_1603: AnimationDetailOption;
        // 783 obf: bootstrap._dxq
        field_1604: AnisotropicFilteringOption;
        // 783 obf: bootstrap._dxr
        field_1605: AntialiasingOption;
        // 783 obf: bootstrap._dxt
        field_1606: AntialiasingQualityOption;
        // 783 obf: bootstrap._dxu
        field_1607: BloomOption;
        // 783 obf: bootstrap._dxv
        field_1608: BrightnessOption;
        // 783 obf: bootstrap._dxx
        field_1609: Option18;
        // 783 obf: bootstrap._dxy
        field_1610: DrawDistanceOption;
        // 783 obf: bootstrap._dxz
        field_1611: class_94;
        // 783 obf: bootstrap._dyb
        field_1612: class_165;
        // 783 obf: bootstrap._dyd
        field_1613: LightDetailOption;
        // 783 obf: bootstrap._dyf
        field_1631: RemoveRoofsOption;
        // 783 obf: bootstrap._dyg
        field_1615: class_143;
        // 783 obf: bootstrap._dyi
        field_1614: HardShadowsOption;
        // 783 obf: bootstrap._dyk
        field_1616: class_61;
        // 783 obf: bootstrap._dyl
        field_1617: class_57;
        // 783 obf: bootstrap._dym
        field_1618: class_88;
        // 783 obf: bootstrap._dyn
        field_1619: class_96;
        // 783 obf: bootstrap._dyo
        field_1620: WaterDetailOption;
        // 783 obf: bootstrap._dyp
        field_1621: class_126;
        // 783 obf: bootstrap._dyr
        field_1622: CustomCursorsOption;
        // 783 obf: bootstrap._dys
        field_1628: AutoSetupOption;
        // 783 obf: bootstrap._dyu
        field_1629: DiskCacheSizeOption;
        // 783 obf: bootstrap._dyv
        field_1630: class_50;
        // 783 obf: bootstrap._dyw
        field_1623: VolumeOption;
        // 783 obf: bootstrap._dyx
        field_1624: VolumeOption;
        // 783 obf: bootstrap._dyy
        field_1625: VolumeOption;
        // 783 obf: bootstrap._dyz
        field_1626: VolumeOption;
        // 783 obf: bootstrap._dza
        field_1627: VolumeOption;
    };
    var1.field_1603;
    var1.field_1604;
    var1.field_1605;
    var1.field_1606;
    var1.field_1607;
    var1.field_1608;
    var1.field_1609;
    var1.field_1610;
    var1.field_1611;
    var1.field_1612;
    var1.field_1613;
    var1.field_1614;
    var1.field_1615;
    var1.field_1616;
    var1.field_1617;
    var1.field_1618;
    var1.field_1619;
    var1.field_1620;
    var1.field_1621;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 783 obf: bootstrap.bfd._dxg
    Object.defineProperty(var1, 'method_1581', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 783 obf: bootstrap.bfd._dxi
    var1.method_1582 = () => {
        return var37.getValue();
    };

    // 783 obf: bootstrap.bfd._dxj
    var1.method_1583 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 783 obf: bootstrap.bfd._dxl
    var1.method_1584 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1622;
    var1.field_1623;
    var1.field_1624;
    var1.field_1625;
    var1.field_1626;
    var1.field_1627;
    var1.field_1628;
    var1.field_1629;
    var1.field_1630;
    let var39 = false;

    // 783 obf: bootstrap.bfd._dxm
    var1.method_1585 = (): boolean => {
        return var39;
    };

    // 783 obf: bootstrap.bfd._dxn
    var1.method_1586 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: unknown = LocalStoragePath.method_340('co');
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
    var1.field_1603 = var36.field_1603 = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1604 = var36.field_1604 = new AnisotropicFilteringOption(var1, parseInt(localStorage[var5]));
    var1.field_1605 = var36.field_1605 = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.field_1606 = var36.field_1606 = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.field_1607 = var36.field_1607 = new BloomOption(var1, Number.parseInt(localStorage[var8], 10));
    var1.field_1608 = var36.field_1608 = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1609 = var36.field_1609 = new Option18(var1, parseInt(localStorage[var26]));
    var1.field_1610 = var36.field_1610 = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.field_1611 = var36.field_1611 = new class_94(var1, parseInt(localStorage[var11]));
    var1.field_1612 = var36.field_1612 = new class_165(var1, parseInt(localStorage[var12]));
    var1.field_1613 = var36.field_1613 = new LightDetailOption(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1631 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.field_1615 = var36.field_1615 = new class_143(var1, parseInt(localStorage[var14]));
    var1.field_1614 = var36.field_1614 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1616 = var36.field_1616 = new class_61(var1, parseInt(localStorage[var15]));
    var1.field_1617 = var36.field_1617 = new class_57(var1, parseInt(localStorage[var16]));
    var1.field_1618 = var36.field_1618 = new class_88(var1, parseInt(localStorage[var17]));
    var1.field_1619 = var36.field_1619 = new class_96(var1, parseInt(localStorage[var18]));
    var1.field_1620 = var36.field_1620 = new WaterDetailOption(var1, parseInt(localStorage[var27]));
    var1.field_1621 = var36.field_1621 = new class_126(var1, parseInt(localStorage[var33]));
    var1.field_1622 = var36.field_1622 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1628 = var36.field_1628 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_1629 = var36.field_1629 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1630 = var36.field_1630 = new class_50(var1, parseInt(localStorage[var32]));
    var1.field_1623 = var36.field_1623 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1624 = var36.field_1624 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1625 = var36.field_1625 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1626 = var36.field_1626 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1627 = var36.field_1627 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 783 obf: bootstrap.bfd._dzb
    var1.method_1587 = (): void => {
        localStorage[var31] = var1.field_1603.getValue();
        localStorage[var5] = var1.field_1604.getValue();
        localStorage[var6] = var1.field_1605.getValue();
        localStorage[var7] = var1.field_1606.getValue();
        localStorage[var8] = var1.field_1607.getValue();
        localStorage[var9] = var1.field_1608.getValue();
        localStorage[var26] = var1.field_1609.getValue();
        localStorage[var10] = var1.field_1610.getValue();
        localStorage[var11] = var1.field_1611.getValue();
        localStorage[var12] = var1.field_1612.getValue();
        localStorage[var28] = var1.field_1613.getValue();
        localStorage[var13] = var1.field_1614.getValue();
        localStorage[var15] = var1.field_1616.getValue();
        localStorage[var16] = var1.field_1617.getValue();
        localStorage[var17] = var1.field_1618.getValue();
        localStorage[var18] = var1.field_1619.getValue();
        localStorage[var27] = var1.field_1620.getValue();
        localStorage[var33] = var1.field_1621.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.field_1615.getValue();
        localStorage[var19] = var1.field_1622.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1628.getValue();
        localStorage[var30] = var1.field_1629.getValue();
        localStorage[var32] = var1.field_1630.getValue();
        localStorage[var20] = var1.field_1623.getValue();
        localStorage[var21] = var1.field_1624.getValue();
        localStorage[var22] = var1.field_1625.getValue();
        localStorage[var23] = var1.field_1626.getValue();
        localStorage[var24] = var1.field_1627.getValue();
    };

    // 783 obf: bootstrap.bfd._dzc
    var1.method_1588 = () => {
        const var1_2 = new Packet(var4);
        var1_2.method_454(var2);
        var1_2.method_454(var1.field_1603.getValue());
        var1_2.method_454(var1.field_1605.getValue());
        var1_2.method_454(var1.field_1606.getValue());
        var1_2.method_454(var1.field_1607.getValue());
        var1_2.method_454(var1.field_1608.getValue());
        var1_2.method_454(LockedClientOption.getBuildAreaValue());
        var1_2.method_454(var1.field_1610.getValue());
        var1_2.method_454(var1.field_1611.getValue());
        var1_2.method_454(LockedClientOption.getFogOnValue());
        var1_2.method_454(LockedClientOption.getGroundBlendingValue());
        var1_2.method_454(var1.field_1612.getValue());
        var1_2.method_454(LockedClientOption.getIdleAnimsValue());
        var1_2.method_454(var1.field_1613.getValue());
        var1_2.method_454(var1.field_1614.getValue());
        var1_2.method_454(var1.field_1615.getValue());
        var1_2.method_454(var1.field_1619.getValue());
        var1_2.method_454(LockedClientOption.getOrthographicValue());
        var1_2.method_454(LockedClientOption.getParticlesValue());
        var1_2.method_454(var37.getValue());
        var1_2.method_454(LockedClientOption.getMaxScreenSizeValue());
        var1_2.method_454(LockedClientOption.getSkyDetailValue());
        var1_2.method_454(var1.field_1614.getValue());
        var1_2.method_454(LockedClientOption.getTexturingValue());
        var1_2.method_454(LockedClientOption.getDefaultToolkitValue());
        var1_2.method_454(LockedClientOption.method_1491());
        var1_2.method_454(var1.field_1620.getValue());
        var1_2.method_454(LockedClientOption.method_1493());
        var1_2.method_454(var1.field_1622.getValue());
        var1_2.method_454(var1.field_1628.getValue());
        var1_2.method_454(LockedClientOption.getCPUUsageValue());
        var1_2.method_454(LockedClientOption.getLoadingScreenValue());
        var1_2.method_454(LockedClientOption.getSafeModeValue());
        var1_2.method_454(LockedClientOption.method_1494());
        var1_2.method_454(var1.field_1629.getValue());
        var1_2.method_454(var1.field_1630.getValue());
        var1_2.method_454(var1.field_1623.getValue());
        var1_2.method_454(var1.field_1624.getValue());
        var1_2.method_454(var1.field_1625.getValue());
        var1_2.method_454(var1.field_1626.getValue());
        var1_2.method_454(var1.field_1627.getValue());
        var1_2.method_454(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 783 obf: bootstrap.bfd._dzd
    var1.method_1589 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_637: (arg0: unknown, arg1: unknown) => void }).method_637(arg0, arg1);
        }
    };

    // 783 obf: bootstrap.bfd._dzf
    var1.method_1590 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.field_1614.getValue() === HardShadowsOption.field_663) {
                var1_2.push(EffectType.field_151);
                var1_2.push(EffectType.field_414);
            }
            if (var1.field_1620.getValue() === WaterDetailOption.LOW) {
                var1_2.push(EffectType.field_416);
                var1_2.push(EffectType.field_417);
            }
            if (var1.field_1613.getValue() === LightDetailOption.LOW) {
                var1_2.push(EffectType.field_398);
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
        const level = var1.field_1628.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1628.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 783 obf: bootstrap.gl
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
                            // 783 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | HardShadowsOption
                            | AntialiasingQualityOption
                            | DrawDistanceOption
                            | AnimationDetailOption
                            | WaterDetailOption
                            | BloomOption
                            | AntialiasingOption
                            | LightDetailOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1628.setValue(renderer, effects, level);
        var1.method_1587();
    }
    presets[AutoSetupOption.field_1190] = [
        [var1.field_1603, AnimationDetailOption.HIGH],
        [var1.field_1605, AntialiasingOption.FXAA],
        [var1.field_1606, AntialiasingQualityOption.field_961],
        [var1.field_1607, BloomQuality.field_961],
        [var1.field_1610, DrawDistanceOption.HIGH],
        [var1.field_1613, LightDetailOption.HIGH],
        [var1.field_1614, 1],
        [var1.field_1620, WaterDetailOption.HIGH]
    ];
    var1.method_1591 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_1190, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.field_1603, AnimationDetailOption.HIGH],
        [var1.field_1605, AntialiasingOption.FXAA],
        [var1.field_1606, AntialiasingQualityOption.field_960],
        [var1.field_1613, LightDetailOption.HIGH],
        [var1.field_1607, BloomQuality.field_960],
        [var1.field_1614, 1],
        [var1.field_1620, WaterDetailOption.HIGH],
        [var1.field_1610, DrawDistanceOption.HIGH]
    ];
    var1.method_1592 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.field_960] = [
        [var1.field_1603, AnimationDetailOption.HIGH],
        [var1.field_1605, AntialiasingOption.field_663],
        [var1.field_1606, AntialiasingQualityOption.LOW],
        [var1.field_1613, LightDetailOption.HIGH],
        [var1.field_1607, BloomQuality.LOW],
        [var1.field_1614, HardShadowsOption.field_663],
        [var1.field_1620, WaterDetailOption.LOW],
        [var1.field_1610, DrawDistanceOption.field_960]
    ];
    var1.method_1593 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.field_960, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.field_1603, AnimationDetailOption.LOW],
        [var1.field_1605, AntialiasingOption.field_663],
        [var1.field_1606, AntialiasingQualityOption.LOW],
        [var1.field_1613, LightDetailOption.LOW],
        [var1.field_1607, BloomQuality.field_663],
        [var1.field_1614, HardShadowsOption.field_663],
        [var1.field_1620, WaterDetailOption.LOW],
        [var1.field_1610, DrawDistanceOption.field_1503]
    ];
    var1.method_1594 = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 783 obf: bootstrap.bfd._dzn
    Object.defineProperty(var1, 'method_1595', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_1(arg0);
            GraphicsAutoSetup.method_1321();
        }
    });

    // 783 obf: bootstrap.bfd._dzp
    Object.defineProperty(var1, 'method_1596', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 783 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_1319() < 8192) {
                var1.method_1594(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_1322(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_372);
            const var3 = GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_1411);
            const var4 = GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_1412);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.method_1592(arg0, arg1);
            } else {
                var1.method_1593(arg0, arg1);
            }
        }
    });
    return var1;
};

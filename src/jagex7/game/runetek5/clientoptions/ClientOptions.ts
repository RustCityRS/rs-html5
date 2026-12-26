import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { Packet } from '../../../bytepacking/Packet';
import { ComAppOptions } from '../../../framework/sysinitparams/ComAppOptions';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { GraphicsAutoSetup } from './GraphicsAutoSetup';
import { AmbientOcclusionOption } from './options/AmbientOcclusionOption';
import { AnimationDetailOption } from './options/AnimationDetailOption';
import { AnisotropicFilteringOption } from './options/AnisotropicFilteringOption';
import { AntialiasingOption } from './options/AntialiasingOption';
import { AntialiasingQualityOption } from './options/AntialiasingQualityOption';
import { AutoSetupOption } from './options/AutoSetupOption';
import { BloomOption } from './options/BloomOption';
import { BrightnessOption } from './options/BrightnessOption';
import { ConsoleOption } from './options/ConsoleOption';
import { CustomCursorsOption } from './options/CustomCursorsOption';
import { DepthOfFieldOption } from './options/DepthOfFieldOption';
import { DiskCacheSizeOption } from './options/DiskCacheSizeOption';
import { DrawDistanceOption } from './options/DrawDistanceOption';
import { FlickeringEffectsOption } from './options/FlickeringEffectsOption';
import { GroundBlendingOption } from './options/GroundBlendingOption';
import { HardShadowsOption } from './options/HardShadowsOption';
import { LightDetailOption } from './options/LightDetailOption';
import { LightScatteringOption } from './options/LightScatteringOption';
import { LockedClientOption } from './options/LockedClientOption';
import { Option18 } from './options/Option18';
import { RemoveRoofsOption } from './options/RemoveRoofsOption';
import { ShadowQualityOption } from './options/ShadowQualityOption';
import { TextureAtlasOption } from './options/TextureAtlasOption';
import { VolumeOption } from './options/VolumeOption';
import { WaterDetailOption } from './options/WaterDetailOption';
import { WobbleOption } from './options/WobbleOption';

// 858 obf: bootstrap.bzv
export interface ClientOptions {
    // 858 obf: bootstrap.bzv._eam
    animDetail: AnimationDetailOption;
    // 858 obf: bootstrap.bzv._eao
    field_1054: AnisotropicFilteringOption;
    // 858 obf: bootstrap.bzv._eaq
    antialiasing: AntialiasingOption;
    // 858 obf: bootstrap.bzv._ear
    antialiasingQuality: AntialiasingQualityOption;
    // 858 obf: bootstrap.bzv._eas
    bloom: BloomOption;
    // 858 obf: bootstrap.bzv._eau
    brightness: BrightnessOption;
    // 858 obf: bootstrap.bzv._eav
    field_1055: Option18;
    // 858 obf: bootstrap.bzv._eaw
    drawDistance: DrawDistanceOption;
    // 858 obf: bootstrap.bzv._eay
    flickeringEffects: FlickeringEffectsOption;
    // 858 obf: bootstrap.bzv._eaz
    groundDecor: GroundBlendingOption;
    // 858 obf: bootstrap.bzv._ebb
    lightDetail: LightDetailOption;
    // 858 obf: bootstrap.bzv._ebg
    hardShadows$1: HardShadowsOption;
    // 858 obf: bootstrap.bzv._ebe
    shadowQuality: ShadowQualityOption;
    // 858 obf: bootstrap.bzv._ebh
    field_1056: WobbleOption;
    // 858 obf: bootstrap.bzv._ebj
    field_1057: DepthOfFieldOption;
    // 858 obf: bootstrap.bzv._ebl
    field_1058: AmbientOcclusionOption;
    // 858 obf: bootstrap.bzv._ebm
    field_1059: TextureAtlasOption;
    // 858 obf: bootstrap.bzv._ebo
    waterDetail: WaterDetailOption;
    // 858 obf: bootstrap.bzv._ebp
    field_1060: LightScatteringOption;

    // 858 obf: bootstrap.bzv._eac
    method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 858 obf: bootstrap.bzv._eae
    method_1029: () => unknown;

    // 858 obf: bootstrap.bzv._eag
    method_1030: (arg0: unknown) => void;

    // 858 obf: bootstrap.bzv._eah
    method_1031: () => unknown;
    // 858 obf: bootstrap.bzv._ebr
    field_1061: CustomCursorsOption;
    // 858 obf: bootstrap.bzv._eby
    field_1062: VolumeOption;
    // 858 obf: bootstrap.bzv._ebz
    field_1063: VolumeOption;
    // 858 obf: bootstrap.bzv._ecb
    field_1064: VolumeOption;
    // 858 obf: bootstrap.bzv._ecd
    field_1065: VolumeOption;
    // 858 obf: bootstrap.bzv._ecf
    field_1066: VolumeOption;
    // 858 obf: bootstrap.bzv._ebs
    field_1067: AutoSetupOption;
    // 858 obf: bootstrap.bzv._ebu
    field_817: DiskCacheSizeOption;
    // 858 obf: bootstrap.bzv._ebw
    field_1068: ConsoleOption;

    // 858 obf: bootstrap.bzv._eaj
    method_1032: () => boolean;

    // 858 obf: bootstrap.bzv._eak
    method_1033: (arg0: boolean) => void;

    // 858 obf: bootstrap.bzv._ecg
    method_1034: () => void;

    // 858 obf: bootstrap.bzv._ech
    encode$0: () => Packet;

    // 858 obf: bootstrap.bzv._eci
    method_1035: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap.bzv._eck
    method_1036: () => number[];

    // 858 obf: bootstrap.bzv._ecm
    autoSetupUltra: (
        renderer: {
            // 858 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 858 obf: bootstrap.bzv._eco
    autoSetupHigh: (
        renderer: {
            // 858 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 858 obf: bootstrap.bzv._ecp
    autoSetupMedium: (
        renderer: {
            // 858 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 858 obf: bootstrap.bzv._ecr
    autoSetupLow: (
        renderer: {
            // 858 obf: bootstrap.gl
            gl: unknown;
        },
        effects: unknown
    ) => void;

    // 858 obf: bootstrap.bzv._ecs
    method_1037: (arg0: typeof RT7Core, arg1?: unknown) => undefined;

    // 858 obf: bootstrap.bzv._ect
    method_1038: (
        arg0: {
            // 858 obf: bootstrap.gl
            gl: unknown;
        },
        arg1: unknown
    ) => undefined;
}

// 858 obf: bootstrap.bzv.a
// 858 obf: bootstrap.bzv
export const ClientOptions = () => {
    let var1: ClientOptions;

    var1 = {} as ClientOptions;
    const var2 = ComAppOptions.field_815;
    const var3 = 23;
    const var4 = ComAppOptions.field_816;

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
        // 858 obf: bootstrap._eam
        animDetail: AnimationDetailOption;
        // 858 obf: bootstrap._eao
        field_1054: AnisotropicFilteringOption;
        // 858 obf: bootstrap._eaq
        antialiasing: AntialiasingOption;
        // 858 obf: bootstrap._ear
        antialiasingQuality: AntialiasingQualityOption;
        // 858 obf: bootstrap._eas
        bloom: BloomOption;
        // 858 obf: bootstrap._eau
        brightness: BrightnessOption;
        // 858 obf: bootstrap._eav
        field_1055: Option18;
        // 858 obf: bootstrap._eaw
        drawDistance: DrawDistanceOption;
        // 858 obf: bootstrap._eay
        flickeringEffects: FlickeringEffectsOption;
        // 858 obf: bootstrap._eaz
        groundDecor: GroundBlendingOption;
        // 858 obf: bootstrap._ebb
        lightDetail: LightDetailOption;
        // 858 obf: bootstrap._ebc
        field_1069: RemoveRoofsOption;
        // 858 obf: bootstrap._ebe
        shadowQuality: ShadowQualityOption;
        // 858 obf: bootstrap._ebg
        hardShadows$1: HardShadowsOption;
        // 858 obf: bootstrap._ebh
        field_1056: WobbleOption;
        // 858 obf: bootstrap._ebj
        field_1057: DepthOfFieldOption;
        // 858 obf: bootstrap._ebl
        field_1058: AmbientOcclusionOption;
        // 858 obf: bootstrap._ebm
        field_1059: TextureAtlasOption;
        // 858 obf: bootstrap._ebo
        waterDetail: WaterDetailOption;
        // 858 obf: bootstrap._ebp
        field_1060: LightScatteringOption;
        // 858 obf: bootstrap._ebr
        field_1061: CustomCursorsOption;
        // 858 obf: bootstrap._ebs
        field_1067: AutoSetupOption;
        // 858 obf: bootstrap._ebu
        field_817: DiskCacheSizeOption;
        // 858 obf: bootstrap._ebw
        field_1068: ConsoleOption;
        // 858 obf: bootstrap._eby
        field_1062: VolumeOption;
        // 858 obf: bootstrap._ebz
        field_1063: VolumeOption;
        // 858 obf: bootstrap._ecb
        field_1064: VolumeOption;
        // 858 obf: bootstrap._ecd
        field_1065: VolumeOption;
        // 858 obf: bootstrap._ecf
        field_1066: VolumeOption;
    };
    var1.animDetail;
    var1.field_1054;
    var1.antialiasing;
    var1.antialiasingQuality;
    var1.bloom;
    var1.brightness;
    var1.field_1055;
    var1.drawDistance;
    var1.flickeringEffects;
    var1.groundDecor;
    var1.lightDetail;
    var1.hardShadows$1;
    var1.shadowQuality;
    var1.field_1056;
    var1.field_1057;
    var1.field_1058;
    var1.field_1059;
    var1.waterDetail;
    var1.field_1060;
    let var37: RemoveRoofsOption;
    let var38: unknown;

    // 858 obf: bootstrap.bzv._eac
    Object.defineProperty(var1, 'method_1028', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: unknown, arg1: unknown, arg2: number): void => {
            var37.setValue(arg0, arg1, arg2);
        }
    });

    // 858 obf: bootstrap.bzv._eae
    var1.method_1029 = () => {
        return var37.getValue();
    };

    // 858 obf: bootstrap.bzv._eag
    var1.method_1030 = (arg0: unknown): void => {
        var38 = arg0;
    };

    // 858 obf: bootstrap.bzv._eah
    var1.method_1031 = () => {
        if (var38 !== undefined) {
            return var38;
        }
        return var37.getValue();
    };
    var1.field_1061;
    var1.field_1062;
    var1.field_1063;
    var1.field_1064;
    var1.field_1065;
    var1.field_1066;
    var1.field_1067;
    var1.field_817;
    var1.field_1068;
    let var39 = false;

    // 858 obf: bootstrap.bzv._eaj
    var1.method_1032 = (): boolean => {
        return var39;
    };

    // 858 obf: bootstrap.bzv._eak
    var1.method_1033 = (arg0: boolean): void => {
        var39 = arg0;
    };
    const var40: string = LocalStoragePath.resolve('co');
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
    var1.animDetail = var36.animDetail = new AnimationDetailOption(var1, parseInt(localStorage[var31]));
    var1.field_1054 = var36.field_1054 = new AnisotropicFilteringOption(var1, parseInt(localStorage[var5]));
    var1.antialiasing = var36.antialiasing = new AntialiasingOption(var1, parseInt(localStorage[var6]));
    var1.antialiasingQuality = var36.antialiasingQuality = new AntialiasingQualityOption(var1, parseInt(localStorage[var7]));
    var1.bloom = var36.bloom = new BloomOption(var1, Number.parseInt(localStorage[var8], 10));
    var1.brightness = var36.brightness = new BrightnessOption(var1, parseInt(localStorage[var9]));
    var1.field_1055 = var36.field_1055 = new Option18(var1, parseInt(localStorage[var26]));
    var1.drawDistance = var36.drawDistance = new DrawDistanceOption(var1, parseInt(localStorage[var10]));
    var1.flickeringEffects = var36.flickeringEffects = new FlickeringEffectsOption(var1, parseInt(localStorage[var11]));
    var1.groundDecor = var36.groundDecor = new GroundBlendingOption(var1, parseInt(localStorage[var12]));
    var1.lightDetail = var36.lightDetail = new LightDetailOption(var1, parseInt(localStorage[var28]));
    var37 = var36.field_1069 = new RemoveRoofsOption(var1, parseInt(localStorage[var29]));
    var1.shadowQuality = var36.shadowQuality = new ShadowQualityOption(var1, parseInt(localStorage[var14]));
    var1.hardShadows$1 = var36.hardShadows$1 = new HardShadowsOption(var1, parseInt(localStorage[var13]));
    var1.field_1056 = var36.field_1056 = new WobbleOption(var1, parseInt(localStorage[var15]));
    var1.field_1057 = var36.field_1057 = new DepthOfFieldOption(var1, parseInt(localStorage[var16]));
    var1.field_1058 = var36.field_1058 = new AmbientOcclusionOption(var1, parseInt(localStorage[var17]));
    var1.field_1059 = var36.field_1059 = new TextureAtlasOption(var1, parseInt(localStorage[var18]));
    var1.waterDetail = var36.waterDetail = new WaterDetailOption(var1, parseInt(localStorage[var27]));
    var1.field_1060 = var36.field_1060 = new LightScatteringOption(var1, parseInt(localStorage[var33]));
    var1.field_1061 = var36.field_1061 = new CustomCursorsOption(var1, parseInt(localStorage[var19]));
    var1.field_1067 = var36.field_1067 = new AutoSetupOption(var1, parseInt(localStorage[var25]));
    var1.field_817 = var36.field_817 = new DiskCacheSizeOption(var1, parseInt(localStorage[var30]));
    var1.field_1068 = var36.field_1068 = new ConsoleOption(var1, parseInt(localStorage[var32]));
    var1.field_1062 = var36.field_1062 = new VolumeOption(var1, parseInt(localStorage[var20]));
    var1.field_1063 = var36.field_1063 = new VolumeOption(var1, parseInt(localStorage[var21]));
    var1.field_1064 = var36.field_1064 = new VolumeOption(var1, parseInt(localStorage[var22]));
    var1.field_1065 = var36.field_1065 = new VolumeOption(var1, parseInt(localStorage[var23]));
    var1.field_1066 = var36.field_1066 = new VolumeOption(var1, parseInt(localStorage[var24]));

    // 858 obf: bootstrap.bzv._ecg
    var1.method_1034 = (): void => {
        localStorage[var31] = var1.animDetail.getValue();
        localStorage[var5] = var1.field_1054.getValue();
        localStorage[var6] = var1.antialiasing.getValue();
        localStorage[var7] = var1.antialiasingQuality.getValue();
        localStorage[var8] = var1.bloom.getValue();
        localStorage[var9] = var1.brightness.getValue();
        localStorage[var26] = var1.field_1055.getValue();
        localStorage[var10] = var1.drawDistance.getValue();
        localStorage[var11] = var1.flickeringEffects.getValue();
        localStorage[var12] = var1.groundDecor.getValue();
        localStorage[var28] = var1.lightDetail.getValue();
        localStorage[var13] = var1.hardShadows$1.getValue();
        localStorage[var15] = var1.field_1056.getValue();
        localStorage[var16] = var1.field_1057.getValue();
        localStorage[var17] = var1.field_1058.getValue();
        localStorage[var18] = var1.field_1059.getValue();
        localStorage[var27] = var1.waterDetail.getValue();
        localStorage[var33] = var1.field_1060.getValue();
        localStorage[var29] = var37.getValue();
        localStorage[var14] = var1.shadowQuality.getValue();
        localStorage[var19] = var1.field_1061.getValue();
        reconcilePreset();
        localStorage[var25] = var1.field_1067.getValue();
        localStorage[var30] = var1.field_817.getValue();
        localStorage[var32] = var1.field_1068.getValue();
        localStorage[var20] = var1.field_1062.getValue();
        localStorage[var21] = var1.field_1063.getValue();
        localStorage[var22] = var1.field_1064.getValue();
        localStorage[var23] = var1.field_1065.getValue();
        localStorage[var24] = var1.field_1066.getValue();
    };

    // 858 obf: bootstrap.bzv._ech
    var1.encode$0 = () => {
        const var1_2 = new Packet(var4);
        var1_2.p1(var2);
        var1_2.p1(var1.animDetail.getValue());
        var1_2.p1(var1.antialiasing.getValue());
        var1_2.p1(var1.antialiasingQuality.getValue());
        var1_2.p1(var1.bloom.getValue());
        var1_2.p1(var1.brightness.getValue());
        var1_2.p1(LockedClientOption.getBuildAreaValue());
        var1_2.p1(var1.drawDistance.getValue());
        var1_2.p1(var1.flickeringEffects.getValue());
        var1_2.p1(LockedClientOption.getFogOnValue());
        var1_2.p1(LockedClientOption.getGroundBlendingValue());
        var1_2.p1(var1.groundDecor.getValue());
        var1_2.p1(LockedClientOption.getIdleAnimsValue());
        var1_2.p1(var1.lightDetail.getValue());
        var1_2.p1(var1.hardShadows$1.getValue());
        var1_2.p1(var1.shadowQuality.getValue());
        var1_2.p1(var1.field_1059.getValue());
        var1_2.p1(LockedClientOption.getOrthographicValue());
        var1_2.p1(LockedClientOption.getParticlesValue());
        var1_2.p1(var37.getValue());
        var1_2.p1(LockedClientOption.getMaxScreenSizeValue());
        var1_2.p1(LockedClientOption.getSkyDetailValue());
        var1_2.p1(var1.hardShadows$1.getValue());
        var1_2.p1(LockedClientOption.getTexturingValue());
        var1_2.p1(LockedClientOption.getDefaultToolkitValue());
        var1_2.p1(LockedClientOption.method_961());
        var1_2.p1(var1.waterDetail.getValue());
        var1_2.p1(LockedClientOption.method_963());
        var1_2.p1(var1.field_1061.getValue());
        var1_2.p1(var1.field_1067.getValue());
        var1_2.p1(LockedClientOption.getCPUUsageValue());
        var1_2.p1(LockedClientOption.getLoadingScreenValue());
        var1_2.p1(LockedClientOption.getSafeModeValue());
        var1_2.p1(LockedClientOption.method_964());
        var1_2.p1(var1.field_817.getValue());
        var1_2.p1(var1.field_1068.getValue());
        var1_2.p1(var1.field_1062.getValue());
        var1_2.p1(var1.field_1063.getValue());
        var1_2.p1(var1.field_1064.getValue());
        var1_2.p1(var1.field_1065.getValue());
        var1_2.p1(var1.field_1066.getValue());
        var1_2.p1(LockedClientOption.getStereoValue());
        return var1_2;
    };

    // 858 obf: bootstrap.bzv._eci
    var1.method_1035 = (arg0: unknown, arg1: unknown): void => {
        for (const var1 in var36) {
            const var2 = (var36 as typeof var36 & Record<string, unknown>)[var1];
            (var2 as { method_307: (arg0: unknown, arg1: unknown) => void }).method_307(arg0, arg1);
        }
    };

    // 858 obf: bootstrap.bzv._eck
    var1.method_1036 = () => {
        const var1_2 = new Array<number>(0);
        if (!var34) {
            if (var1.hardShadows$1.getValue() === HardShadowsOption.OFF) {
                var1_2.push(EffectType.SHADOW_MAP);
                var1_2.push(EffectType.field_218);
            }
            if (var1.waterDetail.getValue() === WaterDetailOption.LOW) {
                var1_2.push(EffectType.GLOBAL_ENVIRONMENTMAPPING);
                var1_2.push(EffectType.REFLECTION);
            }
            if (var1.lightDetail.getValue() === LightDetailOption.LOW) {
                var1_2.push(EffectType.POINT_LIGHTING);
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
        const level = var1.field_1067.getValue();
        if (level === 1 || presets[level]?.some(([option, value]) => (option as typeof option & { getValue: () => unknown }).getValue() !== value)) {
            var1.field_1067.value = 0;
        }
    }

    function applyPreset(
        level: number,
        renderer: {
            // 858 obf: bootstrap.gl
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
                            // 858 obf: bootstrap.gl
                            gl: unknown;
                        },
                        arg1: unknown,
                        arg2:
                            | number
                            | DrawDistanceOption
                            | AnimationDetailOption
                            | AntialiasingQualityOption
                            | WaterDetailOption
                            | AntialiasingOption
                            | LightDetailOption
                            | HardShadowsOption
                            | BloomOption
                    ) => void;
                }
            ).setValue(renderer, effects, value);
        }
        var1.field_1067.setValue(renderer, effects, level);
        var1.method_1034();
    }
    presets[AutoSetupOption.ULTRA$1] = [
        [var1.animDetail, AnimationDetailOption.HIGH],
        [var1.antialiasing, AntialiasingOption.FXAA],
        [var1.antialiasingQuality, AntialiasingQualityOption.ULTRA$0],
        [var1.bloom, BloomQuality.ULTRA$0],
        [var1.drawDistance, DrawDistanceOption.HIGH],
        [var1.lightDetail, LightDetailOption.HIGH],
        [var1.hardShadows$1, 1],
        [var1.waterDetail, WaterDetailOption.HIGH]
    ];
    var1.autoSetupUltra = (renderer, effects: unknown) => applyPreset(AutoSetupOption.ULTRA$1, renderer, effects);
    presets[AutoSetupOption.HIGH] = [
        [var1.animDetail, AnimationDetailOption.HIGH],
        [var1.antialiasing, AntialiasingOption.FXAA],
        [var1.antialiasingQuality, AntialiasingQualityOption.MEDIUM],
        [var1.lightDetail, LightDetailOption.HIGH],
        [var1.bloom, BloomQuality.MEDIUM],
        [var1.hardShadows$1, 1],
        [var1.waterDetail, WaterDetailOption.HIGH],
        [var1.drawDistance, DrawDistanceOption.HIGH]
    ];
    var1.autoSetupHigh = (renderer, effects: unknown) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    presets[AutoSetupOption.MEDIUM] = [
        [var1.animDetail, AnimationDetailOption.HIGH],
        [var1.antialiasing, AntialiasingOption.OFF],
        [var1.antialiasingQuality, AntialiasingQualityOption.LOW],
        [var1.lightDetail, LightDetailOption.HIGH],
        [var1.bloom, BloomQuality.LOW],
        [var1.hardShadows$1, HardShadowsOption.OFF],
        [var1.waterDetail, WaterDetailOption.LOW],
        [var1.drawDistance, DrawDistanceOption.MEDIUM]
    ];
    var1.autoSetupMedium = (renderer, effects: unknown) => applyPreset(AutoSetupOption.MEDIUM, renderer, effects);
    presets[AutoSetupOption.LOW] = [
        [var1.animDetail, AnimationDetailOption.LOW],
        [var1.antialiasing, AntialiasingOption.OFF],
        [var1.antialiasingQuality, AntialiasingQualityOption.LOW],
        [var1.lightDetail, LightDetailOption.LOW],
        [var1.bloom, BloomQuality.OFF],
        [var1.hardShadows$1, HardShadowsOption.OFF],
        [var1.waterDetail, WaterDetailOption.LOW],
        [var1.drawDistance, DrawDistanceOption.MIN]
    ];
    var1.autoSetupLow = (renderer, effects: unknown) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    if (!var34) {
        reconcilePreset();
    }

    // 858 obf: bootstrap.bzv._ecs
    Object.defineProperty(var1, 'method_1037', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: typeof RT7Core, arg1?: unknown) => {
            if (arg0.gl === undefined) {
                return;
            }
            GraphicsAutoSetup.method_7(arg0);
            GraphicsAutoSetup.method_970();
        }
    });

    // 858 obf: bootstrap.bzv._ect
    Object.defineProperty(var1, 'method_1038', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 858 obf: bootstrap.gl
                gl: unknown;
            },
            arg1: unknown
        ) => {
            if (arg0.gl === undefined) {
                return;
            }
            if (GraphicsAutoSetup.method_968() < 8192) {
                var1.autoSetupLow(arg0, arg1);
                return;
            }
            const var1_2 = GraphicsAutoSetup.method_971(GraphicsAutoSetup.FXAA);
            const var2 = GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_345);
            const var3 = GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_952);
            const var4 = GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_953);
            const var5 = Math.floor((var1_2 + var2 + var3 + var4) / 4);
            if (var5 >= var35) {
                var1.autoSetupHigh(arg0, arg1);
            } else {
                var1.autoSetupMedium(arg0, arg1);
            }
        }
    });
    return var1;
};

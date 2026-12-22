// 858 bootstrap.bzv (module 349)
import { ComAppOptions } from '../../../framework/sysinitparams/ComAppOptions';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { AnimationDetailOption } from './options/AnimationDetailOption';
import { AnisotropicFilteringOption } from './options/AnisotropicFilteringOption';
import { AntialiasingOption } from './options/AntialiasingOption';
import { AntialiasingQualityOption } from './options/AntialiasingQualityOption';
import { BloomOption } from './options/BloomOption';
import { BrightnessOption } from './options/BrightnessOption';
import { Option18 } from './options/Option18';
import { DrawDistanceOption } from './options/DrawDistanceOption';
import { FlickeringEffectsOption } from './options/FlickeringEffectsOption';
import { GroundBlendingOption } from './options/GroundBlendingOption';
import { LightDetailOption } from './options/LightDetailOption';
import { RemoveRoofsOption } from './options/RemoveRoofsOption';
import { ShadowQualityOption } from './options/ShadowQualityOption';
import { HardShadowsOption } from './options/HardShadowsOption';
import { WobbleOption } from './options/WobbleOption';
import { DepthOfFieldOption } from './options/DepthOfFieldOption';
import { AmbientOcclusionOption } from './options/AmbientOcclusionOption';
import { TextureAtlasOption } from './options/TextureAtlasOption';
import { WaterDetailOption } from './options/WaterDetailOption';
import { LightScatteringOption } from './options/LightScatteringOption';
import { CustomCursorsOption } from './options/CustomCursorsOption';
import { AutoSetupOption } from './options/AutoSetupOption';
import { DiskCacheSizeOption } from './options/DiskCacheSizeOption';
import { ConsoleOption } from './options/ConsoleOption';
import { VolumeOption } from './options/VolumeOption';
import { Packet } from '../../../bytepacking/Packet';
import { LockedClientOption } from './options/LockedClientOption';
import { EffectType } from '../../../graphics/runetek7/effects/EffectType';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { GraphicsAutoSetup } from './GraphicsAutoSetup';
import type { ClientOption } from './ClientOption';

const HIGH_QUALITY_FPS = 20;

export interface ClientPreferences {
    setRemoveRoofs: (renderer: any, effects: any, value: number) => void;
    getRemoveRoofs: () => number;
    setRemoveRoofsOverride: (value?: number) => void;
    getEffectiveRemoveRoofs: () => number;
    isSingleButtonMode: () => boolean;
    setSingleButtonMode: (enabled: boolean) => void;
    animDetail: AnimationDetailOption;
    anisotropicFiltering: AnisotropicFilteringOption;
    antialiasing: AntialiasingOption;
    antialiasingQuality: AntialiasingQualityOption;
    bloom: BloomOption;
    brightness: BrightnessOption;
    option18: Option18;
    drawDistance: DrawDistanceOption;
    flickeringEffects: FlickeringEffectsOption;
    groundDecor: GroundBlendingOption;
    lightDetail: LightDetailOption;
    shadowQuality: ShadowQualityOption;
    hardShadows: HardShadowsOption;
    wobble: WobbleOption;
    depthOfField: DepthOfFieldOption;
    ambientOcclusion: AmbientOcclusionOption;
    textureAtlas: TextureAtlasOption;
    waterDetail: WaterDetailOption;
    lightScattering: LightScatteringOption;
    customCursors: CustomCursorsOption;
    autoSetup: AutoSetupOption;
    diskCacheSize: DiskCacheSizeOption;
    consoleOption: ConsoleOption;
    soundVolume: VolumeOption;
    backgroundSoundVolume: VolumeOption;
    speechVolume: VolumeOption;
    musicVolume: VolumeOption;
    loginVolume: VolumeOption;
    savePreferences: () => void;
    encode: () => Packet;
    applyPreferences: (renderer: any, effects: any) => void;
    getDisabledShaderEffects: () => any[];
    autoSetupUltra: (renderer: any, effects: any) => void;
    autoSetupHigh: (renderer: any, effects: any) => void;
    autoSetupMedium: (renderer: any, effects: any) => void;
    autoSetupLow: (renderer: any, effects: any) => void;
    startAutoSetup: (renderer: any, effects: any) => void;
    applyProfileResults: (renderer: any, effects: any) => void;
}

/** Local storage slots and packet fields are independent 858 formats. Keep both in their original order. */
export function ClientOptions(): ClientPreferences {
    const prefix = LocalStoragePath.resolve('co');
    const firstRun = localStorage[prefix + '1'] === undefined;
    const options = {} as ClientPreferences;
    const stored = new Map<number, ClientOption>();
    let roofOverride: number | undefined;
    let singleButtonMode = false;

    function load<T extends ClientOption>(slot: number, Option: new (options: ClientPreferences, value: number) => T): T {
        const option = new Option(options, Number.parseInt(localStorage[prefix + slot], 10));
        stored.set(slot, option);
        return option;
    }

    options.setRemoveRoofs = (renderer, effects, value) => removeRoofs.setValue(renderer, effects, value);
    options.getRemoveRoofs = () => removeRoofs.getValue();
    options.setRemoveRoofsOverride = (value) => {
        roofOverride = value;
    };
    options.getEffectiveRemoveRoofs = () => (roofOverride !== undefined ? roofOverride : removeRoofs.getValue());
    options.isSingleButtonMode = () => singleButtonMode;
    options.setSingleButtonMode = (enabled) => {
        singleButtonMode = enabled;
    };

    options.animDetail = load(22, AnimationDetailOption);
    options.anisotropicFiltering = load(1, AnisotropicFilteringOption);
    options.antialiasing = load(2, AntialiasingOption);
    options.antialiasingQuality = load(24, AntialiasingQualityOption);
    options.bloom = load(3, BloomOption);
    options.brightness = load(4, BrightnessOption);
    options.option18 = load(18, Option18);
    options.drawDistance = load(5, DrawDistanceOption);
    options.flickeringEffects = load(6, FlickeringEffectsOption);
    options.groundDecor = load(7, GroundBlendingOption);
    options.lightDetail = load(8, LightDetailOption);
    const removeRoofs = load(20, RemoveRoofsOption);
    options.shadowQuality = load(25, ShadowQualityOption);
    options.hardShadows = load(9, HardShadowsOption);
    options.wobble = load(28, WobbleOption);
    options.depthOfField = load(27, DepthOfFieldOption);
    options.ambientOcclusion = load(10, AmbientOcclusionOption);
    options.textureAtlas = load(26, TextureAtlasOption);
    options.waterDetail = load(19, WaterDetailOption);
    options.lightScattering = load(29, LightScatteringOption);
    options.customCursors = load(11, CustomCursorsOption);
    options.autoSetup = load(17, AutoSetupOption);
    options.diskCacheSize = load(21, DiskCacheSizeOption);
    options.consoleOption = load(23, ConsoleOption);
    options.soundVolume = load(12, VolumeOption);
    options.backgroundSoundVolume = load(13, VolumeOption);
    options.speechVolume = load(14, VolumeOption);
    options.musicVolume = load(15, VolumeOption);
    options.loginVolume = load(16, VolumeOption);

    // The HTML5 controls edit individual options. A stale auto-setup level would
    // make the startup script reapply a different preset on the next load.
    const presets: Record<number, [ClientOption, number][]> = {
        [AutoSetupOption.ULTRA$1]: [
            [options.animDetail, AnimationDetailOption.HIGH],
            [options.antialiasing, AntialiasingOption.FXAA],
            [options.antialiasingQuality, AntialiasingQualityOption.ULTRA$0],
            [options.bloom, BloomQuality.ULTRA$0],
            [options.drawDistance, DrawDistanceOption.HIGH],
            [options.lightDetail, LightDetailOption.HIGH],
            [options.hardShadows, HardShadowsOption.member3908],
            [options.waterDetail, WaterDetailOption.HIGH]
        ],
        [AutoSetupOption.HIGH]: [
            [options.animDetail, AnimationDetailOption.HIGH],
            [options.antialiasing, AntialiasingOption.FXAA],
            [options.antialiasingQuality, AntialiasingQualityOption.MEDIUM],
            [options.lightDetail, LightDetailOption.HIGH],
            [options.bloom, BloomQuality.MEDIUM],
            [options.hardShadows, HardShadowsOption.member3908],
            [options.waterDetail, WaterDetailOption.HIGH],
            [options.drawDistance, DrawDistanceOption.HIGH]
        ],
        [AutoSetupOption.MEDIUM]: [
            [options.animDetail, AnimationDetailOption.HIGH],
            [options.antialiasing, AntialiasingOption.OFF],
            [options.antialiasingQuality, AntialiasingQualityOption.LOW],
            [options.lightDetail, LightDetailOption.HIGH],
            [options.bloom, BloomQuality.LOW],
            [options.hardShadows, HardShadowsOption.OFF],
            [options.waterDetail, WaterDetailOption.LOW],
            [options.drawDistance, DrawDistanceOption.MEDIUM]
        ],
        [AutoSetupOption.LOW]: [
            [options.animDetail, AnimationDetailOption.LOW],
            [options.antialiasing, AntialiasingOption.OFF],
            [options.antialiasingQuality, AntialiasingQualityOption.LOW],
            [options.lightDetail, LightDetailOption.LOW],
            [options.bloom, BloomQuality.member2845],
            [options.hardShadows, HardShadowsOption.OFF],
            [options.waterDetail, WaterDetailOption.LOW],
            [options.drawDistance, DrawDistanceOption.MIN]
        ]
    };

    function reconcilePreset(): void {
        const level = options.autoSetup.getValue();
        if (level === AutoSetupOption.MIN || presets[level]?.some(([option, value]) => option.getValue() !== value)) {
            options.autoSetup.value = AutoSetupOption.AUTOSETUP_CUSTOM;
        }
    }

    if (!firstRun) reconcilePreset();

    options.savePreferences = function () {
        reconcilePreset();
        for (const [slot, option] of stored) localStorage[prefix + slot] = String(option.getValue());
    };

    options.encode = function () {
        const packet = new Packet(ComAppOptions.PACKET_CAPACITY);
        packet.p1(ComAppOptions.VERSION);
        packet.p1(options.animDetail.getValue());
        packet.p1(options.antialiasing.getValue());
        packet.p1(options.antialiasingQuality.getValue());
        packet.p1(options.bloom.getValue());
        packet.p1(options.brightness.getValue());
        packet.p1(LockedClientOption.getBuildAreaValue());
        packet.p1(options.drawDistance.getValue());
        packet.p1(options.flickeringEffects.getValue());
        packet.p1(LockedClientOption.getFogOnValue());
        packet.p1(LockedClientOption.getGroundBlendingValue());
        packet.p1(options.groundDecor.getValue());
        packet.p1(LockedClientOption.getIdleAnimsValue());
        packet.p1(options.lightDetail.getValue());
        packet.p1(options.hardShadows.getValue());
        packet.p1(options.shadowQuality.getValue());
        packet.p1(options.textureAtlas.getValue());
        packet.p1(LockedClientOption.getOrthographicValue());
        packet.p1(LockedClientOption.getParticlesValue());
        packet.p1(removeRoofs.getValue());
        packet.p1(LockedClientOption.getMaxScreenSizeValue());
        packet.p1(LockedClientOption.getSkyDetailValue());
        packet.p1(options.hardShadows.getValue());
        packet.p1(LockedClientOption.getTexturingValue());
        packet.p1(LockedClientOption.getDefaultToolkitValue());
        packet.p1(LockedClientOption.member3725());
        packet.p1(options.waterDetail.getValue());
        packet.p1(LockedClientOption.member3727());
        packet.p1(options.customCursors.getValue());
        packet.p1(options.autoSetup.getValue());
        packet.p1(LockedClientOption.getCPUUsageValue());
        packet.p1(LockedClientOption.getLoadingScreenValue());
        packet.p1(LockedClientOption.getSafeModeValue());
        packet.p1(LockedClientOption.member3731());
        packet.p1(options.diskCacheSize.getValue());
        packet.p1(options.consoleOption.getValue());
        packet.p1(options.soundVolume.getValue());
        packet.p1(options.backgroundSoundVolume.getValue());
        packet.p1(options.speechVolume.getValue());
        packet.p1(options.musicVolume.getValue());
        packet.p1(options.loginVolume.getValue());
        packet.p1(LockedClientOption.getStereoValue());
        return packet;
    };
    options.applyPreferences = function (renderer, effects) {
        for (const option of stored.values()) option.applyValue(renderer, effects);
    };
    options.getDisabledShaderEffects = function () {
        const disabled = new Array(0);
        if (!firstRun) {
            if (options.hardShadows.getValue() === HardShadowsOption.OFF) {
                disabled.push(EffectType.SHADOW_MAP);
                disabled.push(EffectType.member110);
            }
            if (options.waterDetail.getValue() === WaterDetailOption.LOW) {
                disabled.push(EffectType.GLOBAL_ENVIRONMENTMAPPING);
                disabled.push(EffectType.REFLECTION);
            }
            if (options.lightDetail.getValue() === LightDetailOption.LOW) {
                disabled.push(EffectType.POINT_LIGHTING);
            }
        }
        return disabled;
    };
    function applyPreset(level: number, renderer: any, effects: any): void {
        if (renderer.gl === undefined) return;
        for (const [option, value] of presets[level]) option.setValue(renderer, effects, value);
        options.autoSetup.setValue(renderer, effects, level);
        options.savePreferences();
    }

    options.autoSetupUltra = (renderer, effects) => applyPreset(AutoSetupOption.ULTRA$1, renderer, effects);
    options.autoSetupHigh = (renderer, effects) => applyPreset(AutoSetupOption.HIGH, renderer, effects);
    options.autoSetupMedium = (renderer, effects) => applyPreset(AutoSetupOption.MEDIUM, renderer, effects);
    options.autoSetupLow = (renderer, effects) => applyPreset(AutoSetupOption.LOW, renderer, effects);
    options.startAutoSetup = function (renderer, effects) {
        if (renderer.gl === undefined) {
            return;
        }
        GraphicsAutoSetup.init(renderer);
        GraphicsAutoSetup.member3744();
    };
    options.applyProfileResults = function (renderer, effects) {
        if (renderer.gl === undefined) {
            return;
        }
        if (GraphicsAutoSetup.member3742() < 8192) {
            options.autoSetupLow(renderer, effects);
            return;
        }
        const profileResult = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.FXAA);
        const T = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member502);
        const Z = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3737);
        const U = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3738);
        const averageFps = Math.floor((profileResult + T + Z + U) / 4);
        if (averageFps >= HIGH_QUALITY_FPS) {
            options.autoSetupHigh(renderer, effects);
        } else {
            options.autoSetupMedium(renderer, effects);
        }
    };
    return options;
}

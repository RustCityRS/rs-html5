// 858 bootstrap.bzv (module 349)
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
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
    setRemoveRoofs: (renderer: typeof RT7Core, effects: EffectState, value: number) => void;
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
    applyPreferences: (renderer: typeof RT7Core, effects: EffectState) => void;
    getDisabledShaderEffects: () => number[];
    autoSetupUltra: (renderer: typeof RT7Core, effects: EffectState) => void;
    autoSetupHigh: (renderer: typeof RT7Core, effects: EffectState) => void;
    autoSetupMedium: (renderer: typeof RT7Core, effects: EffectState) => void;
    autoSetupLow: (renderer: typeof RT7Core, effects: EffectState) => void;
    startAutoSetup: (renderer: typeof RT7Core, effects: EffectState) => void;
    applyProfileResults: (renderer: typeof RT7Core, effects: EffectState) => void;
}

/** Local storage slots and packet fields are independent 858 formats. Keep both in their original order. */

export class ClientOptions implements ClientPreferences {
    readonly animDetail: AnimationDetailOption;
    readonly anisotropicFiltering: AnisotropicFilteringOption;
    readonly antialiasing: AntialiasingOption;
    readonly antialiasingQuality: AntialiasingQualityOption;
    readonly bloom: BloomOption;
    readonly brightness: BrightnessOption;
    readonly option18: Option18;
    readonly drawDistance: DrawDistanceOption;
    readonly flickeringEffects: FlickeringEffectsOption;
    readonly groundDecor: GroundBlendingOption;
    readonly lightDetail: LightDetailOption;
    readonly shadowQuality: ShadowQualityOption;
    readonly hardShadows: HardShadowsOption;
    readonly wobble: WobbleOption;
    readonly depthOfField: DepthOfFieldOption;
    readonly ambientOcclusion: AmbientOcclusionOption;
    readonly textureAtlas: TextureAtlasOption;
    readonly waterDetail: WaterDetailOption;
    readonly lightScattering: LightScatteringOption;
    readonly customCursors: CustomCursorsOption;
    readonly autoSetup: AutoSetupOption;
    readonly diskCacheSize: DiskCacheSizeOption;
    readonly consoleOption: ConsoleOption;
    readonly soundVolume: VolumeOption;
    readonly backgroundSoundVolume: VolumeOption;
    readonly speechVolume: VolumeOption;
    readonly musicVolume: VolumeOption;
    readonly loginVolume: VolumeOption;

    private readonly prefix: string;
    private readonly firstRun: boolean;
    private readonly stored: Map<number, ClientOption>;

    private roofOverride: number | undefined;
    private singleButtonMode: boolean;

    private readonly removeRoofs: RemoveRoofsOption;
    private readonly presets: Record<number, [ClientOption, number][]>;

    constructor() {
        this.prefix = LocalStoragePath.resolve('co');
        this.firstRun = localStorage[this.prefix + '1'] === undefined;
        this.stored = new Map<number, ClientOption>();
        this.singleButtonMode = false;
        this.animDetail = this.load(22, AnimationDetailOption);
        this.anisotropicFiltering = this.load(1, AnisotropicFilteringOption);
        this.antialiasing = this.load(2, AntialiasingOption);
        this.antialiasingQuality = this.load(24, AntialiasingQualityOption);
        this.bloom = this.load(3, BloomOption);
        this.brightness = this.load(4, BrightnessOption);
        this.option18 = this.load(18, Option18);
        this.drawDistance = this.load(5, DrawDistanceOption);
        this.flickeringEffects = this.load(6, FlickeringEffectsOption);
        this.groundDecor = this.load(7, GroundBlendingOption);
        this.lightDetail = this.load(8, LightDetailOption);
        this.removeRoofs = this.load(20, RemoveRoofsOption);
        this.shadowQuality = this.load(25, ShadowQualityOption);
        this.hardShadows = this.load(9, HardShadowsOption);
        this.wobble = this.load(28, WobbleOption);
        this.depthOfField = this.load(27, DepthOfFieldOption);
        this.ambientOcclusion = this.load(10, AmbientOcclusionOption);
        this.textureAtlas = this.load(26, TextureAtlasOption);
        this.waterDetail = this.load(19, WaterDetailOption);
        this.lightScattering = this.load(29, LightScatteringOption);
        this.customCursors = this.load(11, CustomCursorsOption);
        this.autoSetup = this.load(17, AutoSetupOption);
        this.diskCacheSize = this.load(21, DiskCacheSizeOption);
        this.consoleOption = this.load(23, ConsoleOption);
        this.soundVolume = this.load(12, VolumeOption);
        this.backgroundSoundVolume = this.load(13, VolumeOption);
        this.speechVolume = this.load(14, VolumeOption);
        this.musicVolume = this.load(15, VolumeOption);
        this.loginVolume = this.load(16, VolumeOption);
        this.presets = {
            [AutoSetupOption.ULTRA$1]: [
                [this.animDetail, AnimationDetailOption.HIGH],
                [this.antialiasing, AntialiasingOption.FXAA],
                [this.antialiasingQuality, AntialiasingQualityOption.ULTRA$0],
                [this.bloom, BloomQuality.ULTRA$0],
                [this.drawDistance, DrawDistanceOption.HIGH],
                [this.lightDetail, LightDetailOption.HIGH],
                [this.hardShadows, HardShadowsOption.member3908],
                [this.waterDetail, WaterDetailOption.HIGH]
            ],
            [AutoSetupOption.HIGH]: [
                [this.animDetail, AnimationDetailOption.HIGH],
                [this.antialiasing, AntialiasingOption.FXAA],
                [this.antialiasingQuality, AntialiasingQualityOption.MEDIUM],
                [this.lightDetail, LightDetailOption.HIGH],
                [this.bloom, BloomQuality.MEDIUM],
                [this.hardShadows, HardShadowsOption.member3908],
                [this.waterDetail, WaterDetailOption.HIGH],
                [this.drawDistance, DrawDistanceOption.HIGH]
            ],
            [AutoSetupOption.MEDIUM]: [
                [this.animDetail, AnimationDetailOption.HIGH],
                [this.antialiasing, AntialiasingOption.OFF],
                [this.antialiasingQuality, AntialiasingQualityOption.LOW],
                [this.lightDetail, LightDetailOption.HIGH],
                [this.bloom, BloomQuality.LOW],
                [this.hardShadows, HardShadowsOption.OFF],
                [this.waterDetail, WaterDetailOption.LOW],
                [this.drawDistance, DrawDistanceOption.MEDIUM]
            ],
            [AutoSetupOption.LOW]: [
                [this.animDetail, AnimationDetailOption.LOW],
                [this.antialiasing, AntialiasingOption.OFF],
                [this.antialiasingQuality, AntialiasingQualityOption.LOW],
                [this.lightDetail, LightDetailOption.LOW],
                [this.bloom, BloomQuality.member2845],
                [this.hardShadows, HardShadowsOption.OFF],
                [this.waterDetail, WaterDetailOption.LOW],
                [this.drawDistance, DrawDistanceOption.MIN]
            ]
        };
        if (!this.firstRun) {
            this.reconcilePreset();
        }
    }

    setRemoveRoofs(renderer: typeof RT7Core, effects: EffectState, value: number): void {
        return this.removeRoofs.setValue(renderer, effects, value);
    }

    getRemoveRoofs(): number {
        return this.removeRoofs.getValue();
    }

    setRemoveRoofsOverride(value?: number): void {
        this.roofOverride = value;
    }

    getEffectiveRemoveRoofs(): number {
        return this.roofOverride !== undefined ? this.roofOverride : this.removeRoofs.getValue();
    }

    isSingleButtonMode(): boolean {
        return this.singleButtonMode;
    }

    setSingleButtonMode(enabled: boolean): void {
        this.singleButtonMode = enabled;
    }

    savePreferences(): void {
        this.reconcilePreset();
        for (const [slot, option] of this.stored) {
            localStorage[this.prefix + slot] = String(option.getValue());
        }
    }

    encode(): Packet {
        const packet = new Packet(ComAppOptions.PACKET_CAPACITY);
        packet.p1(ComAppOptions.VERSION);
        packet.p1(this.animDetail.getValue());
        packet.p1(this.antialiasing.getValue());
        packet.p1(this.antialiasingQuality.getValue());
        packet.p1(this.bloom.getValue());
        packet.p1(this.brightness.getValue());
        packet.p1(LockedClientOption.getBuildAreaValue());
        packet.p1(this.drawDistance.getValue());
        packet.p1(this.flickeringEffects.getValue());
        packet.p1(LockedClientOption.getFogOnValue());
        packet.p1(LockedClientOption.getGroundBlendingValue());
        packet.p1(this.groundDecor.getValue());
        packet.p1(LockedClientOption.getIdleAnimsValue());
        packet.p1(this.lightDetail.getValue());
        packet.p1(this.hardShadows.getValue());
        packet.p1(this.shadowQuality.getValue());
        packet.p1(this.textureAtlas.getValue());
        packet.p1(LockedClientOption.getOrthographicValue());
        packet.p1(LockedClientOption.getParticlesValue());
        packet.p1(this.removeRoofs.getValue());
        packet.p1(LockedClientOption.getMaxScreenSizeValue());
        packet.p1(LockedClientOption.getSkyDetailValue());
        packet.p1(this.hardShadows.getValue());
        packet.p1(LockedClientOption.getTexturingValue());
        packet.p1(LockedClientOption.getDefaultToolkitValue());
        packet.p1(LockedClientOption.member3725());
        packet.p1(this.waterDetail.getValue());
        packet.p1(LockedClientOption.member3727());
        packet.p1(this.customCursors.getValue());
        packet.p1(this.autoSetup.getValue());
        packet.p1(LockedClientOption.getCPUUsageValue());
        packet.p1(LockedClientOption.getLoadingScreenValue());
        packet.p1(LockedClientOption.getSafeModeValue());
        packet.p1(LockedClientOption.member3731());
        packet.p1(this.diskCacheSize.getValue());
        packet.p1(this.consoleOption.getValue());
        packet.p1(this.soundVolume.getValue());
        packet.p1(this.backgroundSoundVolume.getValue());
        packet.p1(this.speechVolume.getValue());
        packet.p1(this.musicVolume.getValue());
        packet.p1(this.loginVolume.getValue());
        packet.p1(LockedClientOption.getStereoValue());
        return packet;
    }

    applyPreferences(renderer: typeof RT7Core, effects: EffectState): void {
        for (const option of this.stored.values()) {
            option.applyValue(renderer, effects);
        }
    }

    getDisabledShaderEffects(): number[] {
        const disabled: number[] = [];
        if (!this.firstRun) {
            if (this.hardShadows.getValue() === HardShadowsOption.OFF) {
                disabled.push(EffectType.SHADOW_MAP);
                disabled.push(EffectType.member110);
            }
            if (this.waterDetail.getValue() === WaterDetailOption.LOW) {
                disabled.push(EffectType.GLOBAL_ENVIRONMENTMAPPING);
                disabled.push(EffectType.REFLECTION);
            }
            if (this.lightDetail.getValue() === LightDetailOption.LOW) {
                disabled.push(EffectType.POINT_LIGHTING);
            }
        }
        return disabled;
    }

    autoSetupUltra(renderer: typeof RT7Core, effects: EffectState): void {
        return this.applyPreset(AutoSetupOption.ULTRA$1, renderer, effects);
    }

    autoSetupHigh(renderer: typeof RT7Core, effects: EffectState): void {
        return this.applyPreset(AutoSetupOption.HIGH, renderer, effects);
    }

    autoSetupMedium(renderer: typeof RT7Core, effects: EffectState): void {
        return this.applyPreset(AutoSetupOption.MEDIUM, renderer, effects);
    }

    autoSetupLow(renderer: typeof RT7Core, effects: EffectState): void {
        return this.applyPreset(AutoSetupOption.LOW, renderer, effects);
    }

    startAutoSetup(renderer: typeof RT7Core, effects: EffectState): void {
        if (renderer.gl === undefined) {
            return;
        }
        GraphicsAutoSetup.init(renderer);
        GraphicsAutoSetup.member3744();
    }

    applyProfileResults(renderer: typeof RT7Core, effects: EffectState): void {
        if (renderer.gl === undefined) {
            return;
        }
        if (GraphicsAutoSetup.member3742() < 8192) {
            this.autoSetupLow(renderer, effects);
            return;
        }
        const profileResult = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.FXAA);
        const T = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member502);
        const Z = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3737);
        const U = GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3738);
        const averageFps = Math.floor((profileResult + T + Z + U) / 4);
        if (averageFps >= HIGH_QUALITY_FPS) {
            this.autoSetupHigh(renderer, effects);
        } else {
            this.autoSetupMedium(renderer, effects);
        }
    }

    private load<T extends ClientOption>(slot: number, Option: new (options: ClientPreferences, value: number) => T): T {
        const option = new Option(this, Number.parseInt(localStorage[this.prefix + slot], 10));
        this.stored.set(slot, option);
        return option;
    }

    private reconcilePreset(): void {
        const level = this.autoSetup.getValue();
        if (level === AutoSetupOption.MIN || this.presets[level]?.some(([option, value]) => option.getValue() !== value)) {
            this.autoSetup.value = AutoSetupOption.AUTOSETUP_CUSTOM;
        }
    }

    private applyPreset(level: number, renderer: typeof RT7Core, effects: EffectState): void {
        if (renderer.gl === undefined) {
            return;
        }
        for (const [option, value] of this.presets[level]) {
            option.setValue(renderer, effects, value);
        }
        this.autoSetup.setValue(renderer, effects, level);
        this.savePreferences();
    }
}

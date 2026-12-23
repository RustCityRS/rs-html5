// 858 bootstrap.xu (module 257)
import type { Packet } from '../../../bytepacking/Packet';
import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { EnvironmentOverride } from '../scene/EnvironmentOverride';
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { vec3 } from '../../../glMatrix/vec3';

export class MapEnvironmentSettings {
    private sunColour: number = 4294967295;
    private sunDir: Float32Array;
    private sunAmbientIntensity: number = 1.1523438;
    private sunDiffuseIntensity: number = 0.69921875;
    private sunShadowIntensity: number = 1.2;
    private fogColour: number = 3368069375;
    private fogDepth: number = 0;
    private bloomWhitePointSq: number = 0;
    private bloomIntensity: number = 0;
    private bloomThreshold: number = 0;
    private skyboxId: number = -1;
    private skyboxType: SkyBoxType | null = null;
    private useEnvironmentMapForReflections: boolean = false;

    private readonly levelExponent: number = 1;
    private readonly inputBlackLevel: number = 0;
    private readonly inputWhiteLevel: number = 1;
    private readonly outputBlackLevel: number = 0;
    private readonly outputWhiteLevel: number = 1;

    private colourRemappingMaps: number[] = [-1, -1, -1];
    private colourRemappingWeights: number[] = [0, 0, 0];
    private environmentMapId: number | undefined;

    constructor(options: { data?: Packet; useDefaults?: boolean }) {
        this.sunDir = new Float32Array([-50, 60, -60]);
        if (options.data !== undefined) {
            this.sunColour = (options.data.g4() << 8) | 255;
            this.sunDir = new Float32Array([options.data.g2s(), -options.data.g2s(), options.data.g2s()]);
            this.sunAmbientIntensity = options.data.g2() / 256;
            this.sunDiffuseIntensity = options.data.g2() / 256;
            this.sunShadowIntensity = options.data.g2() / 256;
            this.fogColour = (options.data.g4() << 8) | 255;
            this.fogDepth = options.data.g2() * 4;
            this.bloomWhitePointSq = options.data.gFloat();
            this.bloomIntensity = options.data.gFloat();
            this.bloomThreshold = options.data.gFloat();
            this.skyboxId = options.data.g2s();
            if (options.data.getPos() !== options.data.getSize()) {
                this.environmentMapId = options.data.g2s();
                if (this.environmentMapId === -1) {
                    this.environmentMapId = undefined;
                }
            }
            this.useEnvironmentMapForReflections = options.data.g1() === 1;
            this.colourRemappingMaps[0] = options.data.g2s();
            this.colourRemappingWeights[0] = options.data.gFloat();
        } else if (options.useDefaults === undefined) {
            throw new Error('1054 ');
        }
    }

    getSunColour() {
        return this.sunColour;
    }

    getSunDir() {
        return this.sunDir;
    }

    getSunAmbientIntensity() {
        return this.sunAmbientIntensity;
    }

    getSunDiffuseIntensity() {
        return this.sunDiffuseIntensity;
    }

    getSunShadowIntensity() {
        return this.sunShadowIntensity;
    }

    getFogColour() {
        return this.fogColour;
    }

    getFogDepth() {
        return this.fogDepth;
    }

    getBloomWhitePointSq() {
        return this.bloomWhitePointSq;
    }

    getBloomIntensity() {
        return this.bloomIntensity;
    }

    getBloomThreshold() {
        return this.bloomThreshold;
    }

    getSkyboxId() {
        return this.skyboxId;
    }

    setSkyboxId(skyboxId: number) {
        this.skyboxId = skyboxId;
        this.skyboxType = null;
    }

    getSkyboxTexture(configProvider: typeof ConfigProvider, _resources: typeof Js5ResourceProvider) {
        if (this.skyboxId === -1) {
            return undefined;
        }
        if (this.skyboxType === null) {
            this.skyboxType = configProvider.getConfigType(Js5ConfigGroup.SKYBOXTYPE.groupId, this.skyboxId);
        }
        if (this.skyboxType === null) {
            return null;
        }
        const textureId = this.skyboxType.textureId;
        if (textureId === undefined) {
            return undefined;
        }
        const cubemapTexture = TextureManager.getCubemapTexture(textureId);
        if (cubemapTexture !== null && cubemapTexture !== undefined) {
            cubemapTexture.uploadState();
        }
        return cubemapTexture;
    }

    usesEnvironmentMapForReflections() {
        return this.useEnvironmentMapForReflections;
    }

    getLevelExponent() {
        return this.levelExponent;
    }

    getInputBlackLevel() {
        return this.inputBlackLevel;
    }

    getInputWhiteLevel() {
        return this.inputWhiteLevel;
    }

    getOutputBlackLevel() {
        return this.outputBlackLevel;
    }

    getOutputWhiteLevel() {
        return this.outputWhiteLevel;
    }

    getColourRemappingMaps() {
        return this.colourRemappingMaps;
    }

    getColourRemappingWeights() {
        return this.colourRemappingWeights;
    }

    getEnvironmentMapId() {
        return this.environmentMapId;
    }

    getEnvironmentTexture(_resources: typeof Js5ResourceProvider, defaultId: number) {
        if (this.environmentMapId === undefined && defaultId === undefined) {
            return undefined;
        }
        let textureId = defaultId;
        if (this.environmentMapId !== undefined) {
            textureId = this.environmentMapId;
        }
        const cubemapTexture = TextureManager.getCubemapTexture(textureId);
        if (cubemapTexture !== null && cubemapTexture !== undefined) {
            cubemapTexture.uploadState();
        }
        return cubemapTexture;
    }

    applyOverride(override: EnvironmentOverride) {
        if (!override.isActive()) {
            return;
        }
        if (override.getSunColour() !== -1) {
            this.sunColour = (override.getSunColour() << 8) | 255;
        }
        if (override.getSunAmbientIntensity() !== -1) {
            this.sunAmbientIntensity = override.getSunAmbientIntensity();
        }
        if (override.getSunDiffuseIntensity() !== -1) {
            this.sunDiffuseIntensity = override.getSunDiffuseIntensity();
        }
        if (override.getSunShadowIntensity() !== -1) {
            this.sunShadowIntensity = override.getSunShadowIntensity();
        }
        if (override.getSunDir() !== undefined) {
            this.sunDir = vec3.create(override.getSunDir());
        }
        if (override.getFogColour() !== -1) {
            this.fogColour = (override.getFogColour() << 8) | 255;
        }
        if (override.getFogDepth() !== -1) {
            this.fogDepth = override.getFogDepth();
        }
        if (override.getEnvironmentMapId() !== -1) {
            this.environmentMapId = override.getEnvironmentMapId();
        }
        if (override.getBloomIntensity() !== -1) {
            this.bloomIntensity = override.getBloomIntensity();
        }
        if (override.getBloomThreshold() !== -1) {
            this.bloomThreshold = override.getBloomThreshold();
        }
        if (override.getBloomWhitePointSq() !== -1) {
            this.bloomWhitePointSq = override.getBloomWhitePointSq();
        }
        if (override.getSkyboxId() !== -1) {
            this.skyboxId = override.getSkyboxId();
        }
        for (let index = 0; index < this.colourRemappingMaps.length; index++) {
            if (override.getColourRemappingMap(index) !== -1) {
                this.colourRemappingMaps[index] = override.getColourRemappingMap(index);
                this.colourRemappingWeights[index] = override.getColourRemappingWeight(index);
            }
        }
    }

    equals(other: MapEnvironmentSettings) {
        if (other === undefined || other === null) {
            return false;
        }
        if (this.sunColour !== other.getSunColour()) {
            return false;
        }
        const direction = other.getSunDir();
        if (this.sunDir[0] !== direction[0] || this.sunDir[1] !== direction[1] || this.sunDir[2] !== direction[2]) {
            return false;
        }
        if (this.sunAmbientIntensity !== other.getSunAmbientIntensity()) {
            return false;
        }
        if (this.sunDiffuseIntensity !== other.getSunDiffuseIntensity()) {
            return false;
        }
        if (this.sunShadowIntensity !== other.getSunShadowIntensity()) {
            return false;
        }
        if (this.fogColour !== other.getFogColour()) {
            return false;
        }
        if (this.fogDepth !== other.getFogDepth()) {
            return false;
        }
        if (this.bloomWhitePointSq !== other.getBloomWhitePointSq()) {
            return false;
        }
        if (this.bloomIntensity !== other.getBloomIntensity()) {
            return false;
        }
        if (this.bloomThreshold !== other.getBloomThreshold()) {
            return false;
        }
        if (this.skyboxId !== other.getSkyboxId()) {
            return false;
        }
        if (this.environmentMapId !== other.getEnvironmentMapId()) {
            return false;
        }
        if (this.useEnvironmentMapForReflections !== other.usesEnvironmentMapForReflections()) {
            return false;
        }
        const maps = other.getColourRemappingMaps();
        const weights = other.getColourRemappingWeights();
        for (let index = 0; index < this.colourRemappingMaps.length; index++) {
            if (this.colourRemappingMaps[index] !== maps[index] || this.colourRemappingWeights[index] !== weights[index]) {
                return false;
            }
        }
        return true;
    }

    copyFrom(source: MapEnvironmentSettings) {
        this.sunColour = source.getSunColour();
        this.sunDir = new Float32Array(source.getSunDir());
        this.sunAmbientIntensity = source.getSunAmbientIntensity();
        this.sunDiffuseIntensity = source.getSunDiffuseIntensity();
        this.sunShadowIntensity = source.getSunShadowIntensity();
        this.fogColour = source.getFogColour();
        this.fogDepth = source.getFogDepth();
        this.bloomWhitePointSq = source.getBloomWhitePointSq();
        this.bloomIntensity = source.getBloomIntensity();
        this.bloomThreshold = source.getBloomThreshold();
        this.skyboxId = source.getSkyboxId();
        this.environmentMapId = source.getEnvironmentMapId();
        this.useEnvironmentMapForReflections = source.usesEnvironmentMapForReflections();
        this.colourRemappingMaps = source.getColourRemappingMaps().slice(0);
        this.colourRemappingWeights = source.getColourRemappingWeights().slice(0);
    }
}

// 858 bootstrap.mq (module 686)
import type { Packet } from '../../../bytepacking/Packet';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { vec3 } from '../../../glMatrix/vec3';

const SUN_COLOUR = 1 << 0;
const SUN_AMBIENT_INTENSITY = 1 << 1;
const SUN_DIFFUSE_INTENSITY = 1 << 2;
const SUN_SHADOW_INTENSITY = 1 << 3;
const SUN_DIRECTION = 1 << 4;
const FOG_COLOUR = 1 << 5;
const FOG_DEPTH = 1 << 6;
const ENVIRONMENT_MAP = 1 << 7;
const BLOOM_INTENSITY = 1 << 8;
const BLOOM_THRESHOLD = 1 << 9;
const BLOOM_WHITE_POINT_SQ = 1 << 10;
const SKYBOX = 1 << 11;
const COLOUR_REMAP_0 = 1 << 12;
const COLOUR_REMAP_1 = 1 << 13;
const COLOUR_REMAP_2 = 1 << 14;

export class EnvironmentOverride {
    private readonly sunColour: number = -1;
    private readonly sunAmbientIntensity: number = -1;
    private readonly sunDiffuseIntensity: number = -1;
    private readonly sunShadowIntensity: number = -1;
    private readonly sunDirection: Float32Array | undefined;
    private readonly fogColour: number = -1;
    private readonly fogDepth: number = -1;
    private readonly environmentMapId: number = -1;
    private readonly bloomIntensity: number = -1;
    private readonly bloomThreshold: number = -1;
    private readonly bloomWhitePointSq: number = -1;
    private readonly skyboxId: number = -1;

    private readonly colourRemappingMaps = [-1, -1, -1];
    private readonly colourRemappingWeights = [0, 0, 0];

    private readonly fadeDuration: number;
    private readonly active: boolean = true;

    constructor(packet: Packet) {
        const flags = packet.g2();
        if (flags === 0) {
            this.fadeDuration = packet.g2() / GameShell.member3541;
            this.active = false;
        } else {
            if ((flags & SUN_COLOUR) !== 0) {
                this.sunColour = packet.g4();
            }
            if ((flags & SUN_AMBIENT_INTENSITY) !== 0) {
                this.sunAmbientIntensity = packet.gFloat();
            }
            if ((flags & SUN_DIFFUSE_INTENSITY) !== 0) {
                this.sunDiffuseIntensity = packet.gFloat();
            }
            if ((flags & SUN_SHADOW_INTENSITY) !== 0) {
                this.sunShadowIntensity = packet.gFloat();
            }
            if ((flags & SUN_DIRECTION) !== 0) {
                this.sunDirection = vec3.member321(packet);
            }
            if ((flags & FOG_COLOUR) !== 0) {
                this.fogColour = packet.g4();
            }
            if ((flags & FOG_DEPTH) !== 0) {
                this.fogDepth = packet.g2();
            }
            if ((flags & ENVIRONMENT_MAP) !== 0) {
                this.environmentMapId = packet.g2();
            }
            if ((flags & BLOOM_INTENSITY) !== 0) {
                this.bloomIntensity = packet.gFloat();
            }
            if ((flags & BLOOM_THRESHOLD) !== 0) {
                this.bloomThreshold = packet.gFloat();
            }
            if ((flags & BLOOM_WHITE_POINT_SQ) !== 0) {
                this.bloomWhitePointSq = packet.gFloat();
            }
            if ((flags & SKYBOX) !== 0) {
                this.skyboxId = packet.g2();
                packet.g2s();
                packet.g2s();
                packet.g2s();
                packet.g2();
            }
            if ((flags & COLOUR_REMAP_0) !== 0) {
                this.colourRemappingMaps[0] = packet.g2();
                this.colourRemappingWeights[0] = packet.gFloat();
            }
            if ((flags & COLOUR_REMAP_1) !== 0) {
                this.colourRemappingMaps[1] = packet.g2();
                this.colourRemappingWeights[1] = packet.gFloat();
            }
            if ((flags & COLOUR_REMAP_2) !== 0) {
                this.colourRemappingMaps[2] = packet.g2();
                this.colourRemappingWeights[2] = packet.gFloat();
            }
            this.fadeDuration = packet.g2() / GameShell.member3541;
        }
    }

    getSunColour() {
        return this.sunColour;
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

    getSunDir() {
        return this.sunDirection;
    }

    getFogColour() {
        return this.fogColour;
    }

    getFogDepth() {
        return this.fogDepth;
    }

    getEnvironmentMapId() {
        return this.environmentMapId;
    }

    getBloomIntensity() {
        return this.bloomIntensity;
    }

    getBloomThreshold() {
        return this.bloomThreshold;
    }

    getBloomWhitePointSq() {
        return this.bloomWhitePointSq;
    }

    getSkyboxId() {
        return this.skyboxId;
    }

    getColourRemappingMap(index: number) {
        return this.colourRemappingMaps[index];
    }

    getColourRemappingWeight(index: number) {
        return this.colourRemappingWeights[index];
    }

    getFadeDuration() {
        return this.fadeDuration;
    }

    isActive() {
        return this.active;
    }
}

// 858 f.edd, g.flb, bootstrap.de (module 164)
import type { Packet } from '../../bytepacking/Packet';

const ANGLE_UNITS_PER_RADIAN = 2048 / (2 * Math.PI);

export class ParticleEmitterRaw {
    readonly type: number = 0;

    minYaw: number | undefined;
    maxYaw: number | undefined;
    minPitch: number | undefined;
    maxPitch: number | undefined;
    minSpeed: number | undefined;
    maxSpeed: number | undefined;
    minSize: number | undefined;
    maxSize: number | undefined;
    minColour: number | undefined;
    maxColour: number | undefined;
    minLifetime: number | undefined;
    maxLifetime: number | undefined;
    minEmitRate: number | undefined;
    maxEmitRate: number | undefined;
    legacyOpcode2: number = 0;
    dragMode: number = 0;
    dragStrength: number | undefined;
    speedTarget: number | undefined;
    speedRampPercent: number = 100;
    sizeTarget: number | undefined;
    sizeRampPercent: number = 100;
    sharedColourRandom: boolean = true;
    colourTarget: number | undefined;
    colourRampPercent: number = 100;
    alphaRampPercent: number = 100;
    materialId: number = -1;
    floorLevel: number = -2;
    ceilingLevel: number = -2;
    prewarmSteps: number = 0;
    activeFirst: boolean = true;
    loop: boolean = true;
    switchTime: number = -1;
    cycleLength: number = -1;
    minDetailLevel: number = 0;
    delayInverted: boolean = true;
    minAngle: number = 0;
    maxAngle: number = 0;
    angleSteps: number = 0;
    minAngularVelocity: number = 0;
    maxAngularVelocity: number = 0;
    drawFlagA: boolean = true;
    collideWithObjects: boolean = false;
    cullBelowGround: boolean = true;
    hideFace: boolean = false;
    globalEffectorIds: number[] | undefined;

    constructor(packet: Packet) {
        this.decode(packet);
    }

    getMinYaw(): number | undefined {
        return this.minYaw;
    }

    getMaxYaw(): number | undefined {
        return this.maxYaw;
    }

    getMinPitch(): number | undefined {
        return this.minPitch;
    }

    getMaxPitch(): number | undefined {
        return this.maxPitch;
    }

    getMinSpeed(): number | undefined {
        return this.minSpeed;
    }

    getMaxSpeed(): number | undefined {
        return this.maxSpeed;
    }

    getDragMode(): number {
        return this.dragMode;
    }

    getDragStrength(): number | undefined {
        return this.dragStrength;
    }

    getSpeedTarget(): number | undefined {
        return this.speedTarget;
    }

    getSpeedRampPercent(): number {
        return this.speedRampPercent;
    }

    getMinSize(): number | undefined {
        return this.minSize;
    }

    getMaxSize(): number | undefined {
        return this.maxSize;
    }

    getSizeTarget(): number | undefined {
        return this.sizeTarget;
    }

    getSizeRampPercent(): number {
        return this.sizeRampPercent;
    }

    getMinColour(): number | undefined {
        return this.minColour;
    }

    getMaxColour(): number | undefined {
        return this.maxColour;
    }

    usesSharedColourRandom(): boolean {
        return this.sharedColourRandom;
    }

    getColourTarget(): number | undefined {
        return this.colourTarget;
    }

    getColourRampPercent(): number {
        return this.colourRampPercent;
    }

    getAlphaRampPercent(): number {
        return this.alphaRampPercent;
    }

    getMaterial(): number {
        return this.materialId;
    }

    getMinLifetime(): number | undefined {
        return this.minLifetime;
    }

    getMaxLifetime(): number | undefined {
        return this.maxLifetime;
    }

    getMinEmitRate(): number | undefined {
        return this.minEmitRate;
    }

    getMaxEmitRate(): number | undefined {
        return this.maxEmitRate;
    }

    getPrewarmSteps(): number {
        return this.prewarmSteps;
    }

    isDelayInverted(): boolean {
        return this.delayInverted;
    }

    getMinAngularVelocity(): number {
        return this.minAngularVelocity;
    }

    getMaxAngularVelocity(): number {
        return this.maxAngularVelocity;
    }

    getMinAngle(): number {
        return this.minAngle;
    }

    getMaxAngle(): number {
        return this.maxAngle;
    }

    getAngleSteps(): number {
        return this.angleSteps;
    }

    getDrawFlagA(): boolean {
        return this.drawFlagA;
    }

    hidesFace(): boolean {
        return this.hideFace;
    }

    getGlobalEffectorIds(): number[] | undefined {
        return this.globalEffectorIds;
    }

    private decode(packet: Packet): void {
        while (true) {
            const opcode = packet.g1();
            if (opcode === 0) {
                break;
            } else if (opcode === 1) {
                this.minYaw = packet.g2() / ANGLE_UNITS_PER_RADIAN;
                this.maxYaw = packet.g2() / ANGLE_UNITS_PER_RADIAN;
                this.minPitch = packet.g2() / ANGLE_UNITS_PER_RADIAN;
                this.maxPitch = packet.g2() / ANGLE_UNITS_PER_RADIAN;
            } else if (opcode === 2) {
                this.legacyOpcode2 = packet.g1();
            } else if (opcode === 3) {
                this.minSpeed = packet.g4s();
                this.maxSpeed = packet.g4s();
            } else if (opcode === 4) {
                this.dragMode = packet.g1();
                this.dragStrength = packet.g1s();
            } else if (opcode === 5) {
                this.minSize = this.maxSize = packet.g2();
            } else if (opcode === 6) {
                this.minColour = packet.g4s();
                this.maxColour = packet.g4s();
            } else if (opcode === 7) {
                this.minLifetime = packet.g2();
                this.maxLifetime = packet.g2();
            } else if (opcode === 8) {
                this.minEmitRate = packet.g2();
                this.maxEmitRate = packet.g2();
            } else if (opcode === 9) {
                // Only global effectors are retained by this client.
                const count = packet.g1();
                packet.setPos(packet.getPos() + count * 2);
            } else if (opcode === 10) {
                const count = packet.g1();
                this.globalEffectorIds = new Array<number>(count);
                for (let index = 0; index < count; index++) {
                    this.globalEffectorIds[index] = packet.g2();
                }
            } else if (opcode === 12) {
                this.floorLevel = packet.g1s();
            } else if (opcode === 13) {
                this.ceilingLevel = packet.g1s();
            } else if (opcode === 14) {
                this.prewarmSteps = packet.g2();
            } else if (opcode === 15) {
                this.materialId = packet.g2();
            } else if (opcode === 16) {
                this.activeFirst = packet.g1() === 1;
                this.switchTime = packet.g2();
                this.cycleLength = packet.g2();
                this.loop = packet.g1() === 1;
            } else if (opcode === 17) {
                packet.g2(); // Low-detail emitter override is ignored in 858.
            } else if (opcode === 18) {
                this.colourTarget = packet.g4s();
            } else if (opcode === 19) {
                this.minDetailLevel = packet.g1();
            } else if (opcode === 20) {
                this.colourRampPercent = packet.g1();
            } else if (opcode === 21) {
                this.alphaRampPercent = packet.g1();
            } else if (opcode === 22) {
                this.speedTarget = packet.g4s();
                if (this.speedTarget === -1) {
                    this.speedTarget = undefined;
                }
            } else if (opcode === 23) {
                this.speedRampPercent = packet.g1();
            } else if (opcode === 24) {
                this.sharedColourRandom = false;
            } else if (opcode === 25) {
                const count = packet.g1();
                packet.setPos(packet.getPos() + count * 2);
            } else if (opcode === 26) {
                this.delayInverted = false;
            } else if (opcode === 27) {
                this.sizeTarget = packet.g2();
            } else if (opcode === 28) {
                this.sizeRampPercent = packet.g1();
            } else if (opcode === 29) {
                if (packet.g1() === 0) {
                    this.minAngularVelocity = this.maxAngularVelocity = packet.g2s() / ANGLE_UNITS_PER_RADIAN;
                } else {
                    this.minAngularVelocity = packet.g2s() / ANGLE_UNITS_PER_RADIAN;
                    this.maxAngularVelocity = packet.g2s() / ANGLE_UNITS_PER_RADIAN;
                }
            } else if (opcode === 30) {
                // This revision consumes no payload for the force-texture flag.
            } else if (opcode === 31) {
                this.minSize = packet.g2();
                this.maxSize = packet.g2();
            } else if (opcode === 32) {
                this.drawFlagA = false;
            } else if (opcode === 33) {
                this.collideWithObjects = true;
            } else if (opcode === 34) {
                this.cullBelowGround = false;
            } else if (opcode === 35) {
                if (packet.g1() === 0) {
                    this.minAngle = this.maxAngle = packet.g2s() / ANGLE_UNITS_PER_RADIAN;
                } else {
                    this.minAngle = packet.g2s() / ANGLE_UNITS_PER_RADIAN;
                    this.maxAngle = packet.g2s() / ANGLE_UNITS_PER_RADIAN;
                    this.angleSteps = packet.g1();
                }
            } else if (opcode === 36) {
                this.hideFace = true;
            } else {
                throw new Error('1150 ' + opcode);
            }
        }
    }
}

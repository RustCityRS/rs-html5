// 858 f.ees, g.fpz, bootstrap.byr (module 85)
import { BufferHeap, type HeapBlock, type PackedField } from '../../../core/memory/BufferHeap';
import { ParticleConstants } from './ParticleConstants';

const d = {
    myID: {
        type: BufferHeap.member13,
        member38: BufferHeap.UINT32_MAX
    },
    minYaw: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxYaw: {
        type: BufferHeap.member10,
        member38: 0
    },
    minPitch: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxPitch: {
        type: BufferHeap.member10,
        member38: 0
    },
    minEmitRate: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxEmitRate: {
        type: BufferHeap.member10,
        member38: 0
    },
    prewarmSteps: {
        type: BufferHeap.member13,
        member38: 0
    },
    minLifetime: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxLifetime: {
        type: BufferHeap.member10,
        member38: 0
    },
    minSpeed: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxSpeed: {
        type: BufferHeap.member10,
        member38: 0
    },
    speedTarget: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    speedRampDuration: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    dragMode: {
        type: BufferHeap.member10,
        member38: ParticleConstants.member620
    },
    dragStrength: {
        type: BufferHeap.member10,
        member38: 0
    },
    minSize: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxSize: {
        type: BufferHeap.member10,
        member38: 0
    },
    sizeTarget: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    sizeRampDuration: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    minColour: {
        type: BufferHeap.member13,
        member38: 0
    },
    maxColour: {
        type: BufferHeap.member13,
        member38: 0
    },
    sharedColourRandom: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_TRUE
    },
    colourTarget: {
        type: BufferHeap.member13,
        member38: BufferHeap.UINT32_MIN
    },
    colourRampDuration: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    alphaRampDuration: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    textureID: {
        type: BufferHeap.member12,
        member38: -1
    },
    delayInverted: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_TRUE
    },
    drawFlagA: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_TRUE
    },
    hideFace: {
        type: BufferHeap.member13,
        member38: BufferHeap.BOOLEAN_FALSE
    },
    minAngularVelocity: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxAngularVelocity: {
        type: BufferHeap.member10,
        member38: 0
    },
    minAngle: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxAngle: {
        type: BufferHeap.member10,
        member38: 0
    },
    angleSteps: {
        type: BufferHeap.member10,
        member38: 0
    },
    minRed: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxRed: {
        type: BufferHeap.member10,
        member38: 0
    },
    redRange: {
        type: BufferHeap.member10,
        member38: 0
    },
    minGreen: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxGreen: {
        type: BufferHeap.member10,
        member38: 0
    },
    greenRange: {
        type: BufferHeap.member10,
        member38: 0
    },
    minBlue: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxBlue: {
        type: BufferHeap.member10,
        member38: 0
    },
    blueRange: {
        type: BufferHeap.member10,
        member38: 0
    },
    minAlpha: {
        type: BufferHeap.member10,
        member38: 0
    },
    maxAlpha: {
        type: BufferHeap.member10,
        member38: 0
    },
    alphaRange: {
        type: BufferHeap.member10,
        member38: 0
    },
    redRate: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    greenRate: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    blueRate: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    alphaRate: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    speedRate: {
        type: BufferHeap.member10,
        member38: BufferHeap.FLOAT32_MIN
    },
    sizeRate: {
        type: BufferHeap.member10,
        member38: 0
    }
};
// BufferHeap.member39 fills in the array offsets and typed data view.
const c: { globalEffectorIds: PackedField; member35?: number } = {
    globalEffectorIds: {
        type: BufferHeap.member12,
        member38: -1,
        member40: undefined
    }
};

interface EmitterData {
    myID: number;
    minYaw: number;
    maxYaw: number;
    minPitch: number;
    maxPitch: number;
    minEmitRate: number;
    maxEmitRate: number;
    prewarmSteps: number;
    minLifetime: number;
    maxLifetime: number;
    minSpeed: number;
    maxSpeed: number;
    speedTarget?: number;
    speedRampDuration?: number;
    dragMode: number;
    dragStrength?: number;
    minSize: number;
    maxSize: number;
    sizeTarget?: number;
    sizeRampDuration?: number;
    minColour: number;
    maxColour: number;
    sharedColourRandom: boolean;
    colourTarget?: number;
    colourRampDuration?: number;
    alphaRampDuration?: number;
    textureID: number;
    delayInverted: boolean;
    drawFlagA: boolean;
    hideFace: boolean;
    minAngularVelocity: number;
    maxAngularVelocity: number;
    minAngle: number;
    maxAngle: number;
    angleSteps: number;
    globalEffectorIds?: number[];
}

let a: number | undefined;

export class ParticleEmitterTemplate {
    readonly member679: HeapBlock;

    constructor(options: Partial<EmitterData> & { member680?: Uint32Array }) {
        if (a === undefined) {
            BufferHeap.member39(c);
            a = BufferHeap.member34(d, c);
        }
        if (options.myID !== undefined) {
            c.globalEffectorIds.member36 = 0;
            if (options.globalEffectorIds !== undefined) {
                c.globalEffectorIds.member36 = options.globalEffectorIds.length;
            }
            this.member679 = BufferHeap.member43(a, c);
            BufferHeap.member37(d, this.member679);
            BufferHeap.member44(c, this.member679);
            this.init(options);
        } else if (options.member680 !== undefined) {
            this.member679 = BufferHeap.allocate(options.member680.byteLength);
            BufferHeap.uints.set(options.member680, this.member679.wordOffset);
        } else {
            throw new Error('1617 ' + options.myID);
        }
    }

    set(g: PackedField, e: number) {
        g.buffer[this.member679.wordOffset + g.wordOffset] = e;
    }

    get(e: PackedField) {
        return e.buffer[this.member679.wordOffset + e.wordOffset];
    }

    init(g: Partial<EmitterData>) {
        this.set(d.myID, g.myID);
        this.set(d.minYaw, g.minYaw);
        this.set(d.maxYaw, g.maxYaw);
        this.set(d.minPitch, g.minPitch);
        this.set(d.maxPitch, g.maxPitch);
        this.set(d.minEmitRate, g.minEmitRate);
        this.set(d.maxEmitRate, g.maxEmitRate);
        this.set(d.prewarmSteps, g.prewarmSteps);
        this.set(d.minLifetime, g.minLifetime);
        this.set(d.maxLifetime, g.maxLifetime);
        this.set(d.minSpeed, g.minSpeed);
        this.set(d.maxSpeed, g.maxSpeed);
        if (g.speedTarget !== undefined) {
            this.set(d.speedTarget, g.speedTarget);
        } else {
            this.set(d.speedTarget, d.speedTarget.member38);
        }
        if (g.speedRampDuration !== undefined) {
            this.set(d.speedRampDuration, g.speedRampDuration / 50);
        } else {
            this.set(d.speedRampDuration, d.speedRampDuration.member38 / 50);
        }
        this.set(d.dragMode, g.dragMode);
        this.set(d.dragStrength, g.dragStrength);
        this.set(d.minSize, g.minSize);
        this.set(d.maxSize, g.maxSize);
        if (g.sizeTarget !== undefined) {
            this.set(d.sizeTarget, g.sizeTarget);
        } else {
            this.set(d.sizeTarget, d.sizeTarget.member38);
        }
        if (g.sizeRampDuration !== undefined) {
            this.set(d.sizeRampDuration, g.sizeRampDuration);
        } else {
            this.set(d.sizeRampDuration, d.sizeRampDuration.member38);
        }
        this.set(d.minColour, g.minColour);
        this.set(d.maxColour, g.maxColour);
        this.set(d.sharedColourRandom, g.sharedColourRandom ? 1 : 0);
        if (g.colourTarget !== undefined) {
            this.set(d.colourTarget, g.colourTarget);
        } else {
            this.set(d.colourTarget, d.colourTarget.member38);
        }
        if (g.colourRampDuration !== undefined) {
            this.set(d.colourRampDuration, g.colourRampDuration);
        } else {
            this.set(d.colourRampDuration, d.colourRampDuration.member38);
        }
        if (g.alphaRampDuration !== undefined) {
            this.set(d.alphaRampDuration, g.alphaRampDuration);
        } else {
            this.set(d.alphaRampDuration, d.alphaRampDuration.member38);
        }
        this.set(d.textureID, g.textureID);
        this.set(d.delayInverted, g.delayInverted ? 1 : 0);
        this.set(d.drawFlagA, g.drawFlagA ? 1 : 0);
        this.set(d.hideFace, g.hideFace ? 1 : 0);
        this.set(d.minAngularVelocity, g.minAngularVelocity);
        this.set(d.maxAngularVelocity, g.maxAngularVelocity);
        this.set(d.minAngle, g.minAngle);
        this.set(d.maxAngle, g.maxAngle);
        this.set(d.angleSteps, g.angleSteps);
        if (g.globalEffectorIds !== undefined) {
            const h = BufferHeap.uints[this.member679.wordOffset + c.globalEffectorIds.member41];
            for (let e = 0; e < g.globalEffectorIds.length; e++) {
                c.globalEffectorIds.buffer[this.member679.wordOffset + h + e] = g.globalEffectorIds[e];
            }
        }
        this.set(d.minRed, (g.minColour >> 24) & 255);
        this.set(d.maxRed, (g.maxColour >> 24) & 255);
        this.set(d.redRange, this.get(d.maxRed) - this.get(d.minRed));
        this.set(d.minGreen, (g.minColour >> 16) & 255);
        this.set(d.maxGreen, (g.maxColour >> 16) & 255);
        this.set(d.greenRange, this.get(d.maxGreen) - this.get(d.minGreen));
        this.set(d.minBlue, (g.minColour >> 8) & 255);
        this.set(d.maxBlue, (g.maxColour >> 8) & 255);
        this.set(d.blueRange, this.get(d.maxBlue) - this.get(d.minBlue));
        this.set(d.minAlpha, (g.minColour >> 0) & 255);
        this.set(d.maxAlpha, (g.maxColour >> 0) & 255);
        this.set(d.alphaRange, this.get(d.maxAlpha) - this.get(d.minAlpha));
        if (g.colourTarget !== undefined) {
            if (g.colourTarget === g.minColour && g.colourTarget === g.maxColour) {
                this.set(d.colourTarget, d.colourTarget.member38);
            } else {
                this.set(
                    d.redRate,
                    ((((g.colourTarget >> 24) & 255) - (this.get(d.minRed) + this.get(d.redRange) / 2)) / g.colourRampDuration) * 50
                );
                this.set(
                    d.greenRate,
                    ((((g.colourTarget >> 16) & 255) - (this.get(d.minGreen) + this.get(d.greenRange) / 2)) / g.colourRampDuration) * 50
                );
                this.set(
                    d.blueRate,
                    ((((g.colourTarget >> 8) & 255) - (this.get(d.minBlue) + this.get(d.blueRange) / 2)) / g.colourRampDuration) * 50
                );
                this.set(
                    d.alphaRate,
                    ((((g.colourTarget >> 0) & 255) - (this.get(d.minAlpha) + this.get(d.alphaRange) / 2)) / g.alphaRampDuration) * 50
                );
            }
        }
        if (g.speedTarget !== undefined) {
            this.set(d.speedRate, ((g.speedTarget - (g.minSpeed + (g.maxSpeed - g.minSpeed) / 2)) / g.speedRampDuration) * 50);
        } else {
            this.set(d.speedRate, d.speedRate.member38);
        }
        if (g.sizeTarget !== undefined) {
            this.set(d.sizeRate, ((g.sizeTarget - (g.minSize + (g.maxSize - g.minSize) / 2)) / g.sizeRampDuration) * 50);
        } else {
            this.set(d.sizeRate, d.sizeRate.member38);
        }
    }

    serialize() {
        return new Uint32Array(
            BufferHeap.buffer.slice(this.member679.wordOffset * 4, this.member679.wordOffset * 4 + this.member679.byteLength)
        );
    }

    getID() {
        return this.get(d.myID);
    }

    getMinYaw() {
        return this.get(d.minYaw);
    }

    getMaxYaw() {
        return this.get(d.maxYaw);
    }

    getMinPitch() {
        return this.get(d.minPitch);
    }

    getMaxPitch() {
        return this.get(d.maxPitch);
    }

    sampleEmitRate() {
        return this.get(d.minEmitRate) + Math.random() * (this.get(d.maxEmitRate) - this.get(d.minEmitRate));
    }

    getPrewarmSteps() {
        return this.get(d.prewarmSteps);
    }

    sampleLifetime() {
        return this.get(d.minLifetime) + Math.random() * (this.get(d.maxLifetime) - this.get(d.minLifetime));
    }

    sampleSpeed() {
        return this.get(d.minSpeed) + Math.random() * (this.get(d.maxSpeed) - this.get(d.minSpeed));
    }

    getSpeedTarget() {
        return this.get(d.speedTarget);
    }

    getSpeedRampDuration() {
        return this.get(d.speedRampDuration);
    }

    getDragMode() {
        return this.get(d.dragMode);
    }

    getDragStrength() {
        return this.get(d.dragStrength);
    }

    sampleSize() {
        return this.get(d.minSize) + Math.random() * (this.get(d.maxSize) - this.get(d.minSize));
    }

    getSizeTarget() {
        return this.get(d.sizeTarget);
    }

    getSizeRampDuration() {
        return this.get(d.sizeRampDuration);
    }

    getMinSize() {
        return this.get(d.minSize);
    }

    getMaxSize() {
        return this.get(d.maxSize);
    }

    usesSharedColourRandom() {
        return this.get(d.sharedColourRandom) === 1;
    }

    getMaterialID() {
        return this.get(d.textureID);
    }

    hidesFace() {
        return this.get(d.hideFace) === 1;
    }

    getColourRampDuration() {
        return this.get(d.colourRampDuration);
    }

    getAlphaRampDuration() {
        return this.get(d.alphaRampDuration);
    }

    sampleAngularVelocity() {
        return this.get(d.minAngularVelocity) + Math.random() * (this.get(d.maxAngularVelocity) - this.get(d.minAngularVelocity));
    }

    sampleAngle() {
        const e = this.get(d.minAngle);
        const h = this.get(d.maxAngle);
        if (e === h) {
            return e;
        } else {
            const g = this.get(d.angleSteps);
            if (g === 0) {
                return e + Math.random() * (h - e);
            } else {
                return e + Math.floor(Math.random() * (g + 1)) * ((h - e) / g);
            }
        }
    }

    getGlobalEffectorCount() {
        return BufferHeap.uints[this.member679.wordOffset + c.globalEffectorIds.member42];
    }

    getGlobalEffectorId(e: number) {
        return c.globalEffectorIds.buffer[
            BufferHeap.uints[this.member679.wordOffset + c.globalEffectorIds.member41] + this.member679.wordOffset + e
        ];
    }

    sampleColour() {
        if (this.get(d.sharedColourRandom)) {
            const e = Math.random();
            return (
                ((this.get(d.minRed) + Math.floor(e * this.get(d.redRange))) << 24) |
                ((this.get(d.minGreen) + Math.floor(e * this.get(d.greenRange))) << 16) |
                ((this.get(d.minBlue) + Math.floor(e * this.get(d.blueRange))) << 8) |
                ((this.get(d.minAlpha) + Math.floor(e * this.get(d.alphaRange))) << 0)
            );
        } else {
            return (
                ((this.get(d.minRed) + Math.floor(Math.random() * this.get(d.redRange))) << 24) |
                ((this.get(d.minGreen) + Math.floor(Math.random() * this.get(d.greenRange))) << 16) |
                ((this.get(d.minBlue) + Math.floor(Math.random() * this.get(d.blueRange))) << 8) |
                ((this.get(d.minAlpha) + Math.floor(Math.random() * this.get(d.alphaRange))) << 0)
            );
        }
    }

    getRedRate() {
        return this.get(d.redRate);
    }

    getGreenRate() {
        return this.get(d.greenRate);
    }

    getBlueRate() {
        return this.get(d.blueRate);
    }

    getAlphaRate() {
        return this.get(d.alphaRate);
    }

    getSpeedRate() {
        return this.get(d.speedRate);
    }

    getSizeRate() {
        return this.get(d.sizeRate);
    }
}

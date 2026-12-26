import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 789 obf: e.ehn.b
const field_8150 = new Float32Array(3);

// 789 obf: e.ehn
export class Particle {
    // 789 obf: e.ehn._hc
    readonly myID: number;
    // 789 obf: e.ehn._ovs
    field_7526!: {
        method_5814: () => ParticleEmitterTemplate;
        method_5815: () => Float32Array | number[];
        method_5816: () => ParticleEffectorRaw[];
    };
    // 789 obf: e.ehn.lifetime
    private lifetime: number;
    // 789 obf: e.ehn._ovf
    private field_7527: number;
    // 789 obf: e.ehn.position
    readonly position: Float32Array;
    // 789 obf: e.ehn._eis
    readonly field_7125: Float32Array;
    // 789 obf: e.ehn._ovg
    private field_7528: number;
    // 789 obf: e.ehn.size
    size: number;
    // 789 obf: e.ehn._ovi
    private field_7529: number;
    // 789 obf: e.ehn._ovk
    private field_7530: number;
    // 789 obf: e.ehn._ovm
    private field_7531: boolean;
    // 789 obf: e.ehn._ovn
    private field_7532: boolean;
    // 789 obf: e.ehn._npz
    private field_7533: number;
    // 789 obf: e.ehn._nqa
    private field_7534: number;
    // 789 obf: e.ehn.b
    private b: number;
    // 789 obf: e.ehn.a
    private a: number;
    // 789 obf: e.ehn._bpl
    materialRgba: number;
    // 789 obf: e.ehn._kzx
    readonly field_7535: number;

    // 789 obf: e.ehn.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_7527 = 0;
        this.position = new Float32Array(3);
        this.field_7125 = new Float32Array(3);
        this.field_7528 = 0;
        this.size = 0;
        this.field_7529 = 0;
        this.field_7530 = 0;
        this.field_7531 = false;
        this.field_7532 = false;
        this.field_7533 = 0;
        this.field_7534 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_7535 = 0;
    }

    // 789 obf: e.ehn._bjx
    getID(): number {
        return this.myID;
    }

    // 789 obf: e.ehn._ovo
    method_5817(): unknown {
        return this.field_7526;
    }

    // 789 obf: e.ehn._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 789 obf: e.ehn._ovp
    method_5818(): Float32Array {
        return this.field_7125;
    }

    // 789 obf: e.ehn._ovr
    method_5819(): number {
        return this.field_7528;
    }

    // 789 obf: e.ehn.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: e.ehn._mer
    getRotationQuat(): number {
        return this.field_7530;
    }

    // 789 obf: e.ehn._wq
    getRGBA(): number {
        return this.materialRgba;
    }

    // 789 obf: e.ehn.fill
    fill(
        arg0: {
            method_5814: () => ParticleEmitterTemplate;
            method_5815: () => Float32Array | number[];
            method_5816: () => ParticleEffectorRaw[];
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_7526 = arg0;
        this.lifetime = arg1;
        this.field_7527 = 0;
        this.field_7528 = arg2;
        this.field_7529 = arg3;
        this.size = arg4;
        this.field_7530 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_7526.method_5814();
        if (arg7 && var1.method_5419() !== BufferHeap.FLOAT32_MIN) {
            this.field_7531 = true;
        } else {
            this.field_7531 = false;
        }
        this.field_7533 = (this.materialRgba >> 24) & 255;
        this.field_7534 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_5422() !== BufferHeap.FLOAT32_MIN) {
            this.field_7532 = true;
        } else {
            this.field_7532 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 789 obf: e.ehn._bfc
    mainLogic(arg0: number): boolean {
        this.field_7527 += arg0;
        if (this.field_7527 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_7526.method_5814();
        this.method_5820(arg0, var1);
        this.method_5821(arg0);
        this.method_5822(arg0);
        this.method_5823(arg0, var1);
        this.size += var1.method_5424() * arg0;
        vec3.add(this.position, vec3.scale(this.field_7125, this.field_7528 * arg0, field_8150));
        return true;
    }

    // 789 obf: e.ehn._ovt
    method_5820(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_5401() !== BufferHeap.FLOAT32_MIN && this.field_7527 < arg1.method_5402()) {
            this.field_7528 += arg1.method_5423() * arg0;
        }
        const var1 = arg1.method_5403();
        const var2 = arg1.method_5404();
        if (var1 !== ParticleConstants.field_7225 && var2 !== 0) {
            vec3.subtract(this.position, this.field_7526.method_5815(), field_8150);
            let var3 = field_8150[0] * field_8150[0] + field_8150[1] * field_8150[1] + field_8150[2] * field_8150[2];
            if (var1 === ParticleConstants.field_7226) {
                var3 = Math.sqrt(var3);
            }
            this.field_7528 -= this.field_7528 * var3 * arg0 * var2;
        }
    }

    // 789 obf: e.ehn._bsv
    method_5821(arg0: number): undefined {
        if (this.field_7529 === 0) {
            return;
        }
        this.field_7530 = (this.field_7530 + (this.field_7529 / 2048) * arg0) % (2 * Math.PI);
    }

    // 789 obf: e.ehn._ovv
    method_5823(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_7531) {
            if (this.field_7527 > arg1.method_5412()) {
                this.field_7531 = false;
            } else {
                this.field_7533 += arg1.method_5419() * arg0;
                this.field_7534 += arg1.method_5420() * arg0;
                this.b += arg1.method_5421() * arg0;
                if (this.field_7533 < 0) {
                    this.field_7533 = 0;
                } else if (this.field_7533 > 255) {
                    this.field_7533 = 255;
                }

                if (this.field_7534 < 0) {
                    this.field_7534 = 0;
                } else if (this.field_7534 > 255) {
                    this.field_7534 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_7533 & 255) << 24) | ((this.field_7534 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_7532) {
            if (this.field_7527 > arg1.method_5413()) {
                this.field_7532 = false;
            } else {
                this.a += arg1.method_5422() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 789 obf: e.ehn._ovw
    method_5822(arg0: number): undefined {
        const var1 = this.field_7526.method_5816();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_5785();
            if (var3.method_5786() === ParticleConstants.field_7228) {
                this.field_7125[0] += var4[0] * arg0;
                this.field_7125[1] += var4[1] * arg0;
                this.field_7125[2] += var4[2] * arg0;
            } else {
                this.position[0] += var4[0] * arg0;
                this.position[1] += var4[1] * arg0;
                this.position[2] += var4[2] * arg0;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

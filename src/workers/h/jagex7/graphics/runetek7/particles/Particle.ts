import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 855 obf: h.fly.b
const field_9616 = new Float32Array(3);

// 855 obf: h.fly
export class Particle {
    // 855 obf: h.fly._he
    readonly myID: number;
    // 855 obf: h.fly._ovs
    field_9013!: {
        method_6846: () => ParticleEmitterTemplate;
        method_6847: () => Float32Array | number[];
        method_6848: () => ParticleEffectorRaw[];
    };
    // 855 obf: h.fly.lifetime
    private lifetime: number;
    // 855 obf: h.fly._ovf
    private field_9014: number;
    // 855 obf: h.fly.position
    private readonly position: Float32Array;
    // 855 obf: h.fly._eis
    readonly field_8504: Float32Array;
    // 855 obf: h.fly._ovg
    private field_9015: number;
    // 855 obf: h.fly.size
    size: number;
    // 855 obf: h.fly._ovi
    private field_9016: number;
    // 855 obf: h.fly._ovk
    private field_9017: number;
    // 855 obf: h.fly._ovm
    private field_9018: boolean;
    // 855 obf: h.fly._ovn
    private field_9019: boolean;
    // 855 obf: h.fly._npz
    private field_9020: number;
    // 855 obf: h.fly._nqa
    private field_9021: number;
    // 855 obf: h.fly.b
    private b: number;
    // 855 obf: h.fly.a
    private a: number;
    // 855 obf: h.fly._wu
    rgba: number;
    // 855 obf: h.fly._kzx
    readonly field_9022: number;

    // 855 obf: h.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_9014 = 0;
        this.position = new Float32Array(3);
        this.field_8504 = new Float32Array(3);
        this.field_9015 = 0;
        this.size = 0;
        this.field_9016 = 0;
        this.field_9017 = 0;
        this.field_9018 = false;
        this.field_9019 = false;
        this.field_9020 = 0;
        this.field_9021 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_9022 = 0;
    }

    // 855 obf: h.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 855 obf: h.fly._ovo
    method_6849(): unknown {
        return this.field_9013;
    }

    // 855 obf: h.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 855 obf: h.fly._ovp
    method_6850(): Float32Array {
        return this.field_8504;
    }

    // 855 obf: h.fly._ovr
    method_6851(): number {
        return this.field_9015;
    }

    // 855 obf: h.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 855 obf: h.fly._mer
    getRotationQuat(): number {
        return this.field_9017;
    }

    // 855 obf: h.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 855 obf: h.fly.fill
    fill(
        arg0: {
            method_6846: () => ParticleEmitterTemplate;
            method_6847: () => Float32Array | number[];
            method_6848: () => ParticleEffectorRaw[];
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
        this.field_9013 = arg0;
        this.lifetime = arg1;
        this.field_9014 = 0;
        this.field_9015 = arg2;
        this.field_9016 = arg3;
        this.size = arg4;
        this.field_9017 = arg5;
        this.rgba = arg6;
        const var1 = this.field_9013.method_6846();
        if (arg7 && var1.method_6494() !== BufferHeap.FLOAT32_MIN) {
            this.field_9018 = true;
        } else {
            this.field_9018 = false;
        }
        this.field_9020 = (this.rgba >> 24) & 255;
        this.field_9021 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_6497() !== BufferHeap.FLOAT32_MIN) {
            this.field_9019 = true;
        } else {
            this.field_9019 = false;
        }
        this.a = this.rgba & 255;
    }

    // 855 obf: h.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_9014 += arg0;
        if (this.field_9014 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_9013.method_6846();
        this.method_6852(arg0, var1);
        this.method_6853(arg0);
        this.method_6854(arg0);
        this.method_6855(arg0, var1);
        this.size += var1.method_6499() * arg0;
        vec3.add(this.position, vec3.scale(this.field_8504, this.field_9015 * arg0, field_9616));
        return true;
    }

    // 855 obf: h.fly._ovt
    method_6852(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_6476() !== BufferHeap.FLOAT32_MIN && this.field_9014 < arg1.method_6477()) {
            this.field_9015 += arg1.method_6498() * arg0;
        }
        const var1 = arg1.method_6478();
        const var2 = arg1.method_6479();
        if (var1 !== ParticleConstants.field_8724 && var2 !== 0) {
            vec3.subtract(this.position, this.field_9013.method_6847(), field_9616);
            let var3 = field_9616[0] * field_9616[0] + field_9616[1] * field_9616[1] + field_9616[2] * field_9616[2];
            if (var1 === ParticleConstants.field_8725) {
                var3 = Math.sqrt(var3);
            }
            this.field_9015 -= this.field_9015 * var3 * arg0 * var2;
        }
    }

    // 855 obf: h.fly._bsv
    method_6853(arg0: number): undefined {
        if (this.field_9016 === 0) {
            return;
        }
        this.field_9017 = (this.field_9017 + (this.field_9016 / 2048) * arg0) % (2 * Math.PI);
    }

    // 855 obf: h.fly._ovv
    method_6855(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_9018) {
            if (this.field_9014 > arg1.method_6487()) {
                this.field_9018 = false;
            } else {
                this.field_9020 += arg1.method_6494() * arg0;
                this.field_9021 += arg1.method_6495() * arg0;
                this.b += arg1.method_6496() * arg0;
                if (this.field_9020 < 0) {
                    this.field_9020 = 0;
                } else if (this.field_9020 > 255) {
                    this.field_9020 = 255;
                }

                if (this.field_9021 < 0) {
                    this.field_9021 = 0;
                } else if (this.field_9021 > 255) {
                    this.field_9021 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_9020 & 255) << 24) | ((this.field_9021 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_9019) {
            if (this.field_9014 > arg1.method_6488()) {
                this.field_9019 = false;
            } else {
                this.a += arg1.method_6497() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 855 obf: h.fly._ovw
    method_6854(arg0: number): undefined {
        const var1 = this.field_9013.method_6848();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_6736();
            if (var3.method_6737() === ParticleConstants.field_8727) {
                this.field_8504[0] += var4[0] * arg0;
                this.field_8504[1] += var4[1] * arg0;
                this.field_8504[2] += var4[2] * arg0;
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

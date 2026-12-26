import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 789 obf: f.fly.b
const field_9414 = new Float32Array(3);

// 789 obf: f.fly
export class Particle {
    // 789 obf: f.fly._hc
    readonly myID: number;
    // 789 obf: f.fly._ovs
    field_8811!: {
        method_6702: () => ParticleEmitterTemplate;
        method_6703: () => Float32Array | number[];
        method_6704: () => ParticleEffectorRaw[];
    };
    // 789 obf: f.fly.lifetime
    private lifetime: number;
    // 789 obf: f.fly._ovf
    private field_8812: number;
    // 789 obf: f.fly.position
    private readonly position: Float32Array;
    // 789 obf: f.fly._eis
    readonly field_8305: Float32Array;
    // 789 obf: f.fly._ovg
    private field_8813: number;
    // 789 obf: f.fly.size
    size: number;
    // 789 obf: f.fly._ovi
    private field_8814: number;
    // 789 obf: f.fly._ovk
    private field_8815: number;
    // 789 obf: f.fly._ovm
    private field_8816: boolean;
    // 789 obf: f.fly._ovn
    private field_8817: boolean;
    // 789 obf: f.fly._npz
    private field_8818: number;
    // 789 obf: f.fly._nqa
    private field_8819: number;
    // 789 obf: f.fly.b
    private b: number;
    // 789 obf: f.fly.a
    private a: number;
    // 789 obf: f.fly._wu
    rgba: number;
    // 789 obf: f.fly._kzx
    readonly field_8820: number;

    // 789 obf: f.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_8812 = 0;
        this.position = new Float32Array(3);
        this.field_8305 = new Float32Array(3);
        this.field_8813 = 0;
        this.size = 0;
        this.field_8814 = 0;
        this.field_8815 = 0;
        this.field_8816 = false;
        this.field_8817 = false;
        this.field_8818 = 0;
        this.field_8819 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_8820 = 0;
    }

    // 789 obf: f.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 789 obf: f.fly._ovo
    method_6705(): unknown {
        return this.field_8811;
    }

    // 789 obf: f.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 789 obf: f.fly._ovp
    method_6706(): Float32Array {
        return this.field_8305;
    }

    // 789 obf: f.fly._ovr
    method_6707(): number {
        return this.field_8813;
    }

    // 789 obf: f.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: f.fly._mer
    getRotationQuat(): number {
        return this.field_8815;
    }

    // 789 obf: f.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 789 obf: f.fly.fill
    fill(
        arg0: {
            method_6702: () => ParticleEmitterTemplate;
            method_6703: () => Float32Array | number[];
            method_6704: () => ParticleEffectorRaw[];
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
        this.field_8811 = arg0;
        this.lifetime = arg1;
        this.field_8812 = 0;
        this.field_8813 = arg2;
        this.field_8814 = arg3;
        this.size = arg4;
        this.field_8815 = arg5;
        this.rgba = arg6;
        const var1 = this.field_8811.method_6702();
        if (arg7 && var1.method_6350() !== BufferHeap.FLOAT32_MIN) {
            this.field_8816 = true;
        } else {
            this.field_8816 = false;
        }
        this.field_8818 = (this.rgba >> 24) & 255;
        this.field_8819 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_6353() !== BufferHeap.FLOAT32_MIN) {
            this.field_8817 = true;
        } else {
            this.field_8817 = false;
        }
        this.a = this.rgba & 255;
    }

    // 789 obf: f.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_8812 += arg0;
        if (this.field_8812 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_8811.method_6702();
        this.method_6708(arg0, var1);
        this.method_6709(arg0);
        this.method_6710(arg0);
        this.method_6711(arg0, var1);
        this.size += var1.method_6355() * arg0;
        vec3.add(this.position, vec3.scale(this.field_8305, this.field_8813 * arg0, field_9414));
        return true;
    }

    // 789 obf: f.fly._ovt
    method_6708(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_6332() !== BufferHeap.FLOAT32_MIN && this.field_8812 < arg1.method_6333()) {
            this.field_8813 += arg1.method_6354() * arg0;
        }
        const var1 = arg1.method_6334();
        const var2 = arg1.method_6335();
        if (var1 !== ParticleConstants.field_8524 && var2 !== 0) {
            vec3.subtract(this.position, this.field_8811.method_6703(), field_9414);
            let var3 = field_9414[0] * field_9414[0] + field_9414[1] * field_9414[1] + field_9414[2] * field_9414[2];
            if (var1 === ParticleConstants.field_8525) {
                var3 = Math.sqrt(var3);
            }
            this.field_8813 -= this.field_8813 * var3 * arg0 * var2;
        }
    }

    // 789 obf: f.fly._bsv
    method_6709(arg0: number): undefined {
        if (this.field_8814 === 0) {
            return;
        }
        this.field_8815 = (this.field_8815 + (this.field_8814 / 2048) * arg0) % (2 * Math.PI);
    }

    // 789 obf: f.fly._ovv
    method_6711(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_8816) {
            if (this.field_8812 > arg1.method_6343()) {
                this.field_8816 = false;
            } else {
                this.field_8818 += arg1.method_6350() * arg0;
                this.field_8819 += arg1.method_6351() * arg0;
                this.b += arg1.method_6352() * arg0;
                if (this.field_8818 < 0) {
                    this.field_8818 = 0;
                } else if (this.field_8818 > 255) {
                    this.field_8818 = 255;
                }

                if (this.field_8819 < 0) {
                    this.field_8819 = 0;
                } else if (this.field_8819 > 255) {
                    this.field_8819 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_8818 & 255) << 24) | ((this.field_8819 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_8817) {
            if (this.field_8812 > arg1.method_6344()) {
                this.field_8817 = false;
            } else {
                this.a += arg1.method_6353() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 789 obf: f.fly._ovw
    method_6710(arg0: number): undefined {
        const var1 = this.field_8811.method_6704();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_6592();
            if (var3.method_6593() === ParticleConstants.field_8527) {
                this.field_8305[0] += var4[0] * arg0;
                this.field_8305[1] += var4[1] * arg0;
                this.field_8305[2] += var4[2] * arg0;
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

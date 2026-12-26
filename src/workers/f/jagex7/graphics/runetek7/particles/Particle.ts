import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 831 obf: f.fly.b
const field_9686 = new Float32Array(3);

// 831 obf: f.fly
export class Particle {
    // 831 obf: f.fly._he
    readonly myID: number;
    // 831 obf: f.fly._ovs
    field_9083!: {
        method_6833: () => ParticleEmitterTemplate;
        method_6834: () => Float32Array | number[];
        method_6835: () => ParticleEffectorRaw[];
    };
    // 831 obf: f.fly.lifetime
    private lifetime: number;
    // 831 obf: f.fly._ovf
    private field_9084: number;
    // 831 obf: f.fly.position
    private readonly position: Float32Array;
    // 831 obf: f.fly._eis
    readonly field_8576: Float32Array;
    // 831 obf: f.fly._ovg
    private field_9085: number;
    // 831 obf: f.fly.size
    size: number;
    // 831 obf: f.fly._ovi
    private field_9086: number;
    // 831 obf: f.fly._ovk
    private field_9087: number;
    // 831 obf: f.fly._ovm
    private field_9088: boolean;
    // 831 obf: f.fly._ovn
    private field_9089: boolean;
    // 831 obf: f.fly._npz
    private field_9090: number;
    // 831 obf: f.fly._nqa
    private field_9091: number;
    // 831 obf: f.fly.b
    private b: number;
    // 831 obf: f.fly.a
    private a: number;
    // 831 obf: f.fly._wu
    rgba: number;
    // 831 obf: f.fly._kzx
    readonly field_9092: number;

    // 831 obf: f.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_9084 = 0;
        this.position = new Float32Array(3);
        this.field_8576 = new Float32Array(3);
        this.field_9085 = 0;
        this.size = 0;
        this.field_9086 = 0;
        this.field_9087 = 0;
        this.field_9088 = false;
        this.field_9089 = false;
        this.field_9090 = 0;
        this.field_9091 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_9092 = 0;
    }

    // 831 obf: f.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 831 obf: f.fly._ovo
    method_6836(): unknown {
        return this.field_9083;
    }

    // 831 obf: f.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 831 obf: f.fly._ovp
    method_6837(): Float32Array {
        return this.field_8576;
    }

    // 831 obf: f.fly._ovr
    method_6838(): number {
        return this.field_9085;
    }

    // 831 obf: f.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: f.fly._mer
    getRotationQuat(): number {
        return this.field_9087;
    }

    // 831 obf: f.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 831 obf: f.fly.fill
    fill(
        arg0: {
            method_6833: () => ParticleEmitterTemplate;
            method_6834: () => Float32Array | number[];
            method_6835: () => ParticleEffectorRaw[];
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
        this.field_9083 = arg0;
        this.lifetime = arg1;
        this.field_9084 = 0;
        this.field_9085 = arg2;
        this.field_9086 = arg3;
        this.size = arg4;
        this.field_9087 = arg5;
        this.rgba = arg6;
        const var1 = this.field_9083.method_6833();
        if (arg7 && var1.method_6482() !== BufferHeap.FLOAT32_MIN) {
            this.field_9088 = true;
        } else {
            this.field_9088 = false;
        }
        this.field_9090 = (this.rgba >> 24) & 255;
        this.field_9091 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_6485() !== BufferHeap.FLOAT32_MIN) {
            this.field_9089 = true;
        } else {
            this.field_9089 = false;
        }
        this.a = this.rgba & 255;
    }

    // 831 obf: f.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_9084 += arg0;
        if (this.field_9084 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_9083.method_6833();
        this.method_6839(arg0, var1);
        this.method_6840(arg0);
        this.method_6841(arg0);
        this.method_6842(arg0, var1);
        this.size += var1.method_6487() * arg0;
        vec3.add(this.position, vec3.scale(this.field_8576, this.field_9085 * arg0, field_9686));
        return true;
    }

    // 831 obf: f.fly._ovt
    method_6839(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_6464() !== BufferHeap.FLOAT32_MIN && this.field_9084 < arg1.method_6465()) {
            this.field_9085 += arg1.method_6486() * arg0;
        }
        const var1 = arg1.method_6466();
        const var2 = arg1.method_6467();
        if (var1 !== ParticleConstants.field_8794 && var2 !== 0) {
            vec3.subtract(this.position, this.field_9083.method_6834(), field_9686);
            let var3 = field_9686[0] * field_9686[0] + field_9686[1] * field_9686[1] + field_9686[2] * field_9686[2];
            if (var1 === ParticleConstants.field_8795) {
                var3 = Math.sqrt(var3);
            }
            this.field_9085 -= this.field_9085 * var3 * arg0 * var2;
        }
    }

    // 831 obf: f.fly._bsv
    method_6840(arg0: number): undefined {
        if (this.field_9086 === 0) {
            return;
        }
        this.field_9087 = (this.field_9087 + (this.field_9086 / 2048) * arg0) % (2 * Math.PI);
    }

    // 831 obf: f.fly._ovv
    method_6842(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_9088) {
            if (this.field_9084 > arg1.method_6475()) {
                this.field_9088 = false;
            } else {
                this.field_9090 += arg1.method_6482() * arg0;
                this.field_9091 += arg1.method_6483() * arg0;
                this.b += arg1.method_6484() * arg0;
                if (this.field_9090 < 0) {
                    this.field_9090 = 0;
                } else if (this.field_9090 > 255) {
                    this.field_9090 = 255;
                }

                if (this.field_9091 < 0) {
                    this.field_9091 = 0;
                } else if (this.field_9091 > 255) {
                    this.field_9091 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_9090 & 255) << 24) | ((this.field_9091 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_9089) {
            if (this.field_9084 > arg1.method_6476()) {
                this.field_9089 = false;
            } else {
                this.a += arg1.method_6485() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 831 obf: f.fly._ovw
    method_6841(arg0: number): undefined {
        const var1 = this.field_9083.method_6835();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_6723();
            if (var3.method_6724() === ParticleConstants.field_8797) {
                this.field_8576[0] += var4[0] * arg0;
                this.field_8576[1] += var4[1] * arg0;
                this.field_8576[2] += var4[2] * arg0;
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

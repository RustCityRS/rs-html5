import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 822 obf: g.fly.b
const field_9643 = new Float32Array(3);

// 822 obf: g.fly
export class Particle {
    // 822 obf: g.fly._he
    readonly myID: number;
    // 822 obf: g.fly._ovs
    field_9040!: {
        method_6857: () => ParticleEmitterTemplate;
        method_6858: () => Float32Array | number[];
        method_6859: () => ParticleEffectorRaw[];
    };
    // 822 obf: g.fly.lifetime
    private lifetime: number;
    // 822 obf: g.fly._ovf
    private field_9041: number;
    // 822 obf: g.fly.position
    private readonly position: Float32Array;
    // 822 obf: g.fly._eis
    readonly field_8532: Float32Array;
    // 822 obf: g.fly._ovg
    private field_9042: number;
    // 822 obf: g.fly.size
    size: number;
    // 822 obf: g.fly._ovi
    private field_9043: number;
    // 822 obf: g.fly._ovk
    private field_9044: number;
    // 822 obf: g.fly._ovm
    private field_9045: boolean;
    // 822 obf: g.fly._ovn
    private field_9046: boolean;
    // 822 obf: g.fly._npz
    private field_9047: number;
    // 822 obf: g.fly._nqa
    private field_9048: number;
    // 822 obf: g.fly.b
    private b: number;
    // 822 obf: g.fly.a
    private a: number;
    // 822 obf: g.fly._wu
    rgba: number;
    // 822 obf: g.fly._kzx
    readonly field_9049: number;

    // 822 obf: g.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_9041 = 0;
        this.position = new Float32Array(3);
        this.field_8532 = new Float32Array(3);
        this.field_9042 = 0;
        this.size = 0;
        this.field_9043 = 0;
        this.field_9044 = 0;
        this.field_9045 = false;
        this.field_9046 = false;
        this.field_9047 = 0;
        this.field_9048 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_9049 = 0;
    }

    // 822 obf: g.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 822 obf: g.fly._ovo
    method_6860(): unknown {
        return this.field_9040;
    }

    // 822 obf: g.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 822 obf: g.fly._ovp
    method_6861(): Float32Array {
        return this.field_8532;
    }

    // 822 obf: g.fly._ovr
    method_6862(): number {
        return this.field_9042;
    }

    // 822 obf: g.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 822 obf: g.fly._mer
    getRotationQuat(): number {
        return this.field_9044;
    }

    // 822 obf: g.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 822 obf: g.fly.fill
    fill(
        arg0: {
            method_6857: () => ParticleEmitterTemplate;
            method_6858: () => Float32Array | number[];
            method_6859: () => ParticleEffectorRaw[];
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
        this.field_9040 = arg0;
        this.lifetime = arg1;
        this.field_9041 = 0;
        this.field_9042 = arg2;
        this.field_9043 = arg3;
        this.size = arg4;
        this.field_9044 = arg5;
        this.rgba = arg6;
        const var1 = this.field_9040.method_6857();
        if (arg7 && var1.method_6505() !== BufferHeap.FLOAT32_MIN) {
            this.field_9045 = true;
        } else {
            this.field_9045 = false;
        }
        this.field_9047 = (this.rgba >> 24) & 255;
        this.field_9048 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_6508() !== BufferHeap.FLOAT32_MIN) {
            this.field_9046 = true;
        } else {
            this.field_9046 = false;
        }
        this.a = this.rgba & 255;
    }

    // 822 obf: g.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_9041 += arg0;
        if (this.field_9041 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_9040.method_6857();
        this.method_6863(arg0, var1);
        this.method_6864(arg0);
        this.method_6865(arg0);
        this.method_6866(arg0, var1);
        this.size += var1.method_6510() * arg0;
        vec3.add(this.position, vec3.scale(this.field_8532, this.field_9042 * arg0, field_9643));
        return true;
    }

    // 822 obf: g.fly._ovt
    method_6863(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_6487() !== BufferHeap.FLOAT32_MIN && this.field_9041 < arg1.method_6488()) {
            this.field_9042 += arg1.method_6509() * arg0;
        }
        const var1 = arg1.method_6489();
        const var2 = arg1.method_6490();
        if (var1 !== ParticleConstants.field_8751 && var2 !== 0) {
            vec3.subtract(this.position, this.field_9040.method_6858(), field_9643);
            let var3 = field_9643[0] * field_9643[0] + field_9643[1] * field_9643[1] + field_9643[2] * field_9643[2];
            if (var1 === ParticleConstants.field_8752) {
                var3 = Math.sqrt(var3);
            }
            this.field_9042 -= this.field_9042 * var3 * arg0 * var2;
        }
    }

    // 822 obf: g.fly._bsv
    method_6864(arg0: number): undefined {
        if (this.field_9043 === 0) {
            return;
        }
        this.field_9044 = (this.field_9044 + (this.field_9043 / 2048) * arg0) % (2 * Math.PI);
    }

    // 822 obf: g.fly._ovv
    method_6866(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_9045) {
            if (this.field_9041 > arg1.method_6498()) {
                this.field_9045 = false;
            } else {
                this.field_9047 += arg1.method_6505() * arg0;
                this.field_9048 += arg1.method_6506() * arg0;
                this.b += arg1.method_6507() * arg0;
                if (this.field_9047 < 0) {
                    this.field_9047 = 0;
                } else if (this.field_9047 > 255) {
                    this.field_9047 = 255;
                }

                if (this.field_9048 < 0) {
                    this.field_9048 = 0;
                } else if (this.field_9048 > 255) {
                    this.field_9048 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_9047 & 255) << 24) | ((this.field_9048 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_9046) {
            if (this.field_9041 > arg1.method_6499()) {
                this.field_9046 = false;
            } else {
                this.a += arg1.method_6508() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 822 obf: g.fly._ovw
    method_6865(arg0: number): undefined {
        const var1 = this.field_9040.method_6859();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_6747();
            if (var3.method_6748() === ParticleConstants.field_8754) {
                this.field_8532[0] += var4[0] * arg0;
                this.field_8532[1] += var4[1] * arg0;
                this.field_8532[2] += var4[2] * arg0;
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

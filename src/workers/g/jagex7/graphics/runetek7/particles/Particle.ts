import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 858 obf: g.fly.b
const field_7900 = new Float32Array(3);

// 858 obf: g.fly
export class Particle {
    // 858 obf: g.fly._hw
    readonly myID: number;
    // 858 obf: g.fly._ovs
    field_7297!: {
        method_5658: () => ParticleEmitterTemplate;
        method_5659: () => Float32Array | number[];
        method_5660: () => ParticleEffectorRaw[];
    };
    // 858 obf: g.fly.lifetime
    private lifetime: number;
    // 858 obf: g.fly._ovf
    private field_7298: number;
    // 858 obf: g.fly.position
    private readonly position: Float32Array;
    // 858 obf: g.fly._eis
    readonly field_6788: Float32Array;
    // 858 obf: g.fly._ovg
    private field_7299: number;
    // 858 obf: g.fly.size
    size: number;
    // 858 obf: g.fly._ovi
    private field_7300: number;
    // 858 obf: g.fly._ovk
    private field_7301: number;
    // 858 obf: g.fly._ovm
    private field_7302: boolean;
    // 858 obf: g.fly._ovn
    private field_7303: boolean;
    // 858 obf: g.fly._npz
    private field_7304: number;
    // 858 obf: g.fly._nqa
    private field_7305: number;
    // 858 obf: g.fly.b
    private b: number;
    // 858 obf: g.fly.a
    private a: number;
    // 858 obf: g.fly._wu
    rgba: number;
    // 858 obf: g.fly._kzx
    readonly field_7306: number;

    // 858 obf: g.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_7298 = 0;
        this.position = new Float32Array(3);
        this.field_6788 = new Float32Array(3);
        this.field_7299 = 0;
        this.size = 0;
        this.field_7300 = 0;
        this.field_7301 = 0;
        this.field_7302 = false;
        this.field_7303 = false;
        this.field_7304 = 0;
        this.field_7305 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_7306 = 0;
    }

    // 858 obf: g.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 858 obf: g.fly._ovo
    method_5661(): unknown {
        return this.field_7297;
    }

    // 858 obf: g.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 858 obf: g.fly._ovp
    method_5662(): Float32Array {
        return this.field_6788;
    }

    // 858 obf: g.fly._ovr
    method_5663(): number {
        return this.field_7299;
    }

    // 858 obf: g.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 858 obf: g.fly._mer
    getRotationQuat(): number {
        return this.field_7301;
    }

    // 858 obf: g.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 858 obf: g.fly.fill
    fill(
        arg0: {
            method_5658: () => ParticleEmitterTemplate;
            method_5659: () => Float32Array | number[];
            method_5660: () => ParticleEffectorRaw[];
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
        this.field_7297 = arg0;
        this.lifetime = arg1;
        this.field_7298 = 0;
        this.field_7299 = arg2;
        this.field_7300 = arg3;
        this.size = arg4;
        this.field_7301 = arg5;
        this.rgba = arg6;
        const var1 = this.field_7297.method_5658();
        if (arg7 && var1.method_5306() !== BufferHeap.FLOAT32_MIN) {
            this.field_7302 = true;
        } else {
            this.field_7302 = false;
        }
        this.field_7304 = (this.rgba >> 24) & 255;
        this.field_7305 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_5309() !== BufferHeap.FLOAT32_MIN) {
            this.field_7303 = true;
        } else {
            this.field_7303 = false;
        }
        this.a = this.rgba & 255;
    }

    // 858 obf: g.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_7298 += arg0;
        if (this.field_7298 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_7297.method_5658();
        this.method_5664(arg0, var1);
        this.method_5665(arg0);
        this.method_5666(arg0);
        this.method_5667(arg0, var1);
        this.size += var1.method_5311() * arg0;
        vec3.add(this.position, vec3.scale(this.field_6788, this.field_7299 * arg0, field_7900));
        return true;
    }

    // 858 obf: g.fly._ovt
    method_5664(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_5288() !== BufferHeap.FLOAT32_MIN && this.field_7298 < arg1.method_5289()) {
            this.field_7299 += arg1.method_5310() * arg0;
        }
        const var1 = arg1.method_5290();
        const var2 = arg1.method_5291();
        if (var1 !== ParticleConstants.field_7008 && var2 !== 0) {
            vec3.subtract(this.position, this.field_7297.method_5659(), field_7900);
            let var3 = field_7900[0] * field_7900[0] + field_7900[1] * field_7900[1] + field_7900[2] * field_7900[2];
            if (var1 === ParticleConstants.field_7009) {
                var3 = Math.sqrt(var3);
            }
            this.field_7299 -= this.field_7299 * var3 * arg0 * var2;
        }
    }

    // 858 obf: g.fly._bsv
    method_5665(arg0: number): undefined {
        if (this.field_7300 === 0) {
            return;
        }
        this.field_7301 = (this.field_7301 + (this.field_7300 / 2048) * arg0) % (2 * Math.PI);
    }

    // 858 obf: g.fly._ovv
    method_5667(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_7302) {
            if (this.field_7298 > arg1.method_5299()) {
                this.field_7302 = false;
            } else {
                this.field_7304 += arg1.method_5306() * arg0;
                this.field_7305 += arg1.method_5307() * arg0;
                this.b += arg1.method_5308() * arg0;
                if (this.field_7304 < 0) {
                    this.field_7304 = 0;
                } else if (this.field_7304 > 255) {
                    this.field_7304 = 255;
                }

                if (this.field_7305 < 0) {
                    this.field_7305 = 0;
                } else if (this.field_7305 > 255) {
                    this.field_7305 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_7304 & 255) << 24) | ((this.field_7305 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_7303) {
            if (this.field_7298 > arg1.method_5300()) {
                this.field_7303 = false;
            } else {
                this.a += arg1.method_5309() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 858 obf: g.fly._ovw
    method_5666(arg0: number): undefined {
        const var1 = this.field_7297.method_5660();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_5548();
            if (var3.method_5549() === ParticleConstants.field_7011) {
                this.field_6788[0] += var4[0] * arg0;
                this.field_6788[1] += var4[1] * arg0;
                this.field_6788[2] += var4[2] * arg0;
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

import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 858 obf: bootstrap.brr.b
const field_2859 = new Float32Array(3);

// 858 obf: bootstrap.brr
export class Particle {
    // 858 obf: bootstrap.brr._gz
    readonly myID: number;
    // 858 obf: bootstrap.brr._jbb
    field_454!: {
        method_356: () => ParticleEmitterTemplate;
        method_357: () => Float32Array | Float64Array | number[];
        method_358: () => ParticleEffectorRaw[];
    };
    // 858 obf: bootstrap.brr.lifetime
    lifetime: number;
    // 858 obf: bootstrap.brr._jao
    private field_455: number;
    // 858 obf: bootstrap.brr.position
    position: Float32Array;
    // 858 obf: bootstrap.brr._jap
    readonly method_140: Float32Array;
    // 858 obf: bootstrap.brr._cbx
    field_456: number;
    // 858 obf: bootstrap.brr.size
    size: number;
    // 858 obf: bootstrap.brr._jaq
    private field_457: number;
    // 858 obf: bootstrap.brr._jar
    field_458: number;
    // 858 obf: bootstrap.brr._jas
    private field_459: boolean;
    // 858 obf: bootstrap.brr._jat
    private field_460: boolean;
    // 858 obf: bootstrap.brr._ifz
    field_461: number;
    // 858 obf: bootstrap.brr._igb
    field_462: number;
    // 858 obf: bootstrap.brr.b
    b: number;
    // 858 obf: bootstrap.brr.a
    a: number;
    // 858 obf: bootstrap.brr._bqf
    materialRgba: number;
    // 858 obf: bootstrap.brr._jav
    field_463: number;

    // 858 obf: bootstrap.brr.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_455 = 0;
        this.position = new Float32Array(3);
        this.method_140 = new Float32Array(3);
        this.field_456 = 0;
        this.size = 0;
        this.field_457 = 0;
        this.field_458 = 0;
        this.field_459 = false;
        this.field_460 = false;
        this.field_461 = 0;
        this.field_462 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_463 = 0;
    }

    // 858 obf: bootstrap.brr._bfv
    getID(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.brr._jax
    method_359(): unknown {
        return this.field_454;
    }

    // 858 obf: bootstrap.brr._bdo
    getPosition(): Float32Array {
        return this.position;
    }

    // 858 obf: bootstrap.brr._jay
    method_360(): Float32Array {
        return this.method_140;
    }

    // 858 obf: bootstrap.brr._jba
    method_361(): number {
        return this.field_456;
    }

    // 858 obf: bootstrap.brr.getSize
    getSize(): number {
        return this.size;
    }

    // 858 obf: bootstrap.brr._gya
    getRotationQuat(): number {
        return this.field_458;
    }

    // 858 obf: bootstrap.brr._bco
    getRGBA(): number {
        return this.materialRgba;
    }

    // 858 obf: bootstrap.brr.fill
    fill(
        arg0: {
            method_356: () => ParticleEmitterTemplate;
            method_357: () => Float32Array | Float64Array | number[];
            method_358: () => ParticleEffectorRaw[];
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
        this.field_454 = arg0;
        this.lifetime = arg1;
        this.field_455 = 0;
        this.field_456 = arg2;
        this.field_457 = arg3;
        this.size = arg4;
        this.field_458 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_454.method_356();
        if (arg7 && var1.method_342() !== BufferHeap.FLOAT32_MIN) {
            this.field_459 = true;
        } else {
            this.field_459 = false;
        }
        this.field_461 = (this.materialRgba >> 24) & 255;
        this.field_462 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_345() !== BufferHeap.FLOAT32_MIN) {
            this.field_460 = true;
        } else {
            this.field_460 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 858 obf: bootstrap.brr._rv
    mainLogic(arg0: number): boolean {
        this.field_455 += arg0;
        if (this.field_455 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_454.method_356();
        this.method_362(arg0, var1);
        this.method_363(arg0);
        this.method_364(arg0);
        this.method_365(arg0, var1);
        this.size += var1.method_347() * arg0;
        vec3.add(this.position, vec3.scale(this.method_140, this.field_456 * arg0, field_2859));
        return true;
    }

    // 858 obf: bootstrap.brr._jbc
    method_362(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_49() !== BufferHeap.FLOAT32_MIN && this.field_455 < arg1.method_50()) {
            this.field_456 += arg1.method_346() * arg0;
        }
        const var1 = arg1.method_332();
        const var2 = arg1.method_333();
        if (var1 !== ParticleConstants.field_415 && var2 !== 0) {
            vec3.subtract(this.position, this.field_454.method_357(), field_2859);
            let var3 = field_2859[0] * field_2859[0] + field_2859[1] * field_2859[1] + field_2859[2] * field_2859[2];
            if (var1 === ParticleConstants.field_416) {
                var3 = Math.sqrt(var3);
            }
            this.field_456 -= this.field_456 * var3 * arg0 * var2;
        }
    }

    // 858 obf: bootstrap.brr._jbd
    method_363(arg0: number): undefined {
        if (this.field_457 === 0) {
            return;
        }
        this.field_458 = (this.field_458 + (this.field_457 / 2048) * arg0) % (2 * Math.PI);
    }

    // 858 obf: bootstrap.brr._jbe
    method_365(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_459) {
            if (this.field_455 > arg1.method_336()) {
                this.field_459 = false;
            } else {
                this.field_461 += arg1.method_342() * arg0;
                this.field_462 += arg1.method_343() * arg0;
                this.b += arg1.method_344() * arg0;
                if (this.field_461 < 0) {
                    this.field_461 = 0;
                } else if (this.field_461 > 255) {
                    this.field_461 = 255;
                }

                if (this.field_462 < 0) {
                    this.field_462 = 0;
                } else if (this.field_462 > 255) {
                    this.field_462 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_461 & 255) << 24) | ((this.field_462 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_460) {
            if (this.field_455 > arg1.method_60()) {
                this.field_460 = false;
            } else {
                this.a += arg1.method_345() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 858 obf: bootstrap.brr._jbf
    method_364(arg0: number): undefined {
        const var1 = this.field_454.method_358();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_75();
            if (var3.method_76() === ParticleConstants.field_418) {
                this.method_140[0] += var4[0] * arg0;
                this.method_140[1] += var4[1] * arg0;
                this.method_140[2] += var4[2] * arg0;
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

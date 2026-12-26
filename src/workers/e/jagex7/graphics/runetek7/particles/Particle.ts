import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 780 obf: e.ehn.b
const field_8013 = new Float32Array(3);

// 780 obf: e.ehn
export class Particle {
    // 780 obf: e.ehn._gv
    readonly myID: number;
    // 780 obf: e.ehn._ovs
    field_7388!: {
        method_5704: () => ParticleEmitterTemplate;
        method_5705: () => Float32Array | number[];
        method_5706: () => ParticleEffectorRaw[];
    };
    // 780 obf: e.ehn.lifetime
    private lifetime: number;
    // 780 obf: e.ehn._ovf
    private field_7389: number;
    // 780 obf: e.ehn.position
    readonly position: Float32Array;
    // 780 obf: e.ehn._eis
    readonly field_6984: Float32Array;
    // 780 obf: e.ehn._ovg
    private field_7390: number;
    // 780 obf: e.ehn.size
    size: number;
    // 780 obf: e.ehn._ovi
    private field_7391: number;
    // 780 obf: e.ehn._ovk
    private field_7392: number;
    // 780 obf: e.ehn._ovm
    private field_7393: boolean;
    // 780 obf: e.ehn._ovn
    private field_7394: boolean;
    // 780 obf: e.ehn._npz
    private field_7395: number;
    // 780 obf: e.ehn._nqa
    private field_7396: number;
    // 780 obf: e.ehn.b
    private b: number;
    // 780 obf: e.ehn.a
    private a: number;
    // 780 obf: e.ehn._bpj
    materialRgba: number;
    // 780 obf: e.ehn._kzx
    readonly field_7397: number;

    // 780 obf: e.ehn.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_7389 = 0;
        this.position = new Float32Array(3);
        this.field_6984 = new Float32Array(3);
        this.field_7390 = 0;
        this.size = 0;
        this.field_7391 = 0;
        this.field_7392 = 0;
        this.field_7393 = false;
        this.field_7394 = false;
        this.field_7395 = 0;
        this.field_7396 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_7397 = 0;
    }

    // 780 obf: e.ehn._bjx
    getID(): number {
        return this.myID;
    }

    // 780 obf: e.ehn._ovo
    method_5707(): unknown {
        return this.field_7388;
    }

    // 780 obf: e.ehn._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 780 obf: e.ehn._ovp
    method_5708(): Float32Array {
        return this.field_6984;
    }

    // 780 obf: e.ehn._ovr
    method_5709(): number {
        return this.field_7390;
    }

    // 780 obf: e.ehn.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: e.ehn._mer
    getRotationQuat(): number {
        return this.field_7392;
    }

    // 780 obf: e.ehn._wq
    getRGBA(): number {
        return this.materialRgba;
    }

    // 780 obf: e.ehn.fill
    fill(
        arg0: {
            method_5704: () => ParticleEmitterTemplate;
            method_5705: () => Float32Array | number[];
            method_5706: () => ParticleEffectorRaw[];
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
        this.field_7388 = arg0;
        this.lifetime = arg1;
        this.field_7389 = 0;
        this.field_7390 = arg2;
        this.field_7391 = arg3;
        this.size = arg4;
        this.field_7392 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_7388.method_5704();
        if (arg7 && var1.method_5307() !== BufferHeap.FLOAT32_MIN) {
            this.field_7393 = true;
        } else {
            this.field_7393 = false;
        }
        this.field_7395 = (this.materialRgba >> 24) & 255;
        this.field_7396 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_5310() !== BufferHeap.FLOAT32_MIN) {
            this.field_7394 = true;
        } else {
            this.field_7394 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 780 obf: e.ehn._bfc
    mainLogic(arg0: number): boolean {
        this.field_7389 += arg0;
        if (this.field_7389 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_7388.method_5704();
        this.method_5710(arg0, var1);
        this.method_5711(arg0);
        this.method_5712(arg0);
        this.method_5713(arg0, var1);
        this.size += var1.method_5312() * arg0;
        vec3.add(this.position, vec3.scale(this.field_6984, this.field_7390 * arg0, field_8013));
        return true;
    }

    // 780 obf: e.ehn._ovt
    method_5710(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_5289() !== BufferHeap.FLOAT32_MIN && this.field_7389 < arg1.method_5290()) {
            this.field_7390 += arg1.method_5311() * arg0;
        }
        const var1 = arg1.method_5291();
        const var2 = arg1.method_5292();
        if (var1 !== ParticleConstants.field_7081 && var2 !== 0) {
            vec3.subtract(this.position, this.field_7388.method_5705(), field_8013);
            let var3 = field_8013[0] * field_8013[0] + field_8013[1] * field_8013[1] + field_8013[2] * field_8013[2];
            if (var1 === ParticleConstants.field_7082) {
                var3 = Math.sqrt(var3);
            }
            this.field_7390 -= this.field_7390 * var3 * arg0 * var2;
        }
    }

    // 780 obf: e.ehn._bsv
    method_5711(arg0: number): undefined {
        if (this.field_7391 === 0) {
            return;
        }
        this.field_7392 = (this.field_7392 + (this.field_7391 / 2048) * arg0) % (2 * Math.PI);
    }

    // 780 obf: e.ehn._ovv
    method_5713(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_7393) {
            if (this.field_7389 > arg1.method_5300()) {
                this.field_7393 = false;
            } else {
                this.field_7395 += arg1.method_5307() * arg0;
                this.field_7396 += arg1.method_5308() * arg0;
                this.b += arg1.method_5309() * arg0;
                if (this.field_7395 < 0) {
                    this.field_7395 = 0;
                } else if (this.field_7395 > 255) {
                    this.field_7395 = 255;
                }

                if (this.field_7396 < 0) {
                    this.field_7396 = 0;
                } else if (this.field_7396 > 255) {
                    this.field_7396 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_7395 & 255) << 24) | ((this.field_7396 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_7394) {
            if (this.field_7389 > arg1.method_5301()) {
                this.field_7394 = false;
            } else {
                this.a += arg1.method_5310() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 780 obf: e.ehn._ovw
    method_5712(arg0: number): undefined {
        const var1 = this.field_7388.method_5706();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_5673();
            if (var3.method_5674() === ParticleConstants.field_7084) {
                this.field_6984[0] += var4[0] * arg0;
                this.field_6984[1] += var4[1] * arg0;
                this.field_6984[2] += var4[2] * arg0;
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

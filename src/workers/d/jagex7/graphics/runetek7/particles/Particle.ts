import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 831 obf: d.ehn.b
const field_8421 = new Float32Array(3);

// 831 obf: d.ehn
export class Particle {
    // 831 obf: d.ehn._he
    readonly myID: number;
    // 831 obf: d.ehn._ovs
    field_7794!: {
        method_5943: () => ParticleEmitterTemplate;
        method_5944: () => Float32Array | number[];
        method_5945: () => ParticleEffectorRaw[];
    };
    // 831 obf: d.ehn.lifetime
    private lifetime: number;
    // 831 obf: d.ehn._ovf
    private field_7795: number;
    // 831 obf: d.ehn.position
    readonly position: Float32Array;
    // 831 obf: d.ehn._eis
    readonly field_7393: Float32Array;
    // 831 obf: d.ehn._ovg
    private field_7796: number;
    // 831 obf: d.ehn.size
    size: number;
    // 831 obf: d.ehn._ovi
    private field_7797: number;
    // 831 obf: d.ehn._ovk
    private field_7798: number;
    // 831 obf: d.ehn._ovm
    private field_7799: boolean;
    // 831 obf: d.ehn._ovn
    private field_7800: boolean;
    // 831 obf: d.ehn._npz
    private field_7801: number;
    // 831 obf: d.ehn._nqa
    private field_7802: number;
    // 831 obf: d.ehn.b
    private b: number;
    // 831 obf: d.ehn.a
    private a: number;
    // 831 obf: d.ehn._bqn
    materialRgba: number;
    // 831 obf: d.ehn._kzx
    readonly field_7803: number;

    // 831 obf: d.ehn.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_7795 = 0;
        this.position = new Float32Array(3);
        this.field_7393 = new Float32Array(3);
        this.field_7796 = 0;
        this.size = 0;
        this.field_7797 = 0;
        this.field_7798 = 0;
        this.field_7799 = false;
        this.field_7800 = false;
        this.field_7801 = 0;
        this.field_7802 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_7803 = 0;
    }

    // 831 obf: d.ehn._bjx
    getID(): number {
        return this.myID;
    }

    // 831 obf: d.ehn._ovo
    method_5946(): unknown {
        return this.field_7794;
    }

    // 831 obf: d.ehn._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 831 obf: d.ehn._ovp
    method_5947(): Float32Array {
        return this.field_7393;
    }

    // 831 obf: d.ehn._ovr
    method_5948(): number {
        return this.field_7796;
    }

    // 831 obf: d.ehn.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: d.ehn._mer
    getRotationQuat(): number {
        return this.field_7798;
    }

    // 831 obf: d.ehn._wq
    getRGBA(): number {
        return this.materialRgba;
    }

    // 831 obf: d.ehn.fill
    fill(
        arg0: {
            method_5943: () => ParticleEmitterTemplate;
            method_5944: () => Float32Array | number[];
            method_5945: () => ParticleEffectorRaw[];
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
        this.field_7794 = arg0;
        this.lifetime = arg1;
        this.field_7795 = 0;
        this.field_7796 = arg2;
        this.field_7797 = arg3;
        this.size = arg4;
        this.field_7798 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_7794.method_5943();
        if (arg7 && var1.method_5549() !== BufferHeap.FLOAT32_MIN) {
            this.field_7799 = true;
        } else {
            this.field_7799 = false;
        }
        this.field_7801 = (this.materialRgba >> 24) & 255;
        this.field_7802 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_5552() !== BufferHeap.FLOAT32_MIN) {
            this.field_7800 = true;
        } else {
            this.field_7800 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 831 obf: d.ehn._bfc
    mainLogic(arg0: number): boolean {
        this.field_7795 += arg0;
        if (this.field_7795 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_7794.method_5943();
        this.method_5949(arg0, var1);
        this.method_5950(arg0);
        this.method_5951(arg0);
        this.method_5952(arg0, var1);
        this.size += var1.method_5554() * arg0;
        vec3.add(this.position, vec3.scale(this.field_7393, this.field_7796 * arg0, field_8421));
        return true;
    }

    // 831 obf: d.ehn._ovt
    method_5949(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_5531() !== BufferHeap.FLOAT32_MIN && this.field_7795 < arg1.method_5532()) {
            this.field_7796 += arg1.method_5553() * arg0;
        }
        const var1 = arg1.method_5533();
        const var2 = arg1.method_5534();
        if (var1 !== ParticleConstants.field_7490 && var2 !== 0) {
            vec3.subtract(this.position, this.field_7794.method_5944(), field_8421);
            let var3 = field_8421[0] * field_8421[0] + field_8421[1] * field_8421[1] + field_8421[2] * field_8421[2];
            if (var1 === ParticleConstants.field_7491) {
                var3 = Math.sqrt(var3);
            }
            this.field_7796 -= this.field_7796 * var3 * arg0 * var2;
        }
    }

    // 831 obf: d.ehn._bsv
    method_5950(arg0: number): undefined {
        if (this.field_7797 === 0) {
            return;
        }
        this.field_7798 = (this.field_7798 + (this.field_7797 / 2048) * arg0) % (2 * Math.PI);
    }

    // 831 obf: d.ehn._ovv
    method_5952(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_7799) {
            if (this.field_7795 > arg1.method_5542()) {
                this.field_7799 = false;
            } else {
                this.field_7801 += arg1.method_5549() * arg0;
                this.field_7802 += arg1.method_5550() * arg0;
                this.b += arg1.method_5551() * arg0;
                if (this.field_7801 < 0) {
                    this.field_7801 = 0;
                } else if (this.field_7801 > 255) {
                    this.field_7801 = 255;
                }

                if (this.field_7802 < 0) {
                    this.field_7802 = 0;
                } else if (this.field_7802 > 255) {
                    this.field_7802 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_7801 & 255) << 24) | ((this.field_7802 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_7800) {
            if (this.field_7795 > arg1.method_5543()) {
                this.field_7800 = false;
            } else {
                this.a += arg1.method_5552() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 831 obf: d.ehn._ovw
    method_5951(arg0: number): undefined {
        const var1 = this.field_7794.method_5945();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_5911();
            if (var3.method_5912() === ParticleConstants.field_7493) {
                this.field_7393[0] += var4[0] * arg0;
                this.field_7393[1] += var4[1] * arg0;
                this.field_7393[2] += var4[2] * arg0;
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

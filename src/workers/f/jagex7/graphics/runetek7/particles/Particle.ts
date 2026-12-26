import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 858 obf: f.ehn.b
const field_6633 = new Float32Array(3);

// 858 obf: f.ehn
export class Particle {
    // 858 obf: f.ehn._hw
    readonly myID: number;
    // 858 obf: f.ehn._ovs
    field_6006!: {
        method_4767: () => ParticleEmitterTemplate;
        method_4768: () => Float32Array | number[];
        method_4769: () => ParticleEffectorRaw[];
    };
    // 858 obf: f.ehn.lifetime
    private lifetime: number;
    // 858 obf: f.ehn._ovf
    private field_6007: number;
    // 858 obf: f.ehn.position
    readonly position: Float32Array;
    // 858 obf: f.ehn._eis
    readonly field_5597: Float32Array;
    // 858 obf: f.ehn._ovg
    private field_6008: number;
    // 858 obf: f.ehn.size
    size: number;
    // 858 obf: f.ehn._ovi
    private field_6009: number;
    // 858 obf: f.ehn._ovk
    private field_6010: number;
    // 858 obf: f.ehn._ovm
    private field_6011: boolean;
    // 858 obf: f.ehn._ovn
    private field_6012: boolean;
    // 858 obf: f.ehn._npz
    private field_6013: number;
    // 858 obf: f.ehn._nqa
    private field_6014: number;
    // 858 obf: f.ehn.b
    private b: number;
    // 858 obf: f.ehn.a
    private a: number;
    // 858 obf: f.ehn._wu
    materialRgba: number;
    // 858 obf: f.ehn._kzx
    readonly field_6015: number;

    // 858 obf: f.ehn.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_6007 = 0;
        this.position = new Float32Array(3);
        this.field_5597 = new Float32Array(3);
        this.field_6008 = 0;
        this.size = 0;
        this.field_6009 = 0;
        this.field_6010 = 0;
        this.field_6011 = false;
        this.field_6012 = false;
        this.field_6013 = 0;
        this.field_6014 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_6015 = 0;
    }

    // 858 obf: f.ehn._bjx
    getID(): number {
        return this.myID;
    }

    // 858 obf: f.ehn._ovo
    method_4770(): unknown {
        return this.field_6006;
    }

    // 858 obf: f.ehn._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 858 obf: f.ehn._ovp
    method_4771(): Float32Array {
        return this.field_5597;
    }

    // 858 obf: f.ehn._ovr
    method_4772(): number {
        return this.field_6008;
    }

    // 858 obf: f.ehn.getSize
    getSize(): number {
        return this.size;
    }

    // 858 obf: f.ehn._mer
    getRotationQuat(): number {
        return this.field_6010;
    }

    // 858 obf: f.ehn._wq
    getRGBA(): number {
        return this.materialRgba;
    }

    // 858 obf: f.ehn.fill
    fill(
        arg0: {
            method_4767: () => ParticleEmitterTemplate;
            method_4768: () => Float32Array | number[];
            method_4769: () => ParticleEffectorRaw[];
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
        this.field_6006 = arg0;
        this.lifetime = arg1;
        this.field_6007 = 0;
        this.field_6008 = arg2;
        this.field_6009 = arg3;
        this.size = arg4;
        this.field_6010 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_6006.method_4767();
        if (arg7 && var1.method_4367() !== BufferHeap.FLOAT32_MIN) {
            this.field_6011 = true;
        } else {
            this.field_6011 = false;
        }
        this.field_6013 = (this.materialRgba >> 24) & 255;
        this.field_6014 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_4370() !== BufferHeap.FLOAT32_MIN) {
            this.field_6012 = true;
        } else {
            this.field_6012 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 858 obf: f.ehn._bfc
    mainLogic(arg0: number): boolean {
        this.field_6007 += arg0;
        if (this.field_6007 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_6006.method_4767();
        this.method_4773(arg0, var1);
        this.method_4774(arg0);
        this.method_4775(arg0);
        this.method_4776(arg0, var1);
        this.size += var1.method_4372() * arg0;
        vec3.add(this.position, vec3.scale(this.field_5597, this.field_6008 * arg0, field_6633));
        return true;
    }

    // 858 obf: f.ehn._ovt
    method_4773(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_4349() !== BufferHeap.FLOAT32_MIN && this.field_6007 < arg1.method_4350()) {
            this.field_6008 += arg1.method_4371() * arg0;
        }
        const var1 = arg1.method_4351();
        const var2 = arg1.method_4352();
        if (var1 !== ParticleConstants.field_5697 && var2 !== 0) {
            vec3.subtract(this.position, this.field_6006.method_4768(), field_6633);
            let var3 = field_6633[0] * field_6633[0] + field_6633[1] * field_6633[1] + field_6633[2] * field_6633[2];
            if (var1 === ParticleConstants.field_5698) {
                var3 = Math.sqrt(var3);
            }
            this.field_6008 -= this.field_6008 * var3 * arg0 * var2;
        }
    }

    // 858 obf: f.ehn._bsv
    method_4774(arg0: number): undefined {
        if (this.field_6009 === 0) {
            return;
        }
        this.field_6010 = (this.field_6010 + (this.field_6009 / 2048) * arg0) % (2 * Math.PI);
    }

    // 858 obf: f.ehn._ovv
    method_4776(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_6011) {
            if (this.field_6007 > arg1.method_4360()) {
                this.field_6011 = false;
            } else {
                this.field_6013 += arg1.method_4367() * arg0;
                this.field_6014 += arg1.method_4368() * arg0;
                this.b += arg1.method_4369() * arg0;
                if (this.field_6013 < 0) {
                    this.field_6013 = 0;
                } else if (this.field_6013 > 255) {
                    this.field_6013 = 255;
                }

                if (this.field_6014 < 0) {
                    this.field_6014 = 0;
                } else if (this.field_6014 > 255) {
                    this.field_6014 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_6013 & 255) << 24) | ((this.field_6014 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_6012) {
            if (this.field_6007 > arg1.method_4361()) {
                this.field_6012 = false;
            } else {
                this.a += arg1.method_4370() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 858 obf: f.ehn._ovw
    method_4775(arg0: number): undefined {
        const var1 = this.field_6006.method_4769();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_4735();
            if (var3.method_4736() === ParticleConstants.field_5700) {
                this.field_5597[0] += var4[0] * arg0;
                this.field_5597[1] += var4[1] * arg0;
                this.field_5597[2] += var4[2] * arg0;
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

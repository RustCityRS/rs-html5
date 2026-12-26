import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 855 obf: f.ehn.b
const field_8349 = new Float32Array(3);

// 855 obf: f.ehn
export class Particle {
    // 855 obf: f.ehn._he
    readonly myID: number;
    // 855 obf: f.ehn._ovs
    field_7722!: {
        method_5958: () => ParticleEmitterTemplate;
        method_5959: () => Float32Array | number[];
        method_5960: () => ParticleEffectorRaw[];
    };
    // 855 obf: f.ehn.lifetime
    private lifetime: number;
    // 855 obf: f.ehn._ovf
    private field_7723: number;
    // 855 obf: f.ehn.position
    readonly position: Float32Array;
    // 855 obf: f.ehn._eis
    readonly field_7316: Float32Array;
    // 855 obf: f.ehn._ovg
    private field_7724: number;
    // 855 obf: f.ehn.size
    size: number;
    // 855 obf: f.ehn._ovi
    private field_7725: number;
    // 855 obf: f.ehn._ovk
    private field_7726: number;
    // 855 obf: f.ehn._ovm
    private field_7727: boolean;
    // 855 obf: f.ehn._ovn
    private field_7728: boolean;
    // 855 obf: f.ehn._npz
    private field_7729: number;
    // 855 obf: f.ehn._nqa
    private field_7730: number;
    // 855 obf: f.ehn.b
    private b: number;
    // 855 obf: f.ehn.a
    private a: number;
    // 855 obf: f.ehn._bpn
    materialRgba: number;
    // 855 obf: f.ehn._kzx
    readonly field_7731: number;

    // 855 obf: f.ehn.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_7723 = 0;
        this.position = new Float32Array(3);
        this.field_7316 = new Float32Array(3);
        this.field_7724 = 0;
        this.size = 0;
        this.field_7725 = 0;
        this.field_7726 = 0;
        this.field_7727 = false;
        this.field_7728 = false;
        this.field_7729 = 0;
        this.field_7730 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_7731 = 0;
    }

    // 855 obf: f.ehn._bjx
    getID(): number {
        return this.myID;
    }

    // 855 obf: f.ehn._ovo
    method_5961(): unknown {
        return this.field_7722;
    }

    // 855 obf: f.ehn._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 855 obf: f.ehn._ovp
    method_5962(): Float32Array {
        return this.field_7316;
    }

    // 855 obf: f.ehn._ovr
    method_5963(): number {
        return this.field_7724;
    }

    // 855 obf: f.ehn.getSize
    getSize(): number {
        return this.size;
    }

    // 855 obf: f.ehn._mer
    getRotationQuat(): number {
        return this.field_7726;
    }

    // 855 obf: f.ehn._wq
    getRGBA(): number {
        return this.materialRgba;
    }

    // 855 obf: f.ehn.fill
    fill(
        arg0: {
            method_5958: () => ParticleEmitterTemplate;
            method_5959: () => Float32Array | number[];
            method_5960: () => ParticleEffectorRaw[];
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
        this.field_7722 = arg0;
        this.lifetime = arg1;
        this.field_7723 = 0;
        this.field_7724 = arg2;
        this.field_7725 = arg3;
        this.size = arg4;
        this.field_7726 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_7722.method_5958();
        if (arg7 && var1.method_5567() !== BufferHeap.FLOAT32_MIN) {
            this.field_7727 = true;
        } else {
            this.field_7727 = false;
        }
        this.field_7729 = (this.materialRgba >> 24) & 255;
        this.field_7730 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_5570() !== BufferHeap.FLOAT32_MIN) {
            this.field_7728 = true;
        } else {
            this.field_7728 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 855 obf: f.ehn._bfc
    mainLogic(arg0: number): boolean {
        this.field_7723 += arg0;
        if (this.field_7723 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_7722.method_5958();
        this.method_5964(arg0, var1);
        this.method_5965(arg0);
        this.method_5966(arg0);
        this.method_5967(arg0, var1);
        this.size += var1.method_5572() * arg0;
        vec3.add(this.position, vec3.scale(this.field_7316, this.field_7724 * arg0, field_8349));
        return true;
    }

    // 855 obf: f.ehn._ovt
    method_5964(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_5549() !== BufferHeap.FLOAT32_MIN && this.field_7723 < arg1.method_5550()) {
            this.field_7724 += arg1.method_5571() * arg0;
        }
        const var1 = arg1.method_5551();
        const var2 = arg1.method_5552();
        if (var1 !== ParticleConstants.field_7415 && var2 !== 0) {
            vec3.subtract(this.position, this.field_7722.method_5959(), field_8349);
            let var3 = field_8349[0] * field_8349[0] + field_8349[1] * field_8349[1] + field_8349[2] * field_8349[2];
            if (var1 === ParticleConstants.field_7416) {
                var3 = Math.sqrt(var3);
            }
            this.field_7724 -= this.field_7724 * var3 * arg0 * var2;
        }
    }

    // 855 obf: f.ehn._bsv
    method_5965(arg0: number): undefined {
        if (this.field_7725 === 0) {
            return;
        }
        this.field_7726 = (this.field_7726 + (this.field_7725 / 2048) * arg0) % (2 * Math.PI);
    }

    // 855 obf: f.ehn._ovv
    method_5967(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_7727) {
            if (this.field_7723 > arg1.method_5560()) {
                this.field_7727 = false;
            } else {
                this.field_7729 += arg1.method_5567() * arg0;
                this.field_7730 += arg1.method_5568() * arg0;
                this.b += arg1.method_5569() * arg0;
                if (this.field_7729 < 0) {
                    this.field_7729 = 0;
                } else if (this.field_7729 > 255) {
                    this.field_7729 = 255;
                }

                if (this.field_7730 < 0) {
                    this.field_7730 = 0;
                } else if (this.field_7730 > 255) {
                    this.field_7730 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_7729 & 255) << 24) | ((this.field_7730 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_7728) {
            if (this.field_7723 > arg1.method_5561()) {
                this.field_7728 = false;
            } else {
                this.a += arg1.method_5570() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 855 obf: f.ehn._ovw
    method_5966(arg0: number): undefined {
        const var1 = this.field_7722.method_5960();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_5928();
            if (var3.method_5929() === ParticleConstants.field_7418) {
                this.field_7316[0] += var4[0] * arg0;
                this.field_7316[1] += var4[1] * arg0;
                this.field_7316[2] += var4[2] * arg0;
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

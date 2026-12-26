import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 854 obf: f.ehn.b
const field_8357 = new Float32Array(3);

// 854 obf: f.ehn
export class Particle {
    // 854 obf: f.ehn._hh
    readonly myID: number;
    // 854 obf: f.ehn._ovs
    field_7730!: {
        method_5950: () => ParticleEmitterTemplate;
        method_5951: () => Float32Array | number[];
        method_5952: () => ParticleEffectorRaw[];
    };
    // 854 obf: f.ehn.lifetime
    private lifetime: number;
    // 854 obf: f.ehn._ovf
    private field_7731: number;
    // 854 obf: f.ehn.position
    readonly position: Float32Array;
    // 854 obf: f.ehn._eis
    readonly field_7325: Float32Array;
    // 854 obf: f.ehn._ovg
    private field_7732: number;
    // 854 obf: f.ehn.size
    size: number;
    // 854 obf: f.ehn._ovi
    private field_7733: number;
    // 854 obf: f.ehn._ovk
    private field_7734: number;
    // 854 obf: f.ehn._ovm
    private field_7735: boolean;
    // 854 obf: f.ehn._ovn
    private field_7736: boolean;
    // 854 obf: f.ehn._npz
    private field_7737: number;
    // 854 obf: f.ehn._nqa
    private field_7738: number;
    // 854 obf: f.ehn.b
    private b: number;
    // 854 obf: f.ehn.a
    private a: number;
    // 854 obf: f.ehn._bpt
    materialRgba: number;
    // 854 obf: f.ehn._kzx
    readonly field_7739: number;

    // 854 obf: f.ehn.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_7731 = 0;
        this.position = new Float32Array(3);
        this.field_7325 = new Float32Array(3);
        this.field_7732 = 0;
        this.size = 0;
        this.field_7733 = 0;
        this.field_7734 = 0;
        this.field_7735 = false;
        this.field_7736 = false;
        this.field_7737 = 0;
        this.field_7738 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_7739 = 0;
    }

    // 854 obf: f.ehn._bjx
    getID(): number {
        return this.myID;
    }

    // 854 obf: f.ehn._ovo
    method_5953(): unknown {
        return this.field_7730;
    }

    // 854 obf: f.ehn._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 854 obf: f.ehn._ovp
    method_5954(): Float32Array {
        return this.field_7325;
    }

    // 854 obf: f.ehn._ovr
    method_5955(): number {
        return this.field_7732;
    }

    // 854 obf: f.ehn.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: f.ehn._mer
    getRotationQuat(): number {
        return this.field_7734;
    }

    // 854 obf: f.ehn._wq
    getRGBA(): number {
        return this.materialRgba;
    }

    // 854 obf: f.ehn.fill
    fill(
        arg0: {
            method_5950: () => ParticleEmitterTemplate;
            method_5951: () => Float32Array | number[];
            method_5952: () => ParticleEffectorRaw[];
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
        this.field_7730 = arg0;
        this.lifetime = arg1;
        this.field_7731 = 0;
        this.field_7732 = arg2;
        this.field_7733 = arg3;
        this.size = arg4;
        this.field_7734 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_7730.method_5950();
        if (arg7 && var1.method_5559() !== BufferHeap.FLOAT32_MIN) {
            this.field_7735 = true;
        } else {
            this.field_7735 = false;
        }
        this.field_7737 = (this.materialRgba >> 24) & 255;
        this.field_7738 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_5562() !== BufferHeap.FLOAT32_MIN) {
            this.field_7736 = true;
        } else {
            this.field_7736 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 854 obf: f.ehn._bfc
    mainLogic(arg0: number): boolean {
        this.field_7731 += arg0;
        if (this.field_7731 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_7730.method_5950();
        this.method_5956(arg0, var1);
        this.method_5957(arg0);
        this.method_5958(arg0);
        this.method_5959(arg0, var1);
        this.size += var1.method_5564() * arg0;
        vec3.add(this.position, vec3.scale(this.field_7325, this.field_7732 * arg0, field_8357));
        return true;
    }

    // 854 obf: f.ehn._ovt
    method_5956(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_5541() !== BufferHeap.FLOAT32_MIN && this.field_7731 < arg1.method_5542()) {
            this.field_7732 += arg1.method_5563() * arg0;
        }
        const var1 = arg1.method_5543();
        const var2 = arg1.method_5544();
        if (var1 !== ParticleConstants.field_7424 && var2 !== 0) {
            vec3.subtract(this.position, this.field_7730.method_5951(), field_8357);
            let var3 = field_8357[0] * field_8357[0] + field_8357[1] * field_8357[1] + field_8357[2] * field_8357[2];
            if (var1 === ParticleConstants.field_7425) {
                var3 = Math.sqrt(var3);
            }
            this.field_7732 -= this.field_7732 * var3 * arg0 * var2;
        }
    }

    // 854 obf: f.ehn._bsv
    method_5957(arg0: number): undefined {
        if (this.field_7733 === 0) {
            return;
        }
        this.field_7734 = (this.field_7734 + (this.field_7733 / 2048) * arg0) % (2 * Math.PI);
    }

    // 854 obf: f.ehn._ovv
    method_5959(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_7735) {
            if (this.field_7731 > arg1.method_5552()) {
                this.field_7735 = false;
            } else {
                this.field_7737 += arg1.method_5559() * arg0;
                this.field_7738 += arg1.method_5560() * arg0;
                this.b += arg1.method_5561() * arg0;
                if (this.field_7737 < 0) {
                    this.field_7737 = 0;
                } else if (this.field_7737 > 255) {
                    this.field_7737 = 255;
                }

                if (this.field_7738 < 0) {
                    this.field_7738 = 0;
                } else if (this.field_7738 > 255) {
                    this.field_7738 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_7737 & 255) << 24) | ((this.field_7738 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_7736) {
            if (this.field_7731 > arg1.method_5553()) {
                this.field_7736 = false;
            } else {
                this.a += arg1.method_5562() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 854 obf: f.ehn._ovw
    method_5958(arg0: number): undefined {
        const var1 = this.field_7730.method_5952();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_5922();
            if (var3.method_5923() === ParticleConstants.field_7427) {
                this.field_7325[0] += var4[0] * arg0;
                this.field_7325[1] += var4[1] * arg0;
                this.field_7325[2] += var4[2] * arg0;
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

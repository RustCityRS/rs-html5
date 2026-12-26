import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 783 obf: e.ehn.b
const field_8041 = new Float32Array(3);

// 783 obf: e.ehn
export class Particle {
    // 783 obf: e.ehn._ha
    readonly myID: number;
    // 783 obf: e.ehn._ovs
    field_7418!: {
        method_5733: () => ParticleEmitterTemplate;
        method_5734: () => Float32Array | number[];
        method_5735: () => ParticleEffectorRaw[];
    };
    // 783 obf: e.ehn.lifetime
    private lifetime: number;
    // 783 obf: e.ehn._ovf
    private field_7419: number;
    // 783 obf: e.ehn.position
    readonly position: Float32Array;
    // 783 obf: e.ehn._eis
    readonly field_7011: Float32Array;
    // 783 obf: e.ehn._ovg
    private field_7420: number;
    // 783 obf: e.ehn.size
    size: number;
    // 783 obf: e.ehn._ovi
    private field_7421: number;
    // 783 obf: e.ehn._ovk
    private field_7422: number;
    // 783 obf: e.ehn._ovm
    private field_7423: boolean;
    // 783 obf: e.ehn._ovn
    private field_7424: boolean;
    // 783 obf: e.ehn._npz
    private field_7425: number;
    // 783 obf: e.ehn._nqa
    private field_7426: number;
    // 783 obf: e.ehn.b
    private b: number;
    // 783 obf: e.ehn.a
    private a: number;
    // 783 obf: e.ehn._bpf
    materialRgba: number;
    // 783 obf: e.ehn._kzx
    readonly field_7427: number;

    // 783 obf: e.ehn.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_7419 = 0;
        this.position = new Float32Array(3);
        this.field_7011 = new Float32Array(3);
        this.field_7420 = 0;
        this.size = 0;
        this.field_7421 = 0;
        this.field_7422 = 0;
        this.field_7423 = false;
        this.field_7424 = false;
        this.field_7425 = 0;
        this.field_7426 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_7427 = 0;
    }

    // 783 obf: e.ehn._bjx
    getID(): number {
        return this.myID;
    }

    // 783 obf: e.ehn._ovo
    method_5736(): unknown {
        return this.field_7418;
    }

    // 783 obf: e.ehn._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 783 obf: e.ehn._ovp
    method_5737(): Float32Array {
        return this.field_7011;
    }

    // 783 obf: e.ehn._ovr
    method_5738(): number {
        return this.field_7420;
    }

    // 783 obf: e.ehn.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: e.ehn._mer
    getRotationQuat(): number {
        return this.field_7422;
    }

    // 783 obf: e.ehn._wq
    getRGBA(): number {
        return this.materialRgba;
    }

    // 783 obf: e.ehn.fill
    fill(
        arg0: {
            method_5733: () => ParticleEmitterTemplate;
            method_5734: () => Float32Array | number[];
            method_5735: () => ParticleEffectorRaw[];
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
        this.field_7418 = arg0;
        this.lifetime = arg1;
        this.field_7419 = 0;
        this.field_7420 = arg2;
        this.field_7421 = arg3;
        this.size = arg4;
        this.field_7422 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_7418.method_5733();
        if (arg7 && var1.method_5337() !== BufferHeap.FLOAT32_MIN) {
            this.field_7423 = true;
        } else {
            this.field_7423 = false;
        }
        this.field_7425 = (this.materialRgba >> 24) & 255;
        this.field_7426 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_5340() !== BufferHeap.FLOAT32_MIN) {
            this.field_7424 = true;
        } else {
            this.field_7424 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 783 obf: e.ehn._bfc
    mainLogic(arg0: number): boolean {
        this.field_7419 += arg0;
        if (this.field_7419 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_7418.method_5733();
        this.method_5739(arg0, var1);
        this.method_5740(arg0);
        this.method_5741(arg0);
        this.method_5742(arg0, var1);
        this.size += var1.method_5342() * arg0;
        vec3.add(this.position, vec3.scale(this.field_7011, this.field_7420 * arg0, field_8041));
        return true;
    }

    // 783 obf: e.ehn._ovt
    method_5739(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_5319() !== BufferHeap.FLOAT32_MIN && this.field_7419 < arg1.method_5320()) {
            this.field_7420 += arg1.method_5341() * arg0;
        }
        const var1 = arg1.method_5321();
        const var2 = arg1.method_5322();
        if (var1 !== ParticleConstants.field_7110 && var2 !== 0) {
            vec3.subtract(this.position, this.field_7418.method_5734(), field_8041);
            let var3 = field_8041[0] * field_8041[0] + field_8041[1] * field_8041[1] + field_8041[2] * field_8041[2];
            if (var1 === ParticleConstants.field_7111) {
                var3 = Math.sqrt(var3);
            }
            this.field_7420 -= this.field_7420 * var3 * arg0 * var2;
        }
    }

    // 783 obf: e.ehn._bsv
    method_5740(arg0: number): undefined {
        if (this.field_7421 === 0) {
            return;
        }
        this.field_7422 = (this.field_7422 + (this.field_7421 / 2048) * arg0) % (2 * Math.PI);
    }

    // 783 obf: e.ehn._ovv
    method_5742(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_7423) {
            if (this.field_7419 > arg1.method_5330()) {
                this.field_7423 = false;
            } else {
                this.field_7425 += arg1.method_5337() * arg0;
                this.field_7426 += arg1.method_5338() * arg0;
                this.b += arg1.method_5339() * arg0;
                if (this.field_7425 < 0) {
                    this.field_7425 = 0;
                } else if (this.field_7425 > 255) {
                    this.field_7425 = 255;
                }

                if (this.field_7426 < 0) {
                    this.field_7426 = 0;
                } else if (this.field_7426 > 255) {
                    this.field_7426 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_7425 & 255) << 24) | ((this.field_7426 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_7424) {
            if (this.field_7419 > arg1.method_5331()) {
                this.field_7424 = false;
            } else {
                this.a += arg1.method_5340() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 783 obf: e.ehn._ovw
    method_5741(arg0: number): undefined {
        const var1 = this.field_7418.method_5735();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_5701();
            if (var3.method_5702() === ParticleConstants.field_7113) {
                this.field_7011[0] += var4[0] * arg0;
                this.field_7011[1] += var4[1] * arg0;
                this.field_7011[2] += var4[2] * arg0;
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

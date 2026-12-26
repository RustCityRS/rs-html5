import type { class_69 } from '../../../unidentified/class_69';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.ty.b
const field_4741 = new Float32Array(3);

// 854 obf: bootstrap.ty
export class Particle {
    // 854 obf: bootstrap.ty._hh
    readonly myID: number;
    // 854 obf: bootstrap.ty._jaz
    field_863!: {
        method_824: () => ParticleEmitterTemplate;
        method_825: () => Float32Array<ArrayBufferLike>;
        method_826: () => class_69[];
    };
    // 854 obf: bootstrap.ty.lifetime
    lifetime: number;
    // 854 obf: bootstrap.ty._jal
    private field_864: number;
    // 854 obf: bootstrap.ty.position
    readonly position: Float32Array;
    // 854 obf: bootstrap.ty._jam
    readonly method_29: Float32Array;
    // 854 obf: bootstrap.ty._cba
    field_865: number;
    // 854 obf: bootstrap.ty.size
    size: number;
    // 854 obf: bootstrap.ty._jan
    private field_866: number;
    // 854 obf: bootstrap.ty._jao
    field_867: number;
    // 854 obf: bootstrap.ty._jaq
    private field_868: boolean;
    // 854 obf: bootstrap.ty._jas
    private field_869: boolean;
    // 854 obf: bootstrap.ty._ify
    field_870: number;
    // 854 obf: bootstrap.ty._ifz
    field_871: number;
    // 854 obf: bootstrap.ty.b
    b: number;
    // 854 obf: bootstrap.ty.a
    a: number;
    // 854 obf: bootstrap.ty._bpt
    materialRgba: number;
    // 854 obf: bootstrap.ty._jat
    field_872: number;

    // 854 obf: bootstrap.ty.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_864 = 0;
        this.position = new Float32Array(3);
        this.method_29 = new Float32Array(3);
        this.field_865 = 0;
        this.size = 0;
        this.field_866 = 0;
        this.field_867 = 0;
        this.field_868 = false;
        this.field_869 = false;
        this.field_870 = 0;
        this.field_871 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_872 = 0;
    }

    // 854 obf: bootstrap.ty._bfe
    getID(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.ty._jav
    method_827(): unknown {
        return this.field_863;
    }

    // 854 obf: bootstrap.ty._bdg
    method_828(): Float32Array {
        return this.position;
    }

    // 854 obf: bootstrap.ty._jax
    method_829(): Float32Array {
        return this.method_29;
    }

    // 854 obf: bootstrap.ty._jay
    method_830(): number {
        return this.field_865;
    }

    // 854 obf: bootstrap.ty.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: bootstrap.ty._gyy
    method_831(): number {
        return this.field_867;
    }

    // 854 obf: bootstrap.ty._bcl
    getRGBA(): number {
        return this.materialRgba;
    }

    // 854 obf: bootstrap.ty.fill
    fill(
        arg0: { method_824: () => ParticleEmitterTemplate; method_825: () => Float32Array<ArrayBufferLike>; method_826: () => class_69[] },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_863 = arg0;
        this.lifetime = arg1;
        this.field_864 = 0;
        this.field_865 = arg2;
        this.field_866 = arg3;
        this.size = arg4;
        this.field_867 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_863.method_824();
        if (arg7 && var1.method_818() !== BufferHeap.field_8) {
            this.field_868 = true;
        } else {
            this.field_868 = false;
        }
        this.field_870 = (this.materialRgba >> 24) & 255;
        this.field_871 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_821() !== BufferHeap.field_8) {
            this.field_869 = true;
        } else {
            this.field_869 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 854 obf: bootstrap.ty._rz
    method_291(arg0: number): boolean {
        this.field_864 += arg0;
        if (this.field_864 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_863.method_824();
        this.method_832(arg0, var1);
        this.method_833(arg0);
        this.method_834(arg0);
        this.method_835(arg0, var1);
        this.size += var1.method_823() * arg0;
        (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: number[]) => unknown[]) & typeof vec3.add)(
            this.position,
            (vec3.scale as ((arg0: Float32Array<ArrayBufferLike>, arg1: number, arg2: typeof field_4741) => number[]) & typeof vec3.scale)(
                this.method_29,
                this.field_865 * arg0,
                field_4741
            )
        );
        return true;
    }

    // 854 obf: bootstrap.ty._jba
    method_832(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_476() !== BufferHeap.field_8 && this.field_864 < arg1.method_477()) {
            this.field_865 += arg1.method_822() * arg0;
        }
        const var1 = arg1.method_806();
        const var2 = arg1.method_807();
        if (var1 !== ParticleConstants.field_825 && var2 !== 0) {
            (
                vec3.method_23 as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown, arg2: typeof field_4741) => number[]) &
                    typeof vec3.method_23
            )(this.position, this.field_863.method_825(), field_4741);
            let var3 = field_4741[0] * field_4741[0] + field_4741[1] * field_4741[1] + field_4741[2] * field_4741[2];
            if (var1 === ParticleConstants.field_826) {
                var3 = Math.sqrt(var3);
            }
            this.field_865 -= this.field_865 * var3 * arg0 * var2;
        }
    }

    // 854 obf: bootstrap.ty._jbc
    method_833(arg0: number): undefined {
        if (this.field_866 === 0) {
            return;
        }
        this.field_867 = (this.field_867 + (this.field_866 / 2048) * arg0) % (2 * Math.PI);
    }

    // 854 obf: bootstrap.ty._jbe
    method_835(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_868) {
            if (this.field_864 > arg1.method_812()) {
                this.field_868 = false;
            } else {
                this.field_870 += arg1.method_818() * arg0;
                this.field_871 += arg1.method_819() * arg0;
                this.b += arg1.method_820() * arg0;
                if (this.field_870 < 0) {
                    this.field_870 = 0;
                } else if (this.field_870 > 255) {
                    this.field_870 = 255;
                }

                if (this.field_871 < 0) {
                    this.field_871 = 0;
                } else if (this.field_871 > 255) {
                    this.field_871 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_870 & 255) << 24) | ((this.field_871 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_869) {
            if (this.field_864 > arg1.method_487()) {
                this.field_869 = false;
            } else {
                this.a += arg1.method_821() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 854 obf: bootstrap.ty._jbg
    method_834(arg0: number): undefined {
        const var1 = this.field_863.method_826();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_796();
            if (var3.method_797() === ParticleConstants.field_828) {
                this.method_29[0] += var4[0] * arg0;
                this.method_29[1] += var4[1] * arg0;
                this.method_29[2] += var4[2] * arg0;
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

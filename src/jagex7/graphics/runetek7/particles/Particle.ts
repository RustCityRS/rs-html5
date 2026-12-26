import type { class_60 } from '../../../unidentified/class_60';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.sj.b
const field_4804 = new Float32Array(3);

// 855 obf: bootstrap.sj
export class Particle {
    // 855 obf: bootstrap.sj._he
    readonly myID: number;
    // 855 obf: bootstrap.sj._jaz
    field_948!: {
        method_852: () => ParticleEmitterTemplate;
        method_853: () => Float32Array<ArrayBufferLike>;
        method_854: () => class_60[];
    };
    // 855 obf: bootstrap.sj.lifetime
    lifetime: number;
    // 855 obf: bootstrap.sj._jam
    private field_949: number;
    // 855 obf: bootstrap.sj.position
    readonly position: Float32Array;
    // 855 obf: bootstrap.sj._jan
    readonly method_331: Float32Array;
    // 855 obf: bootstrap.sj._cao
    field_950: number;
    // 855 obf: bootstrap.sj.size
    size: number;
    // 855 obf: bootstrap.sj._jao
    private field_951: number;
    // 855 obf: bootstrap.sj._jap
    field_952: number;
    // 855 obf: bootstrap.sj._jaq
    private field_953: boolean;
    // 855 obf: bootstrap.sj._jar
    private field_954: boolean;
    // 855 obf: bootstrap.sj._igi
    field_955: number;
    // 855 obf: bootstrap.sj._igk
    field_956: number;
    // 855 obf: bootstrap.sj.b
    b: number;
    // 855 obf: bootstrap.sj.a
    a: number;
    // 855 obf: bootstrap.sj._bpn
    materialRgba: number;
    // 855 obf: bootstrap.sj._jat
    field_957: number;

    // 855 obf: bootstrap.sj.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_949 = 0;
        this.position = new Float32Array(3);
        this.method_331 = new Float32Array(3);
        this.field_950 = 0;
        this.size = 0;
        this.field_951 = 0;
        this.field_952 = 0;
        this.field_953 = false;
        this.field_954 = false;
        this.field_955 = 0;
        this.field_956 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_957 = 0;
    }

    // 855 obf: bootstrap.sj._bfd
    getID(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.sj._jau
    method_855(): unknown {
        return this.field_948;
    }

    // 855 obf: bootstrap.sj._bda
    method_229(): Float32Array {
        return this.position;
    }

    // 855 obf: bootstrap.sj._jaw
    method_856(): Float32Array {
        return this.method_331;
    }

    // 855 obf: bootstrap.sj._jax
    method_857(): number {
        return this.field_950;
    }

    // 855 obf: bootstrap.sj.getSize
    getSize(): number {
        return this.size;
    }

    // 855 obf: bootstrap.sj._gzh
    method_858(): number {
        return this.field_952;
    }

    // 855 obf: bootstrap.sj._bch
    getRGBA(): number {
        return this.materialRgba;
    }

    // 855 obf: bootstrap.sj.fill
    fill(
        arg0: { method_852: () => ParticleEmitterTemplate; method_853: () => Float32Array<ArrayBufferLike>; method_854: () => class_60[] },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_948 = arg0;
        this.lifetime = arg1;
        this.field_949 = 0;
        this.field_950 = arg2;
        this.field_951 = arg3;
        this.size = arg4;
        this.field_952 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_948.method_852();
        if (arg7 && var1.method_859() !== BufferHeap.field_8) {
            this.field_953 = true;
        } else {
            this.field_953 = false;
        }
        this.field_955 = (this.materialRgba >> 24) & 255;
        this.field_956 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_860() !== BufferHeap.field_8) {
            this.field_954 = true;
        } else {
            this.field_954 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 855 obf: bootstrap.sj._rw
    method_124(arg0: number): boolean {
        this.field_949 += arg0;
        if (this.field_949 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_948.method_852();
        this.method_861(arg0, var1);
        this.method_862(arg0);
        this.method_863(arg0);
        this.method_864(arg0, var1);
        this.size += var1.method_865() * arg0;
        (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: number[]) => unknown[]) & typeof vec3.add)(
            this.position,
            (vec3.scale as ((arg0: Float32Array<ArrayBufferLike>, arg1: number, arg2: typeof field_4804) => number[]) & typeof vec3.scale)(
                this.method_331,
                this.field_950 * arg0,
                field_4804
            )
        );
        return true;
    }

    // 855 obf: bootstrap.sj._jbb
    method_861(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_819() !== BufferHeap.field_8 && this.field_949 < arg1.method_820()) {
            this.field_950 += arg1.method_866() * arg0;
        }
        const var1 = arg1.method_867();
        const var2 = arg1.method_868();
        if (var1 !== ParticleConstants.field_753 && var2 !== 0) {
            (
                vec3.method_325 as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown, arg2: typeof field_4804) => number[]) &
                    typeof vec3.method_325
            )(this.position, this.field_948.method_853(), field_4804);
            let var3 = field_4804[0] * field_4804[0] + field_4804[1] * field_4804[1] + field_4804[2] * field_4804[2];
            if (var1 === ParticleConstants.field_754) {
                var3 = Math.sqrt(var3);
            }
            this.field_950 -= this.field_950 * var3 * arg0 * var2;
        }
    }

    // 855 obf: bootstrap.sj._jbc
    method_862(arg0: number): undefined {
        if (this.field_951 === 0) {
            return;
        }
        this.field_952 = (this.field_952 + (this.field_951 / 2048) * arg0) % (2 * Math.PI);
    }

    // 855 obf: bootstrap.sj._jbd
    method_864(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_953) {
            if (this.field_949 > arg1.method_869()) {
                this.field_953 = false;
            } else {
                this.field_955 += arg1.method_859() * arg0;
                this.field_956 += arg1.method_870() * arg0;
                this.b += arg1.method_871() * arg0;
                if (this.field_955 < 0) {
                    this.field_955 = 0;
                } else if (this.field_955 > 255) {
                    this.field_955 = 255;
                }

                if (this.field_956 < 0) {
                    this.field_956 = 0;
                } else if (this.field_956 > 255) {
                    this.field_956 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_955 & 255) << 24) | ((this.field_956 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_954) {
            if (this.field_949 > arg1.method_830()) {
                this.field_954 = false;
            } else {
                this.a += arg1.method_860() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 855 obf: bootstrap.sj._jbe
    method_863(arg0: number): undefined {
        const var1 = this.field_948.method_854();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_844();
            if (var3.method_845() === ParticleConstants.field_756) {
                this.method_331[0] += var4[0] * arg0;
                this.method_331[1] += var4[1] * arg0;
                this.method_331[2] += var4[2] * arg0;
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

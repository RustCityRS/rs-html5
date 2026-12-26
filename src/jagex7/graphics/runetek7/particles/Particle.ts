import type { class_40 } from '../../../unidentified/class_40';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// Candidate method: _rn = mainLogic

// 780 obf: bootstrap.bko.b
const field_4715 = new Float32Array(3);

// 780 obf: bootstrap.bko
export class Particle {
    // 780 obf: bootstrap.bko._gv
    readonly myID: number;
    // 780 obf: bootstrap.bko._iqf
    field_1007!: {
        method_838: () => ParticleEmitterTemplate;
        method_839: () => Float32Array<ArrayBufferLike>;
        method_840: () => class_40[];
    };
    // 780 obf: bootstrap.bko.lifetime
    lifetime: number;
    // 780 obf: bootstrap.bko._ipo
    private field_1008: number;
    // 780 obf: bootstrap.bko.position
    readonly position: Float32Array;
    // 780 obf: bootstrap.bko._ipp
    readonly method_29: Float32Array;
    // 780 obf: bootstrap.bko._cax
    field_1009: number;
    // 780 obf: bootstrap.bko.size
    size: number;
    // 780 obf: bootstrap.bko._ipr
    private field_1010: number;
    // 780 obf: bootstrap.bko._ipt
    field_1011: number;
    // 780 obf: bootstrap.bko._ipv
    private field_1012: boolean;
    // 780 obf: bootstrap.bko._ipx
    private field_1013: boolean;
    // 780 obf: bootstrap.bko._hvr
    field_1014: number;
    // 780 obf: bootstrap.bko._hvs
    field_1015: number;
    // 780 obf: bootstrap.bko.b
    b: number;
    // 780 obf: bootstrap.bko.a
    a: number;
    // 780 obf: bootstrap.bko._bpj
    materialRgba: number;
    // 780 obf: bootstrap.bko._ipy
    field_1016: number;

    // 780 obf: bootstrap.bko.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_1008 = 0;
        this.position = new Float32Array(3);
        this.method_29 = new Float32Array(3);
        this.field_1009 = 0;
        this.size = 0;
        this.field_1010 = 0;
        this.field_1011 = 0;
        this.field_1012 = false;
        this.field_1013 = false;
        this.field_1014 = 0;
        this.field_1015 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_1016 = 0;
    }

    // 780 obf: bootstrap.bko._bfj
    getID(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.bko._ipz
    method_841(): unknown {
        return this.field_1007;
    }

    // 780 obf: bootstrap.bko._bdj
    method_842(): Float32Array {
        return this.position;
    }

    // 780 obf: bootstrap.bko._iqb
    method_843(): Float32Array {
        return this.method_29;
    }

    // 780 obf: bootstrap.bko._iqd
    method_844(): number {
        return this.field_1009;
    }

    // 780 obf: bootstrap.bko.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: bootstrap.bko._gso
    method_845(): number {
        return this.field_1011;
    }

    // 780 obf: bootstrap.bko._bcn
    getRGBA(): number {
        return this.materialRgba;
    }

    // 780 obf: bootstrap.bko.fill
    fill(
        arg0: { method_838: () => ParticleEmitterTemplate; method_839: () => Float32Array<ArrayBufferLike>; method_840: () => class_40[] },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_1007 = arg0;
        this.lifetime = arg1;
        this.field_1008 = 0;
        this.field_1009 = arg2;
        this.field_1010 = arg3;
        this.size = arg4;
        this.field_1011 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_1007.method_838();
        if (arg7 && var1.method_208() !== BufferHeap.field_13) {
            this.field_1012 = true;
        } else {
            this.field_1012 = false;
        }
        this.field_1014 = (this.materialRgba >> 24) & 255;
        this.field_1015 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_211() !== BufferHeap.field_13) {
            this.field_1013 = true;
        } else {
            this.field_1013 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 780 obf: bootstrap.bko._rn
    method_567(arg0: number): boolean {
        this.field_1008 += arg0;
        if (this.field_1008 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_1007.method_838();
        this.method_846(arg0, var1);
        this.method_847(arg0);
        this.method_848(arg0);
        this.method_849(arg0, var1);
        this.size += var1.method_213() * arg0;
        (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: number[]) => unknown[]) & typeof vec3.add)(
            this.position,
            (vec3.scale as ((arg0: Float32Array<ArrayBufferLike>, arg1: number, arg2: typeof field_4715) => number[]) & typeof vec3.scale)(
                this.method_29,
                this.field_1009 * arg0,
                field_4715
            )
        );
        return true;
    }

    // 780 obf: bootstrap.bko._iqg
    method_846(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_189() !== BufferHeap.field_13 && this.field_1008 < arg1.method_190()) {
            this.field_1009 += arg1.method_212() * arg0;
        }
        const var1 = arg1.method_191();
        const var2 = arg1.method_192();
        if (var1 !== ParticleConstants.field_399 && var2 !== 0) {
            (
                vec3.method_23 as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown, arg2: typeof field_4715) => number[]) &
                    typeof vec3.method_23
            )(this.position, this.field_1007.method_839(), field_4715);
            let var3 = field_4715[0] * field_4715[0] + field_4715[1] * field_4715[1] + field_4715[2] * field_4715[2];
            if (var1 === ParticleConstants.field_400) {
                var3 = Math.sqrt(var3);
            }
            this.field_1009 -= this.field_1009 * var3 * arg0 * var2;
        }
    }

    // 780 obf: bootstrap.bko._iqh
    method_847(arg0: number): undefined {
        if (this.field_1010 === 0) {
            return;
        }
        this.field_1011 = (this.field_1011 + this.field_1010 * arg0) % (2 * Math.PI);
    }

    // 780 obf: bootstrap.bko._iqi
    method_849(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_1012) {
            if (this.field_1008 > arg1.method_201()) {
                this.field_1012 = false;
            } else {
                this.field_1014 += arg1.method_208() * arg0;
                this.field_1015 += arg1.method_209() * arg0;
                this.b += arg1.method_210() * arg0;
                if (this.field_1014 < 0) {
                    this.field_1014 = 0;
                } else if (this.field_1014 > 255) {
                    this.field_1014 = 255;
                }

                if (this.field_1015 < 0) {
                    this.field_1015 = 0;
                } else if (this.field_1015 > 255) {
                    this.field_1015 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_1014 & 255) << 24) | ((this.field_1015 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_1013) {
            if (this.field_1008 > arg1.method_202()) {
                this.field_1013 = false;
            } else {
                this.a += arg1.method_211() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 780 obf: bootstrap.bko._iqj
    method_848(arg0: number): undefined {
        const var1 = this.field_1007.method_840();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_786();
            if (var3.method_787() === ParticleConstants.field_402) {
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

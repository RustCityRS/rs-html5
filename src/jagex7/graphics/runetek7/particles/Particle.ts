import type { class_140 } from '../../../unidentified/class_140';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.ep.b
const field_4654 = new Float32Array(3);

// 789 obf: bootstrap.ep
export class Particle {
    // 789 obf: bootstrap.ep._hc
    readonly myID: number;
    // 789 obf: bootstrap.ep._isg
    field_840!: {
        method_774: () => ParticleEmitterTemplate;
        method_775: () => Float32Array<ArrayBufferLike>;
        method_776: () => class_140[];
    };
    // 789 obf: bootstrap.ep.lifetime
    lifetime: number;
    // 789 obf: bootstrap.ep._irt
    private field_841: number;
    // 789 obf: bootstrap.ep.position
    readonly position: Float32Array;
    // 789 obf: bootstrap.ep._iru
    readonly method_376: Float32Array;
    // 789 obf: bootstrap.ep._cbc
    field_842: number;
    // 789 obf: bootstrap.ep.size
    size: number;
    // 789 obf: bootstrap.ep._irw
    private field_843: number;
    // 789 obf: bootstrap.ep._iry
    field_844: number;
    // 789 obf: bootstrap.ep._irz
    private field_845: boolean;
    // 789 obf: bootstrap.ep._isa
    private field_846: boolean;
    // 789 obf: bootstrap.ep._hxw
    field_847: number;
    // 789 obf: bootstrap.ep._hxx
    field_848: number;
    // 789 obf: bootstrap.ep.b
    b: number;
    // 789 obf: bootstrap.ep.a
    a: number;
    // 789 obf: bootstrap.ep._bpl
    materialRgba: number;
    // 789 obf: bootstrap.ep._isb
    field_849: number;

    // 789 obf: bootstrap.ep.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_841 = 0;
        this.position = new Float32Array(3);
        this.method_376 = new Float32Array(3);
        this.field_842 = 0;
        this.size = 0;
        this.field_843 = 0;
        this.field_844 = 0;
        this.field_845 = false;
        this.field_846 = false;
        this.field_847 = 0;
        this.field_848 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_849 = 0;
    }

    // 789 obf: bootstrap.ep._ber
    getID(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.ep._isc
    method_777(): unknown {
        return this.field_840;
    }

    // 789 obf: bootstrap.ep._bct
    method_573(): Float32Array {
        return this.position;
    }

    // 789 obf: bootstrap.ep._isd
    method_778(): Float32Array {
        return this.method_376;
    }

    // 789 obf: bootstrap.ep._ise
    method_779(): number {
        return this.field_842;
    }

    // 789 obf: bootstrap.ep.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: bootstrap.ep._gup
    method_780(): number {
        return this.field_844;
    }

    // 789 obf: bootstrap.ep._bbx
    getRGBA(): number {
        return this.materialRgba;
    }

    // 789 obf: bootstrap.ep.fill
    fill(
        arg0: { method_774: () => ParticleEmitterTemplate; method_775: () => Float32Array<ArrayBufferLike>; method_776: () => class_140[] },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_840 = arg0;
        this.lifetime = arg1;
        this.field_841 = 0;
        this.field_842 = arg2;
        this.field_843 = arg3;
        this.size = arg4;
        this.field_844 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_840.method_774();
        if (arg7 && var1.method_768() !== BufferHeap.field_70) {
            this.field_845 = true;
        } else {
            this.field_845 = false;
        }
        this.field_847 = (this.materialRgba >> 24) & 255;
        this.field_848 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_771() !== BufferHeap.field_70) {
            this.field_846 = true;
        } else {
            this.field_846 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 789 obf: bootstrap.ep._rm
    method_142(arg0: number): boolean {
        this.field_841 += arg0;
        if (this.field_841 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_840.method_774();
        this.method_781(arg0, var1);
        this.method_782(arg0);
        this.method_783(arg0);
        this.method_784(arg0, var1);
        this.size += var1.method_773() * arg0;
        (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: number[]) => unknown[]) & typeof vec3.add)(
            this.position,
            (vec3.scale as ((arg0: Float32Array<ArrayBufferLike>, arg1: number, arg2: typeof field_4654) => number[]) & typeof vec3.scale)(
                this.method_376,
                this.field_842 * arg0,
                field_4654
            )
        );
        return true;
    }

    // 789 obf: bootstrap.ep._ish
    method_781(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_750() !== BufferHeap.field_70 && this.field_841 < arg1.method_751()) {
            this.field_842 += arg1.method_772() * arg0;
        }
        const var1 = arg1.method_752();
        const var2 = arg1.method_753();
        if (var1 !== ParticleConstants.field_573 && var2 !== 0) {
            (
                vec3.method_370 as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown, arg2: typeof field_4654) => number[]) &
                    typeof vec3.method_370
            )(this.position, this.field_840.method_775(), field_4654);
            let var3 = field_4654[0] * field_4654[0] + field_4654[1] * field_4654[1] + field_4654[2] * field_4654[2];
            if (var1 === ParticleConstants.field_574) {
                var3 = Math.sqrt(var3);
            }
            this.field_842 -= this.field_842 * var3 * arg0 * var2;
        }
    }

    // 789 obf: bootstrap.ep._isi
    method_782(arg0: number): undefined {
        if (this.field_843 === 0) {
            return;
        }
        this.field_844 = (this.field_844 + (this.field_843 / 2048) * arg0) % (2 * Math.PI);
    }

    // 789 obf: bootstrap.ep._isk
    method_784(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_845) {
            if (this.field_841 > arg1.method_761()) {
                this.field_845 = false;
            } else {
                this.field_847 += arg1.method_768() * arg0;
                this.field_848 += arg1.method_769() * arg0;
                this.b += arg1.method_770() * arg0;
                if (this.field_847 < 0) {
                    this.field_847 = 0;
                } else if (this.field_847 > 255) {
                    this.field_847 = 255;
                }

                if (this.field_848 < 0) {
                    this.field_848 = 0;
                } else if (this.field_848 > 255) {
                    this.field_848 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_847 & 255) << 24) | ((this.field_848 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_846) {
            if (this.field_841 > arg1.method_762()) {
                this.field_846 = false;
            } else {
                this.a += arg1.method_771() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 789 obf: bootstrap.ep._isl
    method_783(arg0: number): undefined {
        const var1 = this.field_840.method_776();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_785();
            if (var3.method_786() === ParticleConstants.field_576) {
                this.method_376[0] += var4[0] * arg0;
                this.method_376[1] += var4[1] * arg0;
                this.method_376[2] += var4[2] * arg0;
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

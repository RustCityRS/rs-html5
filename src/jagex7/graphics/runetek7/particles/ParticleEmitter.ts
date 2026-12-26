import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 822 obf: bootstrap.bfn.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 822 obf: bootstrap.bfn.b
let field_5007: FastPool<ParticleEmitter>;

// 822 obf: bootstrap.bfn.c
const field_5008 = new Float32Array(3);
// 822 obf: bootstrap.bfn.d
const field_5009 = new Float32Array(3);
// 822 obf: bootstrap.bfn.a
class ParticleEmitterAInstanceImpl {
    // 822 obf: bootstrap.bfn.a._bpd
    vertexA: Float32Array;
    // 822 obf: bootstrap.bfn.a._bpf
    vertexB: Float32Array;
    // 822 obf: bootstrap.bfn.a._bph
    vertexC: Float32Array;
    // 822 obf: bootstrap.bfn.a._xnj
    private readonly field_1159: Float32Array;
    // 822 obf: bootstrap.bfn.a._bna
    tileNormal: Float32Array;
    // 822 obf: bootstrap.bfn.a._xnk
    private field_1160: boolean;
    // 822 obf: bootstrap.bfn.a._xnm
    private field_1161: boolean;
    // 822 obf: bootstrap.bfn.a._xnn
    private field_1162: number;
    // 822 obf: bootstrap.bfn.a._xnp
    private field_1163: number;
    // 822 obf: bootstrap.bfn.a._koc
    field_1164: number;
    // 822 obf: bootstrap.bfn.a._xnq
    private field_1165: boolean;
    // 822 obf: bootstrap.bfn.a._xns
    private field_1166: boolean;
    // 822 obf: bootstrap.bfn.a._xnu
    private readonly field_1167: IndexedList<Particle>;
    // 822 obf: bootstrap.bfn.a._tkq
    field_1168: boolean;
    // 822 obf: bootstrap.bfn.a._xnv
    private field_1169: { method_755: () => number } | null;
    // 822 obf: bootstrap.bfn.a._xnw
    private field_1170: number;
    // 822 obf: bootstrap.bfn.a._xny
    private field_1171: number;
    // 822 obf: bootstrap.bfn.a._xnz
    private field_1172: number;
    // 822 obf: bootstrap.bfn.a._xob
    private field_1173: number;
    // 822 obf: bootstrap.bfn.a._xoc
    private field_1174: number;
    // 822 obf: bootstrap.bfn.a._xoe
    private field_1175: number;
    // 822 obf: bootstrap.bfn.a._jtu
    private field_1176: number;
    // 822 obf: bootstrap.bfn.a._xof
    private field_1177: boolean;
    // 822 obf: bootstrap.bfn.a._xoh
    private field_1178: unknown[] | null;
    // 822 obf: bootstrap.bfn.a._jkf
    field_1073!: {
        method_686: () => number;
        method_694: () => number;
        method_695: (arg0: number) => number;
        method_683: () => number;
        method_682: () => number;
        method_685: () => number;
        method_684: () => number;
        method_687: () => number;
        method_688: () => number;
        method_689: () => number;
        method_696: () => number;
        method_692: () => number;
        method_693: () => number;
        method_363: () => number;
        method_366: () => number;
    } | null;

    // 822 obf: bootstrap.bfn.a.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._tlf
        field_1158: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_1159 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_1160 = false;
        this.field_1161 = true;
        this.field_1162 = 0;
        this.field_1163 = 0;
        this.field_1164 = 0;
        this.field_1165 = false;
        this.field_1166 = false;
        this.field_1167 = new IndexedList<Particle>();
        this.field_1168 = true;
        this.field_1169 = null;
        this.field_1170 = 0;
        this.field_1171 = 0;
        this.field_1172 = 0;
        this.field_1173 = 0;
        this.field_1174 = 0;
        this.field_1175 = -1;
        this.field_1176 = -1;
        this.field_1177 = false;
        this.field_1178 = null;
        this.method_1(arg0);
    }

    // 822 obf: bootstrap.bfn.a._bg
    method_1(arg0: {
        // 822 obf: bootstrap._tlf
        field_1158: unknown;
    }): void {
        if (arg0.field_1158 !== undefined) {
            this.field_1169 = arg0.field_1158 as { method_755: () => number } | null;
            (this.field_1073 as
                | {
                      method_686: () => number;
                      method_694: () => number;
                      method_695: (arg0: number) => number;
                      method_683: () => number;
                      method_682: () => number;
                      method_685: () => number;
                      method_684: () => number;
                      method_687: () => number;
                      method_688: () => unknown;
                      method_689: () => unknown;
                      method_696: () => unknown;
                      method_692: () => unknown;
                      method_693: () => unknown;
                      method_363: () => unknown;
                      method_366: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_343(this.field_1169!.method_755());
            if (this.field_1073 === null) {
                throw new Error('1683 ' + this.field_1169!.method_755());
            }
            this.field_1170 = this.field_1073.method_686();
            this.field_1163 = Date.now() / 1e3;
            const var1 = this.field_1073.method_694();
            if (var1 > 0) {
                this.field_1178 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_1178.length; var2++) {
                    this.field_1178[var2] = ParticleManager.method_919(this.field_1073.method_695(var2));
                }
            }
        } else {
            throw new Error('1684 ');
        }
    }

    // 822 obf: bootstrap.bfn.a._xoi
    method_1162(): unknown {
        return this.field_1169;
    }

    // 822 obf: bootstrap.bfn.a._lvw
    method_343(): unknown {
        return this.field_1073;
    }

    // 822 obf: bootstrap.bfn.a._xoj
    method_344(): Float32Array {
        return this.field_1159;
    }

    // 822 obf: bootstrap.bfn.a._buu
    getParticlesValue(): IndexedList<Particle> {
        return this.field_1167;
    }

    // 822 obf: bootstrap.bfn.a._xol
    method_1163(): number {
        return this.field_1175;
    }

    // 822 obf: bootstrap.bfn.a._xon
    method_1164(): number {
        return this.field_1176;
    }

    // 822 obf: bootstrap.bfn.a._xoo
    method_1165(): boolean {
        return this.field_1177;
    }

    // 822 obf: bootstrap.bfn.a._xoq
    method_1166(arg0: number, arg1: number, arg2: boolean): void {
        this.field_1175 = arg0;
        this.field_1176 = arg1;
        this.field_1177 = arg2;
    }

    // 822 obf: bootstrap.bfn.a._xos
    method_345(): unknown[] | null {
        return this.field_1178;
    }

    // 822 obf: bootstrap.bfn.a._xou
    method_1167(): void {
        this.field_1165 = true;
    }

    // 822 obf: bootstrap.bfn.a._jk
    method_150(): void;
    method_150(this: ParticleEmitter): void {
        this.field_1166 = true;
        for (let var1 = this.field_1167.method_474(); var1 !== undefined; var1 = this.field_1167.method_475()) {
            ParticleManager.method_924(var1);
        }
        this.field_1160 = false;
        this.field_1161 = true;
        this.field_1162 = 0;
        this.field_1163 = 0;
        this.field_1164 = 0;
        this.field_1165 = false;
        this.field_1166 = false;
        this.field_1167.method_33();
        this.field_1170 = 0;
        this.field_1171 = 0;
        this.field_1172 = 0;
        this.field_1173 = 0;
        this.field_1174 = 0;
        this.field_1175 = -1;
        this.field_1176 = -1;
        this.field_1177 = false;
        this.field_1178 = null;
        this.field_1169 = null;
        this.field_1073 = null;
        field_5007.method_3(this);
    }

    // 822 obf: bootstrap.bfn.a._xow
    method_1168(arg0: number): void {
        for (let var1 = this.field_1167.method_474(); var1 !== undefined; var1 = this.field_1167.method_475()) {
            const var2 = var1.method_196(arg0);
            if (!var2) {
                this.field_1167.remove();
                ParticleManager.method_924(var1);
            }
        }
    }

    // 822 obf: bootstrap.bfn.a._xox
    method_1169(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_1172 = this.field_1073!.method_683() - this.field_1073!.method_682();
        this.field_1171 = var1 + this.field_1073!.method_682() - this.field_1172 / 2;
        this.field_1174 = this.field_1073!.method_685() - this.field_1073!.method_684();
        this.field_1173 = var2 + this.field_1073!.method_684() - this.field_1174 / 2;
    }

    // 822 obf: bootstrap.bfn.a._xoy
    method_1170(): void {
        this.field_1159[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_1159[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_1159[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = (
            vec3.method_226 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5008
            ) => number[]) &
                typeof vec3.method_226
        )(this.vertexB, this.vertexA, field_5008);
        const var2 = (
            vec3.method_226 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5009
            ) => number[]) &
                typeof vec3.method_226
        )(this.vertexC, this.vertexA, field_5009);
        (
            vec3.method_229 as ((arg0: typeof var2, arg1: typeof var1, arg2: Float32Array<ArrayBufferLike>) => number[]) &
                typeof vec3.method_229
        )(var2, var1, this.tileNormal);
        (vec3.normalize as ((arg0: Float32Array<ArrayBufferLike>) => number[]) & typeof vec3.normalize)(this.tileNormal);
        if (this.field_1073!.method_683() !== 0 || this.field_1073!.method_685() !== 0) {
            this.method_1169();
        }
        this.field_1161 = false;
    }

    // 822 obf: bootstrap.bfn.a._xpa
    method_1171(arg0: number[]): void {
        const var1 = this.field_1171 + this.field_1172 * Math.random();
        let var2 = this.field_1173 + this.field_1174 * Math.random();
        var2 %= Math.PI;
        if (var2 > 0 && var2 < Math.PI / 2) {
            var2 += Math.PI;
        } else if (var2 > 1.5 * Math.PI) {
            var2 -= Math.PI;
        }

        arg0[0] = Math.sin(var2) * Math.cos(var1);
        arg0[1] = -Math.cos(var2);
        arg0[2] = Math.sin(var2) * Math.sin(var1);
        vec3.normalize(arg0);
    }

    // 822 obf: bootstrap.bfn.a._xpb
    method_1172(arg0: {
        // 822 obf: bootstrap._ixd
        method_348: () => number[];
    }): void {
        const var1 = arg0.method_348();
        if (this.field_1073!.method_683() !== 0 || this.field_1073!.method_685() !== 0) {
            this.method_1171(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 822 obf: bootstrap.bfn.a._xpc
    method_1173(arg0: Particle): void {
        const var1 = arg0.method_347();
        let var2 = Math.random();
        let var3 = Math.random();
        if (var2 + var3 > 1) {
            var2 = 1 - var2;
            var3 = 1 - var3;
        }
        const var4 = 1 - (var2 + var3);
        var1[0] = this.vertexA[0] * var2 + this.vertexB[0] * var3 + this.vertexC[0] * var4;
        var1[1] = this.vertexA[1] * var2 + this.vertexB[1] * var3 + this.vertexC[1] * var4;
        var1[2] = this.vertexA[2] * var2 + this.vertexB[2] * var3 + this.vertexC[2] * var4;
    }

    // 822 obf: bootstrap.bfn.a._xpg
    method_1174(): boolean;
    method_1174(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_923();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_1073!.method_687() / 50;
        (this.method_1172 as ((arg0: typeof var1) => void) & typeof this.method_1172)(var1);
        const var3 = this.field_1073!.method_688();
        this.method_1173(var1);
        const var4 = this.field_1073!.method_689();
        const var5 = this.field_1073!.method_696();
        const var6 = this.field_1073!.method_692();
        const var7 = this.field_1073!.method_693();
        (
            var1.fill as ((
                arg0: ParticleEmitter,
                arg1: number,
                arg2: typeof var3,
                arg3: typeof var6,
                arg4: typeof var4,
                arg5: typeof var7,
                arg6: typeof var5,
                arg7: boolean,
                arg8: boolean
            ) => void) &
                typeof var1.fill
        )(
            this,
            var2,
            var3,
            var6,
            var4,
            var7,
            var5,
            this.field_1073!.method_363() !== BufferHeap.field_8,
            this.field_1073!.method_366() !== BufferHeap.field_8
        );
        this.field_1167.method_914(var1);
        return true;
    }

    // 822 obf: bootstrap.bfn.a._xph
    method_1175(arg0: number): void {
        this.field_1170 += arg0 * this.field_1073!.method_686();
        if (this.field_1170 >= 1) {
            let var1 = Math.floor(this.field_1170);
            this.field_1170 -= var1;
            while (var1 > 0) {
                if (!this.method_1174()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 822 obf: bootstrap.bfn.a._rt
    method_196(arg0: unknown): boolean {
        if (!this.field_1160) {
            return false;
        }
        if (!arg0) {
            this.field_1162++;
        }
        if (this.field_1164 + 50 < this.field_1162) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_1163;
        this.method_1168(var2);
        if (!this.field_1166 && !this.field_1165) {
            if (this.field_1161) {
                this.method_1170();
            }
            this.method_1175(var2);
        }
        if (!arg0) {
            this.field_1163 = var1;
        }
        return false;
    }

    // 822 obf: bootstrap.bfn.a._wbo
    method_1176(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_1161 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_1161 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_1161 = true;
        }
        this.field_1160 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_1166 = true;
        } else {
            this.field_1166 = false;
        }
        this.field_1164 = this.field_1162;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bfn.b
field_5007 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 822 obf: bootstrap._tlf
            field_1158: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 822 obf: bootstrap._tlf
            field_1158: unknown;
        }) => void,
        arg3: number
    ) => FastPool<ParticleEmitter>) &
        typeof FastPool
)(
    (arg0) => {
        return new ParticleEmitterAInstanceImpl(arg0);
    },
    undefined,
    ParticleEmitterAInstanceImpl.prototype.method_1,
    80
);

// 822 obf: bootstrap.bfn
export const ParticleEmitter = (arg0: unknown) => {
    return (field_5007.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_5007.get>) & typeof field_5007.get)(arg0);
};

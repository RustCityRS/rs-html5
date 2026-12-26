import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 780 obf: bootstrap.byf.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 780 obf: bootstrap.byf.b
let field_5023: FastPool<ParticleEmitter>;

// 780 obf: bootstrap.byf.c
const field_5024 = new Float32Array(3);
// 780 obf: bootstrap.byf.d
const field_5025 = new Float32Array(3);
// 780 obf: bootstrap.byf.a
class ParticleEmitterAInstanceImpl {
    // 780 obf: bootstrap.byf.a._bpd
    vertexA: Float32Array;
    // 780 obf: bootstrap.byf.a._bpf
    vertexB: Float32Array;
    // 780 obf: bootstrap.byf.a._bpg
    vertexC: Float32Array;
    // 780 obf: bootstrap.byf.a._who
    private readonly field_1333: Float32Array;
    // 780 obf: bootstrap.byf.a._bne
    tileNormal: Float32Array;
    // 780 obf: bootstrap.byf.a._whq
    private field_1334: boolean;
    // 780 obf: bootstrap.byf.a._whs
    private field_1335: boolean;
    // 780 obf: bootstrap.byf.a._whu
    private field_1336: number;
    // 780 obf: bootstrap.byf.a._whw
    private field_1337: number;
    // 780 obf: bootstrap.byf.a._kgp
    field_1338: number;
    // 780 obf: bootstrap.byf.a._whx
    private field_1339: boolean;
    // 780 obf: bootstrap.byf.a._whz
    private field_1340: boolean;
    // 780 obf: bootstrap.byf.a._wib
    private readonly field_1341: IndexedList<Particle>;
    // 780 obf: bootstrap.byf.a._wid
    private field_1342: { method_1012: () => number } | null;
    // 780 obf: bootstrap.byf.a._wif
    private field_1343: number;
    // 780 obf: bootstrap.byf.a._wih
    private field_1344: number;
    // 780 obf: bootstrap.byf.a._wii
    private field_1345: number;
    // 780 obf: bootstrap.byf.a._wik
    private field_1346: number;
    // 780 obf: bootstrap.byf.a._wim
    private field_1347: number;
    // 780 obf: bootstrap.byf.a._wio
    private field_1348: number;
    // 780 obf: bootstrap.byf.a._jmk
    private field_1349: number;
    // 780 obf: bootstrap.byf.a._wiq
    private field_1350: boolean;
    // 780 obf: bootstrap.byf.a._wis
    private field_1351: unknown[] | null;
    // 780 obf: bootstrap.byf.a._jdo
    field_1352!: {
        method_186: () => number;
        method_205: () => number;
        method_206: (arg0: number) => number;
        method_183: () => number;
        method_182: () => number;
        method_185: () => number;
        method_184: () => number;
        method_187: () => number;
        method_188: () => number;
        method_193: () => number;
        method_207: () => number;
        method_203: () => number;
        method_204: () => number;
        method_201: () => number;
        method_202: () => number;
    } | null;

    // 780 obf: bootstrap.byf.a.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._snn
        field_1332: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_1333 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_1334 = false;
        this.field_1335 = true;
        this.field_1336 = 0;
        this.field_1337 = 0;
        this.field_1338 = 0;
        this.field_1339 = false;
        this.field_1340 = false;
        this.field_1341 = new IndexedList<Particle>();
        this.field_1342 = null;
        this.field_1343 = 0;
        this.field_1344 = 0;
        this.field_1345 = 0;
        this.field_1346 = 0;
        this.field_1347 = 0;
        this.field_1348 = -1;
        this.field_1349 = -1;
        this.field_1350 = false;
        this.field_1351 = null;
        this.method_7(arg0);
    }

    // 780 obf: bootstrap.byf.a._bi
    method_7(arg0: {
        // 780 obf: bootstrap._snn
        field_1332: unknown;
    }): void {
        if (arg0.field_1332 !== undefined) {
            this.field_1342 = arg0.field_1332 as { method_1012: () => number } | null;
            (this.field_1352 as
                | {
                      method_186: () => number;
                      method_205: () => number;
                      method_206: (arg0: number) => number;
                      method_183: () => number;
                      method_182: () => number;
                      method_185: () => number;
                      method_184: () => number;
                      method_187: () => number;
                      method_188: () => unknown;
                      method_193: () => unknown;
                      method_207: () => unknown;
                      method_203: () => unknown;
                      method_204: () => unknown;
                      method_201: () => unknown;
                      method_202: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_838(this.field_1342!.method_1012());
            if (this.field_1352 === null) {
                throw new Error('1539 ' + this.field_1342!.method_1012());
            }
            this.field_1343 = this.field_1352.method_186();
            this.field_1337 = Date.now() / 1e3;
            const var1 = this.field_1352.method_205();
            if (var1 > 0) {
                this.field_1351 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_1351.length; var2++) {
                    this.field_1351[var2] = ParticleManager.method_852(this.field_1352.method_206(var2));
                }
            }
        } else {
            throw new Error('1540 ');
        }
    }

    // 780 obf: bootstrap.byf.a._wit
    method_1333(): unknown {
        return this.field_1342;
    }

    // 780 obf: bootstrap.byf.a._lly
    method_838(): unknown {
        return this.field_1352;
    }

    // 780 obf: bootstrap.byf.a._wiu
    method_839(): Float32Array {
        return this.field_1333;
    }

    // 780 obf: bootstrap.byf.a._buo
    getParticlesValue(): IndexedList<Particle> {
        return this.field_1341;
    }

    // 780 obf: bootstrap.byf.a._wiw
    method_1334(): number {
        return this.field_1348;
    }

    // 780 obf: bootstrap.byf.a._wiy
    method_1335(): number {
        return this.field_1349;
    }

    // 780 obf: bootstrap.byf.a._wiz
    method_1336(): boolean {
        return this.field_1350;
    }

    // 780 obf: bootstrap.byf.a._wja
    method_1337(arg0: number, arg1: number, arg2: boolean): void {
        this.field_1348 = arg0;
        this.field_1349 = arg1;
        this.field_1350 = arg2;
    }

    // 780 obf: bootstrap.byf.a._wjc
    method_840(): unknown[] | null {
        return this.field_1351;
    }

    // 780 obf: bootstrap.byf.a._iq
    method_607(): void;
    method_607(this: ParticleEmitter): void {
        this.field_1340 = true;
        for (let var1 = this.field_1341.method_382(); var1 !== undefined; var1 = this.field_1341.method_383()) {
            ParticleManager.method_857(var1);
        }
        this.field_1334 = false;
        this.field_1335 = true;
        this.field_1336 = 0;
        this.field_1337 = 0;
        this.field_1338 = 0;
        this.field_1339 = false;
        this.field_1340 = false;
        this.field_1341.method_179();
        this.field_1343 = 0;
        this.field_1344 = 0;
        this.field_1345 = 0;
        this.field_1346 = 0;
        this.field_1347 = 0;
        this.field_1348 = -1;
        this.field_1349 = -1;
        this.field_1350 = false;
        this.field_1351 = null;
        this.field_1342 = null;
        this.field_1352 = null;
        field_5023.method_9(this);
    }

    // 780 obf: bootstrap.byf.a._wje
    method_1338(arg0: number): void {
        for (let var1 = this.field_1341.method_382(); var1 !== undefined; var1 = this.field_1341.method_383()) {
            const var2 = var1.method_567(arg0);
            if (!var2) {
                this.field_1341.remove();
                ParticleManager.method_857(var1);
            }
        }
    }

    // 780 obf: bootstrap.byf.a._wjf
    method_1339(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_1345 = this.field_1352!.method_183() - this.field_1352!.method_182();
        this.field_1344 = var1 + this.field_1352!.method_182() - this.field_1345 / 2;
        this.field_1347 = this.field_1352!.method_185() - this.field_1352!.method_184();
        this.field_1346 = var2 + this.field_1352!.method_184() - this.field_1347 / 2;
    }

    // 780 obf: bootstrap.byf.a._wjg
    method_1340(): void {
        this.field_1333[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_1333[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_1333[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5024
            ) => number[]) &
                typeof vec3.method_23
        )(this.vertexB, this.vertexA, field_5024);
        const var2 = (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5025
            ) => number[]) &
                typeof vec3.method_23
        )(this.vertexC, this.vertexA, field_5025);
        (
            vec3.method_26 as ((arg0: typeof var2, arg1: typeof var1, arg2: Float32Array<ArrayBufferLike>) => number[]) &
                typeof vec3.method_26
        )(var2, var1, this.tileNormal);
        (vec3.normalize as ((arg0: Float32Array<ArrayBufferLike>) => number[]) & typeof vec3.normalize)(this.tileNormal);
        if (this.field_1352!.method_183() !== 0 || this.field_1352!.method_185() !== 0) {
            this.method_1339();
        }
        this.field_1335 = false;
    }

    // 780 obf: bootstrap.byf.a._wji
    method_1341(arg0: number[]): void {
        const var1 = this.field_1344 + this.field_1345 * Math.random();
        let var2 = this.field_1346 + this.field_1347 * Math.random();
        var2 %= Math.PI;
        if (var2 < Math.PI / 2) {
            var2 += Math.PI;
        } else if (var2 > 1.5 * Math.PI) {
            var2 -= Math.PI;
        }

        arg0[0] = Math.sin(var2) * Math.cos(var1);
        arg0[1] = -Math.cos(var2);
        arg0[2] = Math.sin(var2) * Math.sin(var1);
        vec3.normalize(arg0);
    }

    // 780 obf: bootstrap.byf.a._wjj
    method_1342(arg0: {
        // 780 obf: bootstrap._iqb
        method_843: () => number[];
    }): void {
        const var1 = arg0.method_843();
        if (this.field_1352!.method_183() !== 0 || this.field_1352!.method_185() !== 0) {
            this.method_1341(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 780 obf: bootstrap.byf.a._wjl
    method_1343(arg0: Particle): void {
        const var1 = arg0.method_842();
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

    // 780 obf: bootstrap.byf.a._wjq
    method_1344(): boolean;
    method_1344(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_856();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_1352!.method_187() / 50;
        (this.method_1342 as ((arg0: typeof var1) => void) & typeof this.method_1342)(var1);
        const var3 = this.field_1352!.method_188();
        this.method_1343(var1);
        const var4 = this.field_1352!.method_193();
        const var5 = this.field_1352!.method_207();
        const var6 = this.field_1352!.method_203();
        const var7 = this.field_1352!.method_204();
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
            this.field_1352!.method_201() !== BufferHeap.field_13,
            this.field_1352!.method_202() !== BufferHeap.field_13
        );
        this.field_1341.method_473(var1);
        return true;
    }

    // 780 obf: bootstrap.byf.a._wjr
    method_1345(arg0: number): void {
        this.field_1343 += arg0 * this.field_1352!.method_186();
        if (this.field_1343 >= 1) {
            let var1 = Math.floor(this.field_1343);
            this.field_1343 -= var1;
            while (var1 > 0) {
                if (!this.method_1344()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 780 obf: bootstrap.byf.a._rn
    method_567(): boolean {
        if (!this.field_1334) {
            return false;
        }
        this.field_1336++;
        if (this.field_1338 + 50 < this.field_1336) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_1337;
        this.method_1338(var2);
        if (!this.field_1340 && !this.field_1339) {
            if (this.field_1335) {
                this.method_1340();
            }
            this.method_1345(var2);
        }
        this.field_1337 = var1;
        return false;
    }

    // 780 obf: bootstrap.byf.a._uyk
    method_1346(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_1335 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_1335 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_1335 = true;
        }
        this.field_1334 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_1340 = true;
        } else {
            this.field_1340 = false;
        }
        this.field_1338 = this.field_1336;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.byf.b
field_5023 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 780 obf: bootstrap._snn
            field_1332: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 780 obf: bootstrap._snn
            field_1332: unknown;
        }) => void,
        arg3: number
    ) => FastPool<ParticleEmitter>) &
        typeof FastPool
)(
    (arg0) => {
        return new ParticleEmitterAInstanceImpl(arg0);
    },
    undefined,
    ParticleEmitterAInstanceImpl.prototype.method_7,
    80
);

// 780 obf: bootstrap.byf
export const ParticleEmitter = (arg0: unknown) => {
    return (field_5023.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_5023.get>) & typeof field_5023.get)(arg0);
};

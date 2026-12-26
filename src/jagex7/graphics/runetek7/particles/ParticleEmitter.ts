import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 783 obf: bootstrap.bfm.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 783 obf: bootstrap.bfm.b
let field_5396: FastPool<ParticleEmitter>;

// 783 obf: bootstrap.bfm.c
const field_5397 = new Float32Array(3);
// 783 obf: bootstrap.bfm.d
const field_5398 = new Float32Array(3);
// 783 obf: bootstrap.bfm.a
class ParticleEmitterAInstanceImpl {
    // 783 obf: bootstrap.bfm.a._box
    vertexA: Float32Array;
    // 783 obf: bootstrap.bfm.a._boy
    vertexB: Float32Array;
    // 783 obf: bootstrap.bfm.a._boz
    vertexC: Float32Array;
    // 783 obf: bootstrap.bfm.a._whz
    private readonly field_2313: Float32Array;
    // 783 obf: bootstrap.bfm.a._bmt
    tileNormal: Float32Array;
    // 783 obf: bootstrap.bfm.a._wia
    private field_2314: boolean;
    // 783 obf: bootstrap.bfm.a._wic
    private field_2315: boolean;
    // 783 obf: bootstrap.bfm.a._wid
    private field_2316: number;
    // 783 obf: bootstrap.bfm.a._wif
    private field_2317: number;
    // 783 obf: bootstrap.bfm.a._kgh
    field_2318: number;
    // 783 obf: bootstrap.bfm.a._wih
    private field_2319: boolean;
    // 783 obf: bootstrap.bfm.a._wij
    private field_2320: boolean;
    // 783 obf: bootstrap.bfm.a._wil
    private readonly field_2321: IndexedList<Particle>;
    // 783 obf: bootstrap.bfm.a._snh
    field_2322: boolean;
    // 783 obf: bootstrap.bfm.a._win
    private field_2323: { method_1139: () => number } | null;
    // 783 obf: bootstrap.bfm.a._wip
    private field_2324: number;
    // 783 obf: bootstrap.bfm.a._wiq
    private field_2325: number;
    // 783 obf: bootstrap.bfm.a._wir
    private field_2326: number;
    // 783 obf: bootstrap.bfm.a._wit
    private field_2327: number;
    // 783 obf: bootstrap.bfm.a._wiu
    private field_2328: number;
    // 783 obf: bootstrap.bfm.a._wiw
    private field_2329: number;
    // 783 obf: bootstrap.bfm.a._jmp
    private field_2330: number;
    // 783 obf: bootstrap.bfm.a._wix
    private field_2331: boolean;
    // 783 obf: bootstrap.bfm.a._wiy
    private field_2332: unknown[] | null;
    // 783 obf: bootstrap.bfm.a._jcv
    field_1772!: {
        method_1201: () => number;
        method_1211: () => number;
        method_1212: (arg0: number) => number;
        method_1198: () => number;
        method_1197: () => number;
        method_1200: () => number;
        method_1199: () => number;
        method_1202: () => number;
        method_1203: () => number;
        method_1206: () => number;
        method_1213: () => number;
        method_1209: () => number;
        method_1210: () => number;
        method_1208: () => number;
        method_1177: () => number;
    } | null;

    // 783 obf: bootstrap.bfm.a.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._sod
        field_2312: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_2313 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_2314 = false;
        this.field_2315 = true;
        this.field_2316 = 0;
        this.field_2317 = 0;
        this.field_2318 = 0;
        this.field_2319 = false;
        this.field_2320 = false;
        this.field_2321 = new IndexedList<Particle>();
        this.field_2322 = true;
        this.field_2323 = null;
        this.field_2324 = 0;
        this.field_2325 = 0;
        this.field_2326 = 0;
        this.field_2327 = 0;
        this.field_2328 = 0;
        this.field_2329 = -1;
        this.field_2330 = -1;
        this.field_2331 = false;
        this.field_2332 = null;
        this.method_1(arg0);
    }

    // 783 obf: bootstrap.bfm.a._bg
    method_1(arg0: {
        // 783 obf: bootstrap._sod
        field_2312: unknown;
    }): void {
        if (arg0.field_2312 !== undefined) {
            this.field_2323 = arg0.field_2312 as { method_1139: () => number } | null;
            (this.field_1772 as
                | {
                      method_1201: () => number;
                      method_1211: () => number;
                      method_1212: (arg0: number) => number;
                      method_1198: () => number;
                      method_1197: () => number;
                      method_1200: () => number;
                      method_1199: () => number;
                      method_1202: () => number;
                      method_1203: () => unknown;
                      method_1206: () => unknown;
                      method_1213: () => unknown;
                      method_1209: () => unknown;
                      method_1210: () => unknown;
                      method_1208: () => unknown;
                      method_1177: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_1231(this.field_2323!.method_1139());
            if (this.field_1772 === null) {
                throw new Error('1824 ' + this.field_2323!.method_1139());
            }
            this.field_2324 = this.field_1772.method_1201();
            this.field_2317 = Date.now() / 1e3;
            const var1 = this.field_1772.method_1211();
            if (var1 > 0) {
                this.field_2332 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_2332.length; var2++) {
                    this.field_2332[var2] = ParticleManager.method_1267(this.field_1772.method_1212(var2));
                }
            }
        } else {
            throw new Error('1825 ');
        }
    }

    // 783 obf: bootstrap.bfm.a._wja
    method_1974(): unknown {
        return this.field_2323;
    }

    // 783 obf: bootstrap.bfm.a._llu
    method_1231(): unknown {
        return this.field_1772;
    }

    // 783 obf: bootstrap.bfm.a._wjb
    method_1232(): Float32Array {
        return this.field_2313;
    }

    // 783 obf: bootstrap.bfm.a._buj
    getParticlesValue(): IndexedList<Particle> {
        return this.field_2321;
    }

    // 783 obf: bootstrap.bfm.a._wjd
    method_1975(): number {
        return this.field_2329;
    }

    // 783 obf: bootstrap.bfm.a._wje
    method_1976(): number {
        return this.field_2330;
    }

    // 783 obf: bootstrap.bfm.a._wjg
    method_1977(): boolean {
        return this.field_2331;
    }

    // 783 obf: bootstrap.bfm.a._wji
    method_1978(arg0: number, arg1: number, arg2: boolean): void {
        this.field_2329 = arg0;
        this.field_2330 = arg1;
        this.field_2331 = arg2;
    }

    // 783 obf: bootstrap.bfm.a._wjj
    method_1233(): unknown[] | null {
        return this.field_2332;
    }

    // 783 obf: bootstrap.bfm.a._wjl
    method_1979(): void {
        this.field_2319 = true;
    }

    // 783 obf: bootstrap.bfm.a._it
    method_68(): void;
    method_68(this: ParticleEmitter): void {
        this.field_2320 = true;
        for (let var1 = this.field_2321.method_386(); var1 !== undefined; var1 = this.field_2321.method_387()) {
            ParticleManager.method_1272(var1);
        }
        this.field_2314 = false;
        this.field_2315 = true;
        this.field_2316 = 0;
        this.field_2317 = 0;
        this.field_2318 = 0;
        this.field_2319 = false;
        this.field_2320 = false;
        this.field_2321.method_388();
        this.field_2324 = 0;
        this.field_2325 = 0;
        this.field_2326 = 0;
        this.field_2327 = 0;
        this.field_2328 = 0;
        this.field_2329 = -1;
        this.field_2330 = -1;
        this.field_2331 = false;
        this.field_2332 = null;
        this.field_2323 = null;
        this.field_1772 = null;
        field_5396.method_3(this);
    }

    // 783 obf: bootstrap.bfm.a._wjn
    method_1980(arg0: number): void {
        for (let var1 = this.field_2321.method_386(); var1 !== undefined; var1 = this.field_2321.method_387()) {
            const var2 = var1.method_698(arg0);
            if (!var2) {
                this.field_2321.remove();
                ParticleManager.method_1272(var1);
            }
        }
    }

    // 783 obf: bootstrap.bfm.a._wjo
    method_1981(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_2326 = this.field_1772!.method_1198() - this.field_1772!.method_1197();
        this.field_2325 = var1 + this.field_1772!.method_1197() - this.field_2326 / 2;
        this.field_2328 = this.field_1772!.method_1200() - this.field_1772!.method_1199();
        this.field_2327 = var2 + this.field_1772!.method_1199() - this.field_2328 / 2;
    }

    // 783 obf: bootstrap.bfm.a._wjp
    method_1982(): void {
        this.field_2313[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_2313[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_2313[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = (
            vec3.method_597 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5397
            ) => number[]) &
                typeof vec3.method_597
        )(this.vertexB, this.vertexA, field_5397);
        const var2 = (
            vec3.method_597 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5398
            ) => number[]) &
                typeof vec3.method_597
        )(this.vertexC, this.vertexA, field_5398);
        (
            vec3.method_600 as ((arg0: typeof var2, arg1: typeof var1, arg2: Float32Array<ArrayBufferLike>) => number[]) &
                typeof vec3.method_600
        )(var2, var1, this.tileNormal);
        (vec3.normalize as ((arg0: Float32Array<ArrayBufferLike>) => number[]) & typeof vec3.normalize)(this.tileNormal);
        if (this.field_1772!.method_1198() !== 0 || this.field_1772!.method_1200() !== 0) {
            this.method_1981();
        }
        this.field_2315 = false;
    }

    // 783 obf: bootstrap.bfm.a._wjr
    method_1983(arg0: number[]): void {
        const var1 = this.field_2325 + this.field_2326 * Math.random();
        let var2 = this.field_2327 + this.field_2328 * Math.random();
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

    // 783 obf: bootstrap.bfm.a._wjt
    method_1984(arg0: {
        // 783 obf: bootstrap._ipv
        method_1235: () => number[];
    }): void {
        const var1 = arg0.method_1235();
        if (this.field_1772!.method_1198() !== 0 || this.field_1772!.method_1200() !== 0) {
            this.method_1983(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 783 obf: bootstrap.bfm.a._wju
    method_1985(arg0: Particle): void {
        const var1 = arg0.method_745();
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

    // 783 obf: bootstrap.bfm.a._wjy
    method_1986(): boolean;
    method_1986(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_1271();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_1772!.method_1202() / 50;
        (this.method_1984 as ((arg0: typeof var1) => void) & typeof this.method_1984)(var1);
        const var3 = this.field_1772!.method_1203();
        this.method_1985(var1);
        const var4 = this.field_1772!.method_1206();
        const var5 = this.field_1772!.method_1213();
        const var6 = this.field_1772!.method_1209();
        const var7 = this.field_1772!.method_1210();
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
            this.field_1772!.method_1208() !== BufferHeap.field_8,
            this.field_1772!.method_1177() !== BufferHeap.field_8
        );
        this.field_2321.method_384(var1);
        return true;
    }

    // 783 obf: bootstrap.bfm.a._wjz
    method_1987(arg0: number): void {
        this.field_2324 += arg0 * this.field_1772!.method_1201();
        if (this.field_2324 >= 1) {
            let var1 = Math.floor(this.field_2324);
            this.field_2324 -= var1;
            while (var1 > 0) {
                if (!this.method_1986()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 783 obf: bootstrap.bfm.a._rq
    method_698(arg0: unknown): boolean {
        if (!this.field_2314) {
            return false;
        }
        if (!arg0) {
            this.field_2316++;
        }
        if (this.field_2318 + 50 < this.field_2316) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_2317;
        this.method_1980(var2);
        if (!this.field_2320 && !this.field_2319) {
            if (this.field_2315) {
                this.method_1982();
            }
            this.method_1987(var2);
        }
        if (!arg0) {
            this.field_2317 = var1;
        }
        return false;
    }

    // 783 obf: bootstrap.bfm.a._uzo
    method_1988(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_2315 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_2315 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_2315 = true;
        }
        this.field_2314 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_2320 = true;
        } else {
            this.field_2320 = false;
        }
        this.field_2318 = this.field_2316;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bfm.b
field_5396 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 783 obf: bootstrap._sod
            field_2312: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 783 obf: bootstrap._sod
            field_2312: unknown;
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

// 783 obf: bootstrap.bfm
export const ParticleEmitter = (arg0: unknown) => {
    return (field_5396.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_5396.get>) & typeof field_5396.get)(arg0);
};

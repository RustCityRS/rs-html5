import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 855 obf: bootstrap.bdh.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 855 obf: bootstrap.bdh.b
let field_5587: FastPool<ParticleEmitter>;

// 855 obf: bootstrap.bdh.c
const field_5588 = new Float32Array(3);
// 855 obf: bootstrap.bdh.d
const field_5589 = new Float32Array(3);
// 855 obf: bootstrap.bdh.a
class ParticleEmitterAInstanceImpl {
    // 855 obf: bootstrap.bdh.a._bpd
    vertexA: Float32Array;
    // 855 obf: bootstrap.bdh.a._bpg
    vertexB: Float32Array;
    // 855 obf: bootstrap.bdh.a._bph
    vertexC: Float32Array;
    // 855 obf: bootstrap.bdh.a._ycp
    private readonly field_1969: Float32Array;
    // 855 obf: bootstrap.bdh.a._bmx
    tileNormal: Float32Array;
    // 855 obf: bootstrap.bdh.a._ycq
    private field_1970: boolean;
    // 855 obf: bootstrap.bdh.a._ycs
    private field_1971: boolean;
    // 855 obf: bootstrap.bdh.a._yct
    private field_1972: number;
    // 855 obf: bootstrap.bdh.a._ycv
    private field_1973: number;
    // 855 obf: bootstrap.bdh.a._kth
    field_1974: number;
    // 855 obf: bootstrap.bdh.a._ycw
    private field_1975: boolean;
    // 855 obf: bootstrap.bdh.a._ycy
    private field_1976: boolean;
    // 855 obf: bootstrap.bdh.a._ycz
    private readonly field_1977: IndexedList<Particle>;
    // 855 obf: bootstrap.bdh.a._tvt
    field_1978: boolean;
    // 855 obf: bootstrap.bdh.a._yda
    private field_1979: { method_918: () => number } | null;
    // 855 obf: bootstrap.bdh.a._ydc
    private field_1980: number;
    // 855 obf: bootstrap.bdh.a._yde
    private field_1981: number;
    // 855 obf: bootstrap.bdh.a._ydg
    private field_1982: number;
    // 855 obf: bootstrap.bdh.a._ydi
    private field_1983: number;
    // 855 obf: bootstrap.bdh.a._ydj
    private field_1984: number;
    // 855 obf: bootstrap.bdh.a._ydk
    private field_1985: number;
    // 855 obf: bootstrap.bdh.a._jxh
    private field_1986: number;
    // 855 obf: bootstrap.bdh.a._ydm
    private field_1987: boolean;
    // 855 obf: bootstrap.bdh.a._ydn
    private field_1988: unknown[] | null;
    // 855 obf: bootstrap.bdh.a._jnu
    field_1989!: {
        method_877: () => number;
        method_884: () => number;
        method_885: (arg0: number) => number;
        method_874: () => number;
        method_873: () => number;
        method_876: () => number;
        method_875: () => number;
        method_878: () => number;
        method_879: () => number;
        method_880: () => number;
        method_886: () => number;
        method_882: () => number;
        method_883: () => number;
        method_869: () => number;
        method_830: () => number;
    } | null;

    // 855 obf: bootstrap.bdh.a.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._twm
        field_1968: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_1969 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_1970 = false;
        this.field_1971 = true;
        this.field_1972 = 0;
        this.field_1973 = 0;
        this.field_1974 = 0;
        this.field_1975 = false;
        this.field_1976 = false;
        this.field_1977 = new IndexedList<Particle>();
        this.field_1978 = true;
        this.field_1979 = null;
        this.field_1980 = 0;
        this.field_1981 = 0;
        this.field_1982 = 0;
        this.field_1983 = 0;
        this.field_1984 = 0;
        this.field_1985 = -1;
        this.field_1986 = -1;
        this.field_1987 = false;
        this.field_1988 = null;
        this.method_1(arg0);
    }

    // 855 obf: bootstrap.bdh.a._bg
    method_1(arg0: {
        // 855 obf: bootstrap._twm
        field_1968: unknown;
    }): void {
        if (arg0.field_1968 !== undefined) {
            this.field_1979 = arg0.field_1968 as { method_918: () => number } | null;
            (this.field_1989 as
                | {
                      method_877: () => number;
                      method_884: () => number;
                      method_885: (arg0: number) => number;
                      method_874: () => number;
                      method_873: () => number;
                      method_876: () => number;
                      method_875: () => number;
                      method_878: () => number;
                      method_879: () => unknown;
                      method_880: () => unknown;
                      method_886: () => unknown;
                      method_882: () => unknown;
                      method_883: () => unknown;
                      method_869: () => unknown;
                      method_830: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_852(this.field_1979!.method_918());
            if (this.field_1989 === null) {
                throw new Error('1753 ' + this.field_1979!.method_918());
            }
            this.field_1980 = this.field_1989.method_877();
            this.field_1973 = Date.now() / 1e3;
            const var1 = this.field_1989.method_884();
            if (var1 > 0) {
                this.field_1988 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_1988.length; var2++) {
                    this.field_1988[var2] = ParticleManager.method_889(this.field_1989.method_885(var2));
                }
            }
        } else {
            throw new Error('1754 ');
        }
    }

    // 855 obf: bootstrap.bdh.a._ydp
    method_1720(): unknown {
        return this.field_1979;
    }

    // 855 obf: bootstrap.bdh.a._mbd
    method_852(): unknown {
        return this.field_1989;
    }

    // 855 obf: bootstrap.bdh.a._ydq
    method_853(): Float32Array {
        return this.field_1969;
    }

    // 855 obf: bootstrap.bdh.a._bum
    getParticlesValue(): IndexedList<Particle> {
        return this.field_1977;
    }

    // 855 obf: bootstrap.bdh.a._ydr
    method_1721(): number {
        return this.field_1985;
    }

    // 855 obf: bootstrap.bdh.a._ydt
    method_1722(): number {
        return this.field_1986;
    }

    // 855 obf: bootstrap.bdh.a._ydv
    method_1723(): boolean {
        return this.field_1987;
    }

    // 855 obf: bootstrap.bdh.a._ydx
    method_1724(arg0: number, arg1: number, arg2: boolean): void {
        this.field_1985 = arg0;
        this.field_1986 = arg1;
        this.field_1987 = arg2;
    }

    // 855 obf: bootstrap.bdh.a._ydz
    method_854(): unknown[] | null {
        return this.field_1988;
    }

    // 855 obf: bootstrap.bdh.a._yea
    method_1725(): void {
        this.field_1975 = true;
    }

    // 855 obf: bootstrap.bdh.a._jd
    method_93(): void;
    method_93(this: ParticleEmitter): void {
        this.field_1976 = true;
        for (let var1 = this.field_1977.getFirst(); var1 !== undefined; var1 = this.field_1977.getNext()) {
            ParticleManager.method_894(var1);
        }
        this.field_1970 = false;
        this.field_1971 = true;
        this.field_1972 = 0;
        this.field_1973 = 0;
        this.field_1974 = 0;
        this.field_1975 = false;
        this.field_1976 = false;
        this.field_1977.method_380();
        this.field_1980 = 0;
        this.field_1981 = 0;
        this.field_1982 = 0;
        this.field_1983 = 0;
        this.field_1984 = 0;
        this.field_1985 = -1;
        this.field_1986 = -1;
        this.field_1987 = false;
        this.field_1988 = null;
        this.field_1979 = null;
        this.field_1989 = null;
        field_5587.method_3(this);
    }

    // 855 obf: bootstrap.bdh.a._yec
    method_1726(arg0: number): void {
        for (let var1 = this.field_1977.getFirst(); var1 !== undefined; var1 = this.field_1977.getNext()) {
            const var2 = var1.method_124(arg0);
            if (!var2) {
                this.field_1977.remove();
                ParticleManager.method_894(var1);
            }
        }
    }

    // 855 obf: bootstrap.bdh.a._yee
    method_1727(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_1982 = this.field_1989!.method_874() - this.field_1989!.method_873();
        this.field_1981 = var1 + this.field_1989!.method_873() - this.field_1982 / 2;
        this.field_1984 = this.field_1989!.method_876() - this.field_1989!.method_875();
        this.field_1983 = var2 + this.field_1989!.method_875() - this.field_1984 / 2;
    }

    // 855 obf: bootstrap.bdh.a._yeg
    method_1728(): void {
        this.field_1969[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_1969[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_1969[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = (
            vec3.method_325 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5588
            ) => number[]) &
                typeof vec3.method_325
        )(this.vertexB, this.vertexA, field_5588);
        const var2 = (
            vec3.method_325 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5589
            ) => number[]) &
                typeof vec3.method_325
        )(this.vertexC, this.vertexA, field_5589);
        (
            vec3.method_328 as ((arg0: typeof var2, arg1: typeof var1, arg2: Float32Array<ArrayBufferLike>) => number[]) &
                typeof vec3.method_328
        )(var2, var1, this.tileNormal);
        (vec3.normalize as ((arg0: Float32Array<ArrayBufferLike>) => number[]) & typeof vec3.normalize)(this.tileNormal);
        if (this.field_1989!.method_874() !== 0 || this.field_1989!.method_876() !== 0) {
            this.method_1727();
        }
        this.field_1971 = false;
    }

    // 855 obf: bootstrap.bdh.a._yei
    method_1729(arg0: number[]): void {
        const var1 = this.field_1981 + this.field_1982 * Math.random();
        let var2 = this.field_1983 + this.field_1984 * Math.random();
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

    // 855 obf: bootstrap.bdh.a._yek
    method_1730(arg0: {
        // 855 obf: bootstrap._jaw
        method_856: () => number[];
    }): void {
        const var1 = arg0.method_856();
        if (this.field_1989!.method_874() !== 0 || this.field_1989!.method_876() !== 0) {
            this.method_1729(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 855 obf: bootstrap.bdh.a._yel
    method_1731(arg0: Particle): void {
        const var1 = arg0.method_229();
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

    // 855 obf: bootstrap.bdh.a._yeq
    method_1732(): boolean;
    method_1732(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_893();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_1989!.method_878() / 50;
        (this.method_1730 as ((arg0: typeof var1) => void) & typeof this.method_1730)(var1);
        const var3 = this.field_1989!.method_879();
        this.method_1731(var1);
        const var4 = this.field_1989!.method_880();
        const var5 = this.field_1989!.method_886();
        const var6 = this.field_1989!.method_882();
        const var7 = this.field_1989!.method_883();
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
            this.field_1989!.method_869() !== BufferHeap.field_8,
            this.field_1989!.method_830() !== BufferHeap.field_8
        );
        this.field_1977.method_872(var1);
        return true;
    }

    // 855 obf: bootstrap.bdh.a._yer
    method_1733(arg0: number): void {
        this.field_1980 += arg0 * this.field_1989!.method_877();
        if (this.field_1980 >= 1) {
            let var1 = Math.floor(this.field_1980);
            this.field_1980 -= var1;
            while (var1 > 0) {
                if (!this.method_1732()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 855 obf: bootstrap.bdh.a._rw
    method_124(arg0: unknown): boolean {
        if (!this.field_1970) {
            return false;
        }
        if (!arg0) {
            this.field_1972++;
        }
        if (this.field_1974 + 50 < this.field_1972) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_1973;
        this.method_1726(var2);
        if (!this.field_1976 && !this.field_1975) {
            if (this.field_1971) {
                this.method_1728();
            }
            this.method_1733(var2);
        }
        if (!arg0) {
            this.field_1973 = var1;
        }
        return false;
    }

    // 855 obf: bootstrap.bdh.a._woz
    method_1734(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_1971 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_1971 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_1971 = true;
        }
        this.field_1970 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_1976 = true;
        } else {
            this.field_1976 = false;
        }
        this.field_1974 = this.field_1972;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bdh.b
field_5587 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 855 obf: bootstrap._twm
            field_1968: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 855 obf: bootstrap._twm
            field_1968: unknown;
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

// 855 obf: bootstrap.bdh
export const ParticleEmitter = (arg0: unknown) => {
    return (field_5587.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_5587.get>) & typeof field_5587.get)(arg0);
};

import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 831 obf: bootstrap.bdx.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 831 obf: bootstrap.bdx.b
let field_5298: FastPool<ParticleEmitter>;

// 831 obf: bootstrap.bdx.c
const field_5299 = new Float32Array(3);
// 831 obf: bootstrap.bdx.d
const field_5300 = new Float32Array(3);
// 831 obf: bootstrap.bdx.a
class ParticleEmitterAInstanceImpl {
    // 831 obf: bootstrap.bdx.a._bqf
    vertexA: Float32Array;
    // 831 obf: bootstrap.bdx.a._bqg
    vertexB: Float32Array;
    // 831 obf: bootstrap.bdx.a._bqi
    vertexC: Float32Array;
    // 831 obf: bootstrap.bdx.a._xyf
    private readonly field_1792: Float32Array;
    // 831 obf: bootstrap.bdx.a._boa
    tileNormal: Float32Array;
    // 831 obf: bootstrap.bdx.a._xyg
    private field_1793: boolean;
    // 831 obf: bootstrap.bdx.a._xyh
    private field_1794: boolean;
    // 831 obf: bootstrap.bdx.a._xyj
    private field_1795: number;
    // 831 obf: bootstrap.bdx.a._xyl
    private field_1796: number;
    // 831 obf: bootstrap.bdx.a._kum
    field_1797: number;
    // 831 obf: bootstrap.bdx.a._xyn
    private field_1798: boolean;
    // 831 obf: bootstrap.bdx.a._xyp
    private field_1799: boolean;
    // 831 obf: bootstrap.bdx.a._xyr
    private readonly field_1800: IndexedList<Particle>;
    // 831 obf: bootstrap.bdx.a._tud
    field_1801: boolean;
    // 831 obf: bootstrap.bdx.a._xys
    private field_1802: { method_862: () => number } | null;
    // 831 obf: bootstrap.bdx.a._xyu
    private field_1803: number;
    // 831 obf: bootstrap.bdx.a._xyv
    private field_1804: number;
    // 831 obf: bootstrap.bdx.a._xyx
    private field_1805: number;
    // 831 obf: bootstrap.bdx.a._xyy
    private field_1806: number;
    // 831 obf: bootstrap.bdx.a._xza
    private field_1807: number;
    // 831 obf: bootstrap.bdx.a._xzc
    private field_1808: number;
    // 831 obf: bootstrap.bdx.a._jzk
    private field_1809: number;
    // 831 obf: bootstrap.bdx.a._xzd
    private field_1810: boolean;
    // 831 obf: bootstrap.bdx.a._xze
    private field_1811: unknown[] | null;
    // 831 obf: bootstrap.bdx.a._jqb
    field_1812!: {
        method_969: () => number;
        method_976: () => number;
        method_977: (arg0: number) => number;
        method_966: () => number;
        method_965: () => number;
        method_968: () => number;
        method_967: () => number;
        method_970: () => number;
        method_971: () => number;
        method_972: () => number;
        method_978: () => number;
        method_974: () => number;
        method_975: () => number;
        method_956: () => number;
        method_886: () => number;
    } | null;

    // 831 obf: bootstrap.bdx.a.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._tuv
        field_1791: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_1792 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_1793 = false;
        this.field_1794 = true;
        this.field_1795 = 0;
        this.field_1796 = 0;
        this.field_1797 = 0;
        this.field_1798 = false;
        this.field_1799 = false;
        this.field_1800 = new IndexedList<Particle>();
        this.field_1801 = true;
        this.field_1802 = null;
        this.field_1803 = 0;
        this.field_1804 = 0;
        this.field_1805 = 0;
        this.field_1806 = 0;
        this.field_1807 = 0;
        this.field_1808 = -1;
        this.field_1809 = -1;
        this.field_1810 = false;
        this.field_1811 = null;
        this.method_21(arg0);
    }

    // 831 obf: bootstrap.bdx.a._bg
    method_21(arg0: {
        // 831 obf: bootstrap._tuv
        field_1791: unknown;
    }): void {
        if (arg0.field_1791 !== undefined) {
            this.field_1802 = arg0.field_1791 as { method_862: () => number } | null;
            (this.field_1812 as
                | {
                      method_969: () => number;
                      method_976: () => number;
                      method_977: (arg0: number) => number;
                      method_966: () => number;
                      method_965: () => number;
                      method_968: () => number;
                      method_967: () => number;
                      method_970: () => number;
                      method_971: () => unknown;
                      method_972: () => unknown;
                      method_978: () => unknown;
                      method_974: () => unknown;
                      method_975: () => unknown;
                      method_956: () => unknown;
                      method_886: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_938(this.field_1802!.method_862());
            if (this.field_1812 === null) {
                throw new Error('945 ' + this.field_1802!.method_862());
            }
            this.field_1803 = this.field_1812.method_969();
            this.field_1796 = Date.now() / 1e3;
            const var1 = this.field_1812.method_976();
            if (var1 > 0) {
                this.field_1811 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_1811.length; var2++) {
                    this.field_1811[var2] = ParticleManager.method_982(this.field_1812.method_977(var2));
                }
            }
        } else {
            throw new Error('946 ');
        }
    }

    // 831 obf: bootstrap.bdx.a._xzf
    method_1347(): unknown {
        return this.field_1802;
    }

    // 831 obf: bootstrap.bdx.a._mce
    method_938(): unknown {
        return this.field_1812;
    }

    // 831 obf: bootstrap.bdx.a._xzh
    method_939(): Float32Array {
        return this.field_1792;
    }

    // 831 obf: bootstrap.bdx.a._bvm
    getParticlesValue(): IndexedList<Particle> {
        return this.field_1800;
    }

    // 831 obf: bootstrap.bdx.a._xzj
    method_1348(): number {
        return this.field_1808;
    }

    // 831 obf: bootstrap.bdx.a._xzl
    method_1349(): number {
        return this.field_1809;
    }

    // 831 obf: bootstrap.bdx.a._xzn
    method_1350(): boolean {
        return this.field_1810;
    }

    // 831 obf: bootstrap.bdx.a._xzo
    method_1351(arg0: number, arg1: number, arg2: boolean): void {
        this.field_1808 = arg0;
        this.field_1809 = arg1;
        this.field_1810 = arg2;
    }

    // 831 obf: bootstrap.bdx.a._xzp
    method_940(): unknown[] | null {
        return this.field_1811;
    }

    // 831 obf: bootstrap.bdx.a._xzq
    method_1352(): void {
        this.field_1798 = true;
    }

    // 831 obf: bootstrap.bdx.a._je
    method_420(): void;
    method_420(this: ParticleEmitter): void {
        this.field_1799 = true;
        for (let var1 = this.field_1800.getFirst(); var1 !== undefined; var1 = this.field_1800.getNext()) {
            ParticleManager.method_987(var1);
        }
        this.field_1793 = false;
        this.field_1794 = true;
        this.field_1795 = 0;
        this.field_1796 = 0;
        this.field_1797 = 0;
        this.field_1798 = false;
        this.field_1799 = false;
        this.field_1800.method_154();
        this.field_1803 = 0;
        this.field_1804 = 0;
        this.field_1805 = 0;
        this.field_1806 = 0;
        this.field_1807 = 0;
        this.field_1808 = -1;
        this.field_1809 = -1;
        this.field_1810 = false;
        this.field_1811 = null;
        this.field_1802 = null;
        this.field_1812 = null;
        field_5298.method_23(this);
    }

    // 831 obf: bootstrap.bdx.a._xzs
    method_1353(arg0: number): void {
        for (let var1 = this.field_1800.getFirst(); var1 !== undefined; var1 = this.field_1800.getNext()) {
            const var2 = var1.method_434(arg0);
            if (!var2) {
                this.field_1800.remove();
                ParticleManager.method_987(var1);
            }
        }
    }

    // 831 obf: bootstrap.bdx.a._xzu
    method_1354(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_1805 = this.field_1812!.method_966() - this.field_1812!.method_965();
        this.field_1804 = var1 + this.field_1812!.method_965() - this.field_1805 / 2;
        this.field_1807 = this.field_1812!.method_968() - this.field_1812!.method_967();
        this.field_1806 = var2 + this.field_1812!.method_967() - this.field_1807 / 2;
    }

    // 831 obf: bootstrap.bdx.a._xzv
    method_1355(): void {
        this.field_1792[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_1792[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_1792[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = (
            vec3.method_184 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5299
            ) => number[]) &
                typeof vec3.method_184
        )(this.vertexB, this.vertexA, field_5299);
        const var2 = (
            vec3.method_184 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5300
            ) => number[]) &
                typeof vec3.method_184
        )(this.vertexC, this.vertexA, field_5300);
        (
            vec3.method_187 as ((arg0: typeof var2, arg1: typeof var1, arg2: Float32Array<ArrayBufferLike>) => number[]) &
                typeof vec3.method_187
        )(var2, var1, this.tileNormal);
        (vec3.normalize as ((arg0: Float32Array<ArrayBufferLike>) => number[]) & typeof vec3.normalize)(this.tileNormal);
        if (this.field_1812!.method_966() !== 0 || this.field_1812!.method_968() !== 0) {
            this.method_1354();
        }
        this.field_1794 = false;
    }

    // 831 obf: bootstrap.bdx.a._xzx
    method_1356(arg0: number[]): void {
        const var1 = this.field_1804 + this.field_1805 * Math.random();
        let var2 = this.field_1806 + this.field_1807 * Math.random();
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

    // 831 obf: bootstrap.bdx.a._xzy
    method_1357(arg0: {
        // 831 obf: bootstrap._jdc
        method_943: () => number[];
    }): void {
        const var1 = arg0.method_943();
        if (this.field_1812!.method_966() !== 0 || this.field_1812!.method_968() !== 0) {
            this.method_1356(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 831 obf: bootstrap.bdx.a._xzz
    method_1358(arg0: Particle): void {
        const var1 = arg0.method_942();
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

    // 831 obf: bootstrap.bdx.a._yad
    method_1359(): boolean;
    method_1359(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_986();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_1812!.method_970() / 50;
        (this.method_1357 as ((arg0: typeof var1) => void) & typeof this.method_1357)(var1);
        const var3 = this.field_1812!.method_971();
        this.method_1358(var1);
        const var4 = this.field_1812!.method_972();
        const var5 = this.field_1812!.method_978();
        const var6 = this.field_1812!.method_974();
        const var7 = this.field_1812!.method_975();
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
            this.field_1812!.method_956() !== BufferHeap.field_65,
            this.field_1812!.method_886() !== BufferHeap.field_65
        );
        this.field_1800.method_979(var1);
        return true;
    }

    // 831 obf: bootstrap.bdx.a._yae
    method_1360(arg0: number): void {
        this.field_1803 += arg0 * this.field_1812!.method_969();
        if (this.field_1803 >= 1) {
            let var1 = Math.floor(this.field_1803);
            this.field_1803 -= var1;
            while (var1 > 0) {
                if (!this.method_1359()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 831 obf: bootstrap.bdx.a._sg
    method_434(arg0: unknown): boolean {
        if (!this.field_1793) {
            return false;
        }
        if (!arg0) {
            this.field_1795++;
        }
        if (this.field_1797 + 50 < this.field_1795) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_1796;
        this.method_1353(var2);
        if (!this.field_1799 && !this.field_1798) {
            if (this.field_1794) {
                this.method_1355();
            }
            this.method_1360(var2);
        }
        if (!arg0) {
            this.field_1796 = var1;
        }
        return false;
    }

    // 831 obf: bootstrap.bdx.a._wlk
    method_1361(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_1794 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_1794 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_1794 = true;
        }
        this.field_1793 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_1799 = true;
        } else {
            this.field_1799 = false;
        }
        this.field_1797 = this.field_1795;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bdx.b
field_5298 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 831 obf: bootstrap._tuv
            field_1791: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 831 obf: bootstrap._tuv
            field_1791: unknown;
        }) => void,
        arg3: number
    ) => FastPool<ParticleEmitter>) &
        typeof FastPool
)(
    (arg0) => {
        return new ParticleEmitterAInstanceImpl(arg0);
    },
    undefined,
    ParticleEmitterAInstanceImpl.prototype.method_21,
    80
);

// 831 obf: bootstrap.bdx
export const ParticleEmitter = (arg0: unknown) => {
    return (field_5298.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_5298.get>) & typeof field_5298.get)(arg0);
};

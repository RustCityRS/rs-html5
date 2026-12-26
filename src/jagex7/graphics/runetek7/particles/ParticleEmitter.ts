import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 854 obf: bootstrap.vp.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 854 obf: bootstrap.vp.b
let field_5353: FastPool<ParticleEmitter>;

// 854 obf: bootstrap.vp.c
const field_5354 = new Float32Array(3);
// 854 obf: bootstrap.vp.d
const field_5355 = new Float32Array(3);
// 854 obf: bootstrap.vp.a
class ParticleEmitterAInstanceImpl {
    // 854 obf: bootstrap.vp.a._bpk
    vertexA: Float32Array;
    // 854 obf: bootstrap.vp.a._bpl
    vertexB: Float32Array;
    // 854 obf: bootstrap.vp.a._bpn
    vertexC: Float32Array;
    // 854 obf: bootstrap.vp.a._ybr
    private readonly field_1611: Float32Array;
    // 854 obf: bootstrap.vp.a._bnh
    tileNormal: Float32Array;
    // 854 obf: bootstrap.vp.a._ybt
    private field_1612: boolean;
    // 854 obf: bootstrap.vp.a._ybu
    private field_1613: boolean;
    // 854 obf: bootstrap.vp.a._ybw
    private field_1614: number;
    // 854 obf: bootstrap.vp.a._yby
    private field_1615: number;
    // 854 obf: bootstrap.vp.a._ksl
    field_1616: number;
    // 854 obf: bootstrap.vp.a._yca
    private field_1617: boolean;
    // 854 obf: bootstrap.vp.a._ycb
    private field_1618: boolean;
    // 854 obf: bootstrap.vp.a._ycc
    private readonly field_1619: IndexedList<Particle>;
    // 854 obf: bootstrap.vp.a._twc
    field_1620: boolean;
    // 854 obf: bootstrap.vp.a._ycd
    private field_1621: { method_856: () => number } | null;
    // 854 obf: bootstrap.vp.a._yce
    private field_1622: number;
    // 854 obf: bootstrap.vp.a._ycg
    private field_1623: number;
    // 854 obf: bootstrap.vp.a._yci
    private field_1624: number;
    // 854 obf: bootstrap.vp.a._ycj
    private field_1625: number;
    // 854 obf: bootstrap.vp.a._yck
    private field_1626: number;
    // 854 obf: bootstrap.vp.a._ycm
    private field_1627: number;
    // 854 obf: bootstrap.vp.a._jwz
    private field_1628: number;
    // 854 obf: bootstrap.vp.a._ycn
    private field_1629: boolean;
    // 854 obf: bootstrap.vp.a._yco
    private field_1630: unknown[] | null;
    // 854 obf: bootstrap.vp.a._jno
    field_1631!: {
        method_803: () => number;
        method_815: () => number;
        method_816: (arg0: number) => number;
        method_800: () => number;
        method_799: () => number;
        method_802: () => number;
        method_801: () => number;
        method_804: () => number;
        method_805: () => number;
        method_808: () => number;
        method_817: () => number;
        method_813: () => number;
        method_814: () => number;
        method_812: () => number;
        method_487: () => number;
    } | null;

    // 854 obf: bootstrap.vp.a.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._tww
        field_1610: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_1611 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_1612 = false;
        this.field_1613 = true;
        this.field_1614 = 0;
        this.field_1615 = 0;
        this.field_1616 = 0;
        this.field_1617 = false;
        this.field_1618 = false;
        this.field_1619 = new IndexedList<Particle>();
        this.field_1620 = true;
        this.field_1621 = null;
        this.field_1622 = 0;
        this.field_1623 = 0;
        this.field_1624 = 0;
        this.field_1625 = 0;
        this.field_1626 = 0;
        this.field_1627 = -1;
        this.field_1628 = -1;
        this.field_1629 = false;
        this.field_1630 = null;
        this.method_1(arg0);
    }

    // 854 obf: bootstrap.vp.a._bg
    method_1(arg0: {
        // 854 obf: bootstrap._tww
        field_1610: unknown;
    }): void {
        if (arg0.field_1610 !== undefined) {
            this.field_1621 = arg0.field_1610 as { method_856: () => number } | null;
            (this.field_1631 as
                | {
                      method_803: () => number;
                      method_815: () => number;
                      method_816: (arg0: number) => number;
                      method_800: () => number;
                      method_799: () => number;
                      method_802: () => number;
                      method_801: () => number;
                      method_804: () => number;
                      method_805: () => unknown;
                      method_808: () => unknown;
                      method_817: () => unknown;
                      method_813: () => unknown;
                      method_814: () => unknown;
                      method_812: () => unknown;
                      method_487: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_824(this.field_1621!.method_856());
            if (this.field_1631 === null) {
                throw new Error('1962 ' + this.field_1621!.method_856());
            }
            this.field_1622 = this.field_1631.method_803();
            this.field_1615 = Date.now() / 1e3;
            const var1 = this.field_1631.method_815();
            if (var1 > 0) {
                this.field_1630 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_1630.length; var2++) {
                    this.field_1630[var2] = ParticleManager.method_845(this.field_1631.method_816(var2));
                }
            }
        } else {
            throw new Error('1963 ');
        }
    }

    // 854 obf: bootstrap.vp.a._ycp
    method_1566(): unknown {
        return this.field_1621;
    }

    // 854 obf: bootstrap.vp.a._mbb
    method_824(): unknown {
        return this.field_1631;
    }

    // 854 obf: bootstrap.vp.a._ycq
    method_825(): Float32Array {
        return this.field_1611;
    }

    // 854 obf: bootstrap.vp.a._bva
    getParticlesValue(): IndexedList<Particle> {
        return this.field_1619;
    }

    // 854 obf: bootstrap.vp.a._ycs
    method_1567(): number {
        return this.field_1627;
    }

    // 854 obf: bootstrap.vp.a._yct
    method_1568(): number {
        return this.field_1628;
    }

    // 854 obf: bootstrap.vp.a._ycu
    method_1569(): boolean {
        return this.field_1629;
    }

    // 854 obf: bootstrap.vp.a._ycv
    method_1570(arg0: number, arg1: number, arg2: boolean): void {
        this.field_1627 = arg0;
        this.field_1628 = arg1;
        this.field_1629 = arg2;
    }

    // 854 obf: bootstrap.vp.a._ycx
    method_826(): unknown[] | null {
        return this.field_1630;
    }

    // 854 obf: bootstrap.vp.a._ycy
    method_1571(): void {
        this.field_1617 = true;
    }

    // 854 obf: bootstrap.vp.a._jl
    method_302(): void;
    method_302(this: ParticleEmitter): void {
        this.field_1618 = true;
        for (let var1 = this.field_1619.method_517(); var1 !== undefined; var1 = this.field_1619.method_518()) {
            ParticleManager.method_850(var1);
        }
        this.field_1612 = false;
        this.field_1613 = true;
        this.field_1614 = 0;
        this.field_1615 = 0;
        this.field_1616 = 0;
        this.field_1617 = false;
        this.field_1618 = false;
        this.field_1619.method_64();
        this.field_1622 = 0;
        this.field_1623 = 0;
        this.field_1624 = 0;
        this.field_1625 = 0;
        this.field_1626 = 0;
        this.field_1627 = -1;
        this.field_1628 = -1;
        this.field_1629 = false;
        this.field_1630 = null;
        this.field_1621 = null;
        this.field_1631 = null;
        field_5353.method_3(this);
    }

    // 854 obf: bootstrap.vp.a._yda
    method_1572(arg0: number): void {
        for (let var1 = this.field_1619.method_517(); var1 !== undefined; var1 = this.field_1619.method_518()) {
            const var2 = var1.method_291(arg0);
            if (!var2) {
                this.field_1619.remove();
                ParticleManager.method_850(var1);
            }
        }
    }

    // 854 obf: bootstrap.vp.a._ydc
    method_1573(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_1624 = this.field_1631!.method_800() - this.field_1631!.method_799();
        this.field_1623 = var1 + this.field_1631!.method_799() - this.field_1624 / 2;
        this.field_1626 = this.field_1631!.method_802() - this.field_1631!.method_801();
        this.field_1625 = var2 + this.field_1631!.method_801() - this.field_1626 / 2;
    }

    // 854 obf: bootstrap.vp.a._ydd
    method_1574(): void {
        this.field_1611[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_1611[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_1611[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5354
            ) => number[]) &
                typeof vec3.method_23
        )(this.vertexB, this.vertexA, field_5354);
        const var2 = (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5355
            ) => number[]) &
                typeof vec3.method_23
        )(this.vertexC, this.vertexA, field_5355);
        (
            vec3.method_26 as ((arg0: typeof var2, arg1: typeof var1, arg2: Float32Array<ArrayBufferLike>) => number[]) &
                typeof vec3.method_26
        )(var2, var1, this.tileNormal);
        (vec3.normalize as ((arg0: Float32Array<ArrayBufferLike>) => number[]) & typeof vec3.normalize)(this.tileNormal);
        if (this.field_1631!.method_800() !== 0 || this.field_1631!.method_802() !== 0) {
            this.method_1573();
        }
        this.field_1613 = false;
    }

    // 854 obf: bootstrap.vp.a._ydf
    method_1575(arg0: number[]): void {
        const var1 = this.field_1623 + this.field_1624 * Math.random();
        let var2 = this.field_1625 + this.field_1626 * Math.random();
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

    // 854 obf: bootstrap.vp.a._ydg
    method_1576(arg0: {
        // 854 obf: bootstrap._jax
        method_829: () => number[];
    }): void {
        const var1 = arg0.method_829();
        if (this.field_1631!.method_800() !== 0 || this.field_1631!.method_802() !== 0) {
            this.method_1575(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 854 obf: bootstrap.vp.a._ydi
    method_1577(arg0: Particle): void {
        const var1 = arg0.method_828();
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

    // 854 obf: bootstrap.vp.a._ydm
    method_1578(): boolean;
    method_1578(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_849();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_1631!.method_804() / 50;
        (this.method_1576 as ((arg0: typeof var1) => void) & typeof this.method_1576)(var1);
        const var3 = this.field_1631!.method_805();
        this.method_1577(var1);
        const var4 = this.field_1631!.method_808();
        const var5 = this.field_1631!.method_817();
        const var6 = this.field_1631!.method_813();
        const var7 = this.field_1631!.method_814();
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
            this.field_1631!.method_812() !== BufferHeap.field_8,
            this.field_1631!.method_487() !== BufferHeap.field_8
        );
        this.field_1619.method_842(var1);
        return true;
    }

    // 854 obf: bootstrap.vp.a._ydo
    method_1579(arg0: number): void {
        this.field_1622 += arg0 * this.field_1631!.method_803();
        if (this.field_1622 >= 1) {
            let var1 = Math.floor(this.field_1622);
            this.field_1622 -= var1;
            while (var1 > 0) {
                if (!this.method_1578()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 854 obf: bootstrap.vp.a._rz
    method_291(arg0: unknown): boolean {
        if (!this.field_1612) {
            return false;
        }
        if (!arg0) {
            this.field_1614++;
        }
        if (this.field_1616 + 50 < this.field_1614) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_1615;
        this.method_1572(var2);
        if (!this.field_1618 && !this.field_1617) {
            if (this.field_1613) {
                this.method_1574();
            }
            this.method_1579(var2);
        }
        if (!arg0) {
            this.field_1615 = var1;
        }
        return false;
    }

    // 854 obf: bootstrap.vp.a._wpi
    method_1580(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_1613 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_1613 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_1613 = true;
        }
        this.field_1612 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_1618 = true;
        } else {
            this.field_1618 = false;
        }
        this.field_1616 = this.field_1614;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.vp.b
field_5353 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 854 obf: bootstrap._tww
            field_1610: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 854 obf: bootstrap._tww
            field_1610: unknown;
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

// 854 obf: bootstrap.vp
export const ParticleEmitter = (arg0: unknown) => {
    return (field_5353.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_5353.get>) & typeof field_5353.get)(arg0);
};

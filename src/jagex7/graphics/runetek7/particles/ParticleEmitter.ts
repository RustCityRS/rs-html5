import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 789 obf: bootstrap.ut.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 789 obf: bootstrap.ut.b
let field_5261: FastPool<ParticleEmitter>;

// 789 obf: bootstrap.ut.c
const field_5262 = new Float32Array(3);
// 789 obf: bootstrap.ut.d
const field_5263 = new Float32Array(3);
// 789 obf: bootstrap.ut.a
class ParticleEmitterAInstanceImpl {
    // 789 obf: bootstrap.ut.a._bpb
    vertexA: Float32Array;
    // 789 obf: bootstrap.ut.a._bpd
    vertexB: Float32Array;
    // 789 obf: bootstrap.ut.a._bpf
    vertexC: Float32Array;
    // 789 obf: bootstrap.ut.a._wvk
    private readonly field_1631: Float32Array;
    // 789 obf: bootstrap.ut.a._bmu
    tileNormal: Float32Array;
    // 789 obf: bootstrap.ut.a._wvm
    private field_1632: boolean;
    // 789 obf: bootstrap.ut.a._wvo
    private field_1633: boolean;
    // 789 obf: bootstrap.ut.a._wvq
    private field_1634: number;
    // 789 obf: bootstrap.ut.a._wvs
    private field_1635: number;
    // 789 obf: bootstrap.ut.a._kkh
    field_1636: number;
    // 789 obf: bootstrap.ut.a._wvt
    private field_1637: boolean;
    // 789 obf: bootstrap.ut.a._wvu
    private field_1638: boolean;
    // 789 obf: bootstrap.ut.a._wvw
    private readonly field_1639: IndexedList<Particle>;
    // 789 obf: bootstrap.ut.a._sww
    field_1640: boolean;
    // 789 obf: bootstrap.ut.a._wvx
    private field_1641: { method_919: () => number } | null;
    // 789 obf: bootstrap.ut.a._wvy
    private field_1642: number;
    // 789 obf: bootstrap.ut.a._wwa
    private field_1643: number;
    // 789 obf: bootstrap.ut.a._wwb
    private field_1644: number;
    // 789 obf: bootstrap.ut.a._wwd
    private field_1645: number;
    // 789 obf: bootstrap.ut.a._wwf
    private field_1646: number;
    // 789 obf: bootstrap.ut.a._wwh
    private field_1647: number;
    // 789 obf: bootstrap.ut.a._joz
    private field_1648: number;
    // 789 obf: bootstrap.ut.a._wwj
    private field_1649: boolean;
    // 789 obf: bootstrap.ut.a._wwl
    private field_1650: unknown[] | null;
    // 789 obf: bootstrap.ut.a._jey
    field_1486!: {
        method_746: () => number;
        method_765: () => number;
        method_766: (arg0: number) => number;
        method_743: () => number;
        method_742: () => number;
        method_745: () => number;
        method_744: () => number;
        method_748: () => number;
        method_749: () => number;
        method_754: () => number;
        method_767: () => number;
        method_763: () => number;
        method_764: () => number;
        method_761: () => number;
        method_762: () => number;
    } | null;

    // 789 obf: bootstrap.ut.a.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._sxs
        field_1630: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_1631 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_1632 = false;
        this.field_1633 = true;
        this.field_1634 = 0;
        this.field_1635 = 0;
        this.field_1636 = 0;
        this.field_1637 = false;
        this.field_1638 = false;
        this.field_1639 = new IndexedList<Particle>();
        this.field_1640 = true;
        this.field_1641 = null;
        this.field_1642 = 0;
        this.field_1643 = 0;
        this.field_1644 = 0;
        this.field_1645 = 0;
        this.field_1646 = 0;
        this.field_1647 = -1;
        this.field_1648 = -1;
        this.field_1649 = false;
        this.field_1650 = null;
        this.method_27(arg0);
    }

    // 789 obf: bootstrap.ut.a._bi
    method_27(arg0: {
        // 789 obf: bootstrap._sxs
        field_1630: unknown;
    }): void {
        if (arg0.field_1630 !== undefined) {
            this.field_1641 = arg0.field_1630 as { method_919: () => number } | null;
            (this.field_1486 as
                | {
                      method_746: () => number;
                      method_765: () => number;
                      method_766: (arg0: number) => number;
                      method_743: () => number;
                      method_742: () => number;
                      method_745: () => number;
                      method_744: () => number;
                      method_748: () => number;
                      method_749: () => unknown;
                      method_754: () => unknown;
                      method_767: () => unknown;
                      method_763: () => unknown;
                      method_764: () => unknown;
                      method_761: () => unknown;
                      method_762: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_774(this.field_1641!.method_919());
            if (this.field_1486 === null) {
                throw new Error('1365 ' + this.field_1641!.method_919());
            }
            this.field_1642 = this.field_1486.method_746();
            this.field_1635 = Date.now() / 1e3;
            const var1 = this.field_1486.method_765();
            if (var1 > 0) {
                this.field_1650 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_1650.length; var2++) {
                    this.field_1650[var2] = ParticleManager.method_966(this.field_1486.method_766(var2));
                }
            }
        } else {
            throw new Error('1366 ');
        }
    }

    // 789 obf: bootstrap.ut.a._wwn
    method_1596(): unknown {
        return this.field_1641;
    }

    // 789 obf: bootstrap.ut.a._lqs
    method_774(): unknown {
        return this.field_1486;
    }

    // 789 obf: bootstrap.ut.a._wwp
    method_775(): Float32Array {
        return this.field_1631;
    }

    // 789 obf: bootstrap.ut.a._bus
    getParticlesValue(): IndexedList<Particle> {
        return this.field_1639;
    }

    // 789 obf: bootstrap.ut.a._wwq
    method_1597(): number {
        return this.field_1647;
    }

    // 789 obf: bootstrap.ut.a._wwr
    method_1598(): number {
        return this.field_1648;
    }

    // 789 obf: bootstrap.ut.a._wwt
    method_1599(): boolean {
        return this.field_1649;
    }

    // 789 obf: bootstrap.ut.a._wwv
    method_1600(arg0: number, arg1: number, arg2: boolean): void {
        this.field_1647 = arg0;
        this.field_1648 = arg1;
        this.field_1649 = arg2;
    }

    // 789 obf: bootstrap.ut.a._www
    method_776(): unknown[] | null {
        return this.field_1650;
    }

    // 789 obf: bootstrap.ut.a._wwx
    method_1601(): void {
        this.field_1637 = true;
    }

    // 789 obf: bootstrap.ut.a._jc
    method_135(): void;
    method_135(this: ParticleEmitter): void {
        this.field_1638 = true;
        for (let var1 = this.field_1639.method_150(); var1 !== undefined; var1 = this.field_1639.method_151()) {
            ParticleManager.method_971(var1);
        }
        this.field_1632 = false;
        this.field_1633 = true;
        this.field_1634 = 0;
        this.field_1635 = 0;
        this.field_1636 = 0;
        this.field_1637 = false;
        this.field_1638 = false;
        this.field_1639.method_444();
        this.field_1642 = 0;
        this.field_1643 = 0;
        this.field_1644 = 0;
        this.field_1645 = 0;
        this.field_1646 = 0;
        this.field_1647 = -1;
        this.field_1648 = -1;
        this.field_1649 = false;
        this.field_1650 = null;
        this.field_1641 = null;
        this.field_1486 = null;
        field_5261.method_29(this);
    }

    // 789 obf: bootstrap.ut.a._wwy
    method_1602(arg0: number): void {
        for (let var1 = this.field_1639.method_150(); var1 !== undefined; var1 = this.field_1639.method_151()) {
            const var2 = var1.method_142(arg0);
            if (!var2) {
                this.field_1639.remove();
                ParticleManager.method_971(var1);
            }
        }
    }

    // 789 obf: bootstrap.ut.a._wwz
    method_1603(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_1644 = this.field_1486!.method_743() - this.field_1486!.method_742();
        this.field_1643 = var1 + this.field_1486!.method_742() - this.field_1644 / 2;
        this.field_1646 = this.field_1486!.method_745() - this.field_1486!.method_744();
        this.field_1645 = var2 + this.field_1486!.method_744() - this.field_1646 / 2;
    }

    // 789 obf: bootstrap.ut.a._wxb
    method_1604(): void {
        this.field_1631[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_1631[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_1631[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = (
            vec3.method_370 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5262
            ) => number[]) &
                typeof vec3.method_370
        )(this.vertexB, this.vertexA, field_5262);
        const var2 = (
            vec3.method_370 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: typeof field_5263
            ) => number[]) &
                typeof vec3.method_370
        )(this.vertexC, this.vertexA, field_5263);
        (
            vec3.method_373 as ((arg0: typeof var2, arg1: typeof var1, arg2: Float32Array<ArrayBufferLike>) => number[]) &
                typeof vec3.method_373
        )(var2, var1, this.tileNormal);
        (vec3.normalize as ((arg0: Float32Array<ArrayBufferLike>) => number[]) & typeof vec3.normalize)(this.tileNormal);
        if (this.field_1486!.method_743() !== 0 || this.field_1486!.method_745() !== 0) {
            this.method_1603();
        }
        this.field_1633 = false;
    }

    // 789 obf: bootstrap.ut.a._wxc
    method_1605(arg0: number[]): void {
        const var1 = this.field_1643 + this.field_1644 * Math.random();
        let var2 = this.field_1645 + this.field_1646 * Math.random();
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

    // 789 obf: bootstrap.ut.a._wxe
    method_1606(arg0: {
        // 789 obf: bootstrap._isd
        method_778: () => number[];
    }): void {
        const var1 = arg0.method_778();
        if (this.field_1486!.method_743() !== 0 || this.field_1486!.method_745() !== 0) {
            this.method_1605(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 789 obf: bootstrap.ut.a._wxg
    method_1607(arg0: Particle): void {
        const var1 = arg0.method_573();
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

    // 789 obf: bootstrap.ut.a._wxj
    method_1608(): boolean;
    method_1608(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_970();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_1486!.method_748() / 50;
        (this.method_1606 as ((arg0: typeof var1) => void) & typeof this.method_1606)(var1);
        const var3 = this.field_1486!.method_749();
        this.method_1607(var1);
        const var4 = this.field_1486!.method_754();
        const var5 = this.field_1486!.method_767();
        const var6 = this.field_1486!.method_763();
        const var7 = this.field_1486!.method_764();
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
            this.field_1486!.method_761() !== BufferHeap.field_70,
            this.field_1486!.method_762() !== BufferHeap.field_70
        );
        this.field_1639.method_519(var1);
        return true;
    }

    // 789 obf: bootstrap.ut.a._wxk
    method_1609(arg0: number): void {
        this.field_1642 += arg0 * this.field_1486!.method_746();
        if (this.field_1642 >= 1) {
            let var1 = Math.floor(this.field_1642);
            this.field_1642 -= var1;
            while (var1 > 0) {
                if (!this.method_1608()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 789 obf: bootstrap.ut.a._rm
    method_142(arg0: unknown): boolean {
        if (!this.field_1632) {
            return false;
        }
        if (!arg0) {
            this.field_1634++;
        }
        if (this.field_1636 + 50 < this.field_1634) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_1635;
        this.method_1602(var2);
        if (!this.field_1638 && !this.field_1637) {
            if (this.field_1633) {
                this.method_1604();
            }
            this.method_1609(var2);
        }
        if (!arg0) {
            this.field_1635 = var1;
        }
        return false;
    }

    // 789 obf: bootstrap.ut.a._vmf
    method_1610(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_1633 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_1633 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_1633 = true;
        }
        this.field_1632 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_1638 = true;
        } else {
            this.field_1638 = false;
        }
        this.field_1636 = this.field_1634;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.ut.b
field_5261 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 789 obf: bootstrap._sxs
            field_1630: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 789 obf: bootstrap._sxs
            field_1630: unknown;
        }) => void,
        arg3: number
    ) => FastPool<ParticleEmitter>) &
        typeof FastPool
)(
    (arg0) => {
        return new ParticleEmitterAInstanceImpl(arg0);
    },
    undefined,
    ParticleEmitterAInstanceImpl.prototype.method_27,
    80
);

// 789 obf: bootstrap.ut
export const ParticleEmitter = (arg0: unknown) => {
    return (field_5261.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_5261.get>) & typeof field_5261.get)(arg0);
};

import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import type { Particle } from './Particle';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { FastPool } from '../../../datastructure/FastPool';
import { IndexedList } from '../../../datastructure/IndexedList';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleManager } from './ParticleManager';

// 858 obf: bootstrap.bor.a
export type ParticleEmitter = ParticleEmitterAInstanceImpl;
// 858 obf: bootstrap.bor.b
let field_3085: FastPool<ParticleEmitter>;

// 858 obf: bootstrap.bor.c
const field_3086 = new Float32Array(3);
// 858 obf: bootstrap.bor.d
const field_3087 = new Float32Array(3);
// 858 obf: bootstrap.bor.a
class ParticleEmitterAInstanceImpl {
    // 858 obf: bootstrap.bor.a._bpw
    vertexA: Float32Array;
    // 858 obf: bootstrap.bor.a._bpy
    vertexB: Float32Array;
    // 858 obf: bootstrap.bor.a._bqa
    vertexC: Float32Array;
    // 858 obf: bootstrap.bor.a._ycb
    private readonly field_819: Float32Array;
    // 858 obf: bootstrap.bor.a._bnt
    tileNormal: Float32Array;
    // 858 obf: bootstrap.bor.a._ycc
    private field_820: boolean;
    // 858 obf: bootstrap.bor.a._yce
    private field_821: boolean;
    // 858 obf: bootstrap.bor.a._ycf
    private field_822: number;
    // 858 obf: bootstrap.bor.a._ych
    private field_823: number;
    // 858 obf: bootstrap.bor.a._kss
    field_824: number;
    // 858 obf: bootstrap.bor.a._ycj
    private field_825: boolean;
    // 858 obf: bootstrap.bor.a._ycl
    private field_826: boolean;
    // 858 obf: bootstrap.bor.a._ycn
    private readonly field_827: IndexedList<Particle>;
    // 858 obf: bootstrap.bor.a._tut
    field_828: boolean;
    // 858 obf: bootstrap.bor.a._ycp
    private field_829: { method_351: () => number } | null;
    // 858 obf: bootstrap.bor.a._ycr
    private field_830: number;
    // 858 obf: bootstrap.bor.a._yct
    private field_831: number;
    // 858 obf: bootstrap.bor.a._ycu
    private field_832: number;
    // 858 obf: bootstrap.bor.a._ycv
    private field_833: number;
    // 858 obf: bootstrap.bor.a._ycw
    private field_834: number;
    // 858 obf: bootstrap.bor.a._ycy
    private field_835: number;
    // 858 obf: bootstrap.bor.a._jxr
    private field_836: number;
    // 858 obf: bootstrap.bor.a._yda
    private field_837: boolean;
    // 858 obf: bootstrap.bor.a._ydb
    private field_838: unknown[] | null;
    // 858 obf: bootstrap.bor.a._joa
    field_839!: {
        method_329: () => number;
        method_339: () => number;
        method_340: (arg0: number) => number;
        method_326: () => number;
        method_325: () => number;
        method_328: () => number;
        method_327: () => number;
        method_330: () => number;
        method_331: () => number;
        method_334: () => number;
        method_341: () => number;
        method_337: () => number;
        method_338: () => number;
        method_336: () => number;
        method_60: () => number;
    } | null;

    // 858 obf: bootstrap.bor.a.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._tvm
        field_818: unknown;
    }) {
        this.vertexA = new Float32Array(3);
        this.vertexB = new Float32Array(3);
        this.vertexC = new Float32Array(3);
        this.field_819 = new Float32Array(3);
        this.tileNormal = new Float32Array(3);
        this.field_820 = false;
        this.field_821 = true;
        this.field_822 = 0;
        this.field_823 = 0;
        this.field_824 = 0;
        this.field_825 = false;
        this.field_826 = false;
        this.field_827 = new IndexedList<Particle>();
        this.field_828 = true;
        this.field_829 = null;
        this.field_830 = 0;
        this.field_831 = 0;
        this.field_832 = 0;
        this.field_833 = 0;
        this.field_834 = 0;
        this.field_835 = -1;
        this.field_836 = -1;
        this.field_837 = false;
        this.field_838 = null;
        this.method_7(arg0);
    }

    // 858 obf: bootstrap.bor.a._bf
    method_7(arg0: {
        // 858 obf: bootstrap._tvm
        field_818: unknown;
    }): void {
        if (arg0.field_818 !== undefined) {
            this.field_829 = arg0.field_818 as { method_351: () => number } | null;
            (this.field_839 as
                | {
                      method_329: () => number;
                      method_339: () => number;
                      method_340: (arg0: number) => number;
                      method_326: () => number;
                      method_325: () => number;
                      method_328: () => number;
                      method_327: () => number;
                      method_330: () => number;
                      method_331: () => unknown;
                      method_334: () => unknown;
                      method_341: () => unknown;
                      method_337: () => unknown;
                      method_338: () => unknown;
                      method_336: () => unknown;
                      method_60: () => unknown;
                  }
                | ParticleEmitterTemplate
                | null) = ParticleManager.method_356(this.field_829!.method_351());
            if (this.field_839 === null) {
                throw new Error('1828 ' + this.field_829!.method_351());
            }
            this.field_830 = this.field_839.method_329();
            this.field_823 = Date.now() / 1e3;
            const var1 = this.field_839.method_339();
            if (var1 > 0) {
                this.field_838 = new Array<unknown>(var1);
                for (let var2 = 0; var2 < this.field_838.length; var2++) {
                    this.field_838[var2] = ParticleManager.method_502(this.field_839.method_340(var2));
                }
            }
        } else {
            throw new Error('1829 ');
        }
    }

    // 858 obf: bootstrap.bor.a._ydd
    method_790(): unknown {
        return this.field_829;
    }

    // 858 obf: bootstrap.bor.a._maz
    method_356(): unknown {
        return this.field_839;
    }

    // 858 obf: bootstrap.bor.a._yde
    method_357(): Float32Array {
        return this.field_819;
    }

    // 858 obf: bootstrap.bor.a._bvr
    getParticlesValue(): IndexedList<Particle> {
        return this.field_827;
    }

    // 858 obf: bootstrap.bor.a._ydf
    method_791(): number {
        return this.field_835;
    }

    // 858 obf: bootstrap.bor.a._ydh
    method_792(): number {
        return this.field_836;
    }

    // 858 obf: bootstrap.bor.a._ydj
    method_793(): boolean {
        return this.field_837;
    }

    // 858 obf: bootstrap.bor.a._ydl
    method_794(arg0: number, arg1: number, arg2: boolean): void {
        this.field_835 = arg0;
        this.field_836 = arg1;
        this.field_837 = arg2;
    }

    // 858 obf: bootstrap.bor.a._ydm
    method_358(): unknown[] | null {
        return this.field_838;
    }

    // 858 obf: bootstrap.bor.a._ydo
    method_795(): void {
        this.field_825 = true;
    }

    // 858 obf: bootstrap.bor.a._iv
    destroy(): void;
    destroy(this: ParticleEmitter): void {
        this.field_826 = true;
        for (let var1 = this.field_827.getFirst(); var1 !== undefined; var1 = this.field_827.getNext()) {
            ParticleManager.method_507(var1);
        }
        this.field_820 = false;
        this.field_821 = true;
        this.field_822 = 0;
        this.field_823 = 0;
        this.field_824 = 0;
        this.field_825 = false;
        this.field_826 = false;
        this.field_827.reset();
        this.field_830 = 0;
        this.field_831 = 0;
        this.field_832 = 0;
        this.field_833 = 0;
        this.field_834 = 0;
        this.field_835 = -1;
        this.field_836 = -1;
        this.field_837 = false;
        this.field_838 = null;
        this.field_829 = null;
        this.field_839 = null;
        field_3085.destruct(this);
    }

    // 858 obf: bootstrap.bor.a._ydp
    method_796(arg0: number): void {
        for (let var1 = this.field_827.getFirst(); var1 !== undefined; var1 = this.field_827.getNext()) {
            const var2 = var1.mainLogic(arg0);
            if (!var2) {
                this.field_827.remove();
                ParticleManager.method_507(var1);
            }
        }
    }

    // 858 obf: bootstrap.bor.a._ydr
    method_797(): void {
        const var1 = Math.atan2(this.tileNormal[2], this.tileNormal[0]);
        const var2 = Math.atan2(
            this.tileNormal[1],
            Math.sqrt(this.tileNormal[0] * this.tileNormal[0] + this.tileNormal[2] * this.tileNormal[2])
        );
        this.field_832 = this.field_839!.method_326() - this.field_839!.method_325();
        this.field_831 = var1 + this.field_839!.method_325() - this.field_832 / 2;
        this.field_834 = this.field_839!.method_328() - this.field_839!.method_327();
        this.field_833 = var2 + this.field_839!.method_327() - this.field_834 / 2;
    }

    // 858 obf: bootstrap.bor.a._yds
    method_798(): void {
        this.field_819[0] = (this.vertexA[0] + this.vertexB[0] + this.vertexC[0]) / 3;
        this.field_819[1] = (this.vertexA[1] + this.vertexB[1] + this.vertexC[1]) / 3;
        this.field_819[2] = (this.vertexA[2] + this.vertexB[2] + this.vertexC[2]) / 3;
        const var1 = vec3.subtract(this.vertexB, this.vertexA, field_3086);
        const var2 = vec3.subtract(this.vertexC, this.vertexA, field_3087);
        vec3.cross(var2, var1, this.tileNormal);
        vec3.normalize(this.tileNormal);
        if (this.field_839!.method_326() !== 0 || this.field_839!.method_328() !== 0) {
            this.method_797();
        }
        this.field_821 = false;
    }

    // 858 obf: bootstrap.bor.a._ydt
    method_799(arg0: number[]): void {
        const var1 = this.field_831 + this.field_832 * Math.random();
        let var2 = this.field_833 + this.field_834 * Math.random();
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

    // 858 obf: bootstrap.bor.a._ydv
    method_800(arg0: {
        // 858 obf: bootstrap._jay
        method_360: () => number[];
    }): void {
        const var1 = arg0.method_360();
        if (this.field_839!.method_326() !== 0 || this.field_839!.method_328() !== 0) {
            this.method_799(var1);
        } else {
            vec3.set(this.tileNormal, var1);
        }
    }

    // 858 obf: bootstrap.bor.a._ydx
    method_801(arg0: Particle): void {
        const var1 = arg0.getPosition();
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

    // 858 obf: bootstrap.bor.a._yea
    method_802(): boolean;
    method_802(this: ParticleEmitter): boolean {
        const var1 = ParticleManager.method_506();
        if (var1 === undefined) {
            return false;
        }
        const var2 = this.field_839!.method_330() / 50;
        (this.method_800 as ((arg0: typeof var1) => void) & typeof this.method_800)(var1);
        const var3 = this.field_839!.method_331();
        this.method_801(var1);
        const var4 = this.field_839!.method_334();
        const var5 = this.field_839!.method_341();
        const var6 = this.field_839!.method_337();
        const var7 = this.field_839!.method_338();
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
            this.field_839!.method_336() !== BufferHeap.FLOAT32_MIN,
            this.field_839!.method_60() !== BufferHeap.FLOAT32_MIN
        );
        this.field_827.method_499(var1);
        return true;
    }

    // 858 obf: bootstrap.bor.a._yeb
    method_803(arg0: number): void {
        this.field_830 += arg0 * this.field_839!.method_329();
        if (this.field_830 >= 1) {
            let var1 = Math.floor(this.field_830);
            this.field_830 -= var1;
            while (var1 > 0) {
                if (!this.method_802()) {
                    break;
                }
                var1--;
            }
        }
    }

    // 858 obf: bootstrap.bor.a._rv
    mainLogic(arg0: unknown): boolean {
        if (!this.field_820) {
            return false;
        }
        if (!arg0) {
            this.field_822++;
        }
        if (this.field_824 + 50 < this.field_822) {
            return true;
        }
        const var1 = Date.now() / 1e3;
        const var2 = var1 - this.field_823;
        this.method_796(var2);
        if (!this.field_826 && !this.field_825) {
            if (this.field_821) {
                this.method_798();
            }
            this.method_803(var2);
        }
        if (!arg0) {
            this.field_823 = var1;
        }
        return false;
    }

    // 858 obf: bootstrap.bor.a._won
    method_804(arg0: number[], arg1: number[], arg2: number[]): void {
        if (arg0[0] !== this.vertexA[0] || arg0[1] !== this.vertexA[1] || arg0[2] !== this.vertexA[2]) {
            this.vertexA[0] = arg0[0];
            this.vertexA[1] = arg0[1];
            this.vertexA[2] = arg0[2];
            this.field_821 = true;
        }
        if (arg1[0] !== this.vertexB[0] || arg1[1] !== this.vertexB[1] || arg1[2] !== this.vertexB[2]) {
            this.vertexB[0] = arg1[0];
            this.vertexB[1] = arg1[1];
            this.vertexB[2] = arg1[2];
            this.field_821 = true;
        }
        if (arg2[0] !== this.vertexC[0] || arg2[1] !== this.vertexC[1] || arg2[2] !== this.vertexC[2]) {
            this.vertexC[0] = arg2[0];
            this.vertexC[1] = arg2[1];
            this.vertexC[2] = arg2[2];
            this.field_821 = true;
        }
        this.field_820 = true;
        if (this.vertexA[0] === this.vertexB[0] && this.vertexA[0] === this.vertexC[0] && this.vertexA[1] === this.vertexB[1] && this.vertexA[1] === this.vertexC[1] && this.vertexA[2] === this.vertexB[2] && this.vertexA[2] === this.vertexC[2]) {
            this.field_826 = true;
        } else {
            this.field_826 = false;
        }
        this.field_824 = this.field_822;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.bor.b
field_3085 = new (
    FastPool as (new (
        arg0: (arg0: {
            // 858 obf: bootstrap._tvm
            field_818: unknown;
        }) => ParticleEmitter,
        arg1: undefined,
        arg2: (arg0: {
            // 858 obf: bootstrap._tvm
            field_818: unknown;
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

// 858 obf: bootstrap.bor
export const ParticleEmitter = (arg0: unknown) => {
    return (field_3085.get as ((arg0_2: typeof arg0) => ReturnType<typeof field_3085.get>) & typeof field_3085.get)(arg0);
};

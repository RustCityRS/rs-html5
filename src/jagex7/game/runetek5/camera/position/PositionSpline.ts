import { GameShell } from '../../../../framework/baseapp/GameShell';
import { SplineMovement } from '../SplineMovement';
import { BSplineCubic } from '../spline/BSplineCubic';

// 858 obf: bootstrap.bvq.a
// 858 obf: bootstrap.bvq
export class PositionSpline {
    #field_1 = false;
    readonly #field_2: BSplineCubic[];
    readonly #field_3: number[];
    #field_4 = 0;
    #field_5 = 0;
    #field_6 = 0;
    readonly #field_7;
    readonly #field_8: number[];
    readonly #field_9: number[];
    readonly #field_10: number[];

    // 858 obf: bootstrap.bvq.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bdr
        field_1944: number;
    }) {
        this.#field_2 = [];
        this.#field_3 = [];
        this.#field_7 = SplineMovement.field_1941;
        this.#field_8 = [];
        this.#field_9 = [];
        this.#field_10 = [];
        if (arg0 !== undefined && arg0.field_1944 !== undefined) {
            this.#field_7 = arg0.field_1944;
        } else {
            throw new Error('883 ');
        }
    }

    // 858 obf: bootstrap.bvq._bdg
    method_2238(arg0: BSplineCubic, arg1?: number): void {
        this.#field_1 = true;
        this.#field_2.push(arg0);
        if (arg1 !== undefined) {
            this.#field_3.push(arg1);
        } else {
            this.#field_3.push(0);
        }
    }

    // 858 obf: bootstrap.bvq._bdi
    method_2239(arg0: number, arg1: number): void {
        if (this.#field_7 !== SplineMovement.field_1943) {
            throw new Error('882 ');
        }
        this.#field_8.push(arg0);
        this.#field_9.push(arg1);
    }

    // 858 obf: bootstrap.bvq._jp
    update(arg0: number, arg1: Float32Array | Float64Array | number[], arg2: unknown): undefined {
        let var1 = this.#field_2[0];
        if (this.#field_3[0] > 0) {
            if (this.#field_3[0] >= arg0) {
                this.#field_3[0] -= arg0;
                return;
            } else {
                arg0 -= this.#field_3[0];
                this.#field_3[0] = 0;
            }
        }
        let var2_2 = var1.getWorldDistance();
        if (this.#field_4 >= var2_2) {
            if (this.#field_2.length === 1) {
                return;
            }
            if (this.#field_3[1] >= arg0) {
                this.#field_3[1] -= arg0;
                return;
            } else {
                arg0 -= this.#field_3[1];
                this.#field_3[1] = 0;
                this.#field_2.shift();
                this.#field_3.shift();
                this.#field_8.shift();
                this.#field_9.shift();
                this.#field_10.shift();
                this.#field_4 = 0;
                this.#field_5 = 0;
                this.#field_6 = 0;
                var1 = this.#field_2[0];
                var2_2 = var1.getWorldDistance();
            }
        }
        if (this.#field_7 === SplineMovement.field_1943) {
            const var3_2 = var1.method_2228();
            while (arg0 > 0) {
                this.#field_6 = SplineMovement.method_2236(this.#field_5, var3_2, this.#field_8[0], this.#field_9[0]);
                this.#field_5 += this.#field_6;
                arg0--;
            }
            this.#field_4 = var1.method_2231(this.#field_5);
            return;
        }
        if (this.#field_7 === SplineMovement.field_1941) {
            this.#field_6 = SplineMovement.method_2236(this.#field_4, var2_2, this.#field_8[0], this.#field_9[0], this.#field_10[0]) * arg0;
        } else {
            const var4_2 = arg0 / GameShell.field_916;
            this.#field_6 = SplineMovement.method_2237(this.#field_4, var2_2, var4_2, this.#field_6, arg1, arg2 as unknown[]);
        }
        this.#field_4 += this.#field_6;
        if (this.#field_4 > var2_2) {
            this.#field_4 = var2_2;
        }
    }

    // 858 obf: bootstrap.bvq._jn
    ready(): boolean {
        return this.#field_1 && this.#field_2[0] !== undefined;
    }

    // 858 obf: bootstrap.bvq._bdk
    method_2240(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bvq._bdm
    method_2264(): boolean {
        return this.#field_4 >= this.#field_2[0].getWorldDistance();
    }

    // 858 obf: bootstrap.bvq._bdo
    getPosition(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 858 obf: bootstrap.bvq._bdq
    method_2249(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 858 obf: bootstrap.bvq._jz
    method_1457(
        arg0: {
            // 858 obf: bootstrap._jed
            g1: () => number;

            // 858 obf: bootstrap._jfe
            gFloat: () => number;
        },
        arg1?: unknown
    ): void {
        this.#method_6645();
        const var1_2 = arg0.g1();
        for (let var2_2 = 0; var2_2 < var1_2; var2_2++) {
            this.#field_2.push(
                (
                    BSplineCubic as ((arg0: {
                        field_853: {
                            // 858 obf: bootstrap._jed
                            g1: () => number;

                            // 858 obf: bootstrap._jfe
                            gFloat: () => number;
                        };
                    }) => BSplineCubic) &
                        typeof BSplineCubic
                )({
                    field_853: arg0
                })
            );
            this.#field_3.push(arg0.gFloat());
        }
        if (this.#field_7 === SplineMovement.field_1941) {
            for (let var3_2 = 0; var3_2 < var1_2; var3_2++) {
                this.#field_8.push(arg0.gFloat());
                this.#field_9.push(arg0.gFloat());
                this.#field_10.push(arg0.gFloat());
            }
        }
        if (this.#field_7 === SplineMovement.field_1943) {
            for (let var4 = 0; var4 < var1_2; var4++) {
                this.#field_8.push(arg0.gFloat());
                this.#field_9.push(arg0.gFloat());
            }
        }
        this.#field_1 = true;
    }

    #method_6645(): void {
        this.#field_2.length = 0;
        this.#field_3.length = 0;
        this.#field_8.length = 0;
        this.#field_9.length = 0;
        this.#field_10.length = 0;
        this.#field_4 = 0;
        this.#field_5 = 0;
        this.#field_6 = 0;
    }
}

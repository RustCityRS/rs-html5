import { GameShell } from '../framework/baseapp/GameShell';
import { SplineMovement } from '../game/runetek5/camera/SplineMovement';
import { BSplineCubic } from '../game/runetek5/camera/spline/BSplineCubic';

// 780 obf: bootstrap.bbd.a
// 780 obf: bootstrap.bbd
export class class_7 {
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

    // 780 obf: bootstrap.bbd.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bdm
        field_2905: number;
    }) {
        this.#field_2 = [];
        this.#field_3 = [];
        this.#field_7 = SplineMovement.field_2877;
        this.#field_8 = [];
        this.#field_9 = [];
        this.#field_10 = [];
        if (arg0 !== undefined && arg0.field_2905 !== undefined) {
            this.#field_7 = arg0.field_2905;
        } else {
            throw new Error('1458 ');
        }
    }

    // 780 obf: bootstrap.bbd._bdd
    method_2310(arg0: BSplineCubic, arg1?: number): void {
        this.#field_1 = true;
        this.#field_2.push(arg0);
        if (arg1 !== undefined) {
            this.#field_3.push(arg1);
        } else {
            this.#field_3.push(0);
        }
    }

    // 780 obf: bootstrap.bbd._bdf
    method_2311(arg0: number, arg1: number): void {
        if (this.#field_7 !== SplineMovement.field_2879) {
            throw new Error('1457 ');
        }
        this.#field_8.push(arg0);
        this.#field_9.push(arg1);
    }

    // 780 obf: bootstrap.bbd._ji
    ready(): boolean {
        return this.#field_1 && this.#field_2[0] !== undefined;
    }

    // 780 obf: bootstrap.bbd._bdg
    method_2312(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.bbd._jl
    method_60(arg0: number, arg1: unknown, arg2: unknown): undefined {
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
        let var2_2 = var1.method_2288();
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
                var2_2 = var1.method_2288();
            }
        }
        if (this.#field_7 === SplineMovement.field_2879) {
            const var3_2 = var1.method_2294();
            while (arg0 > 0) {
                this.#field_6 = SplineMovement.method_2284(this.#field_5, var3_2, this.#field_8[0], this.#field_9[0]);
                this.#field_5 += this.#field_6;
                arg0--;
            }
            this.#field_4 = var1.method_2297(this.#field_5);
            return;
        }
        if (this.#field_7 === SplineMovement.field_2877) {
            this.#field_6 = SplineMovement.method_2284(this.#field_4, var2_2, this.#field_8[0], this.#field_9[0], this.#field_10[0]) * arg0;
        } else {
            const var4_2 = arg0 / GameShell.field_698;
            this.#field_6 = SplineMovement.method_2285(this.#field_4, var2_2, var4_2, this.#field_6, arg1, arg2 as unknown[]);
        }
        this.#field_4 += this.#field_6;
        if (this.#field_4 > var2_2) {
            this.#field_4 = var2_2;
        }
    }

    // 780 obf: bootstrap.bbd._jm
    method_2303(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 780 obf: bootstrap.bbd._jo
    method_2304(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 780 obf: bootstrap.bbd._jq
    method_2305(): number {
        return this.#field_2[0].method_2299(this.#field_4);
    }

    // 780 obf: bootstrap.bbd._js
    method_61(
        arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._iun
            method_20: () => number;
        },
        arg1?: unknown
    ): void {
        this.#method_7634();
        const var1_2 = arg0.g1();
        for (let var2_2 = 0; var2_2 < var1_2; var2_2++) {
            this.#field_2.push(
                (
                    BSplineCubic as ((arg0: {
                        field_49: {
                            // 780 obf: bootstrap._itl
                            g1: () => number;

                            // 780 obf: bootstrap._iun
                            method_20: () => number;
                        };
                    }) => BSplineCubic) &
                        typeof BSplineCubic
                )({
                    field_49: arg0
                })
            );
            this.#field_3.push(arg0.method_20());
        }
        if (this.#field_7 === SplineMovement.field_2877) {
            for (let var3_2 = 0; var3_2 < var1_2; var3_2++) {
                this.#field_8.push(arg0.method_20());
                this.#field_9.push(arg0.method_20());
                this.#field_10.push(arg0.method_20());
            }
        }
        if (this.#field_7 === SplineMovement.field_2879) {
            for (let var4 = 0; var4 < var1_2; var4++) {
                this.#field_8.push(arg0.method_20());
                this.#field_9.push(arg0.method_20());
            }
        }
        this.#field_1 = true;
    }

    #method_7634(): void {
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

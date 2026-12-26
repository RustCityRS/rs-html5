import { GameShell } from '../framework/baseapp/GameShell';
import { SplineMovement } from '../game/runetek5/camera/SplineMovement';
import { BSplineCubic } from '../game/runetek5/camera/spline/BSplineCubic';

// 783 obf: bootstrap.bwp.a
// 783 obf: bootstrap.bwp
export class class_80 {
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

    // 783 obf: bootstrap.bwp.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bdd
        field_3704: number;
    }) {
        this.#field_2 = [];
        this.#field_3 = [];
        this.#field_7 = SplineMovement.field_3669;
        this.#field_8 = [];
        this.#field_9 = [];
        this.#field_10 = [];
        if (arg0 !== undefined && arg0.field_3704 !== undefined) {
            this.#field_7 = arg0.field_3704;
        } else {
            throw new Error('929 ');
        }
    }

    // 783 obf: bootstrap.bwp._bcu
    method_3506(arg0: BSplineCubic, arg1?: number): void {
        this.#field_1 = true;
        this.#field_2.push(arg0);
        if (arg1 !== undefined) {
            this.#field_3.push(arg1);
        } else {
            this.#field_3.push(0);
        }
    }

    // 783 obf: bootstrap.bwp._bcw
    method_3507(arg0: number, arg1: number): void {
        if (this.#field_7 !== SplineMovement.field_3671) {
            throw new Error('928 ');
        }
        this.#field_8.push(arg0);
        this.#field_9.push(arg1);
    }

    // 783 obf: bootstrap.bwp._jq
    method_1497(arg0: number, arg1: unknown, arg2: unknown): undefined {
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
        let var2_2 = var1.method_3404();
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
                var2_2 = var1.method_3404();
            }
        }
        if (this.#field_7 === SplineMovement.field_3671) {
            const var3_2 = var1.method_3410();
            while (arg0 > 0) {
                this.#field_6 = SplineMovement.method_3417(this.#field_5, var3_2, this.#field_8[0], this.#field_9[0]);
                this.#field_5 += this.#field_6;
                arg0--;
            }
            this.#field_4 = var1.method_3413(this.#field_5);
            return;
        }
        if (this.#field_7 === SplineMovement.field_3669) {
            this.#field_6 = SplineMovement.method_3417(this.#field_4, var2_2, this.#field_8[0], this.#field_9[0], this.#field_10[0]) * arg0;
        } else {
            const var4_2 = arg0 / GameShell.field_542;
            this.#field_6 = SplineMovement.method_3418(this.#field_4, var2_2, var4_2, this.#field_6, arg1, arg2 as unknown[]);
        }
        this.#field_4 += this.#field_6;
        if (this.#field_4 > var2_2) {
            this.#field_4 = var2_2;
        }
    }

    // 783 obf: bootstrap.bwp._jo
    ready(): boolean {
        return this.#field_1 && this.#field_2[0] !== undefined;
    }

    // 783 obf: bootstrap.bwp._bcx
    method_3508(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bwp._bcy
    method_3509(): boolean {
        return this.#field_4 >= this.#field_2[0].method_3404();
    }

    // 783 obf: bootstrap.bwp._bda
    method_745(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 783 obf: bootstrap.bwp._bdb
    method_2701(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 783 obf: bootstrap.bwp._jw
    method_1498(
        arg0: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._iuc
            method_481: () => number;
        },
        arg1?: unknown
    ): void {
        this.#method_7668();
        const var1_2 = arg0.g1();
        for (let var2_2 = 0; var2_2 < var1_2; var2_2++) {
            this.#field_2.push(
                (
                    BSplineCubic as ((arg0: {
                        field_1518: {
                            // 783 obf: bootstrap._itb
                            g1: () => number;

                            // 783 obf: bootstrap._iuc
                            method_481: () => number;
                        };
                    }) => BSplineCubic) &
                        typeof BSplineCubic
                )({
                    field_1518: arg0
                })
            );
            this.#field_3.push(arg0.method_481());
        }
        if (this.#field_7 === SplineMovement.field_3669) {
            for (let var3_2 = 0; var3_2 < var1_2; var3_2++) {
                this.#field_8.push(arg0.method_481());
                this.#field_9.push(arg0.method_481());
                this.#field_10.push(arg0.method_481());
            }
        }
        if (this.#field_7 === SplineMovement.field_3671) {
            for (let var4 = 0; var4 < var1_2; var4++) {
                this.#field_8.push(arg0.method_481());
                this.#field_9.push(arg0.method_481());
            }
        }
        this.#field_1 = true;
    }

    #method_7668(): void {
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

import { GameShell } from '../framework/baseapp/GameShell';
import { SplineMovement } from '../game/runetek5/camera/SplineMovement';
import { BSplineCubic } from '../game/runetek5/camera/spline/BSplineCubic';

// 855 obf: bootstrap.cab.a
// 855 obf: bootstrap.cab
export class class_58 {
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

    // 855 obf: bootstrap.cab.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bdd
        field_2407: number;
    }) {
        this.#field_2 = [];
        this.#field_3 = [];
        this.#field_7 = SplineMovement.field_2327;
        this.#field_8 = [];
        this.#field_9 = [];
        this.#field_10 = [];
        if (arg0 !== undefined && arg0.field_2407 !== undefined) {
            this.#field_7 = arg0.field_2407;
        } else {
            throw new Error('810 ');
        }
    }

    // 855 obf: bootstrap.cab._bct
    method_2178(arg0: BSplineCubic, arg1?: number): void {
        this.#field_1 = true;
        this.#field_2.push(arg0);
        if (arg1 !== undefined) {
            this.#field_3.push(arg1);
        } else {
            this.#field_3.push(0);
        }
    }

    // 855 obf: bootstrap.cab._bcv
    method_2179(arg0: number, arg1: number): void {
        if (this.#field_7 !== SplineMovement.field_2329) {
            throw new Error('809 ');
        }
        this.#field_8.push(arg0);
        this.#field_9.push(arg1);
    }

    // 855 obf: bootstrap.cab._jz
    method_356(arg0: number, arg1: unknown, arg2: unknown): undefined {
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
        let var2_2 = var1.method_2023();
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
                var2_2 = var1.method_2023();
            }
        }
        if (this.#field_7 === SplineMovement.field_2329) {
            const var3_2 = var1.method_2036();
            while (arg0 > 0) {
                this.#field_6 = SplineMovement.method_2031(this.#field_5, var3_2, this.#field_8[0], this.#field_9[0]);
                this.#field_5 += this.#field_6;
                arg0--;
            }
            this.#field_4 = var1.method_2039(this.#field_5);
            return;
        }
        if (this.#field_7 === SplineMovement.field_2327) {
            this.#field_6 = SplineMovement.method_2031(this.#field_4, var2_2, this.#field_8[0], this.#field_9[0], this.#field_10[0]) * arg0;
        } else {
            const var4_2 = arg0 / GameShell.field_583;
            this.#field_6 = SplineMovement.method_2032(this.#field_4, var2_2, var4_2, this.#field_6, arg1, arg2 as unknown[]);
        }
        this.#field_4 += this.#field_6;
        if (this.#field_4 > var2_2) {
            this.#field_4 = var2_2;
        }
    }

    // 855 obf: bootstrap.cab._jw
    ready(): boolean {
        return this.#field_1 && this.#field_2[0] !== undefined;
    }

    // 855 obf: bootstrap.cab._bcw
    method_2180(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.cab._bcy
    method_2181(): boolean {
        return this.#field_4 >= this.#field_2[0].method_2023();
    }

    // 855 obf: bootstrap.cab._bda
    method_229(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 855 obf: bootstrap.cab._bdc
    method_2182(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 855 obf: bootstrap.cab._kh
    method_2009(
        arg0: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jfg
            method_144: () => number;
        },
        arg1?: unknown
    ): void {
        this.#method_7835();
        const var1_2 = arg0.g1();
        for (let var2_2 = 0; var2_2 < var1_2; var2_2++) {
            this.#field_2.push(
                (
                    BSplineCubic as ((arg0: {
                        field_2063: {
                            // 855 obf: bootstrap._jeg
                            g1: () => number;

                            // 855 obf: bootstrap._jfg
                            method_144: () => number;
                        };
                    }) => BSplineCubic) &
                        typeof BSplineCubic
                )({
                    field_2063: arg0
                })
            );
            this.#field_3.push(arg0.method_144());
        }
        if (this.#field_7 === SplineMovement.field_2327) {
            for (let var3_2 = 0; var3_2 < var1_2; var3_2++) {
                this.#field_8.push(arg0.method_144());
                this.#field_9.push(arg0.method_144());
                this.#field_10.push(arg0.method_144());
            }
        }
        if (this.#field_7 === SplineMovement.field_2329) {
            for (let var4 = 0; var4 < var1_2; var4++) {
                this.#field_8.push(arg0.method_144());
                this.#field_9.push(arg0.method_144());
            }
        }
        this.#field_1 = true;
    }

    #method_7835(): void {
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

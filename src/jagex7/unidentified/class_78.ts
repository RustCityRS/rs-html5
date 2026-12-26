import { GameShell } from '../framework/baseapp/GameShell';
import { SplineMovement } from '../game/runetek5/camera/SplineMovement';
import { BSplineCubic } from '../game/runetek5/camera/spline/BSplineCubic';

// 822 obf: bootstrap.bxl.a
// 822 obf: bootstrap.bxl
export class class_78 {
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

    // 822 obf: bootstrap.bxl.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bdp
        field_3055: number;
    }) {
        this.#field_2 = [];
        this.#field_3 = [];
        this.#field_7 = SplineMovement.field_3047;
        this.#field_8 = [];
        this.#field_9 = [];
        this.#field_10 = [];
        if (arg0 !== undefined && arg0.field_3055 !== undefined) {
            this.#field_7 = arg0.field_3055;
        } else {
            throw new Error('762 ');
        }
    }

    // 822 obf: bootstrap.bxl._bdi
    method_2562(arg0: BSplineCubic, arg1?: number): void {
        this.#field_1 = true;
        this.#field_2.push(arg0);
        if (arg1 !== undefined) {
            this.#field_3.push(arg1);
        } else {
            this.#field_3.push(0);
        }
    }

    // 822 obf: bootstrap.bxl._bdj
    method_2563(arg0: number, arg1: number): void {
        if (this.#field_7 !== SplineMovement.field_3049) {
            throw new Error('761 ');
        }
        this.#field_8.push(arg0);
        this.#field_9.push(arg1);
    }

    // 822 obf: bootstrap.bxl._kd
    method_1052(arg0: number, arg1: unknown, arg2: unknown): undefined {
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
        let var2_2 = var1.method_2548();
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
                var2_2 = var1.method_2548();
            }
        }
        if (this.#field_7 === SplineMovement.field_3049) {
            const var3_2 = var1.method_2554();
            while (arg0 > 0) {
                this.#field_6 = SplineMovement.method_2544(this.#field_5, var3_2, this.#field_8[0], this.#field_9[0]);
                this.#field_5 += this.#field_6;
                arg0--;
            }
            this.#field_4 = var1.method_2557(this.#field_5);
            return;
        }
        if (this.#field_7 === SplineMovement.field_3047) {
            this.#field_6 = SplineMovement.method_2544(this.#field_4, var2_2, this.#field_8[0], this.#field_9[0], this.#field_10[0]) * arg0;
        } else {
            const var4_2 = arg0 / GameShell.field_1006;
            this.#field_6 = SplineMovement.method_2545(this.#field_4, var2_2, var4_2, this.#field_6, arg1, arg2 as unknown[]);
        }
        this.#field_4 += this.#field_6;
        if (this.#field_4 > var2_2) {
            this.#field_4 = var2_2;
        }
    }

    // 822 obf: bootstrap.bxl._kb
    ready(): boolean {
        return this.#field_1 && this.#field_2[0] !== undefined;
    }

    // 822 obf: bootstrap.bxl._bdk
    method_2564(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bxl._bdl
    method_2576(): boolean {
        return this.#field_4 >= this.#field_2[0].method_2548();
    }

    // 822 obf: bootstrap.bxl._bdn
    method_347(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 822 obf: bootstrap.bxl._bdo
    method_2519(arg0: unknown): void {
        this.#field_2[0].getWorldPosition(this.#field_4, arg0);
    }

    // 822 obf: bootstrap.bxl._kj
    method_1936(
        arg0: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jbt
            method_130: () => number;
        },
        arg1?: unknown
    ): void {
        this.#method_7883();
        const var1_2 = arg0.g1();
        for (let var2_2 = 0; var2_2 < var1_2; var2_2++) {
            this.#field_2.push(
                (
                    BSplineCubic as ((arg0: {
                        field_1521: {
                            // 822 obf: bootstrap._jao
                            g1: () => number;

                            // 822 obf: bootstrap._jbt
                            method_130: () => number;
                        };
                    }) => BSplineCubic) &
                        typeof BSplineCubic
                )({
                    field_1521: arg0
                })
            );
            this.#field_3.push(arg0.method_130());
        }
        if (this.#field_7 === SplineMovement.field_3047) {
            for (let var3_2 = 0; var3_2 < var1_2; var3_2++) {
                this.#field_8.push(arg0.method_130());
                this.#field_9.push(arg0.method_130());
                this.#field_10.push(arg0.method_130());
            }
        }
        if (this.#field_7 === SplineMovement.field_3049) {
            for (let var4 = 0; var4 < var1_2; var4++) {
                this.#field_8.push(arg0.method_130());
                this.#field_9.push(arg0.method_130());
            }
        }
        this.#field_1 = true;
    }

    #method_7883(): void {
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

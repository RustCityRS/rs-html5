// 822 obf: bootstrap.bwm.c
const field_5982 = new Array<number>(120);
// 822 obf: bootstrap.bwm.a
let field_5983 = 0;
for (let var1 = 0; var1 < 120; var1++) {
    const var2 = var1 + 1;
    const var3 = Math.floor(var2 + 300 * Math.pow(2, var2 / 7));
    field_5983 += var3;
    field_5982[var1] = Math.floor(field_5983 / 4);
}

// 822 obf: bootstrap.bwm.b
// 822 obf: bootstrap.bwm
export class class_76 {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;

    // 822 obf: bootstrap.bwm.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.id
        id: number;
        // 822 obf: bootstrap._fay
        field_3327: number;
        // 822 obf: bootstrap._faz
        method_2289: boolean;
        // 822 obf: bootstrap._fbb
        method_2006: boolean;
        // 822 obf: bootstrap._fbd
        field_3328: number;
    }) {
        if (arg0.id === undefined || arg0.field_3327 === undefined || arg0.method_2289 === undefined || arg0.method_2006 === undefined || arg0.field_3328 === undefined) {
            throw new Error('933 ');
        }
        this.#field_1 = arg0.field_3327;
        this.#field_2 = arg0.method_2289;
        if (this.#field_2) {
            this.#field_4 = arg0.field_3328;
            this.#field_3 = this.method_2980(arg0.field_3328);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 822 obf: bootstrap.bwm._faz
    method_2289(): boolean {
        return this.#field_2;
    }

    // 822 obf: bootstrap.bwm._ggd
    method_2979(arg0: number): number {
        if (arg0 < 0) {
            arg0 = 0;
        }
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        if (arg0 < 2) {
            return 0;
        }
        return field_5982[arg0 - 2];
    }

    // 822 obf: bootstrap.bwm._gge
    method_2980(arg0: number): number {
        return this.method_2979(arg0) * 10;
    }

    // 822 obf: bootstrap.bwm._ggg
    method_2294(arg0: number): number {
        let var1_2 = 1;
        const var2 = this.#field_1 - 1;
        for (let var3 = 0; var3 < var2; var3++) {
            if (arg0 >= field_5982[var3]) {
                var1_2 = var3 + 2;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 822 obf: bootstrap.bwm._ggi
    method_2293(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_2294(var1);
    }

    // 822 obf: bootstrap.bwm._ggk
    method_2291(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bwm._ggm
    method_2292(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bwm._ggn
    method_2290(): boolean {
        return this.#field_3 !== -1;
    }
}

// 780 obf: bootstrap.bnx.c
const field_6146 = new Array<number>(120);
// 780 obf: bootstrap.bnx.a
let field_6147 = 0;
for (let var1 = 0; var1 < 120; var1++) {
    const var2 = var1 + 1;
    const var3 = Math.floor(var2 + 300 * Math.pow(2, var2 / 7));
    field_6147 += var3;
    field_6146[var1] = Math.floor(field_6147 / 4);
}

// 780 obf: bootstrap.bnx.b
// 780 obf: bootstrap.bnx
export class class_60 {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;

    // 780 obf: bootstrap.bnx.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.id
        id: number;
        // 780 obf: bootstrap._evv
        field_3785: number;
        // 780 obf: bootstrap._evx
        method_3461: boolean;
        // 780 obf: bootstrap._evz
        method_1936: boolean;
        // 780 obf: bootstrap._ewb
        field_3786: number;
    }) {
        if (arg0.id === undefined || arg0.field_3785 === undefined || arg0.method_3461 === undefined || arg0.method_1936 === undefined || arg0.field_3786 === undefined) {
            throw new Error('815 ');
        }
        this.#field_1 = arg0.field_3785;
        this.#field_2 = arg0.method_3461;
        if (this.#field_2) {
            this.#field_4 = arg0.field_3786;
            this.#field_3 = this.method_3463(arg0.field_3786);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 780 obf: bootstrap.bnx._evx
    method_3461(): boolean {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bnx._gaw
    method_3462(arg0: number): number {
        if (arg0 < 0) {
            arg0 = 0;
        }
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        if (arg0 < 2) {
            return 0;
        }
        return field_6146[arg0 - 2];
    }

    // 780 obf: bootstrap.bnx._gax
    method_3463(arg0: number): number {
        return this.method_3462(arg0) * 10;
    }

    // 780 obf: bootstrap.bnx._gaz
    method_3464(arg0: number): number {
        let var1_2 = 1;
        const var2 = this.#field_1 - 1;
        for (let var3 = 0; var3 < var2; var3++) {
            if (arg0 >= field_6146[var3]) {
                var1_2 = var3 + 2;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 780 obf: bootstrap.bnx._gba
    method_3465(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_3464(var1);
    }

    // 780 obf: bootstrap.bnx._gbc
    method_3466(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bnx._gbe
    method_3467(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bnx._gbg
    method_3468(): boolean {
        return this.#field_3 !== -1;
    }
}

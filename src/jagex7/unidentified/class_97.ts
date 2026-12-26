// 831 obf: bootstrap.kz.c
const field_6419 = new Array<number>(120);
// 831 obf: bootstrap.kz.a
let field_6420 = 0;
for (let var1 = 0; var1 < 120; var1++) {
    const var2 = var1 + 1;
    const var3 = Math.floor(var2 + 300 * Math.pow(2, var2 / 7));
    field_6420 += var3;
    field_6419[var1] = Math.floor(field_6420 / 4);
}

// 831 obf: bootstrap.kz.b
// 831 obf: bootstrap.kz
export class class_97 {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;

    // 831 obf: bootstrap.kz.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.id
        id: number;
        // 831 obf: bootstrap._fbd
        field_4046: number;
        // 831 obf: bootstrap._fbf
        method_3286: boolean;
        // 831 obf: bootstrap._fbg
        method_2472: boolean;
        // 831 obf: bootstrap._fbi
        field_4047: number;
    }) {
        if (arg0.id === undefined || arg0.field_4046 === undefined || arg0.method_3286 === undefined || arg0.method_2472 === undefined || arg0.field_4047 === undefined) {
            throw new Error('196 ');
        }
        this.#field_1 = arg0.field_4046;
        this.#field_2 = arg0.method_3286;
        if (this.#field_2) {
            this.#field_4 = arg0.field_4047;
            this.#field_3 = this.method_3615(arg0.field_4047);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 831 obf: bootstrap.kz._fbf
    method_3286(): boolean {
        return this.#field_2;
    }

    // 831 obf: bootstrap.kz._ghi
    method_3614(arg0: number): number {
        if (arg0 < 0) {
            arg0 = 0;
        }
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        if (arg0 < 2) {
            return 0;
        }
        return field_6419[arg0 - 2];
    }

    // 831 obf: bootstrap.kz._ghj
    method_3615(arg0: number): number {
        return this.method_3614(arg0) * 10;
    }

    // 831 obf: bootstrap.kz._ghk
    method_3291(arg0: number): number {
        let var1_2 = 1;
        const var2 = this.#field_1 - 1;
        for (let var3 = 0; var3 < var2; var3++) {
            if (arg0 >= field_6419[var3]) {
                var1_2 = var3 + 2;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 831 obf: bootstrap.kz._ghl
    method_3290(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_3291(var1);
    }

    // 831 obf: bootstrap.kz._ghm
    method_3288(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.kz._ghn
    method_3289(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.kz._gho
    method_3287(): boolean {
        return this.#field_3 !== -1;
    }
}

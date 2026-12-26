// 783 obf: bootstrap.car.c
const field_5617 = new Array<number>(120);
// 783 obf: bootstrap.car.a
let field_5618 = 0;
for (let var1 = 0; var1 < 120; var1++) {
    const var2 = var1 + 1;
    const var3 = Math.floor(var2 + 300 * Math.pow(2, var2 / 7));
    field_5618 += var3;
    field_5617[var1] = Math.floor(field_5618 / 4);
}

// 783 obf: bootstrap.car.b
// 783 obf: bootstrap.car
export class class_99 {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;

    // 783 obf: bootstrap.car.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.id
        id: number;
        // 783 obf: bootstrap._evh
        field_3047: number;
        // 783 obf: bootstrap._evj
        method_2585: boolean;
        // 783 obf: bootstrap._evl
        method_1864: boolean;
        // 783 obf: bootstrap._evn
        field_3048: number;
    }) {
        if (arg0.id === undefined || arg0.field_3047 === undefined || arg0.method_2585 === undefined || arg0.method_1864 === undefined || arg0.field_3048 === undefined) {
            throw new Error('1091 ');
        }
        this.#field_1 = arg0.field_3047;
        this.#field_2 = arg0.method_2585;
        if (this.#field_2) {
            this.#field_4 = arg0.field_3048;
            this.#field_3 = this.method_2587(arg0.field_3048);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 783 obf: bootstrap.car._evj
    method_2585(): boolean {
        return this.#field_2;
    }

    // 783 obf: bootstrap.car._gaq
    method_2586(arg0: number): number {
        if (arg0 < 0) {
            arg0 = 0;
        }
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        if (arg0 < 2) {
            return 0;
        }
        return field_5617[arg0 - 2];
    }

    // 783 obf: bootstrap.car._gar
    method_2587(arg0: number): number {
        return this.method_2586(arg0) * 10;
    }

    // 783 obf: bootstrap.car._gat
    method_2588(arg0: number): number {
        let var1_2 = 1;
        const var2 = this.#field_1 - 1;
        for (let var3 = 0; var3 < var2; var3++) {
            if (arg0 >= field_5617[var3]) {
                var1_2 = var3 + 2;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 783 obf: bootstrap.car._gau
    method_2589(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_2588(var1);
    }

    // 783 obf: bootstrap.car._gav
    method_2590(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.car._gax
    method_2591(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.car._gaz
    method_2592(): boolean {
        return this.#field_3 !== -1;
    }
}

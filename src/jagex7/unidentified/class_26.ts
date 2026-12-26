// 854 obf: bootstrap.bji.c
const field_6131 = new Array<number>(120);
// 854 obf: bootstrap.bji.a
let field_6132 = 0;
for (let var1 = 0; var1 < 120; var1++) {
    const var2 = var1 + 1;
    const var3 = Math.floor(var2 + 300 * Math.pow(2, var2 / 7));
    field_6132 += var3;
    field_6131[var1] = Math.floor(field_6132 / 4);
}

// 854 obf: bootstrap.bji.b
// 854 obf: bootstrap.bji
export class class_26 {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;

    // 854 obf: bootstrap.bji.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.id
        id: number;
        // 854 obf: bootstrap._eyb
        field_3399: number;
        // 854 obf: bootstrap._eyd
        method_2803: boolean;
        // 854 obf: bootstrap._eyf
        method_1557: boolean;
        // 854 obf: bootstrap._eyg
        field_3400: number;
    }) {
        if (arg0.id === undefined || arg0.field_3399 === undefined || arg0.method_2803 === undefined || arg0.method_1557 === undefined || arg0.field_3400 === undefined) {
            throw new Error('1196 ');
        }
        this.#field_1 = arg0.field_3399;
        this.#field_2 = arg0.method_2803;
        if (this.#field_2) {
            this.#field_4 = arg0.field_3400;
            this.#field_3 = this.method_2923(arg0.field_3400);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 854 obf: bootstrap.bji._eyd
    method_2803(): boolean {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bji._gfd
    method_2922(arg0: number): number {
        if (arg0 < 0) {
            arg0 = 0;
        }
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        if (arg0 < 2) {
            return 0;
        }
        return field_6131[arg0 - 2];
    }

    // 854 obf: bootstrap.bji._gff
    method_2923(arg0: number): number {
        return this.method_2922(arg0) * 10;
    }

    // 854 obf: bootstrap.bji._gfh
    method_2808(arg0: number): number {
        let var1_2 = 1;
        const var2 = this.#field_1 - 1;
        for (let var3 = 0; var3 < var2; var3++) {
            if (arg0 >= field_6131[var3]) {
                var1_2 = var3 + 2;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 854 obf: bootstrap.bji._gfj
    method_2807(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_2808(var1);
    }

    // 854 obf: bootstrap.bji._gfl
    method_2805(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bji._gfm
    method_2806(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bji._gfo
    method_2804(): boolean {
        return this.#field_3 !== -1;
    }
}

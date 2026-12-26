// 855 obf: bootstrap.lj.c
const field_5929 = new Array<number>(120);
// 855 obf: bootstrap.lj.a
let field_5930 = 0;
for (let var1 = 0; var1 < 120; var1++) {
    const var2 = var1 + 1;
    const var3 = Math.floor(var2 + 300 * Math.pow(2, var2 / 7));
    field_5930 += var3;
    field_5929[var1] = Math.floor(field_5930 / 4);
}

// 855 obf: bootstrap.lj.b
// 855 obf: bootstrap.lj
export class class_92 {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;

    // 855 obf: bootstrap.lj.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.id
        id: number;
        // 855 obf: bootstrap._exe
        field_3047: number;
        // 855 obf: bootstrap._exg
        method_2795: boolean;
        // 855 obf: bootstrap._exi
        method_1347: boolean;
        // 855 obf: bootstrap._exj
        field_3048: number;
    }) {
        if (arg0.id === undefined || arg0.field_3047 === undefined || arg0.method_2795 === undefined || arg0.method_1347 === undefined || arg0.field_3048 === undefined) {
            throw new Error('987 ');
        }
        this.#field_1 = arg0.field_3047;
        this.#field_2 = arg0.method_2795;
        if (this.#field_2) {
            this.#field_4 = arg0.field_3048;
            this.#field_3 = this.method_2797(arg0.field_3048);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 855 obf: bootstrap.lj._exg
    method_2795(): boolean {
        return this.#field_2;
    }

    // 855 obf: bootstrap.lj._gey
    method_2796(arg0: number): number {
        if (arg0 < 0) {
            arg0 = 0;
        }
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        if (arg0 < 2) {
            return 0;
        }
        return field_5929[arg0 - 2];
    }

    // 855 obf: bootstrap.lj._gez
    method_2797(arg0: number): number {
        return this.method_2796(arg0) * 10;
    }

    // 855 obf: bootstrap.lj._gfb
    method_2798(arg0: number): number {
        let var1_2 = 1;
        const var2 = this.#field_1 - 1;
        for (let var3 = 0; var3 < var2; var3++) {
            if (arg0 >= field_5929[var3]) {
                var1_2 = var3 + 2;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 855 obf: bootstrap.lj._gfc
    method_2799(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_2798(var1);
    }

    // 855 obf: bootstrap.lj._gfd
    method_2800(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.lj._gff
    method_2801(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.lj._gfh
    method_2802(): boolean {
        return this.#field_3 !== -1;
    }
}

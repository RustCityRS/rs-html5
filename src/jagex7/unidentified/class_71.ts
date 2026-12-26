// 789 obf: bootstrap.bom.c
const field_5826 = new Array<number>(120);
// 789 obf: bootstrap.bom.a
let field_5827 = 0;
for (let var1 = 0; var1 < 120; var1++) {
    const var2 = var1 + 1;
    const var3 = Math.floor(var2 + 300 * Math.pow(2, var2 / 7));
    field_5827 += var3;
    field_5826[var1] = Math.floor(field_5827 / 4);
}

// 789 obf: bootstrap.bom.b
// 789 obf: bootstrap.bom
export class class_71 {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;

    // 789 obf: bootstrap.bom.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.id
        id: number;
        // 789 obf: bootstrap._exh
        field_3185: number;
        // 789 obf: bootstrap._exi
        method_2770: boolean;
        // 789 obf: bootstrap._exj
        method_1942: boolean;
        // 789 obf: bootstrap._exl
        field_3186: number;
    }) {
        if (arg0.id === undefined || arg0.field_3185 === undefined || arg0.method_2770 === undefined || arg0.method_1942 === undefined || arg0.field_3186 === undefined) {
            throw new Error('628 ');
        }
        this.#field_1 = arg0.field_3185;
        this.#field_2 = arg0.method_2770;
        if (this.#field_2) {
            this.#field_4 = arg0.field_3186;
            this.#field_3 = this.method_2772(arg0.field_3186);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 789 obf: bootstrap.bom._exi
    method_2770(): boolean {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bom._gdn
    method_2771(arg0: number): number {
        if (arg0 < 0) {
            arg0 = 0;
        }
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        if (arg0 < 2) {
            return 0;
        }
        return field_5826[arg0 - 2];
    }

    // 789 obf: bootstrap.bom._gdo
    method_2772(arg0: number): number {
        return this.method_2771(arg0) * 10;
    }

    // 789 obf: bootstrap.bom._gdq
    method_2773(arg0: number): number {
        let var1_2 = 1;
        const var2 = this.#field_1 - 1;
        for (let var3 = 0; var3 < var2; var3++) {
            if (arg0 >= field_5826[var3]) {
                var1_2 = var3 + 2;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 789 obf: bootstrap.bom._gds
    method_2774(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_2773(var1);
    }

    // 789 obf: bootstrap.bom._gdu
    method_2775(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bom._gdw
    method_2776(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bom._gdx
    method_2777(): boolean {
        return this.#field_3 !== -1;
    }
}

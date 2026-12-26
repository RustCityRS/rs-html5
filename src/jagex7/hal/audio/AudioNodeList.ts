// 780 obf: bootstrap.lq.a
// 780 obf: bootstrap.lq
export class AudioNodeList {
    readonly #field_1;

    // 780 obf: bootstrap.lq.<init>
    constructor(arg0: { method_1099: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 780 obf: bootstrap.lq._mjz
    method_1105(arg0: unknown): { method_1099: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_1099() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.lq._mka
    method_1106(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_1099() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

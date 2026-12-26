// 858 obf: bootstrap.bjc.a
// 858 obf: bootstrap.bjc
export class AudioNodeList {
    readonly #field_1;

    // 858 obf: bootstrap.bjc.<init>
    constructor(arg0: { method_33: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 858 obf: bootstrap.bjc._mym
    method_731(arg0: unknown): { method_33: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_33() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.bjc._myn
    method_778(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_33() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

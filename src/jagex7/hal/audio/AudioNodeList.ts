// 831 obf: bootstrap.bez.a
// 831 obf: bootstrap.bez
export class AudioNodeList {
    readonly #field_1;

    // 831 obf: bootstrap.bez.<init>
    constructor(arg0: { method_1163: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 831 obf: bootstrap.bez._nab
    method_1288(arg0: unknown): { method_1163: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_1163() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.bez._nad
    method_1289(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_1163() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

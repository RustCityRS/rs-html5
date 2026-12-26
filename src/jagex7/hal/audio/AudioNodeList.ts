// 783 obf: bootstrap.xk.a
// 783 obf: bootstrap.xk
export class AudioNodeList {
    readonly #field_1;

    // 783 obf: bootstrap.xk.<init>
    constructor(arg0: { method_199: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 783 obf: bootstrap.xk._mjl
    method_1331(arg0: unknown): { method_199: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_199() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.xk._mjm
    method_1332(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_199() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

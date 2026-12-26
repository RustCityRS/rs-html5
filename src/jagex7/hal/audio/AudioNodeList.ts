// 854 obf: bootstrap.cbn.a
// 854 obf: bootstrap.cbn
export class AudioNodeList {
    readonly #field_1;

    // 854 obf: bootstrap.cbn.<init>
    constructor(arg0: { method_353: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 854 obf: bootstrap.cbn._myo
    method_352(arg0: unknown): { method_353: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_353() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.cbn._myq
    method_354(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_353() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

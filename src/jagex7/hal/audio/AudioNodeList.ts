// 789 obf: bootstrap.bvl.a
// 789 obf: bootstrap.bvl
export class AudioNodeList {
    readonly #field_1;

    // 789 obf: bootstrap.bvl.<init>
    constructor(arg0: { method_1072: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 789 obf: bootstrap.bvl._mom
    method_1130(arg0: unknown): { method_1072: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_1072() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.bvl._moo
    method_1131(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_1072() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

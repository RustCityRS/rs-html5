// 855 obf: bootstrap.bsk.a
// 855 obf: bootstrap.bsk
export class AudioNodeList {
    readonly #field_1;

    // 855 obf: bootstrap.bsk.<init>
    constructor(arg0: { method_1145: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 855 obf: bootstrap.bsk._myo
    method_1412(arg0: unknown): { method_1145: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_1145() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.bsk._myq
    method_1452(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_1145() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

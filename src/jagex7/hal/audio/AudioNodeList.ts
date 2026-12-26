// 822 obf: bootstrap.ho.a
// 822 obf: bootstrap.ho
export class AudioNodeList {
    readonly #field_1;

    // 822 obf: bootstrap.ho.<init>
    constructor(arg0: { method_24: () => unknown }[]) {
        this.#field_1 = arg0;
    }

    // 822 obf: bootstrap.ho._mth
    method_1353(arg0: unknown): { method_24: () => unknown } | undefined {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            const var2 = this.#field_1[var1_2];
            if (var2.method_24() == arg0) {
                return var2;
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.ho._mti
    method_1354(arg0: unknown): unknown[] {
        const var1_2: unknown[] = [];
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            const var3 = this.#field_1[var2];
            if (var3.method_24() == arg0) {
                var1_2.push(var3);
            }
        }
        return var1_2;
    }
}

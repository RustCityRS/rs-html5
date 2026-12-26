// 780 obf: bootstrap.bcd.a
// 780 obf: bootstrap.bcd
export class AudioNodeHandle {
    readonly #field_1;
    readonly #field_2;
    #field_3: unknown;

    // 780 obf: bootstrap.bcd.<init>
    constructor(arg0: number, arg1: unknown) {
        this.#field_1 = arg0;
        this.#field_2 = arg1;
    }

    // 780 obf: bootstrap.bcd._bfv
    method_1099(): number {
        return this.#field_1;
    }

    // 780 obf: bootstrap.bcd._fqg
    method_1100(): unknown {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bcd._ubd
    method_1101(): unknown {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bcd._ube
    method_1102(arg0: unknown): void {
        this.#field_3 = arg0;
    }
}

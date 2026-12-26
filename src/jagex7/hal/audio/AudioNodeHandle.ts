// 858 obf: bootstrap.il.a
// 858 obf: bootstrap.il
export class AudioNodeHandle {
    readonly #field_1;
    readonly #field_2;
    #field_3: unknown;

    // 858 obf: bootstrap.il.<init>
    constructor(arg0: number, arg1: unknown) {
        this.#field_1 = arg0;
        this.#field_2 = arg1;
    }

    // 858 obf: bootstrap.il._xu
    method_33(): number {
        return this.#field_1;
    }

    // 858 obf: bootstrap.il._fts
    getNode(): unknown {
        return this.#field_2;
    }

    // 858 obf: bootstrap.il._vov
    method_776(): unknown {
        return this.#field_3;
    }

    // 858 obf: bootstrap.il._vox
    method_777(arg0: unknown): void {
        this.#field_3 = arg0;
    }
}

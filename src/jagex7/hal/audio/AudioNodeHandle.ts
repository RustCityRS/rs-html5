// 789 obf: bootstrap.blw.a
// 789 obf: bootstrap.blw
export class AudioNodeHandle {
    readonly #field_1;
    readonly #field_2;
    #field_3: unknown;

    // 789 obf: bootstrap.blw.<init>
    constructor(arg0: number, arg1: unknown) {
        this.#field_1 = arg0;
        this.#field_2 = arg1;
    }

    // 789 obf: bootstrap.blw._bfh
    method_1072(): number {
        return this.#field_1;
    }

    // 789 obf: bootstrap.blw._fsp
    method_1266(): unknown {
        return this.#field_2;
    }

    // 789 obf: bootstrap.blw._uno
    method_1288(): unknown {
        return this.#field_3;
    }

    // 789 obf: bootstrap.blw._unq
    method_1289(arg0: unknown): void {
        this.#field_3 = arg0;
    }
}

// 822 obf: bootstrap.bze.a
// 822 obf: bootstrap.bze
export class class_86 {
    readonly #field_1;
    readonly #field_2;
    readonly #field_3;
    readonly #field_4;
    readonly #field_5;
    readonly #field_6;
    #field_7: unknown;
    #field_8: number | undefined;
    #field_9: number | undefined;
    #field_10 = false;

    // 822 obf: bootstrap.bze.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: boolean, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('1277 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? false;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 822 obf: bootstrap.bze._bfm
    getID(): number {
        return this.#field_1;
    }

    // 822 obf: bootstrap.bze._ndr
    method_439(): number | undefined {
        return this.#field_2;
    }

    // 822 obf: bootstrap.bze._nds
    method_440(): boolean {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bze._ndt
    method_441(): boolean {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bze._ndu
    method_442(): boolean {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bze._ndw
    method_443(): number | undefined {
        return this.#field_6;
    }

    // 822 obf: bootstrap.bze._ndy
    method_444(): unknown {
        return this.#field_7;
    }

    // 822 obf: bootstrap.bze._ndz
    method_445(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 822 obf: bootstrap.bze._nea
    method_446(): number | undefined {
        return this.#field_8;
    }

    // 822 obf: bootstrap.bze._neb
    method_447(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 822 obf: bootstrap.bze._ned
    method_448(): number | undefined {
        return this.#field_9;
    }

    // 822 obf: bootstrap.bze._nee
    method_449(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 822 obf: bootstrap.bze._neg
    method_450(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 822 obf: bootstrap.bze._nei
    method_451(): boolean {
        return this.#field_10;
    }

    // 822 obf: bootstrap.bze._nek
    method_452(): number {
        if (this.#field_9 === undefined) {
            return 0;
        }
        if (this.#field_8 === undefined) {
            return this.#field_9;
        }
        if (this.#field_8 < this.#field_9) {
            return 0;
        }
        return this.#field_8;
    }
}

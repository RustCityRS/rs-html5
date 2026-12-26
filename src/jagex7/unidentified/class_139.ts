// 780 obf: bootstrap.mv.a
// 780 obf: bootstrap.mv
export class class_139 {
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

    // 780 obf: bootstrap.mv.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: boolean, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('1153 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? false;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 780 obf: bootstrap.mv._bfj
    getID(): number {
        return this.#field_1;
    }

    // 780 obf: bootstrap.mv._mpr
    method_422(): number | undefined {
        return this.#field_2;
    }

    // 780 obf: bootstrap.mv._mpt
    method_423(): boolean {
        return this.#field_3;
    }

    // 780 obf: bootstrap.mv._mpv
    method_424(): boolean {
        return this.#field_4;
    }

    // 780 obf: bootstrap.mv._mpw
    method_425(): boolean {
        return this.#field_5;
    }

    // 780 obf: bootstrap.mv._mpy
    method_426(): number | undefined {
        return this.#field_6;
    }

    // 780 obf: bootstrap.mv._mqa
    method_427(): unknown {
        return this.#field_7;
    }

    // 780 obf: bootstrap.mv._mqc
    method_428(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 780 obf: bootstrap.mv._mqe
    method_429(): number | undefined {
        return this.#field_8;
    }

    // 780 obf: bootstrap.mv._mqf
    method_430(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 780 obf: bootstrap.mv._mqh
    method_431(): number | undefined {
        return this.#field_9;
    }

    // 780 obf: bootstrap.mv._mqi
    method_432(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 780 obf: bootstrap.mv._mqj
    method_433(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 780 obf: bootstrap.mv._mql
    method_434(): boolean {
        return this.#field_10;
    }

    // 780 obf: bootstrap.mv._mqn
    method_435(): number {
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

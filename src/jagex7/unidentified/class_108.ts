// 831 obf: bootstrap.oa.a
// 831 obf: bootstrap.oa
export class class_108 {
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

    // 831 obf: bootstrap.oa.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: boolean, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('540 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? false;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 831 obf: bootstrap.oa._bgb
    getID(): number {
        return this.#field_1;
    }

    // 831 obf: bootstrap.oa._nkl
    method_459(): number | undefined {
        return this.#field_2;
    }

    // 831 obf: bootstrap.oa._nkn
    method_460(): boolean {
        return this.#field_3;
    }

    // 831 obf: bootstrap.oa._nko
    method_461(): boolean {
        return this.#field_4;
    }

    // 831 obf: bootstrap.oa._nkq
    method_462(): boolean {
        return this.#field_5;
    }

    // 831 obf: bootstrap.oa._nks
    method_463(): number | undefined {
        return this.#field_6;
    }

    // 831 obf: bootstrap.oa._nkt
    method_464(): unknown {
        return this.#field_7;
    }

    // 831 obf: bootstrap.oa._nkv
    method_465(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 831 obf: bootstrap.oa._nkw
    method_466(): number | undefined {
        return this.#field_8;
    }

    // 831 obf: bootstrap.oa._nkx
    method_467(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 831 obf: bootstrap.oa._nky
    method_468(): number | undefined {
        return this.#field_9;
    }

    // 831 obf: bootstrap.oa._nla
    method_469(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 831 obf: bootstrap.oa._nlc
    method_470(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 831 obf: bootstrap.oa._nld
    method_471(): boolean {
        return this.#field_10;
    }

    // 831 obf: bootstrap.oa._nle
    method_472(): number {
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

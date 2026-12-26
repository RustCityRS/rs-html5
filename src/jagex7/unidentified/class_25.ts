// 789 obf: bootstrap.ber.a
// 789 obf: bootstrap.ber
export class class_25 {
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

    // 789 obf: bootstrap.ber.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: boolean, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('968 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? false;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 789 obf: bootstrap.ber._ber
    getID(): number {
        return this.#field_1;
    }

    // 789 obf: bootstrap.ber._mwx
    method_213(): number | undefined {
        return this.#field_2;
    }

    // 789 obf: bootstrap.ber._mwy
    method_214(): boolean {
        return this.#field_3;
    }

    // 789 obf: bootstrap.ber._mwz
    method_215(): boolean {
        return this.#field_4;
    }

    // 789 obf: bootstrap.ber._mxb
    method_216(): boolean {
        return this.#field_5;
    }

    // 789 obf: bootstrap.ber._mxd
    method_217(): number | undefined {
        return this.#field_6;
    }

    // 789 obf: bootstrap.ber._mxf
    method_218(): unknown {
        return this.#field_7;
    }

    // 789 obf: bootstrap.ber._mxg
    method_219(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 789 obf: bootstrap.ber._mxi
    method_149(): number | undefined {
        return this.#field_8;
    }

    // 789 obf: bootstrap.ber._mxj
    method_148(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 789 obf: bootstrap.ber._mxl
    method_220(): number | undefined {
        return this.#field_9;
    }

    // 789 obf: bootstrap.ber._mxm
    method_221(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 789 obf: bootstrap.ber._mxo
    method_222(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 789 obf: bootstrap.ber._mxq
    method_223(): boolean {
        return this.#field_10;
    }

    // 789 obf: bootstrap.ber._mxr
    method_224(): number {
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

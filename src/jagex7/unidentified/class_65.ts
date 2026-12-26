import { EncodeType } from '../constants/EncodeType';

// 855 obf: bootstrap.cce.a
// 855 obf: bootstrap.cce
export class class_65 {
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

    // 855 obf: bootstrap.cce.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('1333 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? EncodeType.field_326;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 855 obf: bootstrap.cce._bfd
    getID(): number {
        return this.#field_1;
    }

    // 855 obf: bootstrap.cce._njj
    method_157(): number | undefined {
        return this.#field_2;
    }

    // 855 obf: bootstrap.cce._njk
    method_158(): boolean {
        return this.#field_3;
    }

    // 855 obf: bootstrap.cce._njm
    method_159(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.cce._njo
    method_160(): boolean {
        return this.#field_5;
    }

    // 855 obf: bootstrap.cce._njq
    method_161(): number | undefined {
        return this.#field_6;
    }

    // 855 obf: bootstrap.cce._njr
    method_162(): unknown {
        return this.#field_7;
    }

    // 855 obf: bootstrap.cce._njt
    method_163(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 855 obf: bootstrap.cce._njv
    method_129(): number | undefined {
        return this.#field_8;
    }

    // 855 obf: bootstrap.cce._njx
    method_128(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 855 obf: bootstrap.cce._njy
    method_164(): number | undefined {
        return this.#field_9;
    }

    // 855 obf: bootstrap.cce._nka
    method_165(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 855 obf: bootstrap.cce._nkb
    method_166(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 855 obf: bootstrap.cce._nkd
    method_167(): boolean {
        return this.#field_10;
    }

    // 855 obf: bootstrap.cce._nke
    method_168(): number {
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

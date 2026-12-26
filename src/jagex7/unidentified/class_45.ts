import { EncodeType } from '../constants/EncodeType';

// 854 obf: bootstrap.bqr.a
// 854 obf: bootstrap.bqr
export class class_45 {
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

    // 854 obf: bootstrap.bqr.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('1542 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? EncodeType.field_648;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 854 obf: bootstrap.bqr._bfe
    getID(): number {
        return this.#field_1;
    }

    // 854 obf: bootstrap.bqr._njn
    method_531(): number | undefined {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bqr._njo
    method_532(): boolean {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bqr._njp
    method_533(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bqr._njr
    method_534(): boolean {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bqr._njs
    method_535(): number | undefined {
        return this.#field_6;
    }

    // 854 obf: bootstrap.bqr._nju
    method_536(): unknown {
        return this.#field_7;
    }

    // 854 obf: bootstrap.bqr._njw
    method_537(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 854 obf: bootstrap.bqr._njx
    method_538(): number | undefined {
        return this.#field_8;
    }

    // 854 obf: bootstrap.bqr._njy
    method_539(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 854 obf: bootstrap.bqr._njz
    method_540(): number | undefined {
        return this.#field_9;
    }

    // 854 obf: bootstrap.bqr._nka
    method_541(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 854 obf: bootstrap.bqr._nkb
    method_542(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 854 obf: bootstrap.bqr._nkc
    method_543(): boolean {
        return this.#field_10;
    }

    // 854 obf: bootstrap.bqr._nke
    method_544(): number {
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

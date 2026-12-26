import { EncodeType } from '../constants/EncodeType';

// 780 obf: e.dui.a
// 780 obf: e.dui
export class Js5ArchiveSettings {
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

    // 780 obf: e.dui.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('1597 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? EncodeType.NONE;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 780 obf: e.dui._bjx
    getID(): number {
        return this.#field_1;
    }

    // 780 obf: e.dui._cso
    getArchivePriority(): number | undefined {
        return this.#field_2;
    }

    // 780 obf: e.dui._csp
    isLocalised(): boolean {
        return this.#field_3;
    }

    // 780 obf: e.dui._csq
    getEncodeType(): number {
        return this.#field_4;
    }

    // 780 obf: e.dui._csr
    method_5318(): boolean {
        return this.#field_5;
    }

    // 780 obf: e.dui._cst
    method_5319(): number | undefined {
        return this.#field_6;
    }

    // 780 obf: e.dui._csu
    method_5320(): unknown {
        return this.#field_7;
    }

    // 780 obf: e.dui._csv
    method_5321(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 780 obf: e.dui._csw
    method_5317(): number | undefined {
        return this.#field_8;
    }

    // 780 obf: e.dui._csy
    method_5316(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 780 obf: e.dui._internal_csz
    getMinDiskSize(): number | undefined {
        return this.#field_9;
    }

    // 780 obf: e.dui._cta
    setMinDiskSize(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 780 obf: e.dui._internal_ctb
    _internal_ctb(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 780 obf: e.dui._ctc
    method_5322(): boolean {
        return this.#field_10;
    }

    // 780 obf: e.dui._ctd
    method_5323(): number {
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

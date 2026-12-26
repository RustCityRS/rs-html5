import { EncodeType } from '../constants/EncodeType';

// 855 obf: h.fcm.a
// 855 obf: h.fcm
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

    // 855 obf: h.fcm.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('2321 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? EncodeType.NONE;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 855 obf: h.fcm._bjx
    getID(): number {
        return this.#field_1;
    }

    // 855 obf: h.fcm._cso
    getArchivePriority(): number | undefined {
        return this.#field_2;
    }

    // 855 obf: h.fcm._csp
    isLocalised(): boolean {
        return this.#field_3;
    }

    // 855 obf: h.fcm._csq
    getEncodeType(): number {
        return this.#field_4;
    }

    // 855 obf: h.fcm._csr
    method_6525(): boolean {
        return this.#field_5;
    }

    // 855 obf: h.fcm._cst
    method_6526(): number | undefined {
        return this.#field_6;
    }

    // 855 obf: h.fcm._csu
    method_6527(): unknown {
        return this.#field_7;
    }

    // 855 obf: h.fcm._csv
    method_6528(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 855 obf: h.fcm._csw
    method_6524(): number | undefined {
        return this.#field_8;
    }

    // 855 obf: h.fcm._csy
    method_6523(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 855 obf: h.fcm._csz
    getMinDiskSize(): number | undefined {
        return this.#field_9;
    }

    // 855 obf: h.fcm._cta
    setMinDiskSize(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 855 obf: h.fcm._ctb
    method_6529(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 855 obf: h.fcm._ctc
    method_6530(): boolean {
        return this.#field_10;
    }

    // 855 obf: h.fcm._ctd
    method_6531(): number {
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

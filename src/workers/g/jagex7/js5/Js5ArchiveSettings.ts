import { EncodeType } from '../constants/EncodeType';

// 783 obf: g.fcm.a
// 783 obf: g.fcm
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

    // 783 obf: g.fcm.<init>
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

    // 783 obf: g.fcm._bjx
    getID(): number {
        return this.#field_1;
    }

    // 783 obf: g.fcm._cso
    getArchivePriority(): number | undefined {
        return this.#field_2;
    }

    // 783 obf: g.fcm._csp
    isLocalised(): boolean {
        return this.#field_3;
    }

    // 783 obf: g.fcm._csq
    getEncodeType(): number {
        return this.#field_4;
    }

    // 783 obf: g.fcm._csr
    method_6297(): boolean {
        return this.#field_5;
    }

    // 783 obf: g.fcm._cst
    method_6298(): number | undefined {
        return this.#field_6;
    }

    // 783 obf: g.fcm._csu
    method_6299(): unknown {
        return this.#field_7;
    }

    // 783 obf: g.fcm._csv
    method_6300(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 783 obf: g.fcm._csw
    method_6296(): number | undefined {
        return this.#field_8;
    }

    // 783 obf: g.fcm._csy
    method_6295(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 783 obf: g.fcm._csz
    getMinDiskSize(): number | undefined {
        return this.#field_9;
    }

    // 783 obf: g.fcm._cta
    setMinDiskSize(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 783 obf: g.fcm._ctb
    method_6301(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 783 obf: g.fcm._ctc
    method_6302(): boolean {
        return this.#field_10;
    }

    // 783 obf: g.fcm._ctd
    method_6303(): number {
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

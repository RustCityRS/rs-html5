import { EncodeType } from '../constants/EncodeType';

// 831 obf: d.dui.a
// 831 obf: d.dui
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

    // 831 obf: d.dui.<init>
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

    // 831 obf: d.dui._bjx
    getID(): number {
        return this.#field_1;
    }

    // 831 obf: d.dui._cso
    getArchivePriority(): number | undefined {
        return this.#field_2;
    }

    // 831 obf: d.dui._csp
    isLocalised(): boolean {
        return this.#field_3;
    }

    // 831 obf: d.dui._csq
    getEncodeType(): number {
        return this.#field_4;
    }

    // 831 obf: d.dui._csr
    method_5560(): boolean {
        return this.#field_5;
    }

    // 831 obf: d.dui._cst
    method_5561(): number | undefined {
        return this.#field_6;
    }

    // 831 obf: d.dui._csu
    method_5562(): unknown {
        return this.#field_7;
    }

    // 831 obf: d.dui._csv
    method_5563(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 831 obf: d.dui._csw
    method_5559(): number | undefined {
        return this.#field_8;
    }

    // 831 obf: d.dui._csy
    method_5558(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 831 obf: d.dui._csz
    getMinDiskSize(): number | undefined {
        return this.#field_9;
    }

    // 831 obf: d.dui._cta
    setMinDiskSize(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 831 obf: d.dui._ctb
    method_5564(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 831 obf: d.dui._ctc
    method_5565(): boolean {
        return this.#field_10;
    }

    // 831 obf: d.dui._ctd
    method_5566(): number {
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

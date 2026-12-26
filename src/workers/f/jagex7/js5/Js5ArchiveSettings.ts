import { EncodeType } from '../constants/EncodeType';

// 854 obf: f.dui.a
// 854 obf: f.dui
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

    // 854 obf: f.dui.<init>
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

    // 854 obf: f.dui._bjx
    getID(): number {
        return this.#field_1;
    }

    // 854 obf: f.dui._cso
    getArchivePriority(): number | undefined {
        return this.#field_2;
    }

    // 854 obf: f.dui._csp
    isLocalised(): boolean {
        return this.#field_3;
    }

    // 854 obf: f.dui._csq
    getEncodeType(): number {
        return this.#field_4;
    }

    // 854 obf: f.dui._csr
    method_5570(): boolean {
        return this.#field_5;
    }

    // 854 obf: f.dui._cst
    method_5571(): number | undefined {
        return this.#field_6;
    }

    // 854 obf: f.dui._csu
    method_5572(): unknown {
        return this.#field_7;
    }

    // 854 obf: f.dui._csv
    method_5573(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 854 obf: f.dui._csw
    method_5569(): number | undefined {
        return this.#field_8;
    }

    // 854 obf: f.dui._csy
    method_5568(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 854 obf: f.dui._csz
    getMinDiskSize(): number | undefined {
        return this.#field_9;
    }

    // 854 obf: f.dui._cta
    setMinDiskSize(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 854 obf: f.dui._ctb
    method_5574(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 854 obf: f.dui._ctc
    method_5575(): boolean {
        return this.#field_10;
    }

    // 854 obf: f.dui._ctd
    method_5576(): number {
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

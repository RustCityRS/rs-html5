import { EncodeType } from '../constants/EncodeType';

// 858 obf: f.dui.a
// 858 obf: f.dui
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

    // 858 obf: f.dui.<init>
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

    // 858 obf: f.dui._bjx
    getID(): number {
        return this.#field_1;
    }

    // 858 obf: f.dui._cso
    getArchivePriority(): number | undefined {
        return this.#field_2;
    }

    // 858 obf: f.dui._csp
    isLocalised(): boolean {
        return this.#field_3;
    }

    // 858 obf: f.dui._csq
    getEncodeType(): number {
        return this.#field_4;
    }

    // 858 obf: f.dui._csr
    method_4378(): boolean {
        return this.#field_5;
    }

    // 858 obf: f.dui._cst
    method_4379(): number | undefined {
        return this.#field_6;
    }

    // 858 obf: f.dui._csu
    method_4380(): unknown {
        return this.#field_7;
    }

    // 858 obf: f.dui._csv
    method_4381(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 858 obf: f.dui._csw
    method_4377(): number | undefined {
        return this.#field_8;
    }

    // 858 obf: f.dui._csy
    method_4376(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 858 obf: f.dui._csz
    getMinDiskSize(): number | undefined {
        return this.#field_9;
    }

    // 858 obf: f.dui._cta
    setMinDiskSize(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 858 obf: f.dui._ctb
    method_4382(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 858 obf: f.dui._ctc
    method_4383(): boolean {
        return this.#field_10;
    }

    // 858 obf: f.dui._ctd
    method_4384(): number {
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

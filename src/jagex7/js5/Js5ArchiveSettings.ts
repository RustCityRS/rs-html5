import { EncodeType } from '../constants/EncodeType';

// 858 obf: bootstrap.bof.a
// 858 obf: bootstrap.bof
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

    // 858 obf: bootstrap.bof.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: number, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('1406 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? EncodeType.NONE;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 858 obf: bootstrap.bof._bfv
    getID(): number {
        return this.#field_1;
    }

    // 858 obf: bootstrap.bof._niy
    getArchivePriority(): number | undefined {
        return this.#field_2;
    }

    // 858 obf: bootstrap.bof._nja
    isLocalised(): boolean {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bof._njb
    getEncodeType(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bof._njd
    method_373(): boolean {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bof._njf
    method_374(): number | undefined {
        return this.#field_6;
    }

    // 858 obf: bootstrap.bof._njg
    method_375(): unknown {
        return this.#field_7;
    }

    // 858 obf: bootstrap.bof._njh
    method_376(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 858 obf: bootstrap.bof._njj
    method_377(): number | undefined {
        return this.#field_8;
    }

    // 858 obf: bootstrap.bof._njl
    method_378(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 858 obf: bootstrap.bof._njm
    getMinDiskSize(): number | undefined {
        return this.#field_9;
    }

    // 858 obf: bootstrap.bof._njn
    setMinDiskSize(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 858 obf: bootstrap.bof._njp
    method_379(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 858 obf: bootstrap.bof._njq
    method_380(): boolean {
        return this.#field_10;
    }

    // 858 obf: bootstrap.bof._njr
    method_381(): number {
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

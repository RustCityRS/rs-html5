// 783 obf: bootstrap.om.a
// 783 obf: bootstrap.om
export class class_136 {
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

    // 783 obf: bootstrap.om.<init>
    constructor(arg0: number, arg1?: number, arg2?: boolean, arg3?: boolean, arg4?: boolean, arg5?: number) {
        if (arg0 === undefined) {
            throw new Error('1430 ');
        }
        this.#field_1 = arg0;
        this.#field_2 = arg1;
        this.#field_3 = arg2 ?? false;
        this.#field_4 = arg3 ?? false;
        this.#field_5 = arg4 ?? false;
        this.#field_6 = arg5 ?? undefined;
    }

    // 783 obf: bootstrap.om._bev
    getID(): number {
        return this.#field_1;
    }

    // 783 obf: bootstrap.om._mpb
    method_397(): number | undefined {
        return this.#field_2;
    }

    // 783 obf: bootstrap.om._mpd
    method_398(): boolean {
        return this.#field_3;
    }

    // 783 obf: bootstrap.om._mpe
    method_399(): boolean {
        return this.#field_4;
    }

    // 783 obf: bootstrap.om._mpg
    method_400(): boolean {
        return this.#field_5;
    }

    // 783 obf: bootstrap.om._mpi
    method_401(): number | undefined {
        return this.#field_6;
    }

    // 783 obf: bootstrap.om._mpk
    method_402(): unknown {
        return this.#field_7;
    }

    // 783 obf: bootstrap.om._mpl
    method_403(arg0: unknown): void {
        this.#field_7 = arg0;
    }

    // 783 obf: bootstrap.om._mpm
    method_404(): number | undefined {
        return this.#field_8;
    }

    // 783 obf: bootstrap.om._mpn
    method_405(arg0: number | undefined): void {
        this.#field_8 = arg0;
    }

    // 783 obf: bootstrap.om._mpo
    method_406(): number | undefined {
        return this.#field_9;
    }

    // 783 obf: bootstrap.om._mpq
    method_407(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 783 obf: bootstrap.om._mps
    method_408(arg0: boolean): void {
        this.#field_10 = arg0;
    }

    // 783 obf: bootstrap.om._mpu
    method_409(): boolean {
        return this.#field_10;
    }

    // 783 obf: bootstrap.om._mpw
    method_410(): number {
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

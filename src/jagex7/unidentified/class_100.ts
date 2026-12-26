// 855 obf: bootstrap.pg
export class class_100 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_5: unknown;
    #field_6: number | undefined;
    readonly #field_7: {} | null | undefined;
    readonly #field_8: {} | null | undefined;
    readonly #field_9: number = 0;

    // 855 obf: bootstrap.pg.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._zt
        field_2112?: number;
        // 855 obf: bootstrap.level
        level: unknown;
        // 855 obf: bootstrap._hxo
        field_2895: unknown;
        // 855 obf: bootstrap._hxq
        field_2896: unknown;
        // 855 obf: bootstrap._dtb
        angle: unknown;
        // 855 obf: bootstrap._dta
        field_2116: unknown;
        // 855 obf: bootstrap._hxs
        field_3336: number;
        // 855 obf: bootstrap._fqz
        field_2119?: unknown;
        // 855 obf: bootstrap._biv
        seq?: unknown;
        // 855 obf: bootstrap._hxv
        field_3337?: number;
    }) {
        if (arg0.field_2112 === undefined || arg0.level === undefined || arg0.field_2895 === undefined || arg0.field_2896 === undefined || arg0.angle === undefined || arg0.field_2116 === undefined || arg0.field_3336 === undefined) {
            if (arg0.seq === undefined || arg0.level === undefined || arg0.field_2895 === undefined || arg0.field_2896 === undefined || arg0.angle === undefined || arg0.field_2116 === undefined || arg0.field_3336 === undefined) {
                throw new Error('1500 ');
            } else {
                this.#field_8 = arg0.seq;
                this.#field_1 = arg0.level;
                this.#field_2 = arg0.field_2895;
                this.#field_3 = arg0.field_2896;
                this.#field_4 = arg0.angle;
                this.#field_5 = arg0.field_2116;
                const var12 = arg0.field_3336;
                if (arg0.field_3337 !== undefined) {
                    this.#field_9 = arg0.field_3337;
                }
            }
        } else {
            this.#field_6 = arg0.field_2112;
            this.#field_1 = arg0.level;
            this.#field_2 = arg0.field_2895;
            this.#field_3 = arg0.field_2896;
            this.#field_4 = arg0.angle;
            this.#field_5 = arg0.field_2116;
            const var11 = arg0.field_3336;
            if (arg0.field_2119 !== undefined) {
                this.#field_7 = arg0.field_2119;
            }
        }
    }

    // 855 obf: bootstrap.pg._ful
    method_1151(): unknown {
        return this.#field_1;
    }

    // 855 obf: bootstrap.pg._qcv
    method_2605(): unknown {
        return this.#field_2;
    }

    // 855 obf: bootstrap.pg._qcx
    method_2606(): unknown {
        return this.#field_3;
    }

    // 855 obf: bootstrap.pg._fsp
    method_1852(): unknown {
        return this.#field_4;
    }

    // 855 obf: bootstrap.pg._fsq
    method_1853(): unknown {
        return this.#field_5;
    }

    // 855 obf: bootstrap.pg._bae
    getType(): number | undefined {
        return this.#field_6;
    }

    // 855 obf: bootstrap.pg._qcz
    method_2607(arg0: number): void {
        this.#field_6 = arg0;
    }

    // 855 obf: bootstrap.pg._qdb
    method_2604(): {} | null | undefined {
        return this.#field_7;
    }

    // 855 obf: bootstrap.pg._ntv
    method_2608(): {} | null | undefined {
        return this.#field_8;
    }

    // 855 obf: bootstrap.pg._qdc
    method_2609(): number {
        return this.#field_9;
    }

    // 855 obf: bootstrap.pg._qdd
    method_3161(arg0: {
        method_2625: (arg0: {
            method_1151: () => unknown;
            method_2605: () => unknown;
            method_2606: () => unknown;
            method_1852: () => unknown;
            method_1853: () => unknown;
            getType: () => number | undefined;
            method_2607: (arg0: number) => void;
            method_2604: () => undefined;
            method_2608: () => undefined;
            method_2609: () => number;
            method_3161: (arg0: unknown) => void;
        }) => void;
        method_1903: (arg0: {
            method_1151: () => unknown;
            method_2605: () => unknown;
            method_2606: () => unknown;
            method_1852: () => unknown;
            method_1853: () => unknown;
            getType: () => number | undefined;
            method_2607: (arg0: number) => void;
            method_2604: () => undefined;
            method_2608: () => undefined;
            method_2609: () => number;
            method_3161: (arg0: unknown) => void;
        }) => void;
        method_2635: (arg0: {
            method_1151: () => unknown;
            method_2605: () => unknown;
            method_2606: () => unknown;
            method_1852: () => unknown;
            method_1853: () => unknown;
            getType: () => number | undefined;
            method_2607: (arg0: number) => void;
            method_2604: () => undefined;
            method_2608: () => undefined;
            method_2609: () => number;
            method_3161: (arg0: unknown) => void;
        }) => void;
    }): void {
        if (this.#field_6 !== undefined) {
            if (this.#field_6 !== -1) {
                arg0.method_2625(
                    this as {
                        method_1151: () => unknown;
                        method_2605: () => unknown;
                        method_2606: () => unknown;
                        method_1852: () => unknown;
                        method_1853: () => unknown;
                        getType: () => number | undefined;
                        method_2607: (arg0: number) => void;
                        method_2604: () => undefined;
                        method_2608: () => undefined;
                        method_2609: () => number;
                        method_3161: (arg0: unknown) => void;
                    }
                );
            } else {
                arg0.method_1903(
                    this as {
                        method_1151: () => unknown;
                        method_2605: () => unknown;
                        method_2606: () => unknown;
                        method_1852: () => unknown;
                        method_1853: () => unknown;
                        getType: () => number | undefined;
                        method_2607: (arg0: number) => void;
                        method_2604: () => undefined;
                        method_2608: () => undefined;
                        method_2609: () => number;
                        method_3161: (arg0: unknown) => void;
                    }
                );
            }
        } else if (this.#field_8 !== undefined) {
            arg0.method_2635(
                this as {
                    method_1151: () => unknown;
                    method_2605: () => unknown;
                    method_2606: () => unknown;
                    method_1852: () => unknown;
                    method_1853: () => unknown;
                    getType: () => number | undefined;
                    method_2607: (arg0: number) => void;
                    method_2604: () => undefined;
                    method_2608: () => undefined;
                    method_2609: () => number;
                    method_3161: (arg0: unknown) => void;
                }
            );
        }
    }
}

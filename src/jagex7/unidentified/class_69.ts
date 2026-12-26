// 783 obf: bootstrap.btk
export class class_69 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_5: unknown;
    #field_6: number | undefined;
    readonly #field_7: {} | null | undefined;
    readonly #field_8: {} | null | undefined;
    readonly #field_9: number = 0;

    // 783 obf: bootstrap.btk.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._zk
        field_2349?: number;
        // 783 obf: bootstrap.level
        level: unknown;
        // 783 obf: bootstrap._hmn
        field_2347: unknown;
        // 783 obf: bootstrap._hmo
        field_2348: unknown;
        // 783 obf: bootstrap._dtc
        angle: unknown;
        // 783 obf: bootstrap._dtb
        field_2308: unknown;
        // 783 obf: bootstrap._hmq
        field_3231: number;
        // 783 obf: bootstrap._fmz
        field_2566?: unknown;
        // 783 obf: bootstrap._biv
        seq?: unknown;
        // 783 obf: bootstrap._hmt
        field_3232?: number;
    }) {
        if (arg0.field_2349 === undefined || arg0.level === undefined || arg0.field_2347 === undefined || arg0.field_2348 === undefined || arg0.angle === undefined || arg0.field_2308 === undefined || arg0.field_3231 === undefined) {
            if (arg0.seq === undefined || arg0.level === undefined || arg0.field_2347 === undefined || arg0.field_2348 === undefined || arg0.angle === undefined || arg0.field_2308 === undefined || arg0.field_3231 === undefined) {
                throw new Error('1591 ');
            } else {
                this.#field_8 = arg0.seq;
                this.#field_1 = arg0.level;
                this.#field_2 = arg0.field_2347;
                this.#field_3 = arg0.field_2348;
                this.#field_4 = arg0.angle;
                this.#field_5 = arg0.field_2308;
                const var12 = arg0.field_3231;
                if (arg0.field_3232 !== undefined) {
                    this.#field_9 = arg0.field_3232;
                }
            }
        } else {
            this.#field_6 = arg0.field_2349;
            this.#field_1 = arg0.level;
            this.#field_2 = arg0.field_2347;
            this.#field_3 = arg0.field_2348;
            this.#field_4 = arg0.angle;
            this.#field_5 = arg0.field_2308;
            const var11 = arg0.field_3231;
            if (arg0.field_2566 !== undefined) {
                this.#field_7 = arg0.field_2566;
            }
        }
    }

    // 783 obf: bootstrap.btk._fqj
    method_1628(): unknown {
        return this.#field_1;
    }

    // 783 obf: bootstrap.btk._peb
    method_2204(): unknown {
        return this.#field_2;
    }

    // 783 obf: bootstrap.btk._pec
    method_2205(): unknown {
        return this.#field_3;
    }

    // 783 obf: bootstrap.btk._fou
    method_2086(): unknown {
        return this.#field_4;
    }

    // 783 obf: bootstrap.btk._fow
    method_2087(): unknown {
        return this.#field_5;
    }

    // 783 obf: bootstrap.btk._zv
    getType(): number | undefined {
        return this.#field_6;
    }

    // 783 obf: bootstrap.btk._pee
    method_2206(arg0: number): void {
        this.#field_6 = arg0;
    }

    // 783 obf: bootstrap.btk._peg
    method_2203(): {} | null | undefined {
        return this.#field_7;
    }

    // 783 obf: bootstrap.btk._mzo
    method_2207(): {} | null | undefined {
        return this.#field_8;
    }

    // 783 obf: bootstrap.btk._peh
    method_2208(): number {
        return this.#field_9;
    }

    // 783 obf: bootstrap.btk._pei
    method_2891(arg0: {
        method_2224: (arg0: {
            method_1628: () => unknown;
            method_2204: () => unknown;
            method_2205: () => unknown;
            method_2086: () => unknown;
            method_2087: () => unknown;
            getType: () => number | undefined;
            method_2206: (arg0: number) => void;
            method_2203: () => undefined;
            method_2207: () => undefined;
            method_2208: () => number;
            method_2891: (arg0: unknown) => void;
        }) => void;
        method_2119: (arg0: {
            method_1628: () => unknown;
            method_2204: () => unknown;
            method_2205: () => unknown;
            method_2086: () => unknown;
            method_2087: () => unknown;
            getType: () => number | undefined;
            method_2206: (arg0: number) => void;
            method_2203: () => undefined;
            method_2207: () => undefined;
            method_2208: () => number;
            method_2891: (arg0: unknown) => void;
        }) => void;
        method_2234: (arg0: {
            method_1628: () => unknown;
            method_2204: () => unknown;
            method_2205: () => unknown;
            method_2086: () => unknown;
            method_2087: () => unknown;
            getType: () => number | undefined;
            method_2206: (arg0: number) => void;
            method_2203: () => undefined;
            method_2207: () => undefined;
            method_2208: () => number;
            method_2891: (arg0: unknown) => void;
        }) => void;
    }): void {
        if (this.#field_6 !== undefined) {
            if (this.#field_6 !== -1) {
                arg0.method_2224(
                    this as {
                        method_1628: () => unknown;
                        method_2204: () => unknown;
                        method_2205: () => unknown;
                        method_2086: () => unknown;
                        method_2087: () => unknown;
                        getType: () => number | undefined;
                        method_2206: (arg0: number) => void;
                        method_2203: () => undefined;
                        method_2207: () => undefined;
                        method_2208: () => number;
                        method_2891: (arg0: unknown) => void;
                    }
                );
            } else {
                arg0.method_2119(
                    this as {
                        method_1628: () => unknown;
                        method_2204: () => unknown;
                        method_2205: () => unknown;
                        method_2086: () => unknown;
                        method_2087: () => unknown;
                        getType: () => number | undefined;
                        method_2206: (arg0: number) => void;
                        method_2203: () => undefined;
                        method_2207: () => undefined;
                        method_2208: () => number;
                        method_2891: (arg0: unknown) => void;
                    }
                );
            }
        } else if (this.#field_8 !== undefined) {
            arg0.method_2234(
                this as {
                    method_1628: () => unknown;
                    method_2204: () => unknown;
                    method_2205: () => unknown;
                    method_2086: () => unknown;
                    method_2087: () => unknown;
                    getType: () => number | undefined;
                    method_2206: (arg0: number) => void;
                    method_2203: () => undefined;
                    method_2207: () => undefined;
                    method_2208: () => number;
                    method_2891: (arg0: unknown) => void;
                }
            );
        }
    }
}

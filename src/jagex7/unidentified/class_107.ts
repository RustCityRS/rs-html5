// 822 obf: bootstrap.ic
export class class_107 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_5: unknown;
    #field_6: number | undefined;
    readonly #field_7: {} | null | undefined;
    readonly #field_8: {} | null | undefined;
    readonly #field_9: number = 0;

    // 822 obf: bootstrap.ic.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._zu
        field_1857?: number;
        // 822 obf: bootstrap.level
        level: unknown;
        // 822 obf: bootstrap._htg
        field_2108: unknown;
        // 822 obf: bootstrap._hti
        field_2109: unknown;
        // 822 obf: bootstrap._dwf
        angle: unknown;
        // 822 obf: bootstrap._dwd
        field_1871: unknown;
        // 822 obf: bootstrap._htk
        field_2990: number;
        // 822 obf: bootstrap._ftc
        field_2051?: unknown;
        // 822 obf: bootstrap._bjc
        seq?: unknown;
        // 822 obf: bootstrap._hto
        field_2991?: number;
    }) {
        if (arg0.field_1857 === undefined || arg0.level === undefined || arg0.field_2108 === undefined || arg0.field_2109 === undefined || arg0.angle === undefined || arg0.field_1871 === undefined || arg0.field_2990 === undefined) {
            if (arg0.seq === undefined || arg0.level === undefined || arg0.field_2108 === undefined || arg0.field_2109 === undefined || arg0.angle === undefined || arg0.field_1871 === undefined || arg0.field_2990 === undefined) {
                throw new Error('1441 ');
            } else {
                this.#field_8 = arg0.seq;
                this.#field_1 = arg0.level;
                this.#field_2 = arg0.field_2108;
                this.#field_3 = arg0.field_2109;
                this.#field_4 = arg0.angle;
                this.#field_5 = arg0.field_1871;
                const var12 = arg0.field_2990;
                if (arg0.field_2991 !== undefined) {
                    this.#field_9 = arg0.field_2991;
                }
            }
        } else {
            this.#field_6 = arg0.field_1857;
            this.#field_1 = arg0.level;
            this.#field_2 = arg0.field_2108;
            this.#field_3 = arg0.field_2109;
            this.#field_4 = arg0.angle;
            this.#field_5 = arg0.field_1871;
            const var11 = arg0.field_2990;
            if (arg0.field_2051 !== undefined) {
                this.#field_7 = arg0.field_2051;
            }
        }
    }

    // 822 obf: bootstrap.ic._fwe
    method_1630(): unknown {
        return this.#field_1;
    }

    // 822 obf: bootstrap.ic._ptk
    method_2118(): unknown {
        return this.#field_2;
    }

    // 822 obf: bootstrap.ic._ptl
    method_2119(): unknown {
        return this.#field_3;
    }

    // 822 obf: bootstrap.ic._fum
    method_1995(): unknown {
        return this.#field_4;
    }

    // 822 obf: bootstrap.ic._fun
    method_1996(): unknown {
        return this.#field_5;
    }

    // 822 obf: bootstrap.ic._bae
    getType(): number | undefined {
        return this.#field_6;
    }

    // 822 obf: bootstrap.ic._ptn
    method_2120(arg0: number): void {
        this.#field_6 = arg0;
    }

    // 822 obf: bootstrap.ic._ptp
    method_2117(): {} | null | undefined {
        return this.#field_7;
    }

    // 822 obf: bootstrap.ic._nou
    method_2121(): {} | null | undefined {
        return this.#field_8;
    }

    // 822 obf: bootstrap.ic._ptq
    method_2122(): number {
        return this.#field_9;
    }

    // 822 obf: bootstrap.ic._pts
    method_2487(arg0: {
        method_2138: (arg0: {
            method_1630: () => unknown;
            method_2118: () => unknown;
            method_2119: () => unknown;
            method_1995: () => unknown;
            method_1996: () => unknown;
            getType: () => number | undefined;
            method_2120: (arg0: number) => void;
            method_2117: () => undefined;
            method_2121: () => undefined;
            method_2122: () => number;
            method_2487: (arg0: unknown) => void;
        }) => void;
        method_2036: (arg0: {
            method_1630: () => unknown;
            method_2118: () => unknown;
            method_2119: () => unknown;
            method_1995: () => unknown;
            method_1996: () => unknown;
            getType: () => number | undefined;
            method_2120: (arg0: number) => void;
            method_2117: () => undefined;
            method_2121: () => undefined;
            method_2122: () => number;
            method_2487: (arg0: unknown) => void;
        }) => void;
        method_2148: (arg0: {
            method_1630: () => unknown;
            method_2118: () => unknown;
            method_2119: () => unknown;
            method_1995: () => unknown;
            method_1996: () => unknown;
            getType: () => number | undefined;
            method_2120: (arg0: number) => void;
            method_2117: () => undefined;
            method_2121: () => undefined;
            method_2122: () => number;
            method_2487: (arg0: unknown) => void;
        }) => void;
    }): void {
        if (this.#field_6 !== undefined) {
            if (this.#field_6 !== -1) {
                arg0.method_2138(
                    this as {
                        method_1630: () => unknown;
                        method_2118: () => unknown;
                        method_2119: () => unknown;
                        method_1995: () => unknown;
                        method_1996: () => unknown;
                        getType: () => number | undefined;
                        method_2120: (arg0: number) => void;
                        method_2117: () => undefined;
                        method_2121: () => undefined;
                        method_2122: () => number;
                        method_2487: (arg0: unknown) => void;
                    }
                );
            } else {
                arg0.method_2036(
                    this as {
                        method_1630: () => unknown;
                        method_2118: () => unknown;
                        method_2119: () => unknown;
                        method_1995: () => unknown;
                        method_1996: () => unknown;
                        getType: () => number | undefined;
                        method_2120: (arg0: number) => void;
                        method_2117: () => undefined;
                        method_2121: () => undefined;
                        method_2122: () => number;
                        method_2487: (arg0: unknown) => void;
                    }
                );
            }
        } else if (this.#field_8 !== undefined) {
            arg0.method_2148(
                this as {
                    method_1630: () => unknown;
                    method_2118: () => unknown;
                    method_2119: () => unknown;
                    method_1995: () => unknown;
                    method_1996: () => unknown;
                    getType: () => number | undefined;
                    method_2120: (arg0: number) => void;
                    method_2117: () => undefined;
                    method_2121: () => undefined;
                    method_2122: () => number;
                    method_2487: (arg0: unknown) => void;
                }
            );
        }
    }
}

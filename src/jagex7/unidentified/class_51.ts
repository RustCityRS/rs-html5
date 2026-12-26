// 854 obf: bootstrap.bsm
export class class_51 {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_5: unknown;
    #field_6: number | undefined;
    readonly #field_7: {} | null | undefined;
    readonly #field_8: {} | null | undefined;
    readonly #field_9: number = 0;

    // 854 obf: bootstrap.bsm.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._zy
        field_1695?: number;
        // 854 obf: bootstrap.level
        level: unknown;
        // 854 obf: bootstrap._hxk
        field_1748: unknown;
        // 854 obf: bootstrap._hxl
        field_1749: unknown;
        // 854 obf: bootstrap._dtu
        angle: unknown;
        // 854 obf: bootstrap._dts
        field_1580: unknown;
        // 854 obf: bootstrap._hxm
        field_2809: number;
        // 854 obf: bootstrap._frk
        field_1700?: unknown;
        // 854 obf: bootstrap._bjd
        seq?: unknown;
        // 854 obf: bootstrap._hxp
        field_2810?: number;
    }) {
        if (arg0.field_1695 === undefined || arg0.level === undefined || arg0.field_1748 === undefined || arg0.field_1749 === undefined || arg0.angle === undefined || arg0.field_1580 === undefined || arg0.field_2809 === undefined) {
            if (arg0.seq === undefined || arg0.level === undefined || arg0.field_1748 === undefined || arg0.field_1749 === undefined || arg0.angle === undefined || arg0.field_1580 === undefined || arg0.field_2809 === undefined) {
                throw new Error('1709 ');
            } else {
                this.#field_8 = arg0.seq;
                this.#field_1 = arg0.level;
                this.#field_2 = arg0.field_1748;
                this.#field_3 = arg0.field_1749;
                this.#field_4 = arg0.angle;
                this.#field_5 = arg0.field_1580;
                const var12 = arg0.field_2809;
                if (arg0.field_2810 !== undefined) {
                    this.#field_9 = arg0.field_2810;
                }
            }
        } else {
            this.#field_6 = arg0.field_1695;
            this.#field_1 = arg0.level;
            this.#field_2 = arg0.field_1748;
            this.#field_3 = arg0.field_1749;
            this.#field_4 = arg0.angle;
            this.#field_5 = arg0.field_1580;
            const var11 = arg0.field_2809;
            if (arg0.field_1700 !== undefined) {
                this.#field_7 = arg0.field_1700;
            }
        }
    }

    // 854 obf: bootstrap.bsm._fuk
    method_1446(): unknown {
        return this.#field_1;
    }

    // 854 obf: bootstrap.bsm._qci
    method_1802(): unknown {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bsm._qcj
    method_1803(): unknown {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bsm._fsw
    method_1666(): unknown {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bsm._fsy
    method_1667(): unknown {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bsm._baj
    getType(): number | undefined {
        return this.#field_6;
    }

    // 854 obf: bootstrap.bsm._qck
    method_1804(arg0: number): void {
        this.#field_6 = arg0;
    }

    // 854 obf: bootstrap.bsm._qcl
    method_1801(): {} | null | undefined {
        return this.#field_7;
    }

    // 854 obf: bootstrap.bsm._ntq
    method_1805(): {} | null | undefined {
        return this.#field_8;
    }

    // 854 obf: bootstrap.bsm._qcn
    method_1806(): number {
        return this.#field_9;
    }

    // 854 obf: bootstrap.bsm._qco
    method_2301(arg0: {
        method_1822: (arg0: {
            method_1446: () => unknown;
            method_1802: () => unknown;
            method_1803: () => unknown;
            method_1666: () => unknown;
            method_1667: () => unknown;
            getType: () => number | undefined;
            method_1804: (arg0: number) => void;
            method_1801: () => undefined;
            method_1805: () => undefined;
            method_1806: () => number;
            method_2301: (arg0: unknown) => void;
        }) => void;
        method_1710: (arg0: {
            method_1446: () => unknown;
            method_1802: () => unknown;
            method_1803: () => unknown;
            method_1666: () => unknown;
            method_1667: () => unknown;
            getType: () => number | undefined;
            method_1804: (arg0: number) => void;
            method_1801: () => undefined;
            method_1805: () => undefined;
            method_1806: () => number;
            method_2301: (arg0: unknown) => void;
        }) => void;
        method_1832: (arg0: {
            method_1446: () => unknown;
            method_1802: () => unknown;
            method_1803: () => unknown;
            method_1666: () => unknown;
            method_1667: () => unknown;
            getType: () => number | undefined;
            method_1804: (arg0: number) => void;
            method_1801: () => undefined;
            method_1805: () => undefined;
            method_1806: () => number;
            method_2301: (arg0: unknown) => void;
        }) => void;
    }): void {
        if (this.#field_6 !== undefined) {
            if (this.#field_6 !== -1) {
                arg0.method_1822(
                    this as {
                        method_1446: () => unknown;
                        method_1802: () => unknown;
                        method_1803: () => unknown;
                        method_1666: () => unknown;
                        method_1667: () => unknown;
                        getType: () => number | undefined;
                        method_1804: (arg0: number) => void;
                        method_1801: () => undefined;
                        method_1805: () => undefined;
                        method_1806: () => number;
                        method_2301: (arg0: unknown) => void;
                    }
                );
            } else {
                arg0.method_1710(
                    this as {
                        method_1446: () => unknown;
                        method_1802: () => unknown;
                        method_1803: () => unknown;
                        method_1666: () => unknown;
                        method_1667: () => unknown;
                        getType: () => number | undefined;
                        method_1804: (arg0: number) => void;
                        method_1801: () => undefined;
                        method_1805: () => undefined;
                        method_1806: () => number;
                        method_2301: (arg0: unknown) => void;
                    }
                );
            }
        } else if (this.#field_8 !== undefined) {
            arg0.method_1832(
                this as {
                    method_1446: () => unknown;
                    method_1802: () => unknown;
                    method_1803: () => unknown;
                    method_1666: () => unknown;
                    method_1667: () => unknown;
                    getType: () => number | undefined;
                    method_1804: (arg0: number) => void;
                    method_1801: () => undefined;
                    method_1805: () => undefined;
                    method_1806: () => number;
                    method_2301: (arg0: unknown) => void;
                }
            );
        }
    }
}

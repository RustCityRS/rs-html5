// 789 obf: bootstrap.bxt
export interface PlayerVarDomain {
    // 789 obf: bootstrap.bxt._ph
    method_138: () => number;

    // 789 obf: bootstrap.bxt._bkh
    method_444: () => void;

    // 789 obf: bootstrap.bxt._lff
    method_1643: (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    }) => number;

    // 789 obf: bootstrap.bxt._lfi
    method_1644: (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 789 obf: bootstrap.bxt._lfk
    method_2648: (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 789 obf: bootstrap.bxt._lfm
    method_1647: (arg0: {
        // 789 obf: bootstrap._hf
        method_1639: (arg0: number) => number;

        // 789 obf: bootstrap._gz
        method_1640: () => { getID: () => number };
    }) => unknown;

    // 789 obf: bootstrap.bxt._lfo
    method_1648: (
        arg0: {
            // 789 obf: bootstrap._gz
            method_1640: () => { getID: () => number };

            // 789 obf: bootstrap._hh
            method_1642: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 789 obf: bootstrap.bxt._lfp
    method_2649: (
        arg0: {
            // 789 obf: bootstrap._gz
            method_1640: () => { getID: () => number };

            // 789 obf: bootstrap._hh
            method_1642: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 789 obf: bootstrap.bxt._lfr
    method_2401: () => number | null | undefined;
}

// 789 obf: bootstrap.bxt
export const PlayerVarDomain = (arg0: {
    // 789 obf: bootstrap._ih
    field_1523: {
        method_2647: () => { method_2435: () => number; list: (arg0: number) => { method_2400: unknown; method_2412: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.field_1523;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_2373: boolean }> = {};
    if (arg0.field_1523 !== undefined) {
        var3 = arg0.field_1523;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('868 ');
    }

    const method_7722 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_7723 = (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_2373 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_2373: false
            };
        }
    };

    const method_7724 = (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_2373) {
                var1.delayTime = Date.now() + var5;
                var1.field_2373 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_2373: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 789 obf: bootstrap.bxt._ph
        method_138(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_2373) {
                        var7[var3] = var6[var3];
                        delete var8[var3];
                        var1 = undefined;
                        return var3;
                    } else {
                        delete var8[var3];
                    }
                }
            }
            return -1;
        },

        // 789 obf: bootstrap.bxt._bkh
        method_444(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        method_1643: method_7722,
        method_1644: method_7723,
        method_2648: method_7724,

        // 789 obf: bootstrap.bxt._lfm
        method_1647(arg0: {
            // 789 obf: bootstrap._hf
            method_1639: (arg0: number) => unknown;

            // 789 obf: bootstrap._gz
            method_1640: () => { getID: () => number };
        }) {
            return arg0.method_1639(var7[arg0.method_1640().getID()]);
        },

        // 789 obf: bootstrap.bxt._lfo
        method_1648(
            arg0: {
                // 789 obf: bootstrap._gz
                method_1640: () => { getID: () => number };

                // 789 obf: bootstrap._hh
                method_1642: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_1640();
            method_7723(var1, arg0.method_1642(method_7722(var1), arg1));
        },

        // 789 obf: bootstrap.bxt._lfp
        method_2649(
            arg0: {
                // 789 obf: bootstrap._gz
                method_1640: () => { getID: () => number };

                // 789 obf: bootstrap._hh
                method_1642: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_1640();
            method_7724(var1, arg0.method_1642(var6[var1.getID()], arg1));
        },

        method_2401() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.method_2647();
            const var2_2 = var1_2.method_2435();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.method_2400 as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.method_2412 as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

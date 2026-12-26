// 780 obf: bootstrap.bnv
export interface PlayerVarDomain {
    // 780 obf: bootstrap.bnv._oy
    method_452: () => number;

    // 780 obf: bootstrap.bnv._bkr
    method_179: () => void;

    // 780 obf: bootstrap.bnv._lax
    method_1976: (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    }) => number;

    // 780 obf: bootstrap.bnv._laz
    method_2932: (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 780 obf: bootstrap.bnv._lbb
    method_3408: (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 780 obf: bootstrap.bnv._lbc
    method_1974: (arg0: {
        // 780 obf: bootstrap._gy
        method_2225: (arg0: number) => number;

        // 780 obf: bootstrap._gu
        method_2224: () => { getID: () => number };
    }) => unknown;

    // 780 obf: bootstrap.bnv._lbe
    method_2935: (
        arg0: {
            // 780 obf: bootstrap._gu
            method_2224: () => { getID: () => number };

            // 780 obf: bootstrap._gz
            method_2226: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 780 obf: bootstrap.bnv._lbf
    method_3409: (
        arg0: {
            // 780 obf: bootstrap._gu
            method_2224: () => { getID: () => number };

            // 780 obf: bootstrap._gz
            method_2226: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 780 obf: bootstrap.bnv._lbh
    method_2099: () => number | null | undefined;
}

// 780 obf: bootstrap.bnv
export const PlayerVarDomain = (arg0: {
    // 780 obf: bootstrap._ib
    field_1427: {
        method_2259: () => { method_1806: () => number; list: (arg0: number) => { method_2098: unknown; method_2110: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.field_1427;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_3579: boolean }> = {};
    if (arg0.field_1427 !== undefined) {
        var3 = arg0.field_1427;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('1053 ');
    }

    const method_7725 = (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_7726 = (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_3579 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_3579: false
            };
        }
    };

    const method_7727 = (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_3579) {
                var1.delayTime = Date.now() + var5;
                var1.field_3579 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_3579: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 780 obf: bootstrap.bnv._oy
        method_452(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_3579) {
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

        // 780 obf: bootstrap.bnv._bkr
        method_179(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        method_1976: method_7725,
        method_2932: method_7726,
        method_3408: method_7727,

        // 780 obf: bootstrap.bnv._lbc
        method_1974(arg0: {
            // 780 obf: bootstrap._gy
            method_2225: (arg0: number) => unknown;

            // 780 obf: bootstrap._gu
            method_2224: () => { getID: () => number };
        }) {
            return arg0.method_2225(var7[arg0.method_2224().getID()]);
        },

        // 780 obf: bootstrap.bnv._lbe
        method_2935(
            arg0: {
                // 780 obf: bootstrap._gu
                method_2224: () => { getID: () => number };

                // 780 obf: bootstrap._gz
                method_2226: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2224();
            method_7726(var1, arg0.method_2226(method_7725(var1), arg1));
        },

        // 780 obf: bootstrap.bnv._lbf
        method_3409(
            arg0: {
                // 780 obf: bootstrap._gu
                method_2224: () => { getID: () => number };

                // 780 obf: bootstrap._gz
                method_2226: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2224();
            method_7727(var1, arg0.method_2226(method_7725(var1), arg1));
        },

        method_2099() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.method_2259();
            const var2_2 = var1_2.method_1806();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.method_2098 as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.method_2110 as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

// 822 obf: bootstrap.je
export interface PlayerVarDomain {
    // 822 obf: bootstrap.je._pj
    service: () => number;

    // 822 obf: bootstrap.je._bkr
    method_33: () => void;

    // 822 obf: bootstrap.je._ljj
    method_1698: (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    }) => number;

    // 822 obf: bootstrap.je._ljn
    method_1699: (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 822 obf: bootstrap.je._ljo
    method_3248: (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 822 obf: bootstrap.je._ljp
    method_1702: (arg0: {
        // 822 obf: bootstrap._hh
        method_1695: (arg0: number) => number;

        // 822 obf: bootstrap._hc
        method_1696: () => { getID: () => number };
    }) => unknown;

    // 822 obf: bootstrap.je._ljr
    method_1703: (
        arg0: {
            // 822 obf: bootstrap._hc
            method_1696: () => { getID: () => number };

            // 822 obf: bootstrap._hk
            method_1697: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 822 obf: bootstrap.je._ljs
    method_3249: (
        arg0: {
            // 822 obf: bootstrap._hc
            method_1696: () => { getID: () => number };

            // 822 obf: bootstrap._hk
            method_1697: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 822 obf: bootstrap.je._ljt
    method_3595: () => number | null | undefined;
}

// 822 obf: bootstrap.je
export const PlayerVarDomain = (arg0: {
    // 822 obf: bootstrap._ir
    field_1488: {
        method_3711: () => { method_2454: () => number; list: (arg0: number) => { method_3594: unknown; method_3606: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.field_1488;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_3761: boolean }> = {};
    if (arg0.field_1488 !== undefined) {
        var3 = arg0.field_1488;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('1175 ');
    }

    const method_7944 = (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_7945 = (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_3761 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_3761: false
            };
        }
    };

    const method_7946 = (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_3761) {
                var1.delayTime = Date.now() + var5;
                var1.field_3761 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_3761: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 822 obf: bootstrap.je._pj
        service(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_3761) {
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

        // 822 obf: bootstrap.je._bkr
        method_33(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        method_1698: method_7944,
        method_1699: method_7945,
        method_3248: method_7946,

        // 822 obf: bootstrap.je._ljp
        method_1702(arg0: {
            // 822 obf: bootstrap._hh
            method_1695: (arg0: number) => unknown;

            // 822 obf: bootstrap._hc
            method_1696: () => { getID: () => number };
        }) {
            return arg0.method_1695(var7[arg0.method_1696().getID()]);
        },

        // 822 obf: bootstrap.je._ljr
        method_1703(
            arg0: {
                // 822 obf: bootstrap._hc
                method_1696: () => { getID: () => number };

                // 822 obf: bootstrap._hk
                method_1697: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            try {
                const var1 = arg0.method_1696();
                method_7945(var1, arg0.method_1697(method_7944(var1), arg1));
            } catch ($ex) {}
        },

        // 822 obf: bootstrap.je._ljs
        method_3249(
            arg0: {
                // 822 obf: bootstrap._hc
                method_1696: () => { getID: () => number };

                // 822 obf: bootstrap._hk
                method_1697: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_1696();
            method_7946(var1, arg0.method_1697(var6[var1.getID()], arg1));
        },

        method_3595() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.method_3711();
            const var2_2 = var1_2.method_2454();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.method_3594 as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.method_3606 as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

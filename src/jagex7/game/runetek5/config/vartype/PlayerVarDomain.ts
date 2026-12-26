// 831 obf: bootstrap.fq
export interface PlayerVarDomain {
    // 831 obf: bootstrap.fq._pz
    service: () => number;

    // 831 obf: bootstrap.fq._bfn
    method_154: () => void;

    // 831 obf: bootstrap.fq._lpl
    getVarValue: (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    }) => number;

    // 831 obf: bootstrap.fq._lpp
    setVarValue: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 831 obf: bootstrap.fq._lpr
    method_3612: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 831 obf: bootstrap.fq._lpt
    getVarBitValue: (arg0: {
        // 831 obf: bootstrap._hh
        method_1592: (arg0: number) => number;

        // 831 obf: bootstrap._hd
        method_1593: () => { getID: () => number };
    }) => unknown;

    // 831 obf: bootstrap.fq._lpv
    setVarBitValue: (
        arg0: {
            // 831 obf: bootstrap._hd
            method_1593: () => { getID: () => number };

            // 831 obf: bootstrap._hj
            method_1594: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 831 obf: bootstrap.fq._lqa
    method_3613: (
        arg0: {
            // 831 obf: bootstrap._hd
            method_1593: () => { getID: () => number };

            // 831 obf: bootstrap._hj
            method_1594: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 831 obf: bootstrap.fq._lqb
    method_3524: () => number | null | undefined;
}

// 831 obf: bootstrap.fq
export const PlayerVarDomain = (arg0: {
    // 831 obf: bootstrap._il
    field_1946: {
        method_4003: () => { method_1985: () => number; list: (arg0: number) => { method_3523: unknown; method_3535: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.field_1946;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_4223: boolean }> = {};
    if (arg0.field_1946 !== undefined) {
        var3 = arg0.field_1946;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('438 ');
    }

    const method_8025 = (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_8026 = (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_4223 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_4223: false
            };
        }
    };

    const method_8027 = (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_4223) {
                var1.delayTime = Date.now() + var5;
                var1.field_4223 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_4223: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 831 obf: bootstrap.fq._pz
        service(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_4223) {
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

        // 831 obf: bootstrap.fq._bfn
        method_154(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        getVarValue: method_8025,
        setVarValue: method_8026,
        method_3612: method_8027,

        // 831 obf: bootstrap.fq._lpt
        getVarBitValue(arg0: {
            // 831 obf: bootstrap._hh
            method_1592: (arg0: number) => unknown;

            // 831 obf: bootstrap._hd
            method_1593: () => { getID: () => number };
        }) {
            return arg0.method_1592(var7[arg0.method_1593().getID()]);
        },

        // 831 obf: bootstrap.fq._lpv
        setVarBitValue(
            arg0: {
                // 831 obf: bootstrap._hd
                method_1593: () => { getID: () => number };

                // 831 obf: bootstrap._hj
                method_1594: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            try {
                const var1 = arg0.method_1593();
                method_8026(var1, arg0.method_1594(method_8025(var1), arg1));
            } catch ($ex) {}
        },

        // 831 obf: bootstrap.fq._lqa
        method_3613(
            arg0: {
                // 831 obf: bootstrap._hd
                method_1593: () => { getID: () => number };

                // 831 obf: bootstrap._hj
                method_1594: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_1593();
            method_8027(var1, arg0.method_1594(var6[var1.getID()], arg1));
        },

        method_3524() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.method_4003();
            const var2_2 = var1_2.method_1985();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.method_3523 as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.method_3535 as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

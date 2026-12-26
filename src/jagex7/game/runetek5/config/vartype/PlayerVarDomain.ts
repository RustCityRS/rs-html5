// 854 obf: bootstrap.boa
export interface PlayerVarDomain {
    // 854 obf: bootstrap.boa._pu
    service: () => number;

    // 854 obf: bootstrap.boa._beq
    method_64: () => void;

    // 854 obf: bootstrap.boa._loe
    getVarValue: (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    }) => number;

    // 854 obf: bootstrap.boa._loh
    setVarValue: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 854 obf: bootstrap.boa._loj
    method_3742: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 854 obf: bootstrap.boa._lok
    getVarBitValue: (arg0: {
        // 854 obf: bootstrap._hl
        method_2790: (arg0: number) => number;

        // 854 obf: bootstrap._hf
        method_2791: () => { getID: () => number };
    }) => unknown;

    // 854 obf: bootstrap.boa._lom
    setVarBitValue: (
        arg0: {
            // 854 obf: bootstrap._hf
            method_2791: () => { getID: () => number };

            // 854 obf: bootstrap._hm
            method_2792: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 854 obf: bootstrap.boa._lon
    method_3743: (
        arg0: {
            // 854 obf: bootstrap._hf
            method_2791: () => { getID: () => number };

            // 854 obf: bootstrap._hm
            method_2792: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 854 obf: bootstrap.boa._lop
    method_3744: () => number | null | undefined;
}

// 854 obf: bootstrap.boa
export const PlayerVarDomain = (arg0: {
    // 854 obf: bootstrap._iv
    field_1662: {
        method_3741: () => { method_2069: () => number; list: (arg0: number) => { method_3505: unknown; method_3489: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.field_1662;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_3878: boolean }> = {};
    if (arg0.field_1662 !== undefined) {
        var3 = arg0.field_1662;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('1439 ');
    }

    const method_7946 = (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_7947 = (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_3878 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_3878: false
            };
        }
    };

    const method_7948 = (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_3878) {
                var1.delayTime = Date.now() + var5;
                var1.field_3878 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_3878: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 854 obf: bootstrap.boa._pu
        service(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_3878) {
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

        // 854 obf: bootstrap.boa._beq
        method_64(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        getVarValue: method_7946,
        setVarValue: method_7947,
        method_3742: method_7948,

        // 854 obf: bootstrap.boa._lok
        getVarBitValue(arg0: {
            // 854 obf: bootstrap._hl
            method_2790: (arg0: number) => unknown;

            // 854 obf: bootstrap._hf
            method_2791: () => { getID: () => number };
        }) {
            return arg0.method_2790(var7[arg0.method_2791().getID()]);
        },

        // 854 obf: bootstrap.boa._lom
        setVarBitValue(
            arg0: {
                // 854 obf: bootstrap._hf
                method_2791: () => { getID: () => number };

                // 854 obf: bootstrap._hm
                method_2792: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            try {
                const var1 = arg0.method_2791();
                method_7947(var1, arg0.method_2792(method_7946(var1), arg1));
            } catch ($ex) {}
        },

        // 854 obf: bootstrap.boa._lon
        method_3743(
            arg0: {
                // 854 obf: bootstrap._hf
                method_2791: () => { getID: () => number };

                // 854 obf: bootstrap._hm
                method_2792: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2791();
            method_7948(var1, arg0.method_2792(var6[var1.getID()], arg1));
        },

        method_3744() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.method_3741();
            const var2_2 = var1_2.method_2069();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.method_3505 as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.method_3489 as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

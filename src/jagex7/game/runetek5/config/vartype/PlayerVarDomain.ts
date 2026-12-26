// 783 obf: bootstrap.on
export interface PlayerVarDomain {
    // 783 obf: bootstrap.on._pf
    method_46: () => number;

    // 783 obf: bootstrap.on._bki
    method_388: () => void;

    // 783 obf: bootstrap.on._lao
    method_1885: (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    }) => number;

    // 783 obf: bootstrap.on._las
    method_2312: (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 783 obf: bootstrap.on._lau
    method_1923: (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 783 obf: bootstrap.on._lav
    method_1883: (arg0: {
        // 783 obf: bootstrap._he
        method_2309: (arg0: number) => number;

        // 783 obf: bootstrap._gy
        method_2310: () => { getID: () => number };
    }) => unknown;

    // 783 obf: bootstrap.on._lax
    method_2314: (
        arg0: {
            // 783 obf: bootstrap._gy
            method_2310: () => { getID: () => number };

            // 783 obf: bootstrap._hf
            method_2311: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 783 obf: bootstrap.on._lay
    method_1924: (
        arg0: {
            // 783 obf: bootstrap._gy
            method_2310: () => { getID: () => number };

            // 783 obf: bootstrap._hf
            method_2311: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 783 obf: bootstrap.on._lba
    method_3321: () => number | null | undefined;
}

// 783 obf: bootstrap.on
export const PlayerVarDomain = (arg0: {
    // 783 obf: bootstrap._ie
    field_2052: {
        method_3629: () => { method_1892: () => number; list: (arg0: number) => { method_3320: unknown; method_3332: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.field_2052;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_3196: boolean }> = {};
    if (arg0.field_2052 !== undefined) {
        var3 = arg0.field_2052;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('1330 ');
    }

    const method_7677 = (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_7678 = (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_3196 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_3196: false
            };
        }
    };

    const method_7679 = (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_3196) {
                var1.delayTime = Date.now() + var5;
                var1.field_3196 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_3196: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 783 obf: bootstrap.on._pf
        method_46(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_3196) {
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

        // 783 obf: bootstrap.on._bki
        method_388(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        method_1885: method_7677,
        method_2312: method_7678,
        method_1923: method_7679,

        // 783 obf: bootstrap.on._lav
        method_1883(arg0: {
            // 783 obf: bootstrap._he
            method_2309: (arg0: number) => unknown;

            // 783 obf: bootstrap._gy
            method_2310: () => { getID: () => number };
        }) {
            return arg0.method_2309(var7[arg0.method_2310().getID()]);
        },

        // 783 obf: bootstrap.on._lax
        method_2314(
            arg0: {
                // 783 obf: bootstrap._gy
                method_2310: () => { getID: () => number };

                // 783 obf: bootstrap._hf
                method_2311: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2310();
            method_7678(var1, arg0.method_2311(method_7677(var1), arg1));
        },

        // 783 obf: bootstrap.on._lay
        method_1924(
            arg0: {
                // 783 obf: bootstrap._gy
                method_2310: () => { getID: () => number };

                // 783 obf: bootstrap._hf
                method_2311: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2310();
            method_7679(var1, arg0.method_2311(var6[var1.getID()], arg1));
        },

        method_3321() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.method_3629();
            const var2_2 = var1_2.method_1892();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.method_3320 as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.method_3332 as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

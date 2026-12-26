// 855 obf: bootstrap.be
export interface PlayerVarDomain {
    // 855 obf: bootstrap.be._pn
    service: () => number;

    // 855 obf: bootstrap.be._bel
    method_380: () => void;

    // 855 obf: bootstrap.be._lop
    getVarValue: (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    }) => number;

    // 855 obf: bootstrap.be._lot
    setVarValue: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 855 obf: bootstrap.be._lov
    method_3643: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 855 obf: bootstrap.be._lox
    getVarBitValue: (arg0: {
        // 855 obf: bootstrap._hh
        method_2914: (arg0: number) => number;

        // 855 obf: bootstrap._hd
        method_2915: () => { getID: () => number };
    }) => unknown;

    // 855 obf: bootstrap.be._loy
    setVarBitValue: (
        arg0: {
            // 855 obf: bootstrap._hd
            method_2915: () => { getID: () => number };

            // 855 obf: bootstrap._hk
            method_2916: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 855 obf: bootstrap.be._loz
    method_3644: (
        arg0: {
            // 855 obf: bootstrap._hd
            method_2915: () => { getID: () => number };

            // 855 obf: bootstrap._hk
            method_2916: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 855 obf: bootstrap.be._lpb
    method_3898: () => number | null | undefined;
}

// 855 obf: bootstrap.be
export const PlayerVarDomain = (arg0: {
    // 855 obf: bootstrap._il
    field_1634: {
        method_3919: () => { method_1357: () => number; list: (arg0: number) => { method_3780: unknown; method_3764: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.field_1634;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_3944: boolean }> = {};
    if (arg0.field_1634 !== undefined) {
        var3 = arg0.field_1634;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('1230 ');
    }

    const method_8026 = (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_8027 = (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_3944 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_3944: false
            };
        }
    };

    const method_8028 = (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_3944) {
                var1.delayTime = Date.now() + var5;
                var1.field_3944 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_3944: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 855 obf: bootstrap.be._pn
        service(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_3944) {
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

        // 855 obf: bootstrap.be._bel
        method_380(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        getVarValue: method_8026,
        setVarValue: method_8027,
        method_3643: method_8028,

        // 855 obf: bootstrap.be._lox
        getVarBitValue(arg0: {
            // 855 obf: bootstrap._hh
            method_2914: (arg0: number) => unknown;

            // 855 obf: bootstrap._hd
            method_2915: () => { getID: () => number };
        }) {
            return arg0.method_2914(var7[arg0.method_2915().getID()]);
        },

        // 855 obf: bootstrap.be._loy
        setVarBitValue(
            arg0: {
                // 855 obf: bootstrap._hd
                method_2915: () => { getID: () => number };

                // 855 obf: bootstrap._hk
                method_2916: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            try {
                const var1 = arg0.method_2915();
                method_8027(var1, arg0.method_2916(method_8026(var1), arg1));
            } catch ($ex) {}
        },

        // 855 obf: bootstrap.be._loz
        method_3644(
            arg0: {
                // 855 obf: bootstrap._hd
                method_2915: () => { getID: () => number };

                // 855 obf: bootstrap._hk
                method_2916: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2915();
            method_8028(var1, arg0.method_2916(var6[var1.getID()], arg1));
        },

        method_3898() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.method_3919();
            const var2_2 = var1_2.method_1357();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.method_3780 as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.method_3764 as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

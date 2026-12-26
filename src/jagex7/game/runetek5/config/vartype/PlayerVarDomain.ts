import type { VarBitType } from './bit/VarBitType';
import type { VarType } from './VarType';
// 858 obf: bootstrap.bjs
export interface PlayerVarDomain {
    // 858 obf: bootstrap.bjs._pk
    service: () => number;

    // 858 obf: bootstrap.bjs._bff
    reset: () => void;

    // 858 obf: bootstrap.bjs._loi
    getVarValue: (arg0: VarType) => number;

    // 858 obf: bootstrap.bjs._lol
    setVarValue: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 858 obf: bootstrap.bjs._lon
    setVarValueFromServer: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg1: number
    ) => void;

    // 858 obf: bootstrap.bjs._lop
    getVarBitValue(arg0: VarBitType): number;

    // 858 obf: bootstrap.bjs._loq
    setVarBitValue: (
        arg0: {
            // 858 obf: bootstrap._gx
            getBaseVar: () => { getID: () => number };

            // 858 obf: bootstrap._hd
            setVarbitValue: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 858 obf: bootstrap.bjs._los
    setVarBitValueFromServer: (
        arg0: {
            // 858 obf: bootstrap._gx
            getBaseVar: () => { getID: () => number };

            // 858 obf: bootstrap._hd
            setVarbitValue: (arg0: number, arg1: unknown) => number;
        },
        arg1: unknown
    ) => void;

    // 858 obf: bootstrap.bjs._lot
    getTotalQuestPoints: () => number | null | undefined;
}

// 858 obf: bootstrap.bjs
export const PlayerVarDomain = (arg0: {
    // 858 obf: bootstrap._ib
    configProvider: {
        getQuestTypeList: () => { method_642: () => number; list: (arg0: number) => { finishedQuest: unknown; getQuestPoints: unknown } };
    };
}) => {
    let var1: number | undefined;

    let var3: typeof arg0.configProvider;
    const var4 = 1;
    const var5 = 500;
    let var6: number[];
    let var7: number[];
    let var8: Record<number, { delayTime: number; field_631: boolean }> = {};
    if (arg0.configProvider !== undefined) {
        var3 = arg0.configProvider;
        var6 = new Array<number>(1e4);
        var7 = new Array<number>(1e4);
    } else {
        throw new Error('1303 ');
    }

    const method_6350 = (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;
    }): number => {
        return var7[arg0.getID()];
    };

    const method_6351 = (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg1: number
    ): void => {
        var7[arg0.getID()] = arg1;
        var1 = undefined;
        const var1_2 = var8[arg0.getID()];
        if (var1_2 !== undefined) {
            var1_2.delayTime = Date.now() + var5;
            var1_2.field_631 = false;
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var5,
                field_631: false
            };
        }
    };

    const method_6352 = (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg1: number
    ): void => {
        var6[arg0.getID()] = arg1;
        const var1 = var8[arg0.getID()];
        if (var1 !== undefined) {
            if (var1.delayTime !== var4 && !var1.field_631) {
                var1.delayTime = Date.now() + var5;
                var1.field_631 = true;
            }
        } else {
            var8[arg0.getID()] = {
                delayTime: Date.now() + var4,
                field_631: true
            };
        }
    };

    const var2: PlayerVarDomain = {
        // 858 obf: bootstrap.bjs._pk
        service(): number {
            const var1_2 = Date.now();
            for (const var2 in var8) {
                const var3 = parseInt(var2);
                const var4 = var8[var3];
                if (var4.delayTime < var1_2) {
                    if (var4.field_631) {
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

        // 858 obf: bootstrap.bjs._bff
        reset(): void {
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                var6[var1_2] = 0;
                var7[var1_2] = 0;
            }
            var1 = undefined;
            var8 = {};
        },
        getVarValue: method_6350,
        setVarValue: method_6351,
        setVarValueFromServer: method_6352,

        // 858 obf: bootstrap.bjs._lop
        getVarBitValue(arg0: VarBitType) {
            return arg0.getVarbitValue(var7[arg0.getBaseVar()!.getID()]);
        },

        // 858 obf: bootstrap.bjs._loq
        setVarBitValue(
            arg0: {
                // 858 obf: bootstrap._gx
                getBaseVar: () => { getID: () => number };

                // 858 obf: bootstrap._hd
                setVarbitValue: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            try {
                const var1 = arg0.getBaseVar();
                method_6351(var1, arg0.setVarbitValue(method_6350(var1), arg1));
            } catch ($ex) {}
        },

        // 858 obf: bootstrap.bjs._los
        setVarBitValueFromServer(
            arg0: {
                // 858 obf: bootstrap._gx
                getBaseVar: () => { getID: () => number };

                // 858 obf: bootstrap._hd
                setVarbitValue: (arg0: number, arg1: unknown) => number;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.getBaseVar();
            method_6352(var1, arg0.setVarbitValue(var6[var1.getID()], arg1));
        },

        getTotalQuestPoints() {
            if (var1) {
                return var1;
            }
            const var1_2 = var3.getQuestTypeList();
            const var2_2 = var1_2.method_642();
            var1 = 0;
            for (let var3_2 = 0; var3_2 < var2_2; var3_2++) {
                const var4 = var1_2.list(var3_2);
                if (var4 === null) {
                    return null;
                }
                if ((var4.finishedQuest as (arg0: PlayerVarDomain) => unknown)(var2)) {
                    var1 += (var4.getQuestPoints as () => number)();
                }
            }
            return var1;
        }
    };

    return var2;
};

import type { VarBitType } from './bit/VarBitType';
import type { VarType } from './VarType';

// 858 obf: bootstrap.sk
export interface VarContainerSparse {
    // 858 obf: bootstrap.sk._mpq
    method_639: () => Record<number, unknown>;

    // 858 obf: bootstrap.sk._loi
    getVarValue: (arg0: { getID: () => number; getDefaultValue: () => unknown }) => unknown;

    // 858 obf: bootstrap.sk._lol
    setVarValue: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg1: unknown
    ) => void;

    // 858 obf: bootstrap.sk._mpr
    method_640: (arg0: number) => unknown;

    // 858 obf: bootstrap.sk._mpt
    method_641: (arg0: number, arg1: unknown) => void;

    // 858 obf: bootstrap.sk._lop
    getVarBitValue: (arg0: {
        // 858 obf: bootstrap._hc
        getVarbitValue: (arg0: number) => number;

        // 858 obf: bootstrap._gx
        getBaseVar: () => { getID: () => number };
    }) => unknown;

    // 858 obf: bootstrap.sk._loq
    setVarBitValue: (arg0: VarBitType, arg1: number) => void;

    // 858 obf: bootstrap.sk.clear
    clear: () => void;
}

// 858 obf: bootstrap.sk.a
// 858 obf: bootstrap.sk
export const VarContainerSparse = (arg0?: unknown) => {
    let var1: Record<number, unknown> = {};

    const var2 = {
        // 858 obf: bootstrap.sk._mpq
        method_639() {
            return var1;
        },

        // 858 obf: bootstrap.sk._loi
        getVarValue(arg0: VarType) {
            const var1_2 = var1[arg0.getID()];
            if (var1_2 === undefined) {
                return arg0.getDefaultValue();
            } else {
                return var1_2;
            }
        },

        setVarValue(arg0, arg1: unknown): void {
            var1[arg0.getID()] = arg1;
        },

        // 858 obf: bootstrap.sk._mpr
        method_640(arg0: number) {
            return var1[arg0];
        },

        // 858 obf: bootstrap.sk._mpt
        method_641(arg0: number, arg1: unknown): void {
            var1[arg0] = arg1;
        },

        getVarBitValue: (arg0: {
            // 858 obf: bootstrap._hc
            getVarbitValue: (arg0: unknown) => unknown;

            // 858 obf: bootstrap._gx
            getBaseVar: () => { getID: () => number };
        }) => arg0.getVarbitValue(var1[arg0.getBaseVar().getID()]),

        // 858 obf: bootstrap.sk._loq
        setVarBitValue(
            arg0: {
                // 858 obf: bootstrap._gx
                getBaseVar: () => VarType;

                // 858 obf: bootstrap._hd
                setVarbitValue: (arg0: unknown, arg1: unknown) => unknown;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.getBaseVar();
            var4(var1, arg0.setVarbitValue(var3(var1), arg1));
        },

        // 858 obf: bootstrap.sk.clear
        clear(): void {
            var1 = {};
        }
    } as VarContainerSparse;

    const var3 = var2.getVarValue;

    const var4 = var2.setVarValue;

    const var5 = var2.method_641;

    const var7 = var2.clear;
    return var2;
};

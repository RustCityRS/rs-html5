import type { VarBitType } from './bit/VarBitType';
import type { class_114 } from '../../../../unidentified/class_114';

// 854 obf: bootstrap.bna
export interface VarContainerSparse {
    // 854 obf: bootstrap.bna._mpl
    method_2793: () => Record<number, unknown>;

    // 854 obf: bootstrap.bna._loe
    getVarValue: (arg0: { getID: () => number; getDefaultValue: () => unknown }) => unknown;

    // 854 obf: bootstrap.bna._loh
    setVarValue: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg1: unknown
    ) => void;

    // 854 obf: bootstrap.bna._mpn
    method_2794: (arg0: number) => unknown;

    // 854 obf: bootstrap.bna._mpo
    method_2795: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.bna._lok
    getVarBitValue: (arg0: {
        // 854 obf: bootstrap._hl
        method_2790: (arg0: number) => number;

        // 854 obf: bootstrap._hf
        method_2791: () => { getID: () => number };
    }) => unknown;

    // 854 obf: bootstrap.bna._lom
    setVarBitValue: (arg0: VarBitType, arg1: number) => void;

    // 854 obf: bootstrap.bna.clear
    clear: () => void;
}

// 854 obf: bootstrap.bna.a
// 854 obf: bootstrap.bna
export const VarContainerSparse = (arg0?: unknown) => {
    let var1: Record<number, unknown> = {};

    const var2 = {
        // 854 obf: bootstrap.bna._mpl
        method_2793() {
            return var1;
        },

        // 854 obf: bootstrap.bna._loe
        getVarValue(arg0: class_114) {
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

        // 854 obf: bootstrap.bna._mpn
        method_2794(arg0: number) {
            return var1[arg0];
        },

        // 854 obf: bootstrap.bna._mpo
        method_2795(arg0: number, arg1: unknown): void {
            var1[arg0] = arg1;
        },

        getVarBitValue: (arg0: {
            // 854 obf: bootstrap._hl
            method_2790: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._hf
            method_2791: () => { getID: () => number };
        }) => arg0.method_2790(var1[arg0.method_2791().getID()]),

        // 854 obf: bootstrap.bna._lom
        setVarBitValue(
            arg0: {
                // 854 obf: bootstrap._hf
                method_2791: () => class_114;

                // 854 obf: bootstrap._hm
                method_2792: (arg0: unknown, arg1: unknown) => unknown;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2791();
            var4(var1, arg0.method_2792(var3(var1), arg1));
        },

        // 854 obf: bootstrap.bna.clear
        clear(): void {
            var1 = {};
        }
    } as VarContainerSparse;

    const var3 = var2.getVarValue;

    const var4 = var2.setVarValue;

    const var5 = var2.method_2795;

    const var7 = var2.clear;
    return var2;
};

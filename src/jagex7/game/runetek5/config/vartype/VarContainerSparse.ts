import type { VarBitType } from './bit/VarBitType';
import type { class_75 } from '../../../../unidentified/class_75';

// 831 obf: bootstrap.btk
export interface VarContainerSparse {
    // 831 obf: bootstrap.btk._mrj
    method_1595: () => Record<number, unknown>;

    // 831 obf: bootstrap.btk._lpl
    getVarValue: (arg0: { getID: () => number; getDefaultValue: () => unknown }) => unknown;

    // 831 obf: bootstrap.btk._lpp
    setVarValue: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg1: unknown
    ) => void;

    // 831 obf: bootstrap.btk._mrl
    method_1596: (arg0: number) => unknown;

    // 831 obf: bootstrap.btk._mrm
    method_1597: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.btk._lpt
    getVarBitValue: (arg0: {
        // 831 obf: bootstrap._hh
        method_1592: (arg0: number) => number;

        // 831 obf: bootstrap._hd
        method_1593: () => { getID: () => number };
    }) => unknown;

    // 831 obf: bootstrap.btk._lpv
    setVarBitValue: (arg0: VarBitType, arg1: number) => void;

    // 831 obf: bootstrap.btk.clear
    clear: () => void;
}

// 831 obf: bootstrap.btk.a
// 831 obf: bootstrap.btk
export const VarContainerSparse = (arg0?: unknown) => {
    let var1: Record<number, unknown> = {};

    const var2 = {
        // 831 obf: bootstrap.btk._mrj
        method_1595() {
            return var1;
        },

        // 831 obf: bootstrap.btk._lpl
        getVarValue(arg0: class_75) {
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

        // 831 obf: bootstrap.btk._mrl
        method_1596(arg0: number) {
            return var1[arg0];
        },

        // 831 obf: bootstrap.btk._mrm
        method_1597(arg0: number, arg1: unknown): void {
            var1[arg0] = arg1;
        },

        getVarBitValue: (arg0: {
            // 831 obf: bootstrap._hh
            method_1592: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._hd
            method_1593: () => { getID: () => number };
        }) => arg0.method_1592(var1[arg0.method_1593().getID()]),

        // 831 obf: bootstrap.btk._lpv
        setVarBitValue(
            arg0: {
                // 831 obf: bootstrap._hd
                method_1593: () => class_75;

                // 831 obf: bootstrap._hj
                method_1594: (arg0: unknown, arg1: unknown) => unknown;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_1593();
            var4(var1, arg0.method_1594(var3(var1), arg1));
        },

        // 831 obf: bootstrap.btk.clear
        clear(): void {
            var1 = {};
        }
    } as VarContainerSparse;

    const var3 = var2.getVarValue;

    const var4 = var2.setVarValue;

    const var5 = var2.method_1597;

    const var7 = var2.clear;
    return var2;
};

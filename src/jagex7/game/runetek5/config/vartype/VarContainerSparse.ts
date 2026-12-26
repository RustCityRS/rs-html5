import type { VarBitType } from './bit/VarBitType';
import type { class_87 } from '../../../../unidentified/class_87';

// 855 obf: bootstrap.fw
export interface VarContainerSparse {
    // 855 obf: bootstrap.fw._mpx
    method_2917: () => Record<number, unknown>;

    // 855 obf: bootstrap.fw._lop
    getVarValue: (arg0: { getID: () => number; getDefaultValue: () => unknown }) => unknown;

    // 855 obf: bootstrap.fw._lot
    setVarValue: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg1: unknown
    ) => void;

    // 855 obf: bootstrap.fw._mpy
    method_2918: (arg0: number) => unknown;

    // 855 obf: bootstrap.fw._mpz
    method_2919: (arg0: number, arg1: unknown) => void;

    // 855 obf: bootstrap.fw._lox
    getVarBitValue: (arg0: {
        // 855 obf: bootstrap._hh
        method_2914: (arg0: number) => number;

        // 855 obf: bootstrap._hd
        method_2915: () => { getID: () => number };
    }) => unknown;

    // 855 obf: bootstrap.fw._loy
    setVarBitValue: (arg0: VarBitType, arg1: number) => void;

    // 855 obf: bootstrap.fw.clear
    clear: () => void;
}

// 855 obf: bootstrap.fw.a
// 855 obf: bootstrap.fw
export const VarContainerSparse = (arg0?: unknown) => {
    let var1: Record<number, unknown> = {};

    const var2 = {
        // 855 obf: bootstrap.fw._mpx
        method_2917() {
            return var1;
        },

        // 855 obf: bootstrap.fw._lop
        getVarValue(arg0: class_87) {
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

        // 855 obf: bootstrap.fw._mpy
        method_2918(arg0: number) {
            return var1[arg0];
        },

        // 855 obf: bootstrap.fw._mpz
        method_2919(arg0: number, arg1: unknown): void {
            var1[arg0] = arg1;
        },

        getVarBitValue: (arg0: {
            // 855 obf: bootstrap._hh
            method_2914: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._hd
            method_2915: () => { getID: () => number };
        }) => arg0.method_2914(var1[arg0.method_2915().getID()]),

        // 855 obf: bootstrap.fw._loy
        setVarBitValue(
            arg0: {
                // 855 obf: bootstrap._hd
                method_2915: () => class_87;

                // 855 obf: bootstrap._hk
                method_2916: (arg0: unknown, arg1: unknown) => unknown;
            },
            arg1: unknown
        ): void {
            const var1 = arg0.method_2915();
            var4(var1, arg0.method_2916(var3(var1), arg1));
        },

        // 855 obf: bootstrap.fw.clear
        clear(): void {
            var1 = {};
        }
    } as VarContainerSparse;

    const var3 = var2.getVarValue;

    const var4 = var2.setVarValue;

    const var5 = var2.method_2919;

    const var7 = var2.clear;
    return var2;
};

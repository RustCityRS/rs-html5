import { VarContainerSparse } from '../game/runetek5/config/vartype/VarContainerSparse';

// 855 obf: bootstrap.rg
export interface class_107 {
    // 855 obf: bootstrap.rg._uqf
    method_2921: (arg0?: unknown) => boolean;

    // 855 obf: bootstrap.rg._uqh
    method_2922: (arg0?: unknown) => boolean;

    // 855 obf: bootstrap.rg._uqi
    method_2923: (arg0?: unknown) => void;

    // 855 obf: bootstrap.rg._lop
    getVarValue: (arg0: unknown) => unknown;

    // 855 obf: bootstrap.rg._lot
    setVarValue: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.rg._lox
    getVarBitValue: (arg0: unknown) => unknown;

    // 855 obf: bootstrap.rg._loy
    setVarBitValue: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.rg._mpy
    method_2918: (arg0: number) => unknown;

    // 855 obf: bootstrap.rg._mpz
    method_2919: (arg0: number, arg1: unknown) => void;

    // 855 obf: bootstrap.rg._oiu
    method_2920: () => unknown;

    // 855 obf: bootstrap.rg.clear
    clear: () => void;
}

// 855 obf: bootstrap.rg
export const class_107 = (arg0: {
    // 855 obf: bootstrap._ezx
    entity: { method_2920: () => unknown };
}) => {
    let var1: {
        // 855 obf: bootstrap._oiu
        method_2920: () => unknown;
    };
    const var2 = VarContainerSparse({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('1595 ');
    }

    const var3: class_107 = {
        // 855 obf: bootstrap.rg._uqf
        method_2921(arg0?: unknown): boolean {
            return true;
        },

        // 855 obf: bootstrap.rg._uqh
        method_2922(arg0?: unknown): boolean {
            return true;
        },

        // 855 obf: bootstrap.rg._uqi
        method_2923(arg0?: unknown): void {},

        // 855 obf: bootstrap.rg._lop
        getVarValue(arg0: unknown) {
            return var2.getVarValue(arg0 as { getID: () => number; getDefaultValue: () => unknown });
        },

        // 855 obf: bootstrap.rg._lot
        setVarValue(arg0: unknown, arg1: unknown): void {
            var2.setVarValue(arg0 as { getID: () => number }, arg1);
        },

        // 855 obf: bootstrap.rg._lox
        getVarBitValue(arg0: unknown) {
            return (
                var2.getVarBitValue as ((arg0: {
                    method_2914: (arg0: unknown) => unknown;
                    method_2915: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.getVarBitValue>) &
                    typeof var2.getVarBitValue
            )(arg0 as { method_2914: (arg0: unknown) => unknown; method_2915: () => { getID: () => unknown } });
        },

        // 855 obf: bootstrap.rg._loy
        setVarBitValue(arg0: unknown, arg1: unknown): void {
            (
                var2.setVarBitValue as ((
                    arg0: {
                        method_2915: () => { getID: () => unknown; getDefaultValue: () => unknown };
                        method_2916: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.setVarBitValue
            )(
                arg0 as {
                    method_2915: () => { getID: () => unknown; getDefaultValue: () => unknown };
                    method_2916: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 855 obf: bootstrap.rg._mpy
        method_2918(arg0: number) {
            return var2.method_2918(arg0);
        },

        // 855 obf: bootstrap.rg._mpz
        method_2919(arg0: number, arg1: unknown): void {
            var2.method_2919(arg0, arg1);
        },

        // 855 obf: bootstrap.rg._oiu
        method_2920() {
            return var1.method_2920();
        },

        // 855 obf: bootstrap.rg.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};

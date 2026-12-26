import { VarContainerSparse } from '../game/runetek5/config/vartype/VarContainerSparse';

// 854 obf: bootstrap.cbc
export interface class_81 {
    // 854 obf: bootstrap.cbc._uqf
    method_3321: (arg0?: unknown) => boolean;

    // 854 obf: bootstrap.cbc._uqh
    method_3322: (arg0?: unknown) => boolean;

    // 854 obf: bootstrap.cbc._uqi
    method_3323: (arg0?: unknown) => void;

    // 854 obf: bootstrap.cbc._loe
    getVarValue: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.cbc._loh
    setVarValue: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.cbc._lok
    getVarBitValue: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.cbc._lom
    setVarBitValue: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.cbc._mpn
    method_2794: (arg0: number) => unknown;

    // 854 obf: bootstrap.cbc._mpo
    method_2795: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.cbc._ohw
    method_3320: () => unknown;

    // 854 obf: bootstrap.cbc.clear
    clear: () => void;
}

// 854 obf: bootstrap.cbc
export const class_81 = (arg0: {
    // 854 obf: bootstrap._fau
    entity: { method_3320: () => unknown };
}) => {
    let var1: {
        // 854 obf: bootstrap._ohw
        method_3320: () => unknown;
    };
    const var2 = VarContainerSparse({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('1804 ');
    }

    const var3: class_81 = {
        // 854 obf: bootstrap.cbc._uqf
        method_3321(arg0?: unknown): boolean {
            return true;
        },

        // 854 obf: bootstrap.cbc._uqh
        method_3322(arg0?: unknown): boolean {
            return true;
        },

        // 854 obf: bootstrap.cbc._uqi
        method_3323(arg0?: unknown): void {},

        // 854 obf: bootstrap.cbc._loe
        getVarValue(arg0: unknown) {
            return var2.getVarValue(arg0 as { getID: () => number; getDefaultValue: () => unknown });
        },

        // 854 obf: bootstrap.cbc._loh
        setVarValue(arg0: unknown, arg1: unknown): void {
            var2.setVarValue(arg0 as { getID: () => number }, arg1);
        },

        // 854 obf: bootstrap.cbc._lok
        getVarBitValue(arg0: unknown) {
            return (
                var2.getVarBitValue as ((arg0: {
                    method_2790: (arg0: unknown) => unknown;
                    method_2791: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.getVarBitValue>) &
                    typeof var2.getVarBitValue
            )(arg0 as { method_2790: (arg0: unknown) => unknown; method_2791: () => { getID: () => unknown } });
        },

        // 854 obf: bootstrap.cbc._lom
        setVarBitValue(arg0: unknown, arg1: unknown): void {
            (
                var2.setVarBitValue as ((
                    arg0: {
                        method_2791: () => { getID: () => unknown; getDefaultValue: () => unknown };
                        method_2792: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.setVarBitValue
            )(
                arg0 as {
                    method_2791: () => { getID: () => unknown; getDefaultValue: () => unknown };
                    method_2792: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 854 obf: bootstrap.cbc._mpn
        method_2794(arg0: number) {
            return var2.method_2794(arg0);
        },

        // 854 obf: bootstrap.cbc._mpo
        method_2795(arg0: number, arg1: unknown): void {
            var2.method_2795(arg0, arg1);
        },

        // 854 obf: bootstrap.cbc._ohw
        method_3320() {
            return var1.method_3320();
        },

        // 854 obf: bootstrap.cbc.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};

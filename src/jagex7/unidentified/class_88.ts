import { VarContainerSparse } from '../game/runetek5/config/vartype/VarContainerSparse';

// 831 obf: bootstrap.hh
export interface class_88 {
    // 831 obf: bootstrap.hh._unj
    method_1622: (arg0?: unknown) => boolean;

    // 831 obf: bootstrap.hh._unk
    method_1623: (arg0?: unknown) => boolean;

    // 831 obf: bootstrap.hh._unl
    method_1624: (arg0?: unknown) => void;

    // 831 obf: bootstrap.hh._lpl
    getVarValue: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.hh._lpp
    setVarValue: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.hh._lpt
    getVarBitValue: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.hh._lpv
    setVarBitValue: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.hh._mrl
    method_1596: (arg0: number) => unknown;

    // 831 obf: bootstrap.hh._mrm
    method_1597: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.hh._oil
    method_1621: () => unknown;

    // 831 obf: bootstrap.hh.clear
    clear: () => void;
}

// 831 obf: bootstrap.hh
export const class_88 = (arg0: {
    // 831 obf: bootstrap._fdt
    entity: { method_1621: () => unknown };
}) => {
    let var1: {
        // 831 obf: bootstrap._oil
        method_1621: () => unknown;
    };
    const var2 = VarContainerSparse({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('787 ');
    }

    const var3: class_88 = {
        // 831 obf: bootstrap.hh._unj
        method_1622(arg0?: unknown): boolean {
            return true;
        },

        // 831 obf: bootstrap.hh._unk
        method_1623(arg0?: unknown): boolean {
            return true;
        },

        // 831 obf: bootstrap.hh._unl
        method_1624(arg0?: unknown): void {},

        // 831 obf: bootstrap.hh._lpl
        getVarValue(arg0: unknown) {
            return var2.getVarValue(arg0 as { getID: () => number; getDefaultValue: () => unknown });
        },

        // 831 obf: bootstrap.hh._lpp
        setVarValue(arg0: unknown, arg1: unknown): void {
            var2.setVarValue(arg0 as { getID: () => number }, arg1);
        },

        // 831 obf: bootstrap.hh._lpt
        getVarBitValue(arg0: unknown) {
            return (
                var2.getVarBitValue as ((arg0: {
                    method_1592: (arg0: unknown) => unknown;
                    method_1593: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.getVarBitValue>) &
                    typeof var2.getVarBitValue
            )(arg0 as { method_1592: (arg0: unknown) => unknown; method_1593: () => { getID: () => unknown } });
        },

        // 831 obf: bootstrap.hh._lpv
        setVarBitValue(arg0: unknown, arg1: unknown): void {
            (
                var2.setVarBitValue as ((
                    arg0: {
                        method_1593: () => { getID: () => unknown; getDefaultValue: () => unknown };
                        method_1594: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.setVarBitValue
            )(
                arg0 as {
                    method_1593: () => { getID: () => unknown; getDefaultValue: () => unknown };
                    method_1594: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 831 obf: bootstrap.hh._mrl
        method_1596(arg0: number) {
            return var2.method_1596(arg0);
        },

        // 831 obf: bootstrap.hh._mrm
        method_1597(arg0: number, arg1: unknown): void {
            var2.method_1597(arg0, arg1);
        },

        // 831 obf: bootstrap.hh._oil
        method_1621() {
            return var1.method_1621();
        },

        // 831 obf: bootstrap.hh.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};

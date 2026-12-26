import { VarContainerSparse } from './VarContainerSparse';

// 858 obf: bootstrap.bmu
export interface EntityVarDomain {
    // 858 obf: bootstrap.bmu._uot
    method_1846: (arg0?: unknown) => boolean;

    // 858 obf: bootstrap.bmu._uou
    method_1847: (arg0?: unknown) => boolean;

    // 858 obf: bootstrap.bmu._uow
    method_1848: (arg0?: unknown) => void;

    // 858 obf: bootstrap.bmu._loi
    getVarValue: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.bmu._lol
    setVarValue: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap.bmu._lop
    getVarBitValue: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.bmu._loq
    setVarBitValue: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap.bmu._mpr
    method_640: (arg0: number) => unknown;

    // 858 obf: bootstrap.bmu._mpt
    method_641: (arg0: number, arg1: unknown) => void;

    // 858 obf: bootstrap.bmu._ohv
    method_1845: () => unknown;

    // 858 obf: bootstrap.bmu.clear
    clear: () => void;
}

// 858 obf: bootstrap.bmu
export const EntityVarDomain = (arg0: {
    // 858 obf: bootstrap._ezz
    entity: { method_1845: () => unknown };
}) => {
    let var1: {
        // 858 obf: bootstrap._ohv
        method_1845: () => unknown;
    };
    const var2 = VarContainerSparse({});
    if (arg0.entity !== undefined && arg0.entity !== null) {
        var1 = arg0.entity;
    } else {
        throw new Error('1668 ');
    }

    const var3: EntityVarDomain = {
        // 858 obf: bootstrap.bmu._uot
        method_1846(arg0?: unknown): boolean {
            return true;
        },

        // 858 obf: bootstrap.bmu._uou
        method_1847(arg0?: unknown): boolean {
            return true;
        },

        // 858 obf: bootstrap.bmu._uow
        method_1848(arg0?: unknown): void {},

        // 858 obf: bootstrap.bmu._loi
        getVarValue(arg0: unknown) {
            return var2.getVarValue(arg0 as { getID: () => number; getDefaultValue: () => unknown });
        },

        // 858 obf: bootstrap.bmu._lol
        setVarValue(arg0: unknown, arg1: unknown): void {
            var2.setVarValue(arg0 as { getID: () => number }, arg1);
        },

        // 858 obf: bootstrap.bmu._lop
        getVarBitValue(arg0: unknown) {
            return (
                var2.getVarBitValue as ((arg0: {
                    getVarbitValue: (arg0: unknown) => unknown;
                    getBaseVar: () => { getID: () => unknown };
                }) => ReturnType<typeof var2.getVarBitValue>) &
                    typeof var2.getVarBitValue
            )(arg0 as { getVarbitValue: (arg0: unknown) => unknown; getBaseVar: () => { getID: () => unknown } });
        },

        // 858 obf: bootstrap.bmu._loq
        setVarBitValue(arg0: unknown, arg1: unknown): void {
            (
                var2.setVarBitValue as ((
                    arg0: {
                        getBaseVar: () => { getID: () => unknown; getDefaultValue: () => unknown };
                        setVarbitValue: (arg0: unknown, arg1: unknown) => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof var2.setVarBitValue
            )(
                arg0 as {
                    getBaseVar: () => { getID: () => unknown; getDefaultValue: () => unknown };
                    setVarbitValue: (arg0: unknown, arg1: unknown) => unknown;
                },
                arg1
            );
        },

        // 858 obf: bootstrap.bmu._mpr
        method_640(arg0: number) {
            return var2.method_640(arg0);
        },

        // 858 obf: bootstrap.bmu._mpt
        method_641(arg0: number, arg1: unknown): void {
            var2.method_641(arg0, arg1);
        },

        // 858 obf: bootstrap.bmu._ohv
        method_1845() {
            return var1.method_1845();
        },

        // 858 obf: bootstrap.bmu.clear
        clear(): void {
            var2.clear();
        }
    };
    return var3;
};

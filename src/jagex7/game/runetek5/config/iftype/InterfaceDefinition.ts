// 858 obf: bootstrap.bao
export interface InterfaceDefinition {
    // 858 obf: bootstrap.bao._hja
    getInterfaceID: () => number;

    // 858 obf: bootstrap.bao._lii
    method_1685: () => { destroy: (arg0: unknown) => void }[];

    // 858 obf: bootstrap.bao._lij
    getStaticComponent: (arg0: number) => { destroy: (arg0: unknown) => void };

    // 858 obf: bootstrap.bao._lil
    method_1692: () => unknown;

    // 858 obf: bootstrap.bao._lin
    getTopLevelComponents: () => unknown;

    // 858 obf: bootstrap.bao._lir
    setTopLevelComponents: (arg0: unknown) => void;

    // 858 obf: bootstrap.bao._lis
    getDisableClientPredictionsRollback: () => unknown;

    // 858 obf: bootstrap.bao._iv
    destroy: (arg0: unknown) => void;
}

// 858 obf: bootstrap.bao.a
// 858 obf: bootstrap.bao
export const InterfaceDefinition = (arg0: {
    // 858 obf: bootstrap._hgf
    field_1528: number;
    // 858 obf: bootstrap._liu
    field_1892: { destroy: (arg0: unknown) => void }[];
    // 858 obf: bootstrap._liw
    disableClientPredictionsRollback: boolean;
    // 858 obf: bootstrap._liy
    field_1893: unknown;
}) => {
    let var1: number;

    let var2: { destroy: (arg0: unknown) => void }[];

    let var3: unknown;

    let var4: unknown;

    let var5: boolean;

    if (arg0.field_1528 !== undefined && arg0.field_1892 !== undefined && arg0.disableClientPredictionsRollback !== undefined && arg0.field_1893 !== undefined) {
        var1 = arg0.field_1528;
        var2 = arg0.field_1892;
        var5 = arg0.disableClientPredictionsRollback;
        var3 = arg0.field_1893;
        var4 = var3;
    } else {
        throw new Error('1291 ');
    }
    const var6: InterfaceDefinition = {
        // 858 obf: bootstrap.bao._hja
        getInterfaceID(): number {
            return var1;
        },

        // 858 obf: bootstrap.bao._lii
        method_1685() {
            return var2;
        },

        // 858 obf: bootstrap.bao._lij
        getStaticComponent(arg0: number) {
            return var2[arg0];
        },

        // 858 obf: bootstrap.bao._lil
        method_1692() {
            return var3;
        },

        // 858 obf: bootstrap.bao._lin
        getTopLevelComponents() {
            return var4;
        },

        // 858 obf: bootstrap.bao._lir
        setTopLevelComponents(arg0: unknown): void {
            var4 = arg0;
        },

        // 858 obf: bootstrap.bao._lis
        getDisableClientPredictionsRollback() {
            return var5;
        },

        // 858 obf: bootstrap.bao._iv
        destroy(arg0: unknown): void {
            for (let var1 = 0; var1 < var2.length; var1++) {
                var2[var1].destroy(arg0);
            }
        }
    };
    return var6;
};

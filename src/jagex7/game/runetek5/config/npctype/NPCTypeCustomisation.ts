// 858 obf: bootstrap.bcz

// 858 obf: bootstrap.bcz

// 858 obf: bootstrap.bcz.b
// 858 obf: bootstrap.bcz
export const NPCTypeCustomisation = ((arg0: {
    // 858 obf: bootstrap._jlg
    field_1149: unknown;
    // 858 obf: bootstrap._kiw
    field_1660: unknown;
    // 858 obf: bootstrap._kiy
    field_1661: unknown;
    // 858 obf: bootstrap._kja
    field_1662: unknown;
    // 858 obf: bootstrap._kjb
    field_1663: unknown;
    // 858 obf: bootstrap._geo
    recol_d: unknown;
    // 858 obf: bootstrap._geq
    retextureTo: unknown;
    // 858 obf: bootstrap._ial
    field_1664: {
        getModels$1: () => { slice: (arg0: number) => unknown };
        getHeadModels: () => { slice: (arg0: number) => unknown };
        getRecolD: () => { slice: (arg0: number) => unknown };
        getRetexD: () => { slice: (arg0: number) => unknown };
    };
    // 858 obf: bootstrap._iam
    field_1665: boolean;
}) => {
    let var1: unknown;

    let var2: unknown = undefined;

    let var3: unknown = undefined;

    let var4: unknown = undefined;

    let var5: unknown = undefined;

    let var6: unknown = undefined;

    let var7: unknown = undefined;
    const var8: {
        // 858 obf: bootstrap.bcz._gek
        method_1499: () => unknown;

        // 858 obf: bootstrap.bcz._kir
        method_1784: (arg0: unknown) => void;

        // 858 obf: bootstrap.bcz._gem
        getModels$0: () => unknown;

        // 858 obf: bootstrap.bcz._kis
        method_1785: () => unknown;

        // 858 obf: bootstrap.bcz._kiu
        method_1786: () => unknown;

        // 858 obf: bootstrap.bcz._kiv
        method_1787: () => unknown;

        // 858 obf: bootstrap.bcz._bfk
        getRecolD: () => unknown;

        // 858 obf: bootstrap.bcz._bfm
        getRetexD: () => unknown;
    } = {
        // 858 obf: bootstrap.bcz._gek
        method_1499() {
            return var1;
        },

        // 858 obf: bootstrap.bcz._kir
        method_1784(arg0: unknown): void {
            var1 = arg0;
        },

        // 858 obf: bootstrap.bcz._gem
        getModels$0() {
            return var2;
        },

        // 858 obf: bootstrap.bcz._kis
        method_1785() {
            return var3;
        },

        // 858 obf: bootstrap.bcz._kiu
        method_1786() {
            return var4;
        },

        // 858 obf: bootstrap.bcz._kiv
        method_1787() {
            return var5;
        },

        // 858 obf: bootstrap.bcz._bfk
        getRecolD() {
            return var6;
        },

        // 858 obf: bootstrap.bcz._bfm
        getRetexD() {
            return var7;
        }
    };
    if (arg0.field_1149 !== undefined) {
        var1 = arg0.field_1149;
        var2 = arg0.field_1660;
        var3 = arg0.field_1661;
        var4 = arg0.field_1662;
        var5 = arg0.field_1663;
        var6 = arg0.recol_d;
        var7 = arg0.retextureTo;
    } else if (arg0.field_1664 !== undefined && arg0.field_1665 !== undefined) {
        if (arg0.field_1665) {
            var2 = arg0.field_1664.getModels$1().slice(0);
        } else {
            var2 = arg0.field_1664.getHeadModels().slice(0);
        }
        const var9 = arg0.field_1664.getRecolD();
        if (var9 !== null) {
            var6 = var9.slice(0);
        }
        const var10 = arg0.field_1664.getRetexD();
        if (var10 !== null) {
            var7 = var10.slice(0);
        }
    } else {
        throw new Error('1213 ');
    }

    return var8;
}) as ((arg0: {
    field_1149: unknown;
    field_1660: unknown;
    field_1661: unknown;
    field_1662: unknown;
    field_1663: unknown;
    recol_d: unknown;
    retextureTo: unknown;
    field_1664: {
        getModels$1: () => { slice: (arg0: unknown) => unknown };
        getHeadModels: () => { slice: (arg0: unknown) => unknown };
        getRecolD: () => { slice: (arg0: unknown) => unknown };
        getRetexD: () => { slice: (arg0: unknown) => unknown };
    };
    field_1665: boolean;
}) => {
    method_1499: () => unknown;
    method_1784: (arg0: unknown) => void;
    getModels$0: () => undefined;
    method_1785: () => undefined;
    method_1786: () => undefined;
    method_1787: () => undefined;
    getRecolD: () => undefined;
    getRetexD: () => undefined;
}) & {
    // 858 obf: bootstrap.bcz._kjd
    method_1782: () => number;

    // 858 obf: bootstrap.bcz._kje
    method_1783: () => number;
};
// 858 obf: bootstrap.bcz.a
let field_4087 = 1;

// 858 obf: bootstrap.bcz._kjd
NPCTypeCustomisation.method_1782 = (): number => field_4087++;
// 858 obf: bootstrap.bcz.c
let field_4088 = 1;

// 858 obf: bootstrap.bcz._kje
NPCTypeCustomisation.method_1783 = (): number => field_4088++;

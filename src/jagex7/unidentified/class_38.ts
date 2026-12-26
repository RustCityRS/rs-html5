import { StringTools_ } from '../core/stringtools/StringTools';
import { class_50 } from './class_50';

// 780 obf: bootstrap.biz.b
let method_4743: (arg0: { method_3220: () => void }) => void;

// 780 obf: bootstrap.biz.a
let field_6131: {
    // 780 obf: bootstrap._cmc
    field_3137: {
        method_3168: (arg0: number) => void;
        method_3419: () => number;
        method_3416: (arg0: number) => {
            field_3144: string;
            status: number;
            field_3746: string;
            field_3781: string;
            field_3145: number;
            field_3782: number;
            field_3747: boolean;
            field_3748: boolean;
            field_3783: number;
            field_3780: unknown;
        };
        method_3428: () => number;
        method_3425: (arg0: number) => { field_3144: string; field_3749: number };
        method_3427: (arg0: number) => void;
        method_3426: (arg0: { field_662: number; field_3144: string; field_3749: number }) => void;
        method_3415: () => number;
        field_3750: number;
        method_3417: (arg0: {
            field_3144: string;
            field_3746: string;
            status: number;
            field_3781: string;
            field_3145: number;
            field_3782: number;
            field_3747: boolean;
            field_3748: boolean;
            field_3783: number;
            field_3780: unknown;
        }) => void;
        method_3430: (arg0: unknown) => void;
        field_3754: unknown;
        method_3431: (arg0: unknown) => void;
        method_3420: () => void;
        field_3753: unknown;
    };
    // 780 obf: bootstrap._cku
    field_3094: { method_2726: () => unknown };
    // 780 obf: bootstrap._cmm
    field_1460: { method_3086: (arg0: (arg0: { method_3220: () => unknown }) => void) => void };
};

// 780 obf: bootstrap.biz.c
// 780 obf: bootstrap.biz
export class class_38 {
    private constructor() {}

    // 780 obf: bootstrap.biz._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cmc
        field_3137: {
            method_3168: (arg0: number) => void;
            method_3419: () => number;
            method_3416: (arg0: number) => {
                field_3144: string;
                status: number;
                field_3746: string;
                field_3781: string;
                field_3145: number;
                field_3782: number;
                field_3747: boolean;
                field_3748: boolean;
                field_3783: number;
                field_3780: unknown;
            };
            method_3428: () => number;
            method_3425: (arg0: number) => { field_3144: string; field_3749: number };
            method_3427: (arg0: number) => void;
            method_3426: (arg0: { field_662: number; field_3144: string; field_3749: number }) => void;
            method_3415: () => number;
            field_3750: number;
            method_3417: (arg0: {
                field_3144: string;
                field_3746: string;
                status: number;
                field_3781: string;
                field_3145: number;
                field_3782: number;
                field_3747: boolean;
                field_3748: boolean;
                field_3783: number;
                field_3780: unknown;
            }) => void;
            method_3430: (arg0: unknown) => void;
            field_3754: unknown;
            method_3431: (arg0: unknown) => void;
            method_3420: () => void;
            field_3753: unknown;
        };
        // 780 obf: bootstrap._cku
        field_3094: { method_2726: () => unknown };
        // 780 obf: bootstrap._cmm
        field_1460: { method_3086: (arg0: (arg0: { method_3220: () => unknown }) => void) => void };
    }): void {
        field_6131 = arg0;
    }
}

// 780 obf: bootstrap.blh._fdm._beb
class_50.field_1539.method_1526 = (arg0, arg1: number): void => {
    const var1 = field_6131.field_3137;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.method_315();
        const var5 = arg0.method_315();
        const var6 = arg0.method_69();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.method_315();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.method_315();
        for (let var15 = 0; var15 < var1.method_3419(); var15++) {
            const var16 = var1.method_3416(var15);
            if (!var3 && var4 === var16.field_3144) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_3428()) {
                        const var19 = var1.method_3425(var18);
                        if (var19.field_3144 === var4) {
                            if (var6 !== 0 && var19.field_3749 === 0) {
                                var1.method_3427(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_3749 !== 0) {
                                var1.method_3427(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_3426({
                            field_662: Date.now() / 1e3,
                            field_3144: var4,
                            field_3749: var6
                        });
                    }
                }
                var16.field_3144 = var4;
                var16.field_3746 = var5;
                var16.status = var6;
                var16.field_3781 = var11;
                var16.field_3145 = var7;
                var16.field_3782 = var12;
                var16.field_3747 = var10;
                var16.field_3748 = var9;
                var16.field_3783 = var13;
                var16.field_3780 = var14;
                var2 = false;
                break;
            } else if (StringTools_.method_476(var5, var1.method_3415()) === StringTools_.method_476(var16.field_3144, var1.method_3415())) {
                var16.field_3144 = var4;
                var16.field_3746 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_3419() < var1.field_3750) {
            var1.method_3417({
                field_3144: var4,
                field_3746: var5,
                status: var6,
                field_3781: var11,
                field_3145: var7,
                field_3782: var12,
                field_3747: var10,
                field_3748: var9,
                field_3783: var13,
                field_3780: var14
            });
        }
    }
    var1.method_3430(var1.field_3754);
    var1.method_3431(field_6131.field_3094.method_2726());
    var1.method_3420();
    field_6131.field_1460.method_3086(method_4743);
};

// 780 obf: bootstrap.biz.b
method_4743 = (arg0): void => {
    arg0.method_3220();
};

// 780 obf: bootstrap.blh._ffe._beb
class_50.field_1567.method_1526 = (arg0, arg1): void => {
    const var1 = field_6131.field_3137;
    var1.method_3430(var1.field_3753);
    var1.method_3431(field_6131.field_3094.method_2726());
};

// 780 obf: bootstrap.blh._fem._beb
class_50.field_1556.method_1526 = (arg0, arg1): void => {
    field_6131.field_3137.method_3168(arg0.g1());
};

import { StringTools } from '../core/stringtools/StringTools';
import { class_110 } from './class_110';

// 783 obf: bootstrap.bmc.a
let method_4954: (arg0: { method_2488: () => void }) => void;

// 783 obf: bootstrap.bmc.b
let field_6261: {
    // 783 obf: bootstrap._cln
    field_2998: {
        method_3470: (arg0: number) => void;
        method_3709: () => number;
        method_3706: (arg0: number) => {
            field_2586: string;
            status: number;
            field_3775: string;
            field_3784: string;
            field_3265: number;
            field_3785: number;
            field_3776: boolean;
            field_3777: boolean;
            field_3786: number;
            field_3787: unknown;
        };
        method_3719: () => number;
        method_3716: (arg0: number) => { field_2586: string; field_3778: number };
        method_3718: (arg0: number) => void;
        method_3717: (arg0: { field_515: number; field_2586: string; field_3778: number }) => void;
        method_3705: () => number;
        field_3779: number;
        method_3707: (arg0: {
            field_2586: string;
            field_3775: string;
            status: number;
            field_3784: string;
            field_3265: number;
            field_3785: number;
            field_3776: boolean;
            field_3777: boolean;
            field_3786: number;
            field_3787: unknown;
        }) => void;
        method_3721: (arg0: unknown) => void;
        field_3783: unknown;
        method_3722: (arg0: unknown) => void;
        method_3710: () => void;
        field_3782: unknown;
    };
    // 783 obf: bootstrap._ckj
    field_1694: { method_3577: () => unknown };
    // 783 obf: bootstrap._clx
    field_2702: { method_2289: (arg0: (arg0: { method_2488: () => unknown }) => void) => void };
};

// 783 obf: bootstrap.bmc.c
// 783 obf: bootstrap.bmc
export class class_45 {
    private constructor() {}

    // 783 obf: bootstrap.bmc._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cln
        field_2998: {
            method_3470: (arg0: number) => void;
            method_3709: () => number;
            method_3706: (arg0: number) => {
                field_2586: string;
                status: number;
                field_3775: string;
                field_3784: string;
                field_3265: number;
                field_3785: number;
                field_3776: boolean;
                field_3777: boolean;
                field_3786: number;
                field_3787: unknown;
            };
            method_3719: () => number;
            method_3716: (arg0: number) => { field_2586: string; field_3778: number };
            method_3718: (arg0: number) => void;
            method_3717: (arg0: { field_515: number; field_2586: string; field_3778: number }) => void;
            method_3705: () => number;
            field_3779: number;
            method_3707: (arg0: {
                field_2586: string;
                field_3775: string;
                status: number;
                field_3784: string;
                field_3265: number;
                field_3785: number;
                field_3776: boolean;
                field_3777: boolean;
                field_3786: number;
                field_3787: unknown;
            }) => void;
            method_3721: (arg0: unknown) => void;
            field_3783: unknown;
            method_3722: (arg0: unknown) => void;
            method_3710: () => void;
            field_3782: unknown;
        };
        // 783 obf: bootstrap._ckj
        field_1694: { method_3577: () => unknown };
        // 783 obf: bootstrap._clx
        field_2702: { method_2289: (arg0: (arg0: { method_2488: () => unknown }) => void) => void };
    }): void {
        field_6261 = arg0;
    }
}

// 783 obf: bootstrap.gn._fdt._bdr
class_110.field_2071.method_1925 = (arg0, arg1: number): void => {
    const var1 = field_6261.field_2998;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.method_190();
        const var5 = arg0.method_190();
        const var6 = arg0.method_171();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.method_190();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.method_190();
        for (let var15 = 0; var15 < var1.method_3709(); var15++) {
            const var16 = var1.method_3706(var15);
            if (!var3 && var4 === var16.field_2586) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_3719()) {
                        const var19 = var1.method_3716(var18);
                        if (var19.field_2586 === var4) {
                            if (var6 !== 0 && var19.field_3778 === 0) {
                                var1.method_3718(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_3778 !== 0) {
                                var1.method_3718(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_3717({
                            field_515: Date.now() / 1e3,
                            field_2586: var4,
                            field_3778: var6
                        });
                    }
                }
                var16.field_2586 = var4;
                var16.field_3775 = var5;
                var16.status = var6;
                var16.field_3784 = var11;
                var16.field_3265 = var7;
                var16.field_3785 = var12;
                var16.field_3776 = var10;
                var16.field_3777 = var9;
                var16.field_3786 = var13;
                var16.field_3787 = var14;
                var2 = false;
                break;
            } else if (StringTools.method_412(var5, var1.method_3705()) === StringTools.method_412(var16.field_2586, var1.method_3705())) {
                var16.field_2586 = var4;
                var16.field_3775 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_3709() < var1.field_3779) {
            var1.method_3707({
                field_2586: var4,
                field_3775: var5,
                status: var6,
                field_3784: var11,
                field_3265: var7,
                field_3785: var12,
                field_3776: var10,
                field_3777: var9,
                field_3786: var13,
                field_3787: var14
            });
        }
    }
    var1.method_3721(var1.field_3783);
    var1.method_3722(field_6261.field_1694.method_3577());
    var1.method_3710();
    field_6261.field_2702.method_2289(method_4954);
};

// 783 obf: bootstrap.bmc.a
method_4954 = (arg0): void => {
    arg0.method_2488();
};

// 783 obf: bootstrap.gn._ffj._bdr
class_110.field_2099.method_1925 = (arg0, arg1): void => {
    const var1 = field_6261.field_2998;
    var1.method_3721(var1.field_3782);
    var1.method_3722(field_6261.field_1694.method_3577());
};

// 783 obf: bootstrap.gn._fet._bdr
class_110.field_2088.method_1925 = (arg0, arg1): void => {
    field_6261.field_2998.method_3470(arg0.g1());
};

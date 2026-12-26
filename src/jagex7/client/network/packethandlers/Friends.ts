import { StringTools } from '../../../core/stringtools/StringTools';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.sz.b
let method_5274: (arg0: { method_3315: () => void }) => void;

// 854 obf: bootstrap.sz.a
let field_6771: {
    // 854 obf: bootstrap._cnh
    field_2899: {
        method_3686: (arg0: number) => void;
        method_2782: () => number;
        method_2783: (arg0: number) => {
            field_59: string;
            status: number;
            field_3614: string;
            field_3617: string;
            field_60: number;
            field_3618: number;
            field_3619: boolean;
            field_3620: boolean;
            field_3615: number;
            field_3616: unknown;
        };
        method_3958: () => number;
        method_3955: (arg0: number) => { field_59: string; field_4112: number };
        method_3957: (arg0: number) => void;
        method_3956: (arg0: { field_68: number; field_59: string; field_4112: number }) => void;
        method_3306: () => number;
        field_3621: number;
        method_3952: (arg0: {
            field_59: string;
            field_3614: string;
            status: number;
            field_3617: string;
            field_60: number;
            field_3618: number;
            field_3619: boolean;
            field_3620: boolean;
            field_3615: number;
            field_3616: unknown;
        }) => void;
        method_3959: (arg0: unknown) => void;
        field_3340: unknown;
        method_3953: () => void;
        method_3310: () => void;
        field_3613: unknown;
    };
    // 854 obf: bootstrap._cno
    field_3351: { method_3314: () => void };
    // 854 obf: bootstrap._cns
    field_2342: { method_2120: (arg0: (arg0: { method_3315: () => unknown }) => void) => void };
};

// 854 obf: bootstrap.sz.c
// 854 obf: bootstrap.sz
export class Friends_ {
    private constructor() {}

    // 854 obf: bootstrap.sz._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cnh
        field_2899: {
            method_3686: (arg0: number) => void;
            method_2782: () => number;
            method_2783: (arg0: number) => {
                field_59: string;
                status: number;
                field_3614: string;
                field_3617: string;
                field_60: number;
                field_3618: number;
                field_3619: boolean;
                field_3620: boolean;
                field_3615: number;
                field_3616: unknown;
            };
            method_3958: () => number;
            method_3955: (arg0: number) => { field_59: string; field_4112: number };
            method_3957: (arg0: number) => void;
            method_3956: (arg0: { field_68: number; field_59: string; field_4112: number }) => void;
            method_3306: () => number;
            field_3621: number;
            method_3952: (arg0: {
                field_59: string;
                field_3614: string;
                status: number;
                field_3617: string;
                field_60: number;
                field_3618: number;
                field_3619: boolean;
                field_3620: boolean;
                field_3615: number;
                field_3616: unknown;
            }) => void;
            method_3959: (arg0: unknown) => void;
            field_3340: unknown;
            method_3953: () => void;
            method_3310: () => void;
            field_3613: unknown;
        };
        // 854 obf: bootstrap._cno
        field_3351: { method_3314: () => void };
        // 854 obf: bootstrap._cns
        field_2342: { method_2120: (arg0: (arg0: { method_3315: () => unknown }) => void) => void };
    }): void {
        field_6771 = arg0;
    }
}

// 854 obf: bootstrap.vu._fgj._bds
ServerProt.field_2395.handler = (arg0, arg1: number): void => {
    const var1 = field_6771.field_2899;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.method_111();
        const var5 = arg0.method_111();
        const var6 = arg0.method_112();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.method_111();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.method_111();
        for (let var15 = 0; var15 < var1.method_2782(); var15++) {
            const var16 = var1.method_2783(var15);
            if (!var3 && var4 === var16.field_59) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_3958()) {
                        const var19 = var1.method_3955(var18);
                        if (var19.field_59 === var4) {
                            if (var6 !== 0 && var19.field_4112 === 0) {
                                var1.method_3957(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_4112 !== 0) {
                                var1.method_3957(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_3956({
                            field_68: Date.now() / 1e3,
                            field_59: var4,
                            field_4112: var6
                        });
                    }
                }
                var16.field_59 = var4;
                var16.field_3614 = var5;
                var16.status = var6;
                var16.field_3617 = var11;
                var16.field_60 = var7;
                var16.field_3618 = var12;
                var16.field_3619 = var10;
                var16.field_3620 = var9;
                var16.field_3615 = var13;
                var16.field_3616 = var14;
                var2 = false;
                break;
            } else if (StringTools.method_992(var5, var1.method_3306()) === StringTools.method_992(var16.field_59, var1.method_3306())) {
                var16.field_59 = var4;
                var16.field_3614 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_2782() < var1.field_3621) {
            var1.method_3952({
                field_59: var4,
                field_3614: var5,
                status: var6,
                field_3617: var11,
                field_60: var7,
                field_3618: var12,
                field_3619: var10,
                field_3620: var9,
                field_3615: var13,
                field_3616: var14
            });
        }
    }
    var1.method_3959(var1.field_3340);
    field_6771.field_3351.method_3314();
    var1.method_3953();
    field_6771.field_2342.method_2120(method_5274);
    var1.method_3310();
};

// 854 obf: bootstrap.sz.b
method_5274 = (arg0): void => {
    arg0.method_3315();
};

// 854 obf: bootstrap.vu._fhz._bds
ServerProt.field_2422.handler = (arg0, arg1): void => {
    const var1 = field_6771.field_2899;
    var1.method_3959(var1.field_3613);
    field_6771.field_3351.method_3314();
    var1.method_3310();
};

// 854 obf: bootstrap.vu._fhi._bds
ServerProt.field_2411.handler = (arg0, arg1): void => {
    field_6771.field_2899.method_3686(arg0.g1());
};

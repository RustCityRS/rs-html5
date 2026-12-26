import { StringTools } from '../core/stringtools/StringTools';
import { class_139 } from './class_139';

// 789 obf: bootstrap.bwz.a
let method_5293: (arg0: { method_1819: () => void }) => void;

// 789 obf: bootstrap.bwz.b
let field_6917: {
    // 789 obf: bootstrap._cmd
    field_1815: {
        method_3846: (arg0: number) => void;
        method_3693: () => number;
        method_3694: (arg0: number) => {
            field_1709: string;
            status: number;
            field_4141: string;
            field_4051: string;
            field_2727: number;
            field_4144: number;
            field_4145: boolean;
            field_4146: boolean;
            field_4142: number;
            field_4143: unknown;
        };
        method_3894: () => number;
        method_3891: (arg0: number) => { field_1709: string; field_4158: number };
        method_3893: (arg0: number) => void;
        method_3892: (arg0: { field_762: number; field_1709: string; field_4158: number }) => void;
        method_3859: () => number;
        field_4147: number;
        method_3888: (arg0: {
            field_1709: string;
            field_4141: string;
            status: number;
            field_4051: string;
            field_2727: number;
            field_4144: number;
            field_4145: boolean;
            field_4146: boolean;
            field_4142: number;
            field_4143: unknown;
        }) => void;
        method_3895: (arg0: unknown) => void;
        field_3951: unknown;
        method_3863: (arg0: unknown) => void;
        method_3889: () => void;
        field_4140: unknown;
    };
    // 789 obf: bootstrap._cmp
    field_2371: { method_3481: () => unknown };
    // 789 obf: bootstrap._cms
    field_1663: { method_3591: (arg0: (arg0: { method_1819: () => unknown }) => void) => void };
};

// 789 obf: bootstrap.bwz.c
// 789 obf: bootstrap.bwz
export class class_107 {
    private constructor() {}

    // 789 obf: bootstrap.bwz._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmd
        field_1815: {
            method_3846: (arg0: number) => void;
            method_3693: () => number;
            method_3694: (arg0: number) => {
                field_1709: string;
                status: number;
                field_4141: string;
                field_4051: string;
                field_2727: number;
                field_4144: number;
                field_4145: boolean;
                field_4146: boolean;
                field_4142: number;
                field_4143: unknown;
            };
            method_3894: () => number;
            method_3891: (arg0: number) => { field_1709: string; field_4158: number };
            method_3893: (arg0: number) => void;
            method_3892: (arg0: { field_762: number; field_1709: string; field_4158: number }) => void;
            method_3859: () => number;
            field_4147: number;
            method_3888: (arg0: {
                field_1709: string;
                field_4141: string;
                status: number;
                field_4051: string;
                field_2727: number;
                field_4144: number;
                field_4145: boolean;
                field_4146: boolean;
                field_4142: number;
                field_4143: unknown;
            }) => void;
            method_3895: (arg0: unknown) => void;
            field_3951: unknown;
            method_3863: (arg0: unknown) => void;
            method_3889: () => void;
            field_4140: unknown;
        };
        // 789 obf: bootstrap._cmp
        field_2371: { method_3481: () => unknown };
        // 789 obf: bootstrap._cms
        field_1663: { method_3591: (arg0: (arg0: { method_1819: () => unknown }) => void) => void };
    }): void {
        field_6917 = arg0;
    }
}

// 789 obf: bootstrap.ia._ffm._bdk
class_139.field_2541.method_2309 = (arg0, arg1: number): void => {
    const var1 = field_6917.field_1815;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.method_305();
        const var5 = arg0.method_305();
        const var6 = arg0.method_46();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.method_305();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.method_305();
        for (let var15 = 0; var15 < var1.method_3693(); var15++) {
            const var16 = var1.method_3694(var15);
            if (!var3 && var4 === var16.field_1709) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_3894()) {
                        const var19 = var1.method_3891(var18);
                        if (var19.field_1709 === var4) {
                            if (var6 !== 0 && var19.field_4158 === 0) {
                                var1.method_3893(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_4158 !== 0) {
                                var1.method_3893(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_3892({
                            field_762: Date.now() / 1e3,
                            field_1709: var4,
                            field_4158: var6
                        });
                    }
                }
                var16.field_1709 = var4;
                var16.field_4141 = var5;
                var16.status = var6;
                var16.field_4051 = var11;
                var16.field_2727 = var7;
                var16.field_4144 = var12;
                var16.field_4145 = var10;
                var16.field_4146 = var9;
                var16.field_4142 = var13;
                var16.field_4143 = var14;
                var2 = false;
                break;
            } else if (StringTools.method_1138(var5, var1.method_3859()) === StringTools.method_1138(var16.field_1709, var1.method_3859())) {
                var16.field_1709 = var4;
                var16.field_4141 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_3693() < var1.field_4147) {
            var1.method_3888({
                field_1709: var4,
                field_4141: var5,
                status: var6,
                field_4051: var11,
                field_2727: var7,
                field_4144: var12,
                field_4145: var10,
                field_4146: var9,
                field_4142: var13,
                field_4143: var14
            });
        }
    }
    var1.method_3895(var1.field_3951);
    var1.method_3863(field_6917.field_2371.method_3481());
    var1.method_3889();
    field_6917.field_1663.method_3591(method_5293);
};

// 789 obf: bootstrap.bwz.a
method_5293 = (arg0): void => {
    arg0.method_1819();
};

// 789 obf: bootstrap.ia._fhe._bdk
class_139.field_2568.method_2309 = (arg0, arg1): void => {
    const var1 = field_6917.field_1815;
    var1.method_3895(var1.field_4140);
    var1.method_3863(field_6917.field_2371.method_3481());
};

// 789 obf: bootstrap.ia._fgm._bdk
class_139.field_2557.method_2309 = (arg0, arg1): void => {
    field_6917.field_1815.method_3846(arg0.g1());
};

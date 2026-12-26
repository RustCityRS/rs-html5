import { StringTools } from '../core/stringtools/StringTools';
import { class_137 } from './class_137';

// 822 obf: bootstrap.bnl.b
let method_4843: (arg0: { method_1849: () => void }) => void;

// 822 obf: bootstrap.bnl.a
let field_6116: {
    // 822 obf: bootstrap._cmp
    field_1819: {
        method_3240: (arg0: number) => void;
        method_3231: () => number;
        method_3228: (arg0: number) => {
            field_1656: string;
            status: number;
            field_3097: string;
            field_3463: string;
            field_2855: number;
            field_3464: number;
            field_3455: boolean;
            field_3456: boolean;
            field_3465: number;
            field_3098: unknown;
        };
        method_3237: () => number;
        method_3234: (arg0: number) => { field_1656: string; field_3457: number };
        method_3236: (arg0: number) => void;
        method_3235: (arg0: { field_1004: number; field_1656: string; field_3457: number }) => void;
        method_2651: () => number;
        field_3458: number;
        method_3229: (arg0: {
            field_1656: string;
            field_3097: string;
            status: number;
            field_3463: string;
            field_2855: number;
            field_3464: number;
            field_3455: boolean;
            field_3456: boolean;
            field_3465: number;
            field_3098: unknown;
        }) => void;
        method_3238: (arg0: unknown) => void;
        field_3096: unknown;
        method_2655: (arg0: unknown) => void;
        method_3232: () => void;
        field_3101: unknown;
    };
    // 822 obf: bootstrap._cmy
    field_3103: { method_2658: () => unknown };
    // 822 obf: bootstrap._cnc
    field_1592: { method_2967: (arg0: (arg0: { method_1849: () => unknown }) => void) => void };
};

// 822 obf: bootstrap.bnl.c
// 822 obf: bootstrap.bnl
export class class_40 {
    private constructor() {}

    // 822 obf: bootstrap.bnl._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cmp
        field_1819: {
            method_3240: (arg0: number) => void;
            method_3231: () => number;
            method_3228: (arg0: number) => {
                field_1656: string;
                status: number;
                field_3097: string;
                field_3463: string;
                field_2855: number;
                field_3464: number;
                field_3455: boolean;
                field_3456: boolean;
                field_3465: number;
                field_3098: unknown;
            };
            method_3237: () => number;
            method_3234: (arg0: number) => { field_1656: string; field_3457: number };
            method_3236: (arg0: number) => void;
            method_3235: (arg0: { field_1004: number; field_1656: string; field_3457: number }) => void;
            method_2651: () => number;
            field_3458: number;
            method_3229: (arg0: {
                field_1656: string;
                field_3097: string;
                status: number;
                field_3463: string;
                field_2855: number;
                field_3464: number;
                field_3455: boolean;
                field_3456: boolean;
                field_3465: number;
                field_3098: unknown;
            }) => void;
            method_3238: (arg0: unknown) => void;
            field_3096: unknown;
            method_2655: (arg0: unknown) => void;
            method_3232: () => void;
            field_3101: unknown;
        };
        // 822 obf: bootstrap._cmy
        field_3103: { method_2658: () => unknown };
        // 822 obf: bootstrap._cnc
        field_1592: { method_2967: (arg0: (arg0: { method_1849: () => unknown }) => void) => void };
    }): void {
        field_6116 = arg0;
    }
}

// 822 obf: bootstrap.tk._fiv._bdy
class_137.field_2185.method_2159 = (arg0, arg1: number): void => {
    const var1 = field_6116.field_1819;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.method_841();
        const var5 = arg0.method_841();
        const var6 = arg0.method_116();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.method_841();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.method_841();
        for (let var15 = 0; var15 < var1.method_3231(); var15++) {
            const var16 = var1.method_3228(var15);
            if (!var3 && var4 === var16.field_1656) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_3237()) {
                        const var19 = var1.method_3234(var18);
                        if (var19.field_1656 === var4) {
                            if (var6 !== 0 && var19.field_3457 === 0) {
                                var1.method_3236(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_3457 !== 0) {
                                var1.method_3236(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_3235({
                            field_1004: Date.now() / 1e3,
                            field_1656: var4,
                            field_3457: var6
                        });
                    }
                }
                var16.field_1656 = var4;
                var16.field_3097 = var5;
                var16.status = var6;
                var16.field_3463 = var11;
                var16.field_2855 = var7;
                var16.field_3464 = var12;
                var16.field_3455 = var10;
                var16.field_3456 = var9;
                var16.field_3465 = var13;
                var16.field_3098 = var14;
                var2 = false;
                break;
            } else if (StringTools.method_1429(var5, var1.method_2651()) === StringTools.method_1429(var16.field_1656, var1.method_2651())) {
                var16.field_1656 = var4;
                var16.field_3097 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_3231() < var1.field_3458) {
            var1.method_3229({
                field_1656: var4,
                field_3097: var5,
                status: var6,
                field_3463: var11,
                field_2855: var7,
                field_3464: var12,
                field_3455: var10,
                field_3456: var9,
                field_3465: var13,
                field_3098: var14
            });
        }
    }
    var1.method_3238(var1.field_3096);
    var1.method_2655(field_6116.field_3103.method_2658());
    var1.method_3232();
    field_6116.field_1592.method_2967(method_4843);
};

// 822 obf: bootstrap.bnl.b
method_4843 = (arg0): void => {
    arg0.method_1849();
};

// 822 obf: bootstrap.tk._fkq._bdy
class_137.field_2212.method_2159 = (arg0, arg1): void => {
    const var1 = field_6116.field_1819;
    var1.method_3238(var1.field_3101);
    var1.method_2655(field_6116.field_3103.method_2658());
};

// 822 obf: bootstrap.tk._fjw._bdy
class_137.field_2201.method_2159 = (arg0, arg1): void => {
    field_6116.field_1819.method_3240(arg0.g1());
};

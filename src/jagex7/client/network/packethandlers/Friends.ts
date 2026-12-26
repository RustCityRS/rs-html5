import { StringTools } from '../../../core/stringtools/StringTools';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.bwl.b
let method_4751: (arg0: { method_2476: () => void }) => void;

// 855 obf: bootstrap.bwl.a
let field_5823: {
    // 855 obf: bootstrap._cmj
    field_2749: {
        method_2470: (arg0: number) => void;
        method_2455: () => number;
        method_2452: (arg0: number) => {
            field_2734: string;
            status: number;
            field_2735: string;
            field_2750: string;
            field_2751: number;
            field_2752: number;
            field_2736: boolean;
            field_2737: boolean;
            field_2753: number;
            field_2754: unknown;
        };
        method_2466: () => number;
        method_2463: (arg0: number) => { field_2734: string; field_2738: number };
        method_2465: (arg0: number) => void;
        method_2464: (arg0: { field_429: number; field_2734: string; field_2738: number }) => void;
        method_2441: () => number;
        field_2740: number;
        method_2453: (arg0: {
            field_2734: string;
            field_2735: string;
            status: number;
            field_2750: string;
            field_2751: number;
            field_2752: number;
            field_2736: boolean;
            field_2737: boolean;
            field_2753: number;
            field_2754: unknown;
        }) => void;
        method_2468: (arg0: unknown) => void;
        field_2748: unknown;
        method_2456: () => void;
        method_2472: () => void;
        field_2747: unknown;
    };
    // 855 obf: bootstrap._cmt
    field_2489: { method_2474: () => void };
    // 855 obf: bootstrap._cmw
    field_1583: { method_2475: (arg0: (arg0: { method_2476: () => unknown }) => void) => void };
};

// 855 obf: bootstrap.bwl.c
// 855 obf: bootstrap.bwl
export class Friends {
    private constructor() {}

    // 855 obf: bootstrap.bwl._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmj
        field_2749: {
            method_2470: (arg0: number) => void;
            method_2455: () => number;
            method_2452: (arg0: number) => {
                field_2734: string;
                status: number;
                field_2735: string;
                field_2750: string;
                field_2751: number;
                field_2752: number;
                field_2736: boolean;
                field_2737: boolean;
                field_2753: number;
                field_2754: unknown;
            };
            method_2466: () => number;
            method_2463: (arg0: number) => { field_2734: string; field_2738: number };
            method_2465: (arg0: number) => void;
            method_2464: (arg0: { field_429: number; field_2734: string; field_2738: number }) => void;
            method_2441: () => number;
            field_2740: number;
            method_2453: (arg0: {
                field_2734: string;
                field_2735: string;
                status: number;
                field_2750: string;
                field_2751: number;
                field_2752: number;
                field_2736: boolean;
                field_2737: boolean;
                field_2753: number;
                field_2754: unknown;
            }) => void;
            method_2468: (arg0: unknown) => void;
            field_2748: unknown;
            method_2456: () => void;
            method_2472: () => void;
            field_2747: unknown;
        };
        // 855 obf: bootstrap._cmt
        field_2489: { method_2474: () => void };
        // 855 obf: bootstrap._cmw
        field_1583: { method_2475: (arg0: (arg0: { method_2476: () => unknown }) => void) => void };
    }): void {
        field_5823 = arg0;
    }
}

// 855 obf: bootstrap.zs._ffr._bdo
ServerProt.field_2505.handler = (arg0, arg1: number): void => {
    const var1 = field_5823.field_2749;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.method_661();
        const var5 = arg0.method_661();
        const var6 = arg0.method_142();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.method_661();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.method_661();
        for (let var15 = 0; var15 < var1.method_2455(); var15++) {
            const var16 = var1.method_2452(var15);
            if (!var3 && var4 === var16.field_2734) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_2466()) {
                        const var19 = var1.method_2463(var18);
                        if (var19.field_2734 === var4) {
                            if (var6 !== 0 && var19.field_2738 === 0) {
                                var1.method_2465(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_2738 !== 0) {
                                var1.method_2465(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_2464({
                            field_429: Date.now() / 1e3,
                            field_2734: var4,
                            field_2738: var6
                        });
                    }
                }
                var16.field_2734 = var4;
                var16.field_2735 = var5;
                var16.status = var6;
                var16.field_2750 = var11;
                var16.field_2751 = var7;
                var16.field_2752 = var12;
                var16.field_2736 = var10;
                var16.field_2737 = var9;
                var16.field_2753 = var13;
                var16.field_2754 = var14;
                var2 = false;
                break;
            } else if (StringTools.method_1515(var5, var1.method_2441()) === StringTools.method_1515(var16.field_2734, var1.method_2441())) {
                var16.field_2734 = var4;
                var16.field_2735 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_2455() < var1.field_2740) {
            var1.method_2453({
                field_2734: var4,
                field_2735: var5,
                status: var6,
                field_2750: var11,
                field_2751: var7,
                field_2752: var12,
                field_2736: var10,
                field_2737: var9,
                field_2753: var13,
                field_2754: var14
            });
        }
    }
    var1.method_2468(var1.field_2748);
    field_5823.field_2489.method_2474();
    var1.method_2456();
    field_5823.field_1583.method_2475(method_4751);
    var1.method_2472();
};

// 855 obf: bootstrap.bwl.b
method_4751 = (arg0): void => {
    arg0.method_2476();
};

// 855 obf: bootstrap.zs._fhh._bdo
ServerProt.field_2531.handler = (arg0, arg1): void => {
    const var1 = field_5823.field_2749;
    var1.method_2468(var1.field_2747);
    field_5823.field_2489.method_2474();
    var1.method_2472();
};

// 855 obf: bootstrap.zs._fgo._bdo
ServerProt.field_2520.handler = (arg0, arg1): void => {
    field_5823.field_2749.method_2470(arg0.g1());
};

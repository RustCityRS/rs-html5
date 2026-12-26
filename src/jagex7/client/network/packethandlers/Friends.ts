import { StringTools } from '../../../core/stringtools/StringTools';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.bik.b
let method_4859: (arg0: { method_1864: () => void }) => void;

// 831 obf: bootstrap.bik.a
let field_6241: {
    // 831 obf: bootstrap._cni
    field_2324: {
        setPrivateChatFilter: (arg0: number) => void;
        method_2091: () => number;
        method_2088: (arg0: number) => {
            field_2258: string;
            status: number;
            field_2693: string;
            field_3610: string;
            field_3060: number;
            field_3611: number;
            field_2694: boolean;
            field_2695: boolean;
            field_3612: number;
            field_2709: unknown;
        };
        method_2101: () => number;
        method_2098: (arg0: number) => { field_2258: string; field_2696: number };
        method_2100: (arg0: number) => void;
        method_2099: (arg0: { field_550: number; field_2258: string; field_2696: number }) => void;
        method_2077: () => number;
        field_2700: number;
        method_2089: (arg0: {
            field_2258: string;
            field_2693: string;
            status: number;
            field_3610: string;
            field_3060: number;
            field_3611: number;
            field_2694: boolean;
            field_2695: boolean;
            field_3612: number;
            field_2709: unknown;
        }) => void;
        method_2103: (arg0: unknown) => void;
        field_2708: unknown;
        method_2092: () => void;
        method_2106: () => void;
        field_2707: unknown;
    };
    // 831 obf: bootstrap._cnt
    field_2485: { method_2108: () => void };
    // 831 obf: bootstrap._cnv
    field_2178: { method_1899: (arg0: (arg0: { method_1864: () => unknown }) => void) => void };
};

// 831 obf: bootstrap.bik.c
// 831 obf: bootstrap.bik
export class Friends {
    private constructor() {}

    // 831 obf: bootstrap.bik._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cni
        field_2324: {
            setPrivateChatFilter: (arg0: number) => void;
            method_2091: () => number;
            method_2088: (arg0: number) => {
                field_2258: string;
                status: number;
                field_2693: string;
                field_3610: string;
                field_3060: number;
                field_3611: number;
                field_2694: boolean;
                field_2695: boolean;
                field_3612: number;
                field_2709: unknown;
            };
            method_2101: () => number;
            method_2098: (arg0: number) => { field_2258: string; field_2696: number };
            method_2100: (arg0: number) => void;
            method_2099: (arg0: { field_550: number; field_2258: string; field_2696: number }) => void;
            method_2077: () => number;
            field_2700: number;
            method_2089: (arg0: {
                field_2258: string;
                field_2693: string;
                status: number;
                field_3610: string;
                field_3060: number;
                field_3611: number;
                field_2694: boolean;
                field_2695: boolean;
                field_3612: number;
                field_2709: unknown;
            }) => void;
            method_2103: (arg0: unknown) => void;
            field_2708: unknown;
            method_2092: () => void;
            method_2106: () => void;
            field_2707: unknown;
        };
        // 831 obf: bootstrap._cnt
        field_2485: { method_2108: () => void };
        // 831 obf: bootstrap._cnv
        field_2178: { method_1899: (arg0: (arg0: { method_1864: () => unknown }) => void) => void };
    }): void {
        field_6241 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fjk._bel
ServerProt.field_110.handler = (arg0, arg1: number): void => {
    const var1 = field_6241.field_2324;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.method_241();
        const var5 = arg0.method_241();
        const var6 = arg0.method_226();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.method_241();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.method_241();
        for (let var15 = 0; var15 < var1.method_2091(); var15++) {
            const var16 = var1.method_2088(var15);
            if (!var3 && var4 === var16.field_2258) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_2101()) {
                        const var19 = var1.method_2098(var18);
                        if (var19.field_2258 === var4) {
                            if (var6 !== 0 && var19.field_2696 === 0) {
                                var1.method_2100(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_2696 !== 0) {
                                var1.method_2100(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_2099({
                            field_550: Date.now() / 1e3,
                            field_2258: var4,
                            field_2696: var6
                        });
                    }
                }
                var16.field_2258 = var4;
                var16.field_2693 = var5;
                var16.status = var6;
                var16.field_3610 = var11;
                var16.field_3060 = var7;
                var16.field_3611 = var12;
                var16.field_2694 = var10;
                var16.field_2695 = var9;
                var16.field_3612 = var13;
                var16.field_2709 = var14;
                var2 = false;
                break;
            } else if (StringTools.method_45(var5, var1.method_2077()) === StringTools.method_45(var16.field_2258, var1.method_2077())) {
                var16.field_2258 = var4;
                var16.field_2693 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_2091() < var1.field_2700) {
            var1.method_2089({
                field_2258: var4,
                field_2693: var5,
                status: var6,
                field_3610: var11,
                field_3060: var7,
                field_3611: var12,
                field_2694: var10,
                field_2695: var9,
                field_3612: var13,
                field_2709: var14
            });
        }
    }
    var1.method_2103(var1.field_2708);
    field_6241.field_2485.method_2108();
    var1.method_2092();
    field_6241.field_2178.method_1899(method_4859);
    var1.method_2106();
};

// 831 obf: bootstrap.bik.b
method_4859 = (arg0): void => {
    arg0.method_1864();
};

// 831 obf: bootstrap.cbl._fla._bel
ServerProt.field_139.handler = (arg0, arg1): void => {
    const var1 = field_6241.field_2324;
    var1.method_2103(var1.field_2707);
    field_6241.field_2485.method_2108();
    var1.method_2106();
};

// 831 obf: bootstrap.cbl._fkj._bel
ServerProt.field_127.handler = (arg0, arg1): void => {
    field_6241.field_2324.setPrivateChatFilter(arg0.g1());
};

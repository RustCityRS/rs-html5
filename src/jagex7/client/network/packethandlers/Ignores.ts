import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.vu.a
let field_6301: {
    // 855 obf: bootstrap._cmj
    field_2749: {
        method_2461: () => number;
        method_2458: (arg0: number) => { field_2734: unknown; field_2735: unknown; field_2754: unknown };
        method_2473: (arg0: unknown, arg1: unknown) => unknown;
        field_2743: number;
        method_2459: (arg0: { field_2734: unknown; field_2735: unknown; field_2754: unknown; temp: boolean }) => void;
        method_2472: () => void;
    };
    // 855 obf: bootstrap._cmt
    field_2489: { method_2474: () => void };
};

// 855 obf: bootstrap.vu.b
// 855 obf: bootstrap.vu
export class Ignores {
    private constructor() {}

    // 855 obf: bootstrap.vu._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmj
        field_2749: {
            method_2461: () => number;
            method_2458: (arg0: number) => { field_2734: unknown; field_2735: unknown; field_2754: unknown };
            method_2473: (arg0: unknown, arg1: unknown) => unknown;
            field_2743: number;
            method_2459: (arg0: { field_2734: unknown; field_2735: unknown; field_2754: unknown; temp: boolean }) => void;
            method_2472: () => void;
        };
        // 855 obf: bootstrap._cmt
        field_2489: { method_2474: () => void };
    }): void {
        field_6301 = arg0;
    }
}

// 855 obf: bootstrap.zs._fgk._bdo
ServerProt.field_2518.handler = (arg0, arg1: number): void => {
    const var1 = field_6301.field_2749;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.method_661();
        const var6 = arg0.method_661();
        const var7 = arg0.method_661();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_2461(); var9++) {
            const var10 = var1.method_2458(var9);
            if (var3 && var1.method_2473(var6, var10.field_2734)) {
                var10.field_2734 = var5;
                var10.field_2735 = var6;
                var10.field_2754 = var7;
                var8 = false;
                break;
            } else if (var1.method_2473(var5, var10.field_2734)) {
                var10.field_2734 = var5;
                var10.field_2735 = var6;
                var10.field_2754 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_2461() < var1.field_2743) {
            var1.method_2459({
                field_2734: var5,
                field_2735: var6,
                field_2754: var7,
                temp: var4
            });
        }
    }
    field_6301.field_2489.method_2474();
    var1.method_2472();
};

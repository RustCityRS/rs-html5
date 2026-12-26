import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.bxp.a
let field_5831: {
    // 831 obf: bootstrap._cni
    field_2324: {
        method_2096: () => number;
        method_2093: (arg0: number) => { field_2258: unknown; field_2693: unknown; field_2709: unknown };
        method_2107: (arg0: unknown, arg1: unknown) => unknown;
        field_2703: number;
        method_2094: (arg0: { field_2258: unknown; field_2693: unknown; field_2709: unknown; temp: boolean }) => void;
        method_2106: () => void;
    };
    // 831 obf: bootstrap._cnt
    field_2485: { method_2108: () => void };
};

// 831 obf: bootstrap.bxp.b
// 831 obf: bootstrap.bxp
export class Ignores {
    private constructor() {}

    // 831 obf: bootstrap.bxp._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cni
        field_2324: {
            method_2096: () => number;
            method_2093: (arg0: number) => { field_2258: unknown; field_2693: unknown; field_2709: unknown };
            method_2107: (arg0: unknown, arg1: unknown) => unknown;
            field_2703: number;
            method_2094: (arg0: { field_2258: unknown; field_2693: unknown; field_2709: unknown; temp: boolean }) => void;
            method_2106: () => void;
        };
        // 831 obf: bootstrap._cnt
        field_2485: { method_2108: () => void };
    }): void {
        field_5831 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fkg._bel
ServerProt.field_124.handler = (arg0, arg1: number): void => {
    const var1 = field_5831.field_2324;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.method_241();
        const var6 = arg0.method_241();
        const var7 = arg0.method_241();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_2096(); var9++) {
            const var10 = var1.method_2093(var9);
            if (var3 && var1.method_2107(var6, var10.field_2258)) {
                var10.field_2258 = var5;
                var10.field_2693 = var6;
                var10.field_2709 = var7;
                var8 = false;
                break;
            } else if (var1.method_2107(var5, var10.field_2258)) {
                var10.field_2258 = var5;
                var10.field_2693 = var6;
                var10.field_2709 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_2096() < var1.field_2703) {
            var1.method_2094({
                field_2258: var5,
                field_2693: var6,
                field_2709: var7,
                temp: var4
            });
        }
    }
    field_5831.field_2485.method_2108();
    var1.method_2106();
};

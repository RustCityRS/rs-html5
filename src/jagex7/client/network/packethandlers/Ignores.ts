import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.be.a
let field_6765: {
    // 854 obf: bootstrap._cnh
    field_2899: {
        method_3368: () => number;
        method_3369: (arg0: number) => { field_59: unknown; field_3614: unknown; field_3616: unknown };
        method_3307: (arg0: unknown, arg1: unknown) => unknown;
        field_3664: number;
        method_3954: (arg0: { field_59: unknown; field_3614: unknown; field_3616: unknown; temp: boolean }) => void;
        method_3310: () => void;
    };
    // 854 obf: bootstrap._cno
    field_3351: { method_3314: () => void };
};

// 854 obf: bootstrap.be.b
// 854 obf: bootstrap.be
export class Ignores_ {
    private constructor() {}

    // 854 obf: bootstrap.be._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cnh
        field_2899: {
            method_3368: () => number;
            method_3369: (arg0: number) => { field_59: unknown; field_3614: unknown; field_3616: unknown };
            method_3307: (arg0: unknown, arg1: unknown) => unknown;
            field_3664: number;
            method_3954: (arg0: { field_59: unknown; field_3614: unknown; field_3616: unknown; temp: boolean }) => void;
            method_3310: () => void;
        };
        // 854 obf: bootstrap._cno
        field_3351: { method_3314: () => void };
    }): void {
        field_6765 = arg0;
    }
}

// 854 obf: bootstrap.vu._fhd._bds
ServerProt.field_2408.handler = (arg0, arg1: number): void => {
    const var1 = field_6765.field_2899;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.method_111();
        const var6 = arg0.method_111();
        const var7 = arg0.method_111();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_3368(); var9++) {
            const var10 = var1.method_3369(var9);
            if (var3 && var1.method_3307(var6, var10.field_59)) {
                var10.field_59 = var5;
                var10.field_3614 = var6;
                var10.field_3616 = var7;
                var8 = false;
                break;
            } else if (var1.method_3307(var5, var10.field_59)) {
                var10.field_59 = var5;
                var10.field_3614 = var6;
                var10.field_3616 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_3368() < var1.field_3664) {
            var1.method_3954({
                field_59: var5,
                field_3614: var6,
                field_3616: var7,
                temp: var4
            });
        }
    }
    field_6765.field_3351.method_3314();
    var1.method_3310();
};

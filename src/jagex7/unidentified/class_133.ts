import type { Packet } from '../bytepacking/Packet';
import { class_137 } from './class_137';

// 822 obf: bootstrap.sl.a
let field_6245: {
    // 822 obf: bootstrap._cmp
    field_1819: {
        method_2649: () => number;
        method_2650: (arg0: number) => { field_1656: unknown; field_3097: unknown; field_3098: unknown };
        method_2652: (arg0: unknown, arg1: unknown) => unknown;
        field_3099: number;
        method_3233: (arg0: { field_1656: unknown; field_3097: unknown; field_3098: unknown; temp: boolean }) => void;
        method_2655: (arg0: unknown) => void;
    };
    // 822 obf: bootstrap._cmy
    field_3103: { method_2658: () => unknown };
};

// 822 obf: bootstrap.sl.b
// 822 obf: bootstrap.sl
export class class_133 {
    private constructor() {}

    // 822 obf: bootstrap.sl._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cmp
        field_1819: {
            method_2649: () => number;
            method_2650: (arg0: number) => { field_1656: unknown; field_3097: unknown; field_3098: unknown };
            method_2652: (arg0: unknown, arg1: unknown) => unknown;
            field_3099: number;
            method_3233: (arg0: { field_1656: unknown; field_3097: unknown; field_3098: unknown; temp: boolean }) => void;
            method_2655: (arg0: unknown) => void;
        };
        // 822 obf: bootstrap._cmy
        field_3103: { method_2658: () => unknown };
    }): void {
        field_6245 = arg0;
    }
}

// 822 obf: bootstrap.tk._fjs._bdy
class_137.field_2199.method_2159 = (arg0, arg1: number): void => {
    const var1 = field_6245.field_1819;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.method_841();
        const var6 = arg0.method_841();
        const var7 = arg0.method_841();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_2649(); var9++) {
            const var10 = var1.method_2650(var9);
            if (var3 && var1.method_2652(var6, var10.field_1656)) {
                var10.field_1656 = var5;
                var10.field_3097 = var6;
                var10.field_3098 = var7;
                var8 = false;
                break;
            } else if (var1.method_2652(var5, var10.field_1656)) {
                var10.field_1656 = var5;
                var10.field_3097 = var6;
                var10.field_3098 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_2649() < var1.field_3099) {
            var1.method_3233({
                field_1656: var5,
                field_3097: var6,
                field_3098: var7,
                temp: var4
            });
        }
    }
    var1.method_2655(field_6245.field_3103.method_2658());
};

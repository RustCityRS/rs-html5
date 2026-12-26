import type { Packet } from '../bytepacking/Packet';
import { class_139 } from './class_139';

// 789 obf: bootstrap.brr.a
let field_6600: {
    // 789 obf: bootstrap._cmd
    field_1815: {
        method_3868: () => number;
        method_3869: (arg0: number) => { field_1709: unknown; field_4141: unknown; field_4143: unknown };
        method_3860: (arg0: unknown, arg1: unknown) => unknown;
        field_4148: number;
        method_3890: (arg0: { field_1709: unknown; field_4141: unknown; field_4143: unknown; temp: boolean }) => void;
        method_3863: (arg0: unknown) => void;
    };
    // 789 obf: bootstrap._cmp
    field_2371: { method_3481: () => unknown };
};

// 789 obf: bootstrap.brr.b
// 789 obf: bootstrap.brr
export class class_85 {
    private constructor() {}

    // 789 obf: bootstrap.brr._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmd
        field_1815: {
            method_3868: () => number;
            method_3869: (arg0: number) => { field_1709: unknown; field_4141: unknown; field_4143: unknown };
            method_3860: (arg0: unknown, arg1: unknown) => unknown;
            field_4148: number;
            method_3890: (arg0: { field_1709: unknown; field_4141: unknown; field_4143: unknown; temp: boolean }) => void;
            method_3863: (arg0: unknown) => void;
        };
        // 789 obf: bootstrap._cmp
        field_2371: { method_3481: () => unknown };
    }): void {
        field_6600 = arg0;
    }
}

// 789 obf: bootstrap.ia._fgh._bdk
class_139.field_2555.method_2309 = (arg0, arg1: number): void => {
    const var1 = field_6600.field_1815;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.method_305();
        const var6 = arg0.method_305();
        const var7 = arg0.method_305();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_3868(); var9++) {
            const var10 = var1.method_3869(var9);
            if (var3 && var1.method_3860(var6, var10.field_1709)) {
                var10.field_1709 = var5;
                var10.field_4141 = var6;
                var10.field_4143 = var7;
                var8 = false;
                break;
            } else if (var1.method_3860(var5, var10.field_1709)) {
                var10.field_1709 = var5;
                var10.field_4141 = var6;
                var10.field_4143 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_3868() < var1.field_4148) {
            var1.method_3890({
                field_1709: var5,
                field_4141: var6,
                field_4143: var7,
                temp: var4
            });
        }
    }
    var1.method_3863(field_6600.field_2371.method_3481());
};

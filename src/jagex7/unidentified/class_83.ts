import type { Packet } from '../bytepacking/Packet';
import { class_110 } from './class_110';

// 783 obf: bootstrap.bxi.a
let field_6599: {
    // 783 obf: bootstrap._cln
    field_2998: {
        method_3714: () => number;
        method_3711: (arg0: number) => { field_2586: unknown; field_3775: unknown; field_3787: unknown };
        method_3723: (arg0: unknown, arg1: unknown) => unknown;
        field_3780: number;
        method_3712: (arg0: { field_2586: unknown; field_3775: unknown; field_3787: unknown; temp: boolean }) => void;
        method_3722: (arg0: unknown) => void;
    };
    // 783 obf: bootstrap._ckj
    field_1694: { method_3577: () => unknown };
};

// 783 obf: bootstrap.bxi.b
// 783 obf: bootstrap.bxi
export class class_83 {
    private constructor() {}

    // 783 obf: bootstrap.bxi._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cln
        field_2998: {
            method_3714: () => number;
            method_3711: (arg0: number) => { field_2586: unknown; field_3775: unknown; field_3787: unknown };
            method_3723: (arg0: unknown, arg1: unknown) => unknown;
            field_3780: number;
            method_3712: (arg0: { field_2586: unknown; field_3775: unknown; field_3787: unknown; temp: boolean }) => void;
            method_3722: (arg0: unknown) => void;
        };
        // 783 obf: bootstrap._ckj
        field_1694: { method_3577: () => unknown };
    }): void {
        field_6599 = arg0;
    }
}

// 783 obf: bootstrap.gn._feo._bdr
class_110.field_2085.method_1925 = (arg0, arg1: number): void => {
    const var1 = field_6599.field_2998;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.method_190();
        const var6 = arg0.method_190();
        const var7 = arg0.method_190();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_3714(); var9++) {
            const var10 = var1.method_3711(var9);
            if (var3 && var1.method_3723(var6, var10.field_2586)) {
                var10.field_2586 = var5;
                var10.field_3775 = var6;
                var10.field_3787 = var7;
                var8 = false;
                break;
            } else if (var1.method_3723(var5, var10.field_2586)) {
                var10.field_2586 = var5;
                var10.field_3775 = var6;
                var10.field_3787 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_3714() < var1.field_3780) {
            var1.method_3712({
                field_2586: var5,
                field_3775: var6,
                field_3787: var7,
                temp: var4
            });
        }
    }
    var1.method_3722(field_6599.field_1694.method_3577());
};

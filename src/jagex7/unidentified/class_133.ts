import type { Packet } from '../bytepacking/Packet';
import { class_50 } from './class_50';

// 780 obf: bootstrap.kr.a
let field_6129: {
    // 780 obf: bootstrap._cmc
    field_3137: {
        method_3424: () => number;
        method_3421: (arg0: number) => { field_3144: unknown; field_3746: unknown; field_3780: unknown };
        method_3432: (arg0: unknown, arg1: unknown) => unknown;
        field_3751: number;
        method_3422: (arg0: { field_3144: unknown; field_3746: unknown; field_3780: unknown; temp: boolean }) => void;
        method_3431: (arg0: unknown) => void;
    };
    // 780 obf: bootstrap._cku
    field_3094: { method_2726: () => unknown };
};

// 780 obf: bootstrap.kr.b
// 780 obf: bootstrap.kr
export class class_133 {
    private constructor() {}

    // 780 obf: bootstrap.kr._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cmc
        field_3137: {
            method_3424: () => number;
            method_3421: (arg0: number) => { field_3144: unknown; field_3746: unknown; field_3780: unknown };
            method_3432: (arg0: unknown, arg1: unknown) => unknown;
            field_3751: number;
            method_3422: (arg0: { field_3144: unknown; field_3746: unknown; field_3780: unknown; temp: boolean }) => void;
            method_3431: (arg0: unknown) => void;
        };
        // 780 obf: bootstrap._cku
        field_3094: { method_2726: () => unknown };
    }): void {
        field_6129 = arg0;
    }
}

// 780 obf: bootstrap.blh._fej._beb
class_50.field_1553.method_1526 = (arg0, arg1: number): void => {
    const var1 = field_6129.field_3137;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.method_315();
        const var6 = arg0.method_315();
        const var7 = arg0.method_315();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_3424(); var9++) {
            const var10 = var1.method_3421(var9);
            if (var3 && var1.method_3432(var6, var10.field_3144)) {
                var10.field_3144 = var5;
                var10.field_3746 = var6;
                var10.field_3780 = var7;
                var8 = false;
                break;
            } else if (var1.method_3432(var5, var10.field_3144)) {
                var10.field_3144 = var5;
                var10.field_3746 = var6;
                var10.field_3780 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_3424() < var1.field_3751) {
            var1.method_3422({
                field_3144: var5,
                field_3746: var6,
                field_3780: var7,
                temp: var4
            });
        }
    }
    var1.method_3431(field_6129.field_3094.method_2726());
};

import type { Client } from '../../Client';
// 783 obf: bootstrap.bxw
export interface class_84 {
    // 783 obf: bootstrap.bxw._rg
    method_2707: () => boolean;

    // 783 obf: bootstrap.bxw._ri
    method_2708: (arg0: boolean) => void;

    // 783 obf: bootstrap.bxw._rj
    method_2709: () => number;

    // 783 obf: bootstrap.bxw._rk
    method_2710: (arg0: number) => void;

    // 783 obf: bootstrap.bxw._rn
    method_2650: () => boolean;

    // 783 obf: bootstrap.bxw._ro
    method_2711: (arg0: boolean) => void;

    // 783 obf: bootstrap.bxw._rq
    method_698: () => void;
}

// 783 obf: bootstrap.bxw
export const class_84 = (arg0: {
    // 783 obf: bootstrap._hk
    field_2814: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_2814 !== undefined) {
        var1 = arg0.field_2814;
    } else {
        throw new Error('915 ');
    }
    const var5: class_84 = {
        // 783 obf: bootstrap.bxw._rg
        method_2707(): boolean {
            return var2;
        },

        // 783 obf: bootstrap.bxw._ri
        method_2708(arg0: boolean): void {
            var2 = arg0;
        },

        // 783 obf: bootstrap.bxw._rj
        method_2709(): number {
            return var3;
        },

        // 783 obf: bootstrap.bxw._rk
        method_2710(arg0: number): void {
            var3 = arg0;
            var1.field_1694.method_2706();
        },

        // 783 obf: bootstrap.bxw._rn
        method_2650(): boolean {
            return var4;
        },

        // 783 obf: bootstrap.bxw._ro
        method_2711(arg0: boolean): void {
            var4 = arg0;
            var1.field_2052.method_1893(var4);
        },

        // 783 obf: bootstrap.bxw._rq
        method_698(): void {
            if (var3 > 1) {
                var3--;
                var1.field_1694.method_2706();
            }
        }
    };
    return var5;
};

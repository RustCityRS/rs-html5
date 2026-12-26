import type { Client } from '../../Client';
// 822 obf: bootstrap.cj
export interface class_94 {
    // 822 obf: bootstrap.cj._ri
    method_2662: () => boolean;

    // 822 obf: bootstrap.cj._rj
    method_2663: (arg0: boolean) => void;

    // 822 obf: bootstrap.cj._rk
    method_2664: () => number;

    // 822 obf: bootstrap.cj._rn
    method_2665: (arg0: number) => void;

    // 822 obf: bootstrap.cj._ro
    method_2315: () => boolean;

    // 822 obf: bootstrap.cj._rr
    method_2666: (arg0: boolean) => void;

    // 822 obf: bootstrap.cj._rt
    method_196: () => void;
}

// 822 obf: bootstrap.cj
export const class_94 = (arg0: {
    // 822 obf: bootstrap._hn
    field_1611: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_1611 !== undefined) {
        var1 = arg0.field_1611;
    } else {
        throw new Error('748 ');
    }
    const var5: class_94 = {
        // 822 obf: bootstrap.cj._ri
        method_2662(): boolean {
            return var2;
        },

        // 822 obf: bootstrap.cj._rj
        method_2663(arg0: boolean): void {
            var2 = arg0;
        },

        // 822 obf: bootstrap.cj._rk
        method_2664(): number {
            return var3;
        },

        // 822 obf: bootstrap.cj._rn
        method_2665(arg0: number): void {
            var3 = arg0;
            var1.field_3103.method_2661();
        },

        // 822 obf: bootstrap.cj._ro
        method_2315(): boolean {
            return var4;
        },

        // 822 obf: bootstrap.cj._rr
        method_2666(arg0: boolean): void {
            var4 = arg0;
            var1.field_1488.method_2455(var4);
        },

        // 822 obf: bootstrap.cj._rt
        method_196(): void {
            if (var3 > 1) {
                var3--;
                var1.field_3103.method_2661();
            }
        }
    };
    return var5;
};

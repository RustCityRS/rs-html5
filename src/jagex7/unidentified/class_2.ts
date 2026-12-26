import type { Client } from '../../Client';
// 780 obf: bootstrap.bab
export interface class_2 {
    // 780 obf: bootstrap.bab._rf
    method_3170: () => boolean;

    // 780 obf: bootstrap.bab._rg
    method_3313: (arg0: boolean) => void;

    // 780 obf: bootstrap.bab._rh
    method_3314: () => number;

    // 780 obf: bootstrap.bab._ri
    method_3315: (arg0: number) => void;

    // 780 obf: bootstrap.bab._rk
    method_3316: () => boolean;

    // 780 obf: bootstrap.bab._rm
    method_3317: (arg0: boolean) => void;

    // 780 obf: bootstrap.bab._rn
    method_567: () => void;
}

// 780 obf: bootstrap.bab
export const class_2 = (arg0: {
    // 780 obf: bootstrap._hd
    field_1457: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_1457 !== undefined) {
        var1 = arg0.field_1457;
    } else {
        throw new Error('639 ');
    }
    const var5: class_2 = {
        // 780 obf: bootstrap.bab._rf
        method_3170(): boolean {
            return var2;
        },

        // 780 obf: bootstrap.bab._rg
        method_3313(arg0: boolean): void {
            var2 = arg0;
        },

        // 780 obf: bootstrap.bab._rh
        method_3314(): number {
            return var3;
        },

        // 780 obf: bootstrap.bab._ri
        method_3315(arg0: number): void {
            var3 = arg0;
            var1.field_3094.method_2734();
        },

        // 780 obf: bootstrap.bab._rk
        method_3316(): boolean {
            return var4;
        },

        // 780 obf: bootstrap.bab._rm
        method_3317(arg0: boolean): void {
            var4 = arg0;
            var1.field_1427.method_1982(var4);
        },

        // 780 obf: bootstrap.bab._rn
        method_567(): void {
            if (var3 > 1) {
                var3--;
                var1.field_3094.method_2734();
            }
        }
    };
    return var5;
};

import type { Client } from '../../Client';
// 854 obf: bootstrap.blo
export interface class_34 {
    // 854 obf: bootstrap.blo._rq
    method_2337: () => boolean;

    // 854 obf: bootstrap.blo._rt
    method_3930: (arg0: boolean) => void;

    // 854 obf: bootstrap.blo._ru
    method_3625: () => number;

    // 854 obf: bootstrap.blo._rv
    method_3460: (arg0: number) => void;

    // 854 obf: bootstrap.blo._rx
    method_2953: () => boolean;

    // 854 obf: bootstrap.blo._ry
    method_3931: (arg0: boolean) => void;

    // 854 obf: bootstrap.blo._rz
    method_291: () => void;
}

// 854 obf: bootstrap.blo
export const class_34 = (arg0: {
    // 854 obf: bootstrap._hq
    field_2833: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_2833 !== undefined) {
        var1 = arg0.field_2833;
    } else {
        throw new Error('1005 ');
    }
    const var5: class_34 = {
        // 854 obf: bootstrap.blo._rq
        method_2337(): boolean {
            return var2;
        },

        // 854 obf: bootstrap.blo._rt
        method_3930(arg0: boolean): void {
            var2 = arg0;
        },

        // 854 obf: bootstrap.blo._ru
        method_3625(): number {
            return var3;
        },

        // 854 obf: bootstrap.blo._rv
        method_3460(arg0: number): void {
            var3 = arg0;
            var1.field_3351.method_3352();
        },

        // 854 obf: bootstrap.blo._rx
        method_2953(): boolean {
            return var4;
        },

        // 854 obf: bootstrap.blo._ry
        method_3931(arg0: boolean): void {
            var4 = arg0;
            var1.field_1662.method_2070(var4);
        },

        // 854 obf: bootstrap.blo._rz
        method_291(): void {
            if (var3 > 1) {
                var3--;
                var1.field_3351.method_3352();
            }
        }
    };
    return var5;
};

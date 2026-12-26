import type { Client } from '../../Client';
// 789 obf: bootstrap.btv
export interface class_96 {
    // 789 obf: bootstrap.btv._rd
    method_2199: () => boolean;

    // 789 obf: bootstrap.btv._rf
    method_2200: (arg0: boolean) => void;

    // 789 obf: bootstrap.btv._rg
    method_2201: () => number;

    // 789 obf: bootstrap.btv._ri
    method_2202: (arg0: number) => void;

    // 789 obf: bootstrap.btv._rj
    method_2203: () => boolean;

    // 789 obf: bootstrap.btv._rk
    method_2204: (arg0: boolean) => void;

    // 789 obf: bootstrap.btv._rm
    method_142: () => void;
}

// 789 obf: bootstrap.btv
export const class_96 = (arg0: {
    // 789 obf: bootstrap._hk
    field_1481: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_1481 !== undefined) {
        var1 = arg0.field_1481;
    } else {
        throw new Error('453 ');
    }
    const var5: class_96 = {
        // 789 obf: bootstrap.btv._rd
        method_2199(): boolean {
            return var2;
        },

        // 789 obf: bootstrap.btv._rf
        method_2200(arg0: boolean): void {
            var2 = arg0;
        },

        // 789 obf: bootstrap.btv._rg
        method_2201(): number {
            return var3;
        },

        // 789 obf: bootstrap.btv._ri
        method_2202(arg0: number): void {
            var3 = arg0;
            var1.field_2371.method_2197();
        },

        // 789 obf: bootstrap.btv._rj
        method_2203(): boolean {
            return var4;
        },

        // 789 obf: bootstrap.btv._rk
        method_2204(arg0: boolean): void {
            var4 = arg0;
            var1.field_1523.method_2198(var4);
        },

        // 789 obf: bootstrap.btv._rm
        method_142(): void {
            if (var3 > 1) {
                var3--;
                var1.field_2371.method_2197();
            }
        }
    };
    return var5;
};

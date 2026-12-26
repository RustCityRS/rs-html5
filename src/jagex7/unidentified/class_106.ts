import type { Client } from '../../Client';
// 831 obf: bootstrap.no
export interface class_106 {
    // 831 obf: bootstrap.no._rw
    method_3804: () => boolean;

    // 831 obf: bootstrap.no._rx
    method_3805: (arg0: boolean) => void;

    // 831 obf: bootstrap.no._rz
    method_3806: () => number;

    // 831 obf: bootstrap.no._sb
    method_3807: (arg0: number) => void;

    // 831 obf: bootstrap.no._sd
    method_2712: () => boolean;

    // 831 obf: bootstrap.no._sf
    method_3808: (arg0: boolean) => void;

    // 831 obf: bootstrap.no._sg
    method_434: () => void;
}

// 831 obf: bootstrap.no
export const class_106 = (arg0: {
    // 831 obf: bootstrap._hn
    field_2118: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_2118 !== undefined) {
        var1 = arg0.field_2118;
    } else {
        throw new Error('10 ');
    }
    const var5: class_106 = {
        // 831 obf: bootstrap.no._rw
        method_3804(): boolean {
            return var2;
        },

        // 831 obf: bootstrap.no._rx
        method_3805(arg0: boolean): void {
            var2 = arg0;
        },

        // 831 obf: bootstrap.no._rz
        method_3806(): number {
            return var3;
        },

        // 831 obf: bootstrap.no._sb
        method_3807(arg0: number): void {
            var3 = arg0;
            var1.field_2485.method_3570();
        },

        // 831 obf: bootstrap.no._sd
        method_2712(): boolean {
            return var4;
        },

        // 831 obf: bootstrap.no._sf
        method_3808(arg0: boolean): void {
            var4 = arg0;
            var1.field_1946.method_2670(var4);
        },

        // 831 obf: bootstrap.no._sg
        method_434(): void {
            if (var3 > 1) {
                var3--;
                var1.field_2485.method_3570();
            }
        }
    };
    return var5;
};

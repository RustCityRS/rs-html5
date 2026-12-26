import type { Client } from '../../Client';
// 855 obf: bootstrap.de
export interface class_71 {
    // 855 obf: bootstrap.de._rk
    method_2484: () => boolean;

    // 855 obf: bootstrap.de._rm
    method_3867: (arg0: boolean) => void;

    // 855 obf: bootstrap.de._rn
    method_2482: () => number;

    // 855 obf: bootstrap.de._ro
    method_3630: (arg0: number) => void;

    // 855 obf: bootstrap.de._rq
    method_2483: () => boolean;

    // 855 obf: bootstrap.de._ru
    method_3868: (arg0: boolean) => void;

    // 855 obf: bootstrap.de._rw
    method_124: () => void;
}

// 855 obf: bootstrap.de
export const class_71 = (arg0: {
    // 855 obf: bootstrap._hn
    field_3189: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_3189 !== undefined) {
        var1 = arg0.field_3189;
    } else {
        throw new Error('796 ');
    }
    const var5: class_71 = {
        // 855 obf: bootstrap.de._rk
        method_2484(): boolean {
            return var2;
        },

        // 855 obf: bootstrap.de._rm
        method_3867(arg0: boolean): void {
            var2 = arg0;
        },

        // 855 obf: bootstrap.de._rn
        method_2482(): number {
            return var3;
        },

        // 855 obf: bootstrap.de._ro
        method_3630(arg0: number): void {
            var3 = arg0;
            var1.field_2489.method_3283();
        },

        // 855 obf: bootstrap.de._rq
        method_2483(): boolean {
            return var4;
        },

        // 855 obf: bootstrap.de._ru
        method_3868(arg0: boolean): void {
            var4 = arg0;
            var1.field_1634.method_2004(var4);
        },

        // 855 obf: bootstrap.de._rw
        method_124(): void {
            if (var3 > 1) {
                var3--;
                var1.field_2489.method_3283();
            }
        }
    };
    return var5;
};

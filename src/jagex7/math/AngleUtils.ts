// 831 obf: bootstrap.bev._xdx
const field_2153 = 16384;

// 831 obf: bootstrap.bev._xdz
const field_2154 = 3;

// 831 obf: bootstrap.bev.a
// 831 obf: bootstrap.bev
export class AngleUtils_ {
    private constructor() {}

    // 831 obf: bootstrap.bev._xdv
    static readonly field_2152: number = 14;

    // 831 obf: bootstrap.bev._xdx
    static readonly field_2153: number = field_2153;

    // 831 obf: bootstrap.bev._xdz
    static readonly field_2154: number = field_2154;

    // 831 obf: bootstrap.bev._xeb
    static readonly field_2155: number = field_2153 >> field_2154;

    // 831 obf: bootstrap.bev._xec
    static method_1628(arg0: number, arg1: number): number {
        if (arg0 === 0 && arg1 === 0) {
            return 0;
        }
        let var1 = Math.atan2(arg0, arg1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 831 obf: bootstrap.bev._xee
    static method_1629(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

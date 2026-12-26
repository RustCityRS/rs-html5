// 858 obf: bootstrap.bky._xhi
const field_1319 = 16384;

// 858 obf: bootstrap.bky._xhj
const field_1320 = 3;

// 858 obf: bootstrap.bky.a
// 858 obf: bootstrap.bky
export class AngleUtils_ {
    private constructor() {}

    // 858 obf: bootstrap.bky._xhg
    static readonly field_1318: number = 14;

    // 858 obf: bootstrap.bky._xhi
    static readonly field_1319: number = field_1319;

    // 858 obf: bootstrap.bky._xhj
    static readonly field_1320: number = field_1320;

    // 858 obf: bootstrap.bky._xhk
    static readonly field_1321: number = field_1319 >> field_1320;

    // 858 obf: bootstrap.bky._xhl
    static method_1308(arg0: number, arg1: number): number {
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

    // 858 obf: bootstrap.bky._xhn
    static method_1309(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

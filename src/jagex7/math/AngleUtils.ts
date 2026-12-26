// 780 obf: bootstrap.hh._vnx
const field_1454 = 16384;

// 780 obf: bootstrap.hh._kip
const field_1455 = 3;

// 780 obf: bootstrap.hh.a
// 780 obf: bootstrap.hh
export class AngleUtils_ {
    private constructor() {}

    // 780 obf: bootstrap.hh._vnv
    static readonly field_1453: number = 14;

    // 780 obf: bootstrap.hh._vnx
    static readonly field_1454: number = field_1454;

    // 780 obf: bootstrap.hh._kip
    static readonly field_1455: number = field_1455;

    // 780 obf: bootstrap.hh._vnz
    static readonly field_1456: number = field_1454 >> field_1455;

    // 780 obf: bootstrap.hh._voa
    static method_1478(arg0: number, arg1: number): number {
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

    // 780 obf: bootstrap.hh._voc
    static method_1479(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

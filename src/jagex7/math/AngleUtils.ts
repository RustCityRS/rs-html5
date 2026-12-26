// 854 obf: bootstrap.buu._xia
const field_1842 = 16384;

// 854 obf: bootstrap.buu._xic
const field_1843 = 3;

// 854 obf: bootstrap.buu.a
// 854 obf: bootstrap.buu
export class AngleUtils_ {
    private constructor() {}

    // 854 obf: bootstrap.buu._xhy
    static readonly field_1841: number = 14;

    // 854 obf: bootstrap.buu._xia
    static readonly field_1842: number = field_1842;

    // 854 obf: bootstrap.buu._xic
    static readonly field_1843: number = field_1843;

    // 854 obf: bootstrap.buu._xid
    static readonly field_1844: number = field_1842 >> field_1843;

    // 854 obf: bootstrap.buu._xif
    static method_1846(arg0: number, arg1: number): number {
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

    // 854 obf: bootstrap.buu._xih
    static method_1847(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

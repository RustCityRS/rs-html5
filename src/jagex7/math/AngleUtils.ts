// 855 obf: bootstrap.wu._xia
const field_585 = 16384;

// 855 obf: bootstrap.wu._xib
const field_586 = 3;

// 855 obf: bootstrap.wu.a
// 855 obf: bootstrap.wu
export class AngleUtils_ {
    private constructor() {}

    // 855 obf: bootstrap.wu._xhy
    static readonly field_584: number = 14;

    // 855 obf: bootstrap.wu._xia
    static readonly field_585: number = field_585;

    // 855 obf: bootstrap.wu._xib
    static readonly field_586: number = field_586;

    // 855 obf: bootstrap.wu._xid
    static readonly field_587: number = field_585 >> field_586;

    // 855 obf: bootstrap.wu._xie
    static method_309(arg0: number, arg1: number): number {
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

    // 855 obf: bootstrap.wu._xig
    static method_310(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

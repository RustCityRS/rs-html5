// 822 obf: bootstrap.jc._wtf
const field_1562 = 16384;

// 822 obf: bootstrap.jc._wtg
const field_1563 = 3;

// 822 obf: bootstrap.jc.a
// 822 obf: bootstrap.jc
export class AngleUtils_ {
    private constructor() {}

    // 822 obf: bootstrap.jc._wtd
    static readonly field_1561: number = 14;

    // 822 obf: bootstrap.jc._wtf
    static readonly field_1562: number = field_1562;

    // 822 obf: bootstrap.jc._wtg
    static readonly field_1563: number = field_1563;

    // 822 obf: bootstrap.jc._wti
    static readonly field_1564: number = field_1562 >> field_1563;

    // 822 obf: bootstrap.jc._wtk
    static method_1592(arg0: number, arg1: number): number {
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

    // 822 obf: bootstrap.jc._wtl
    static method_1593(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

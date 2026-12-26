// 789 obf: bootstrap.bbz._wcq
const field_1587 = 16384;

// 789 obf: bootstrap.bbz._kme
const field_1588 = 3;

// 789 obf: bootstrap.bbz.a
// 789 obf: bootstrap.bbz
export class AngleUtils_ {
    private constructor() {}

    // 789 obf: bootstrap.bbz._wcp
    static readonly field_1586: number = 14;

    // 789 obf: bootstrap.bbz._wcq
    static readonly field_1587: number = field_1587;

    // 789 obf: bootstrap.bbz._kme
    static readonly field_1588: number = field_1588;

    // 789 obf: bootstrap.bbz._wcr
    static readonly field_1589: number = field_1587 >> field_1588;

    // 789 obf: bootstrap.bbz._wcs
    static method_1575(arg0: number, arg1: number): number {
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

    // 789 obf: bootstrap.bbz._wcu
    static method_1576(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

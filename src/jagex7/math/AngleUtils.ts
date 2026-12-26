// 783 obf: bootstrap.btm._vpe
const field_1420 = 16384;

// 783 obf: bootstrap.btm._kid
const field_1421 = 3;

// 783 obf: bootstrap.btm.a
// 783 obf: bootstrap.btm
export class AngleUtils_ {
    private constructor() {}

    // 783 obf: bootstrap.btm._vpc
    static readonly field_1419: number = 14;

    // 783 obf: bootstrap.btm._vpe
    static readonly field_1420: number = field_1420;

    // 783 obf: bootstrap.btm._kid
    static readonly field_1421: number = field_1421;

    // 783 obf: bootstrap.btm._vpg
    static readonly field_1422: number = field_1420 >> field_1421;

    // 783 obf: bootstrap.btm._vph
    static method_1324(arg0: number, arg1: number): number {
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

    // 783 obf: bootstrap.btm._vpi
    static method_1325(arg0: number): number {
        while (arg0 > Math.PI) {
            arg0 -= 2 * Math.PI;
        }
        while (arg0 <= -Math.PI) {
            arg0 += 2 * Math.PI;
        }
        return arg0;
    }
}

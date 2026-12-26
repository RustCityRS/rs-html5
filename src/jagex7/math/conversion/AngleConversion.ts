import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 789 obf: bootstrap.bqd.b
// 789 obf: bootstrap.bqd
export class AngleConversion {
    private constructor() {}

    // 789 obf: bootstrap.bqd._nml
    static method_1577(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_1591;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_1591;
        }
        if (arg0 <= AngleConstants.field_1590) {
            return (arg0 * Math.PI) / AngleConstants.field_1590;
        } else {
            return ((arg0 - AngleConstants.field_1591) * Math.PI) / AngleConstants.field_1590;
        }
    }

    // 789 obf: bootstrap.bqd.d
    // 789 obf: bootstrap.bqd._nmn
    static method_1578(arg0: number): number {
        return AngleConversion.#method_4532(arg0 << AngleConstants.field_1592);
    }

    // 789 obf: bootstrap.bqd._nmp
    static method_1579(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_1591) / (2 * Math.PI));
    }

    // 789 obf: bootstrap.bqd._nmr
    static method_1580(arg0: number): number {
        return AngleConversion.#method_4534(arg0) >> AngleConstants.field_1592;
    }

    // 789 obf: bootstrap.bqd._nmt
    static method_1581(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_1576(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 789 obf: bootstrap.bqd.a
    static readonly #method_4532 = AngleConversion.method_1577;

    // 789 obf: bootstrap.bqd.c
    static readonly #method_4534 = AngleConversion.method_1579;
}

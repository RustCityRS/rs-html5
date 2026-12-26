import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 783 obf: bootstrap.zs.c
// 783 obf: bootstrap.zs
export class AngleConversion {
    private constructor() {}

    // 783 obf: bootstrap.zs._nep
    static method_1326(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_1417;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_1417;
        }
        if (arg0 <= AngleConstants.field_1416) {
            return (arg0 * Math.PI) / AngleConstants.field_1416;
        } else {
            return ((arg0 - AngleConstants.field_1417) * Math.PI) / AngleConstants.field_1416;
        }
    }

    // 783 obf: bootstrap.zs.a
    // 783 obf: bootstrap.zs._neq
    static method_1327(arg0: number): number {
        return AngleConversion.#method_4298(arg0 << AngleConstants.field_1418);
    }

    // 783 obf: bootstrap.zs._nes
    static method_1328(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_1417) / (2 * Math.PI));
    }

    // 783 obf: bootstrap.zs._net
    static method_1329(arg0: number): number {
        return AngleConversion.#method_4300(arg0) >> AngleConstants.field_1418;
    }

    // 783 obf: bootstrap.zs._nev
    static method_1330(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_1325(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 783 obf: bootstrap.zs.b
    static readonly #method_4298 = AngleConversion.method_1326;

    // 783 obf: bootstrap.zs.d
    static readonly #method_4300 = AngleConversion.method_1328;
}

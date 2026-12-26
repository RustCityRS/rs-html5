import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 780 obf: bootstrap.bwv.c
// 780 obf: bootstrap.bwv
export class AngleConversion {
    private constructor() {}

    // 780 obf: bootstrap.bwv._nfm
    static method_1821(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_2326;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_2326;
        }
        if (arg0 <= AngleConstants.field_2325) {
            return (arg0 * Math.PI) / AngleConstants.field_2325;
        } else {
            return ((arg0 - AngleConstants.field_2326) * Math.PI) / AngleConstants.field_2325;
        }
    }

    // 780 obf: bootstrap.bwv.b
    // 780 obf: bootstrap.bwv._nfo
    static method_1822(arg0: number): number {
        return AngleConversion.#method_4429(arg0 << AngleConstants.field_2327);
    }

    // 780 obf: bootstrap.bwv._nfp
    static method_1823(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_2326) / (2 * Math.PI));
    }

    // 780 obf: bootstrap.bwv._nfr
    static method_1824(arg0: number): number {
        return AngleConversion.#method_4431(arg0) >> AngleConstants.field_2327;
    }

    // 780 obf: bootstrap.bwv._nfs
    static method_1825(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_1479(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 780 obf: bootstrap.bwv.d
    static readonly #method_4429 = AngleConversion.method_1821;

    // 780 obf: bootstrap.bwv.a
    static readonly #method_4431 = AngleConversion.method_1823;
}

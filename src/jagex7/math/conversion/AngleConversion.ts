import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 854 obf: bootstrap.bjk.c
// 854 obf: bootstrap.bjk
export class AngleConversion {
    private constructor() {}

    // 854 obf: bootstrap.bjk._nyz
    static method_1848(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_1839;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_1839;
        }
        if (arg0 <= AngleConstants.field_1838) {
            return (arg0 * Math.PI) / AngleConstants.field_1838;
        } else {
            return ((arg0 - AngleConstants.field_1839) * Math.PI) / AngleConstants.field_1838;
        }
    }

    // 854 obf: bootstrap.bjk.b
    // 854 obf: bootstrap.bjk._nza
    static method_1849(arg0: number): number {
        return AngleConversion.#method_4646(arg0 << AngleConstants.field_1840);
    }

    // 854 obf: bootstrap.bjk._nzc
    static method_1850(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_1839) / (2 * Math.PI));
    }

    // 854 obf: bootstrap.bjk._nzd
    static method_1851(arg0: number): number {
        return AngleConversion.#method_4648(arg0) >> AngleConstants.field_1840;
    }

    // 854 obf: bootstrap.bjk._nze
    static method_1852(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_1847(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 854 obf: bootstrap.bjk.d
    static readonly #method_4646 = AngleConversion.method_1848;

    // 854 obf: bootstrap.bjk.a
    static readonly #method_4648 = AngleConversion.method_1850;
}

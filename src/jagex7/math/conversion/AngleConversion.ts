import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 855 obf: bootstrap.oj.b
// 855 obf: bootstrap.oj
export class AngleConversion {
    private constructor() {}

    // 855 obf: bootstrap.oj._nze
    static method_311(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_589;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_589;
        }
        if (arg0 <= AngleConstants.field_588) {
            return (arg0 * Math.PI) / AngleConstants.field_588;
        } else {
            return ((arg0 - AngleConstants.field_589) * Math.PI) / AngleConstants.field_588;
        }
    }

    // 855 obf: bootstrap.oj.d
    // 855 obf: bootstrap.oj._nzg
    static method_312(arg0: number): number {
        return AngleConversion.#method_4137(arg0 << AngleConstants.field_590);
    }

    // 855 obf: bootstrap.oj._nzh
    static method_313(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_589) / (2 * Math.PI));
    }

    // 855 obf: bootstrap.oj._nzj
    static method_314(arg0: number): number {
        return AngleConversion.#method_4139(arg0) >> AngleConstants.field_590;
    }

    // 855 obf: bootstrap.oj._nzl
    static method_315(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_310(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 855 obf: bootstrap.oj.a
    static readonly #method_4137 = AngleConversion.method_311;

    // 855 obf: bootstrap.oj.c
    static readonly #method_4139 = AngleConversion.method_313;
}

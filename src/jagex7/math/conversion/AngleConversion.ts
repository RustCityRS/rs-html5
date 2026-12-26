import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 822 obf: bootstrap.bwd.b
// 822 obf: bootstrap.bwd
export class AngleConversion {
    private constructor() {}

    // 822 obf: bootstrap.bwd._nug
    static method_1603(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_1589;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_1589;
        }
        if (arg0 <= AngleConstants.field_1588) {
            return (arg0 * Math.PI) / AngleConstants.field_1588;
        } else {
            return ((arg0 - AngleConstants.field_1589) * Math.PI) / AngleConstants.field_1588;
        }
    }

    // 822 obf: bootstrap.bwd.c
    // 822 obf: bootstrap.bwd._nui
    static method_1604(arg0: number): number {
        return AngleConversion.#method_4663(arg0 << AngleConstants.field_1590);
    }

    // 822 obf: bootstrap.bwd._nuk
    static method_1605(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_1589) / (2 * Math.PI));
    }

    // 822 obf: bootstrap.bwd._nuo
    static method_1606(arg0: number): number {
        return AngleConversion.#method_4665(arg0) >> AngleConstants.field_1590;
    }

    // 822 obf: bootstrap.bwd._nup
    static method_1607(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_1593(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 822 obf: bootstrap.bwd.d
    static readonly #method_4663 = AngleConversion.method_1603;

    // 822 obf: bootstrap.bwd.a
    static readonly #method_4665 = AngleConversion.method_1605;
}

import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 831 obf: bootstrap.bbm.d
// 831 obf: bootstrap.bbm
export class AngleConversion {
    private constructor() {}

    // 831 obf: bootstrap.bbm._nzw
    static method_1630(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_2150;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_2150;
        }
        if (arg0 <= AngleConstants.field_2149) {
            return (arg0 * Math.PI) / AngleConstants.field_2149;
        } else {
            return ((arg0 - AngleConstants.field_2150) * Math.PI) / AngleConstants.field_2149;
        }
    }

    // 831 obf: bootstrap.bbm.b
    // 831 obf: bootstrap.bbm._nzx
    static method_1631(arg0: number): number {
        return AngleConversion.#method_4648(arg0 << AngleConstants.field_2151);
    }

    // 831 obf: bootstrap.bbm._nzy
    static method_1632(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_2150) / (2 * Math.PI));
    }

    // 831 obf: bootstrap.bbm._oaa
    static method_1633(arg0: number): number {
        return AngleConversion.#method_4650(arg0) >> AngleConstants.field_2151;
    }

    // 831 obf: bootstrap.bbm._oac
    static method_1634(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_1629(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 831 obf: bootstrap.bbm.c
    static readonly #method_4648 = AngleConversion.method_1630;

    // 831 obf: bootstrap.bbm.a
    static readonly #method_4650 = AngleConversion.method_1632;
}

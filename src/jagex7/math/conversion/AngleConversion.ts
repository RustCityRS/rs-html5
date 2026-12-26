import { AngleUtils_ } from '../AngleUtils';
import { AngleConstants } from './AngleConstants';

// 858 obf: bootstrap.ye.c
// 858 obf: bootstrap.ye
export class AngleConversion {
    private constructor() {}

    // 858 obf: bootstrap.ye._nyx
    static method_1384(arg0: number): number {
        arg0 = arg0 % AngleConstants.field_1407;
        if (arg0 < 0) {
            arg0 += AngleConstants.field_1407;
        }
        if (arg0 <= AngleConstants.field_1406) {
            return (arg0 * Math.PI) / AngleConstants.field_1406;
        } else {
            return ((arg0 - AngleConstants.field_1407) * Math.PI) / AngleConstants.field_1406;
        }
    }

    // 858 obf: bootstrap.ye.d
    // 858 obf: bootstrap.ye._nyz
    static method_1385(arg0: number): number {
        return AngleConversion.#method_3466(arg0 << AngleConstants.field_1408);
    }

    // 858 obf: bootstrap.ye._nzb
    static method_1386(arg0: number): number {
        arg0 = arg0 % (2 * Math.PI);
        if (arg0 < 0) {
            arg0 += 2 * Math.PI;
        }
        return Math.floor((arg0 * AngleConstants.field_1407) / (2 * Math.PI));
    }

    // 858 obf: bootstrap.ye._nzc
    static method_1387(arg0: number): number {
        return AngleConversion.#method_3468(arg0) >> AngleConstants.field_1408;
    }

    // 858 obf: bootstrap.ye._nze
    static method_1388(arg0: number): number {
        let var1 = (arg0 * Math.PI) / 4;
        var1 = AngleUtils_.method_1309(var1);
        if (var1 > 0) {
            var1 -= Math.PI;
        } else {
            var1 += Math.PI;
        }
        return var1;
    }

    // 858 obf: bootstrap.ye.a
    static readonly #method_3466 = AngleConversion.method_1384;

    // 858 obf: bootstrap.ye.b
    static readonly #method_3468 = AngleConversion.method_1386;
}

import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 780 obf: bootstrap.bbs
export class LinkMap {
    // 780 obf: bootstrap.bbs._gyw
    readonly method_2628: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { method_2628: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_7696;

    // 780 obf: bootstrap.bbs.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._kjo
        field_3927: unknown;
        // 780 obf: bootstrap._kjq
        field_3928: number;
        // 780 obf: bootstrap._kjr
        field_3929: number;
        // 780 obf: bootstrap._kjs
        field_3930: number;
        // 780 obf: bootstrap._kju
        field_3931: number;
    }) {
        if (arg0.field_3927 === undefined || arg0.field_3928 === undefined || arg0.field_3929 === undefined || arg0.field_3930 === undefined || arg0.field_3931 === undefined) {
            throw new Error('1028 ');
        }
        this.#field_1 = arg0.field_3927 as { method_2628: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.field_3928;
        this.#field_3 = arg0.field_3929;
        this.#field_4 = arg0.field_3930;
        this.#field_5 = arg0.field_3931;
        this.#method_7696 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.field_948);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.field_948);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.method_2628(arg0, arg1 % MapConstants.field_948, arg2 % MapConstants.field_948);
            }
        };
        this.method_2628 = this.#method_7696;
    }

    // 780 obf: bootstrap.bbs._kjw
    method_1437(arg0: number, arg1: number): boolean {
        const var1 = this.#method_7696(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.field_3090) !== 0;
    }

    // 780 obf: bootstrap.bbs._kjx
    method_1971(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_7696(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.field_3091) !== 0;
    }

    // 780 obf: bootstrap.bbs._kjy
    method_2605(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_7696(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.field_3092) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.field_3090) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

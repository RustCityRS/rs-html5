import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 855 obf: bootstrap.ec
export class LinkMap {
    // 855 obf: bootstrap.ec._hfh
    readonly method_2375: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { method_2375: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_7988;

    // 855 obf: bootstrap.ec.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._kwc
        field_4032: unknown;
        // 855 obf: bootstrap._kwd
        field_4033: number;
        // 855 obf: bootstrap._kwf
        field_4034: number;
        // 855 obf: bootstrap._kwh
        field_4035: number;
        // 855 obf: bootstrap._kwj
        field_4036: number;
    }) {
        if (arg0.field_4032 === undefined || arg0.field_4033 === undefined || arg0.field_4034 === undefined || arg0.field_4035 === undefined || arg0.field_4036 === undefined) {
            throw new Error('1206 ');
        }
        this.#field_1 = arg0.field_4032 as { method_2375: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.field_4033;
        this.#field_3 = arg0.field_4034;
        this.#field_4 = arg0.field_4035;
        this.#field_5 = arg0.field_4036;
        this.#method_7988 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.field_1429);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.field_1429);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.method_2375(arg0, arg1 % MapConstants.field_1429, arg2 % MapConstants.field_1429);
            }
        };
        this.method_2375 = this.#method_7988;
    }

    // 855 obf: bootstrap.ec._kwk
    method_1329(arg0: number, arg1: number): boolean {
        const var1 = this.#method_7988(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1592) !== 0;
    }

    // 855 obf: bootstrap.ec._kwm
    method_1998(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_7988(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1593) !== 0;
    }

    // 855 obf: bootstrap.ec._kwo
    method_3194(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_7988(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.field_1594) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.field_1592) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 854 obf: bootstrap.bpo
export class LinkMap {
    // 854 obf: bootstrap.bpo._hev
    readonly method_1796: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { method_1796: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_7838;

    // 854 obf: bootstrap.bpo.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._kvn
        field_2667: unknown;
        // 854 obf: bootstrap._kvp
        field_2668: number;
        // 854 obf: bootstrap._kvr
        field_2669: number;
        // 854 obf: bootstrap._kvt
        field_2670: number;
        // 854 obf: bootstrap._kvv
        field_2671: number;
    }) {
        if (arg0.field_2667 === undefined || arg0.field_2668 === undefined || arg0.field_2669 === undefined || arg0.field_2670 === undefined || arg0.field_2671 === undefined) {
            throw new Error('1415 ');
        }
        this.#field_1 = arg0.field_2667 as { method_1796: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.field_2668;
        this.#field_3 = arg0.field_2669;
        this.#field_4 = arg0.field_2670;
        this.#field_5 = arg0.field_2671;
        this.#method_7838 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.field_993);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.field_993);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.method_1796(arg0, arg1 % MapConstants.field_993, arg2 % MapConstants.field_993);
            }
        };
        this.method_1796 = this.#method_7838;
    }

    // 854 obf: bootstrap.bpo._kvw
    method_1490(arg0: number, arg1: number): boolean {
        const var1 = this.#method_7838(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1734) !== 0;
    }

    // 854 obf: bootstrap.bpo._kvy
    method_2187(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_7838(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1735) !== 0;
    }

    // 854 obf: bootstrap.bpo._kvz
    method_2188(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_7838(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.field_1736) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.field_1734) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

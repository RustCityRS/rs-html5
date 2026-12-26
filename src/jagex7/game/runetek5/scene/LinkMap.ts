import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 831 obf: bootstrap.bvw
export class LinkMap {
    // 831 obf: bootstrap.bvw._hgw
    readonly method_1707: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { method_1707: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_7938;

    // 831 obf: bootstrap.bvw.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._kxg
        field_3687: unknown;
        // 831 obf: bootstrap._kxh
        field_3688: number;
        // 831 obf: bootstrap._kxi
        field_3689: number;
        // 831 obf: bootstrap._kxk
        field_3690: number;
        // 831 obf: bootstrap._kxl
        field_3691: number;
    }) {
        if (arg0.field_3687 === undefined || arg0.field_3688 === undefined || arg0.field_3689 === undefined || arg0.field_3690 === undefined || arg0.field_3691 === undefined) {
            throw new Error('414 ');
        }
        this.#field_1 = arg0.field_3687 as { method_1707: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.field_3688;
        this.#field_3 = arg0.field_3689;
        this.#field_4 = arg0.field_3690;
        this.#field_5 = arg0.field_3691;
        this.#method_7938 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.field_923);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.field_923);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.method_1707(arg0, arg1 % MapConstants.field_923, arg2 % MapConstants.field_923);
            }
        };
        this.method_1707 = this.#method_7938;
    }

    // 831 obf: bootstrap.bvw._kxm
    method_1680(arg0: number, arg1: number): boolean {
        const var1 = this.#method_7938(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1607) !== 0;
    }

    // 831 obf: bootstrap.bvw._kxo
    method_2474(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_7938(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1608) !== 0;
    }

    // 831 obf: bootstrap.bvw._kxq
    method_2859(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_7938(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.field_1609) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.field_1607) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

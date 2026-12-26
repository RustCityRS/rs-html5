import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 783 obf: bootstrap.bbd
export class LinkMap {
    // 783 obf: bootstrap.bbd._gyl
    readonly method_2198: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { method_2198: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_7681;

    // 783 obf: bootstrap.bbd.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._kjc
        field_3746: unknown;
        // 783 obf: bootstrap._kjd
        field_3747: number;
        // 783 obf: bootstrap._kje
        field_3748: number;
        // 783 obf: bootstrap._kjg
        field_3749: number;
        // 783 obf: bootstrap._kji
        field_3750: number;
    }) {
        if (arg0.field_3746 === undefined || arg0.field_3747 === undefined || arg0.field_3748 === undefined || arg0.field_3749 === undefined || arg0.field_3750 === undefined) {
            throw new Error('1305 ');
        }
        this.#field_1 = arg0.field_3746 as { method_2198: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.field_3747;
        this.#field_3 = arg0.field_3748;
        this.#field_4 = arg0.field_3749;
        this.#field_5 = arg0.field_3750;
        this.#method_7681 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.field_1597);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.field_1597);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.method_2198(arg0, arg1 % MapConstants.field_1597, arg2 % MapConstants.field_1597);
            }
        };
        this.method_2198 = this.#method_7681;
    }

    // 783 obf: bootstrap.bbd._kjj
    method_1670(arg0: number, arg1: number): boolean {
        const var1 = this.#method_7681(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.field_2255) !== 0;
    }

    // 783 obf: bootstrap.bbd._kjl
    method_3632(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_7681(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.field_2256) !== 0;
    }

    // 783 obf: bootstrap.bbd._kjm
    method_3383(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_7681(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.field_2257) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.field_2255) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

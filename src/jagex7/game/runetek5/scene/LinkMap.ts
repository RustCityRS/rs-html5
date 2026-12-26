import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 789 obf: bootstrap.ue
export class LinkMap {
    // 789 obf: bootstrap.ue._hav
    readonly method_1685: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { method_1685: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_7793;

    // 789 obf: bootstrap.ue.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._knd
        field_3860: unknown;
        // 789 obf: bootstrap._kne
        field_3861: number;
        // 789 obf: bootstrap._knf
        field_3862: number;
        // 789 obf: bootstrap._kng
        field_3863: number;
        // 789 obf: bootstrap._knh
        field_3864: number;
    }) {
        if (arg0.field_3860 === undefined || arg0.field_3861 === undefined || arg0.field_3862 === undefined || arg0.field_3863 === undefined || arg0.field_3864 === undefined) {
            throw new Error('843 ');
        }
        this.#field_1 = arg0.field_3860 as { method_1685: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.field_3861;
        this.#field_3 = arg0.field_3862;
        this.#field_4 = arg0.field_3863;
        this.#field_5 = arg0.field_3864;
        this.#method_7793 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.field_112);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.field_112);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.method_1685(arg0, arg1 % MapConstants.field_112, arg2 % MapConstants.field_112);
            }
        };
        this.method_1685 = this.#method_7793;
    }

    // 789 obf: bootstrap.ue._kni
    method_1437(arg0: number, arg1: number): boolean {
        const var1 = this.#method_7793(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1700) !== 0;
    }

    // 789 obf: bootstrap.ue._knk
    method_2738(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_7793(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1701) !== 0;
    }

    // 789 obf: bootstrap.ue._knl
    method_2046(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_7793(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.field_1702) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.field_1700) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

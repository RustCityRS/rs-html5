import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 822 obf: bootstrap.bfk
export class LinkMap {
    // 822 obf: bootstrap.bfk._heq
    readonly method_1710: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { method_1710: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_7951;

    // 822 obf: bootstrap.bfk.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._krb
        field_3928: unknown;
        // 822 obf: bootstrap._krd
        field_3929: number;
        // 822 obf: bootstrap._kre
        field_3930: number;
        // 822 obf: bootstrap._krg
        field_3931: number;
        // 822 obf: bootstrap._kri
        field_3932: number;
    }) {
        if (arg0.field_3928 === undefined || arg0.field_3929 === undefined || arg0.field_3930 === undefined || arg0.field_3931 === undefined || arg0.field_3932 === undefined) {
            throw new Error('1151 ');
        }
        this.#field_1 = arg0.field_3928 as { method_1710: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.field_3929;
        this.#field_3 = arg0.field_3930;
        this.#field_4 = arg0.field_3931;
        this.#field_5 = arg0.field_3932;
        this.#method_7951 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.field_1144);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.field_1144);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.method_1710(arg0, arg1 % MapConstants.field_1144, arg2 % MapConstants.field_1144);
            }
        };
        this.method_1710 = this.#method_7951;
    }

    // 822 obf: bootstrap.bfk._krk
    method_1673(arg0: number, arg1: number): boolean {
        const var1 = this.#method_7951(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1577) !== 0;
    }

    // 822 obf: bootstrap.bfk._krl
    method_3488(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_7951(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.field_1578) !== 0;
    }

    // 822 obf: bootstrap.bfk._krm
    method_2370(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_7951(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.field_1579) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.field_1577) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

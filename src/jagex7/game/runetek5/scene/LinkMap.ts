import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

// 858 obf: bootstrap.lo
export class LinkMap {
    // 858 obf: bootstrap.lo._hei
    readonly getTileLink: (arg0: number, arg1: number, arg2: number) => number;
    readonly #field_1: { getTileLink: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
    readonly #field_2: number;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    readonly #method_6586;

    // 858 obf: bootstrap.lo.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._kvr
        squares: unknown;
        // 858 obf: bootstrap._kvs
        squaresMinX: number;
        // 858 obf: bootstrap._kvt
        squaresMaxX: number;
        // 858 obf: bootstrap._kvu
        squaresMinZ: number;
        // 858 obf: bootstrap._kvw
        squaresMaxZ: number;
    }) {
        if (arg0.squares === undefined || arg0.squaresMinX === undefined || arg0.squaresMaxX === undefined || arg0.squaresMinZ === undefined || arg0.squaresMaxZ === undefined) {
            throw new Error('1279 ');
        }
        this.#field_1 = arg0.squares as { getTileLink: (arg0: number, arg1: number, arg2: number) => number }[][] | null;
        this.#field_2 = arg0.squaresMinX;
        this.#field_3 = arg0.squaresMaxX;
        this.#field_4 = arg0.squaresMinZ;
        this.#field_5 = arg0.squaresMaxZ;
        this.#method_6586 = (arg0: number, arg1: number, arg2: number) => {
            const var1_2 = Math.floor(arg1 / MapConstants.TILES_PER_SQUARE);
            if (var1_2 < this.#field_2 || var1_2 > this.#field_3) {
                return -1;
            }
            const var2_2 = Math.floor(arg2 / MapConstants.TILES_PER_SQUARE);
            if (var2_2 < this.#field_4 || var2_2 > this.#field_5) {
                return -1;
            }
            const var3_2 = this.#field_1![var1_2 - this.#field_2][var2_2 - this.#field_4];
            if (var3_2 === undefined) {
                return -1;
            } else {
                return var3_2.getTileLink(arg0, arg1 % MapConstants.TILES_PER_SQUARE, arg2 % MapConstants.TILES_PER_SQUARE);
            }
        };
        this.getTileLink = this.#method_6586;
    }

    // 858 obf: bootstrap.lo._kvy
    isLinkBelow(arg0: number, arg1: number): boolean {
        const var1 = this.#method_6586(1, arg0, arg1);
        return var1 !== -1 && (var1 & LinkMapConstants.LINK_BELOW) !== 0;
    }

    // 858 obf: bootstrap.lo._kwa
    isRemoveRoofs(arg0: number, arg1: number, arg2: number): boolean {
        const var1 = this.#method_6586(arg0, arg1, arg2);
        return var1 !== -1 && (var1 & LinkMapConstants.REMOVE_ROOFS) !== 0;
    }

    // 858 obf: bootstrap.lo._kwb
    isVisibleFrom(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        const var1 = this.#method_6586(arg1, arg2, arg3);
        if (var1 === -1) {
            return true;
        }
        if ((var1 & LinkMapConstants.VISIBLE_BELOW) !== 0) {
            return arg0 === 0;
        } else if (arg1 > 0 && (var1 & LinkMapConstants.LINK_BELOW) !== 0) {
            return arg1 - 1 === arg0;
        } else {
            return true;
        }
    }
}

import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 783 obf: bootstrap.brv.b
const field_6323 = 1;
// 783 obf: bootstrap.brv.d
const field_6324 = 20;
// 783 obf: bootstrap.brv.e
const field_6325 = 5;
// 783 obf: bootstrap.brv.a
const field_6326 = 4;

// 783 obf: bootstrap.brv.c
// 783 obf: bootstrap.brv
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 783 obf: bootstrap.brv.<init>
    constructor() {
        this.#field_1 = CrossType.field_1522;
    }

    // 783 obf: bootstrap.brv._pll
    method_3766(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 783 obf: bootstrap.brv._io
    mainDraw(arg0: {
        // 783 obf: bootstrap._lhc
        method_769: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: unknown,
            arg10: boolean
        ) => void;
    }): undefined {
        if (this.#field_1 === CrossType.field_1522) {
            return;
        }
        const var1_2 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.method_600 as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_6325 * field_6323));
        if (this.#field_1 === CrossType.field_3912) {
            var2_2 = var2_2 + field_6326;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_970 as { method_783: () => SpriteAtlasManager }).method_783();
        const var5 = (var4_2 as { method_755: (arg0: unknown) => unknown }).method_755(
            (var3_2.field_970 as { method_784: () => unknown }).method_784()
        );
        (
            arg0.method_769 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: number,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown,
                arg9: unknown,
                arg10: boolean
            ) => void) &
                typeof arg0.method_769
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_907: unknown }).field_907,
            (var5 as { field_908: unknown }).field_908,
            (var5 as { field_909: unknown }).field_909,
            (var5 as { field_910: unknown }).field_910,
            var4_2.method_749(),
            false
        );
    }

    // 783 obf: bootstrap.brv._rq
    method_698(): undefined {
        if (this.#field_1 === CrossType.field_1522) {
            return;
        }
        this.#field_4 += field_6323;
        if (this.#field_4 >= field_6324) {
            this.#method_7758();
        }
    }

    #method_7758(): void {
        this.#field_1 = CrossType.field_1522;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

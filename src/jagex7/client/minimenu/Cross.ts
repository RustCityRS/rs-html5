import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 780 obf: bootstrap.bic.b
const field_6286 = 1;
// 780 obf: bootstrap.bic.d
const field_6287 = 20;
// 780 obf: bootstrap.bic.e
const field_6288 = 5;
// 780 obf: bootstrap.bic.a
const field_6289 = 4;

// 780 obf: bootstrap.bic.c
// 780 obf: bootstrap.bic
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 780 obf: bootstrap.bic.<init>
    constructor() {
        this.#field_1 = CrossType.field_543;
    }

    // 780 obf: bootstrap.bic._pll
    method_3582(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 780 obf: bootstrap.bic._ij
    mainDraw(arg0: {
        // 780 obf: bootstrap._lhm
        method_226: (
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
        if (this.#field_1 === CrossType.field_543) {
            return;
        }
        const var1_2 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.method_26 as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_6288 * field_6286));
        if (this.#field_1 === CrossType.field_3840) {
            var2_2 = var2_2 + field_6289;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_465 as { method_240: () => SpriteAtlasManager }).method_240();
        const var5 = (var4_2 as { method_241: (arg0: unknown) => unknown }).method_241(
            (var3_2.field_465 as { method_243: () => unknown }).method_243()
        );
        (
            arg0.method_226 as ((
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
                typeof arg0.method_226
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_461: unknown }).field_461,
            (var5 as { field_462: unknown }).field_462,
            (var5 as { field_463: unknown }).field_463,
            (var5 as { field_464: unknown }).field_464,
            var4_2.method_242(),
            false
        );
    }

    // 780 obf: bootstrap.bic._rn
    method_567(): undefined {
        if (this.#field_1 === CrossType.field_543) {
            return;
        }
        this.#field_4 += field_6286;
        if (this.#field_4 >= field_6287) {
            this.#method_7674();
        }
    }

    #method_7674(): void {
        this.#field_1 = CrossType.field_543;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

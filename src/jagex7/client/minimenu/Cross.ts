import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 854 obf: bootstrap.bdy.a
const field_6864 = 1;
// 854 obf: bootstrap.bdy.d
const field_6865 = 20;
// 854 obf: bootstrap.bdy.e
const field_6866 = 5;
// 854 obf: bootstrap.bdy.c
const field_6867 = 4;

// 854 obf: bootstrap.bdy.b
// 854 obf: bootstrap.bdy
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 854 obf: bootstrap.bdy.<init>
    constructor() {
        this.#field_1 = CrossType.field_648;
    }

    // 854 obf: bootstrap.bdy._qlm
    method_3994(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 854 obf: bootstrap.bdy._jg
    mainDraw(arg0: {
        // 854 obf: bootstrap._lvk
        method_1248: (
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
        if (this.#field_1 === CrossType.field_648) {
            return;
        }
        const var1_2 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.method_26 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_6866 * field_6864));
        if (this.#field_1 === CrossType.field_3624) {
            var2_2 = var2_2 + field_6867;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_1378 as { method_586: () => SpriteAtlasManager }).method_586();
        const var5 = (var4_2 as { method_564: (arg0: unknown) => unknown }).method_564(
            (var3_2.field_1378 as { method_571: () => unknown }).method_571()
        );
        (
            arg0.method_1248 as ((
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
                typeof arg0.method_1248
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_570: unknown }).field_570,
            (var5 as { field_571: unknown }).field_571,
            (var5 as { field_572: unknown }).field_572,
            (var5 as { field_573: unknown }).field_573,
            var4_2.method_558(),
            false
        );
    }

    // 854 obf: bootstrap.bdy._rz
    method_291(): undefined {
        if (this.#field_1 === CrossType.field_648) {
            return;
        }
        this.#field_4 += field_6864;
        if (this.#field_4 >= field_6865) {
            this.#method_8029();
        }
    }

    #method_8029(): void {
        this.#field_1 = CrossType.field_648;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 855 obf: bootstrap.yo.a
const field_5182 = 1;
// 855 obf: bootstrap.yo.d
const field_5183 = 20;
// 855 obf: bootstrap.yo.e
const field_5184 = 5;
// 855 obf: bootstrap.yo.b
const field_5185 = 4;

// 855 obf: bootstrap.yo.c
// 855 obf: bootstrap.yo
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 855 obf: bootstrap.yo.<init>
    constructor() {
        this.#field_1 = CrossType.field_326;
    }

    // 855 obf: bootstrap.yo._qlo
    method_1171(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 855 obf: bootstrap.yo._iu
    mainDraw(arg0: {
        // 855 obf: bootstrap._lve
        method_473: (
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
        if (this.#field_1 === CrossType.field_326) {
            return;
        }
        const var1_2 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.method_328 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_5184 * field_5182));
        if (this.#field_1 === CrossType.field_1587) {
            var2_2 = var2_2 + field_5185;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_1323 as { method_491: () => SpriteAtlasManager }).method_491();
        const var5 = (var4_2 as { method_120: (arg0: unknown) => unknown }).method_120(
            (var3_2.field_1323 as { method_204: () => unknown }).method_204()
        );
        (
            arg0.method_473 as ((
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
                typeof arg0.method_473
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_144: unknown }).field_144,
            (var5 as { field_146: unknown }).field_146,
            (var5 as { field_145: unknown }).field_145,
            (var5 as { field_147: unknown }).field_147,
            var4_2.method_114(),
            false
        );
    }

    // 855 obf: bootstrap.yo._rw
    method_124(): undefined {
        if (this.#field_1 === CrossType.field_326) {
            return;
        }
        this.#field_4 += field_5182;
        if (this.#field_4 >= field_5183) {
            this.#method_7638();
        }
    }

    #method_7638(): void {
        this.#field_1 = CrossType.field_326;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

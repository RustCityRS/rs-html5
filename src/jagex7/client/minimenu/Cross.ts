import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 858 obf: bootstrap.bis.a
const field_4233 = 1;
// 858 obf: bootstrap.bis.d
const field_4234 = 20;
// 858 obf: bootstrap.bis.e
const field_4235 = 5;
// 858 obf: bootstrap.bis.b
const field_4236 = 4;

// 858 obf: bootstrap.bis.c
// 858 obf: bootstrap.bis
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 858 obf: bootstrap.bis.<init>
    constructor() {
        this.#field_1 = CrossType.NONE;
    }

    // 858 obf: bootstrap.bis._qkn
    method_2153(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 858 obf: bootstrap.bis._il
    mainDraw(arg0: {
        // 858 obf: bootstrap._luw
        method_880: (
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
        if (this.#field_1 === CrossType.NONE) {
            return;
        }
        const var1_2 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.cross as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_4235 * field_4233));
        if (this.#field_1 === CrossType.field_1863) {
            var2_2 = var2_2 + field_4236;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_923 as { method_409: () => SpriteAtlasManager }).method_409();
        const var5 = (var4_2 as { method_321: (arg0: unknown) => unknown }).method_321(
            (var3_2.field_923 as { method_394: () => unknown }).method_394()
        );
        (
            arg0.method_880 as ((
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
                typeof arg0.method_880
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_314: unknown }).field_314,
            (var5 as { field_315: unknown }).field_315,
            (var5 as { field_316: unknown }).field_316,
            (var5 as { field_317: unknown }).field_317,
            var4_2.method_315(),
            false
        );
    }

    // 858 obf: bootstrap.bis._rv
    mainLogic(): undefined {
        if (this.#field_1 === CrossType.NONE) {
            return;
        }
        this.#field_4 += field_4233;
        if (this.#field_4 >= field_4234) {
            this.#method_6636();
        }
    }

    #method_6636(): void {
        this.#field_1 = CrossType.NONE;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

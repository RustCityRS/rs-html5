import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 789 obf: bootstrap.bfq.a
const field_6246 = 1;
// 789 obf: bootstrap.bfq.d
const field_6247 = 20;
// 789 obf: bootstrap.bfq.e
const field_6248 = 5;
// 789 obf: bootstrap.bfq.b
const field_6249 = 4;

// 789 obf: bootstrap.bfq.c
// 789 obf: bootstrap.bfq
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 789 obf: bootstrap.bfq.<init>
    constructor() {
        this.#field_1 = CrossType.field_1405;
    }

    // 789 obf: bootstrap.bfq._ptm
    method_3579(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 789 obf: bootstrap.bfq._it
    mainDraw(arg0: {
        // 789 obf: bootstrap._lln
        method_810: (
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
        if (this.#field_1 === CrossType.field_1405) {
            return;
        }
        const var1_2 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.method_373 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_6248 * field_6246));
        if (this.#field_1 === CrossType.field_3756) {
            var2_2 = var2_2 + field_6249;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_855 as { method_824: () => SpriteAtlasManager }).method_824();
        const var5 = (var4_2 as { method_237: (arg0: unknown) => unknown }).method_237(
            (var3_2.field_855 as { method_249: () => unknown }).method_249()
        );
        (
            arg0.method_810 as ((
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
                typeof arg0.method_810
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_319: unknown }).field_319,
            (var5 as { field_321: unknown }).field_321,
            (var5 as { field_320: unknown }).field_320,
            (var5 as { field_322: unknown }).field_322,
            var4_2.method_195(),
            false
        );
    }

    // 789 obf: bootstrap.bfq._rm
    method_142(): undefined {
        if (this.#field_1 === CrossType.field_1405) {
            return;
        }
        this.#field_4 += field_6246;
        if (this.#field_4 >= field_6247) {
            this.#method_7786();
        }
    }

    #method_7786(): void {
        this.#field_1 = CrossType.field_1405;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

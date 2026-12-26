import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 822 obf: bootstrap.cbs.b
const field_6417 = 1;
// 822 obf: bootstrap.cbs.d
const field_6418 = 20;
// 822 obf: bootstrap.cbs.e
const field_6419 = 5;
// 822 obf: bootstrap.cbs.a
const field_6420 = 4;

// 822 obf: bootstrap.cbs.c
// 822 obf: bootstrap.cbs
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 822 obf: bootstrap.cbs.<init>
    constructor() {
        this.#field_1 = CrossType.field_1573;
    }

    // 822 obf: bootstrap.cbs._qck
    method_3685(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 822 obf: bootstrap.cbs._jf
    mainDraw(arg0: {
        // 822 obf: bootstrap._lqe
        method_760: (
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
        if (this.#field_1 === CrossType.field_1573) {
            return;
        }
        const var1_2 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.method_229 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_6419 * field_6417));
        if (this.#field_1 === CrossType.field_3744) {
            var2_2 = var2_2 + field_6420;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_837 as { method_569: () => SpriteAtlasManager }).method_569();
        const var5 = (var4_2 as { method_403: (arg0: unknown) => unknown }).method_403(
            (var3_2.field_837 as { method_554: () => unknown }).method_554()
        );
        (
            arg0.method_760 as ((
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
                typeof arg0.method_760
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_534: unknown }).field_534,
            (var5 as { field_535: unknown }).field_535,
            (var5 as { field_536: unknown }).field_536,
            (var5 as { field_537: unknown }).field_537,
            var4_2.method_180(),
            false
        );
    }

    // 822 obf: bootstrap.cbs._rt
    method_196(): undefined {
        if (this.#field_1 === CrossType.field_1573) {
            return;
        }
        this.#field_4 += field_6417;
        if (this.#field_4 >= field_6418) {
            this.#method_7939();
        }
    }

    #method_7939(): void {
        this.#field_1 = CrossType.field_1573;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

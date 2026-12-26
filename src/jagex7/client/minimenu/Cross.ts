import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { CrossType } from './CrossType';

// 831 obf: bootstrap.di.a
const field_6556 = 1;
// 831 obf: bootstrap.di.d
const field_6557 = 20;
// 831 obf: bootstrap.di.e
const field_6558 = 5;
// 831 obf: bootstrap.di.c
const field_6559 = 4;

// 831 obf: bootstrap.di.b
// 831 obf: bootstrap.di
export class Cross {
    #field_1: (typeof CrossType)[keyof typeof CrossType];
    #field_2 = 0;
    #field_3 = 0;
    #field_4 = 0;

    // 831 obf: bootstrap.di.<init>
    constructor() {
        this.#field_1 = CrossType.field_288;
    }

    // 831 obf: bootstrap.di._qjs
    method_3722(arg0: number, arg1: number, arg2: { readonly id: 0 } | { readonly id: 1 } | { readonly id: 2 }): void {
        this.#field_4 = 0;
        this.#field_1 = arg2;
        this.#field_2 = arg0;
        this.#field_3 = arg1;
    }

    // 831 obf: bootstrap.di._iv
    mainDraw(arg0: {
        // 831 obf: bootstrap._lwc
        method_1067: (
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
        if (this.#field_1 === CrossType.field_288) {
            return;
        }
        const var1_2 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.method_187 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var1_2 === null) {
            return;
        }
        let var2_2 = Math.floor(this.#field_4 / (field_6558 * field_6556));
        if (this.#field_1 === CrossType.field_4045) {
            var2_2 = var2_2 + field_6559;
        }
        const var3_2 = var1_2[var2_2];
        if (var3_2 === undefined || var3_2 === null) {
            return;
        }
        const var4_2 = (var3_2.field_1838 as { method_814: () => SpriteAtlasManager }).method_814();
        const var5 = (var4_2 as { method_791: (arg0: unknown) => unknown }).method_791(
            (var3_2.field_1838 as { method_798: () => unknown }).method_798()
        );
        (
            arg0.method_1067 as ((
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
                typeof arg0.method_1067
        )(
            this.#field_2 - Math.floor((var3_2.width as number) / 2),
            this.#field_3 - Math.floor((var3_2.height as number) / 2),
            var3_2.width as number,
            var3_2.height,
            0xffffffff,
            (var5 as { field_1094: unknown }).field_1094,
            (var5 as { field_1095: unknown }).field_1095,
            (var5 as { field_1096: unknown }).field_1096,
            (var5 as { field_1097: unknown }).field_1097,
            var4_2.method_767(),
            false
        );
    }

    // 831 obf: bootstrap.di._sg
    method_434(): undefined {
        if (this.#field_1 === CrossType.field_288) {
            return;
        }
        this.#field_4 += field_6556;
        if (this.#field_4 >= field_6557) {
            this.#method_7985();
        }
    }

    #method_7985(): void {
        this.#field_1 = CrossType.field_288;
        this.#field_2 = 0;
        this.#field_3 = 0;
        this.#field_4 = 0;
    }
}

import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 780 obf: bootstrap.qk.f
// 780 obf: bootstrap.qk
export class ColourChooser {
    // 780 obf: bootstrap.qk.b
    static readonly #field_5509 = 7;

    // 780 obf: bootstrap.qk.e
    static readonly #field_5510 = 63;

    // 780 obf: bootstrap.qk.a
    static readonly #field_5511 = 64;

    // 780 obf: bootstrap.qk.c
    static readonly #field_5512 = 8;

    // 780 obf: bootstrap.qk.d
    static readonly #field_5513 = 128;

    private constructor() {}

    // 780 obf: bootstrap.qk._tus
    static method_2498(): number {
        return ColourChooser.#field_5511;
    }

    // 780 obf: bootstrap.qk._tut
    static method_2499(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 780 obf: bootstrap._lhl
            method_1217: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_5509;
        const var2 = ColourChooser.#field_5510;
        for (let var3 = ColourChooser.#field_5511 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_214(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_1217(
                arg0,
                arg1 + (((ColourChooser.#field_5511 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 780 obf: bootstrap.qk._tuv
    static method_2500(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 780 obf: bootstrap._lhl
            method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_5512 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_5513 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_5511 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_214(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_1217(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_5512 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 783 obf: bootstrap.cz.f
// 783 obf: bootstrap.cz
export class ColourChooser {
    // 783 obf: bootstrap.cz.b
    static readonly #field_4134 = 7;

    // 783 obf: bootstrap.cz.e
    static readonly #field_4135 = 63;

    // 783 obf: bootstrap.cz.a
    static readonly #field_4136 = 64;

    // 783 obf: bootstrap.cz.c
    static readonly #field_4137 = 8;

    // 783 obf: bootstrap.cz.d
    static readonly #field_4138 = 128;

    private constructor() {}

    // 783 obf: bootstrap.cz._tvw
    static method_36(): number {
        return ColourChooser.#field_4136;
    }

    // 783 obf: bootstrap.cz._tvy
    static method_37(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 783 obf: bootstrap._lhb
            method_35: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_4134;
        const var2 = ColourChooser.#field_4135;
        for (let var3 = ColourChooser.#field_4136 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_30(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_35(
                arg0,
                arg1 + (((ColourChooser.#field_4136 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 783 obf: bootstrap.cz._tvz
    static method_38(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 783 obf: bootstrap._lhb
            method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_4137 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_4138 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_4136 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_30(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_35(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_4137 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

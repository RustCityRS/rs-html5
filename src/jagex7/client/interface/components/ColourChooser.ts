import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 822 obf: bootstrap.bjr.d
// 822 obf: bootstrap.bjr
export class ColourChooser {
    // 822 obf: bootstrap.bjr.c
    static readonly #field_6020 = 7;

    // 822 obf: bootstrap.bjr.b
    static readonly #field_6021 = 127;

    // 822 obf: bootstrap.bjr.a
    static readonly #field_6022 = 64;

    // 822 obf: bootstrap.bjr.g
    static readonly #field_6023 = 8;

    // 822 obf: bootstrap.bjr.e
    static readonly #field_6024 = 128;

    private constructor() {}

    // 822 obf: bootstrap.bjr._uwf
    static method_3080(): number {
        return ColourChooser.#field_6022;
    }

    // 822 obf: bootstrap.bjr._uwh
    static method_3081(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 822 obf: bootstrap._lqd
            method_1206: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_6020;
        const var2 = ColourChooser.#field_6021;
        for (let var3 = ColourChooser.#field_6022 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_43(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_1206(
                arg0,
                arg1 + (((ColourChooser.#field_6022 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 822 obf: bootstrap.bjr._uwj
    static method_3082(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 822 obf: bootstrap._lqd
            method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_6023 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_6024 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_6022 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_43(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_1206(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_6023 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

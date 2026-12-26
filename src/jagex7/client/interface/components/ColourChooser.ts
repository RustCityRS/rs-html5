import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 854 obf: bootstrap.vo.d
// 854 obf: bootstrap.vo
export class ColourChooser {
    // 854 obf: bootstrap.vo.c
    static readonly #field_6241 = 7;

    // 854 obf: bootstrap.vo.b
    static readonly #field_6242 = 127;

    // 854 obf: bootstrap.vo.a
    static readonly #field_6243 = 64;

    // 854 obf: bootstrap.vo.g
    static readonly #field_6244 = 8;

    // 854 obf: bootstrap.vo.e
    static readonly #field_6245 = 128;

    private constructor() {}

    // 854 obf: bootstrap.vo._viz
    static method_3279(): number {
        return ColourChooser.#field_6243;
    }

    // 854 obf: bootstrap.vo._vja
    static method_3280(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 854 obf: bootstrap._lvi
            method_1244: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_6241;
        const var2 = ColourChooser.#field_6242;
        for (let var3 = ColourChooser.#field_6243 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_407(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_1244(
                arg0,
                arg1 + (((ColourChooser.#field_6243 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 854 obf: bootstrap.vo._vjb
    static method_3281(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 854 obf: bootstrap._lvi
            method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_6244 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_6245 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_6243 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_407(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_1244(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_6244 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

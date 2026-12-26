import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 855 obf: bootstrap.bmu.d
// 855 obf: bootstrap.bmu
export class ColourChooser {
    // 855 obf: bootstrap.bmu.c
    static readonly #field_6007 = 7;

    // 855 obf: bootstrap.bmu.b
    static readonly #field_6008 = 127;

    // 855 obf: bootstrap.bmu.a
    static readonly #field_6009 = 64;

    // 855 obf: bootstrap.bmu.g
    static readonly #field_6010 = 8;

    // 855 obf: bootstrap.bmu.e
    static readonly #field_6011 = 128;

    private constructor() {}

    // 855 obf: bootstrap.bmu._vis
    static method_3235(): number {
        return ColourChooser.#field_6009;
    }

    // 855 obf: bootstrap.bmu._viu
    static method_3236(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 855 obf: bootstrap._lvc
            method_469: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_6007;
        const var2 = ColourChooser.#field_6008;
        for (let var3 = ColourChooser.#field_6009 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_21(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_469(
                arg0,
                arg1 + (((ColourChooser.#field_6009 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 855 obf: bootstrap.bmu._viw
    static method_3237(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 855 obf: bootstrap._lvc
            method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_6010 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_6011 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_6009 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_21(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_469(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_6010 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

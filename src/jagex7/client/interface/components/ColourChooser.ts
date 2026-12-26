import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 831 obf: bootstrap.ev.d
// 831 obf: bootstrap.ev
export class ColourChooser {
    // 831 obf: bootstrap.ev.c
    static readonly #field_6766 = 7;

    // 831 obf: bootstrap.ev.b
    static readonly #field_6767 = 127;

    // 831 obf: bootstrap.ev.a
    static readonly #field_6768 = 64;

    // 831 obf: bootstrap.ev.g
    static readonly #field_6769 = 8;

    // 831 obf: bootstrap.ev.e
    static readonly #field_6770 = 128;

    private constructor() {}

    // 831 obf: bootstrap.ev._vgp
    static method_3890(): number {
        return ColourChooser.#field_6768;
    }

    // 831 obf: bootstrap.ev._vgr
    static method_3891(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 831 obf: bootstrap._lwa
            method_1063: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_6766;
        const var2 = ColourChooser.#field_6767;
        for (let var3 = ColourChooser.#field_6768 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_90(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_1063(
                arg0,
                arg1 + (((ColourChooser.#field_6768 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 831 obf: bootstrap.ev._vgt
    static method_3892(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 831 obf: bootstrap._lwa
            method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_6769 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_6770 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_6768 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_90(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_1063(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_6769 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 858 obf: bootstrap.nj.d
// 858 obf: bootstrap.nj
export class ColourChooser {
    // 858 obf: bootstrap.nj.c
    static readonly #field_4311 = 7;

    // 858 obf: bootstrap.nj.b
    static readonly #field_4312 = 127;

    // 858 obf: bootstrap.nj.a
    static readonly #field_4313 = 64;

    // 858 obf: bootstrap.nj.g
    static readonly #field_4314 = 8;

    // 858 obf: bootstrap.nj.e
    static readonly #field_4315 = 128;

    private constructor() {}

    // 858 obf: bootstrap.nj._vho
    static method_2355(): number {
        return ColourChooser.#field_4313;
    }

    // 858 obf: bootstrap.nj._vhq
    static method_2356(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 858 obf: bootstrap._luv
            method_979: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_4311;
        const var2 = ColourChooser.#field_4312;
        for (let var3 = ColourChooser.#field_4313 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_242(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_979(
                arg0,
                arg1 + (((ColourChooser.#field_4313 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 858 obf: bootstrap.nj._vhr
    static method_2357(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 858 obf: bootstrap._luv
            method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_4314 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_4315 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_4313 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_242(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_979(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_4314 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

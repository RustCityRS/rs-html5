import type { ClientComponentColourChooserHue } from './ClientComponentColourChooserHue';
import type { ClientComponentColourChooserSaturationValue } from './ClientComponentColourChooserSaturationValue';
import { ColourUtils } from '../../../math/colour/ColourUtils';

// 789 obf: bootstrap.oq.f
// 789 obf: bootstrap.oq
export class ColourChooser {
    // 789 obf: bootstrap.oq.b
    static readonly #field_5807 = 7;

    // 789 obf: bootstrap.oq.e
    static readonly #field_5808 = 63;

    // 789 obf: bootstrap.oq.a
    static readonly #field_5809 = 64;

    // 789 obf: bootstrap.oq.c
    static readonly #field_5810 = 8;

    // 789 obf: bootstrap.oq.d
    static readonly #field_5811 = 128;

    private constructor() {}

    // 789 obf: bootstrap.oq._ugs
    static method_2437(): number {
        return ColourChooser.#field_5809;
    }

    // 789 obf: bootstrap.oq._ugu
    static method_2438(
        arg0: unknown,
        arg1: number,
        arg2: ClientComponentColourChooserHue,
        arg3: {
            // 789 obf: bootstrap._llm
            method_1191: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        const var1 = ColourChooser.#field_5807;
        const var2 = ColourChooser.#field_5808;
        for (let var3 = ColourChooser.#field_5809 - 1; var3 >= 0; var3--) {
            const var4 = (var3 << 10) + (var1 << 7) + var2;
            const var5 = ColourUtils.method_109(var4);
            const var6 = (var5 << 8) + 255;
            arg3.method_1191(
                arg0,
                arg1 + (((ColourChooser.#field_5809 - 1 - var3) * arg2.getCurrentHeight()) >> 6),
                arg2.getCurrentWidth(),
                (arg2.getCurrentHeight() >> 6) + 1,
                var6,
                true
            );
        }
    }

    // 789 obf: bootstrap.oq._ugv
    static method_2439(
        arg0: number,
        arg1: number,
        arg2: ClientComponentColourChooserSaturationValue,
        arg3: number,
        arg4: {
            // 789 obf: bootstrap._llm
            method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        }
    ): void {
        for (let var1 = ColourChooser.#field_5810 - 1; var1 >= 0; var1--) {
            for (let var2 = ColourChooser.#field_5811 - 1; var2 >= 0; var2--) {
                const var3 = ((arg3 & (ColourChooser.#field_5809 - 1)) << 10) + (var1 << 7) + var2;
                const var4 = ColourUtils.method_109(var3);
                const var5 = (var4 << 8) + 255;
                arg4.method_1191(
                    arg0 + ((var2 * arg2.getCurrentWidth()) >> 7),
                    arg1 + (((ColourChooser.#field_5810 - 1 - var1) * arg2.getCurrentHeight()) >> 3),
                    (arg2.getCurrentWidth() >> 7) + 1,
                    (arg2.getCurrentHeight() >> 3) + 1,
                    var5,
                    true
                );
            }
        }
    }
}

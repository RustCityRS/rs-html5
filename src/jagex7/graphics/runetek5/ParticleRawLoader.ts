import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_79 } from '../../unidentified/class_79';
import { class_69 } from '../../unidentified/class_69';

// 854 obf: bootstrap.boy.h
// 854 obf: bootstrap.boy
export class ParticleRawLoader {
    // 854 obf: bootstrap.boy.k
    static #field_4742: {
        // 854 obf: bootstrap._uco
        method_401: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._uct
        method_402: (arg0: unknown, arg1: unknown) => unknown;

        // 854 obf: bootstrap._qix
        method_403: (arg0: unknown) => { method_404: (arg0: unknown) => number };

        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: bootstrap.boy.e
    static #field_4743: unknown;

    // 854 obf: bootstrap.boy.b
    static #field_4744: number;

    // 854 obf: bootstrap.boy.i
    static #field_4745: number;

    // 854 obf: bootstrap.boy.g
    static #field_4746 = 0;

    // 854 obf: bootstrap.boy.c
    static #field_4747 = 0;

    // 854 obf: bootstrap.boy.a
    static #field_4748: class_79[] | null = null;

    // 854 obf: bootstrap.boy.d
    static #field_4749 = 0;

    // 854 obf: bootstrap.boy.m
    static #field_4750 = 0;

    // 854 obf: bootstrap.boy.j
    static #field_4751: class_69[] | null = null;

    private constructor() {}

    // 854 obf: bootstrap.boy._ixy
    static method_836(): number {
        return ParticleRawLoader.#field_4746;
    }

    // 854 obf: bootstrap.boy._iya
    static method_837(): number {
        return ParticleRawLoader.#field_4747;
    }

    // 854 obf: bootstrap.boy._iyc
    static method_838(): class_79[] | null {
        return ParticleRawLoader.#field_4748;
    }

    // 854 obf: bootstrap.boy._iyd
    static method_839(): number {
        return ParticleRawLoader.#field_4750;
    }

    // 854 obf: bootstrap.boy._iye
    static method_840(): class_69[] | null {
        return ParticleRawLoader.#field_4751;
    }

    // 854 obf: bootstrap.boy._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._uco
            method_401: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._uct
            method_402: (arg0: unknown, arg1: unknown) => unknown;

            // 854 obf: bootstrap._qix
            method_403: (arg0: unknown) => { method_404: (arg0: unknown) => number };

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_4742 = arg0;
        ParticleRawLoader.#field_4743 = arg1;
        ParticleRawLoader.#field_4744 = arg2;
        ParticleRawLoader.#field_4745 = arg3;
    }

    // 854 obf: bootstrap.boy._jl
    static method_302(): void {
        ParticleRawLoader.#field_4746 = 0;
        ParticleRawLoader.#field_4747 = 0;
        ParticleRawLoader.#field_4748 = null;
        ParticleRawLoader.#field_4749 = 0;
        ParticleRawLoader.#field_4750 = 0;
        ParticleRawLoader.#field_4751 = null;
    }

    // 854 obf: bootstrap.boy._iyg
    static method_841(arg0: number): class_79 {
        return ParticleRawLoader.#field_4748![arg0];
    }

    // 854 obf: bootstrap.boy._pu
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_4742.method_401(ParticleRawLoader.#field_4743)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_4748 === null) {
            const var3: unknown = ParticleRawLoader.#field_4742.method_402(ParticleRawLoader.#field_4743, ParticleRawLoader.#field_4744);
            if (var3) {
                ParticleRawLoader.#field_4747 = ParticleRawLoader.#field_4742
                    .method_403(ParticleRawLoader.#field_4743)
                    .method_404(ParticleRawLoader.#field_4744);
                ParticleRawLoader.#field_4748 = new Array<class_79>(ParticleRawLoader.#field_4747 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_4747; var4++) {
                    var1 = ParticleRawLoader.#field_4742.getFile(
                        ParticleRawLoader.#field_4743,
                        ParticleRawLoader.#field_4744,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4748[var4] = new (class_79 as (new (arg0: typeof var1) => class_79) & typeof class_79)(
                            var1
                        );
                        ParticleRawLoader.#field_4746++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_4751 === null) {
            const var5: unknown = ParticleRawLoader.#field_4742.method_402(ParticleRawLoader.#field_4743, ParticleRawLoader.#field_4745);
            if (var5) {
                ParticleRawLoader.#field_4750 = ParticleRawLoader.#field_4742
                    .method_403(ParticleRawLoader.#field_4743)
                    .method_404(ParticleRawLoader.#field_4745);
                ParticleRawLoader.#field_4751 = new Array<class_69>(ParticleRawLoader.#field_4750 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_4750; var6++) {
                    var1 = ParticleRawLoader.#field_4742.getFile(
                        ParticleRawLoader.#field_4743,
                        ParticleRawLoader.#field_4745,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4751[var6] = new (class_69 as (new (arg0: typeof var1) => class_69) & typeof class_69)(
                            var1
                        );
                        ParticleRawLoader.#field_4749++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

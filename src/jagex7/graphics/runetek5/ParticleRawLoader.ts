import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_125 } from '../../unidentified/class_125';
import { class_60 } from '../../unidentified/class_60';

// 855 obf: bootstrap.ew.d
// 855 obf: bootstrap.ew
export class ParticleRawLoader {
    // 855 obf: bootstrap.ew.k
    static #field_4793: {
        // 855 obf: bootstrap._ucr
        method_153: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._ucw
        method_154: (arg0: unknown, arg1: unknown) => unknown;

        // 855 obf: bootstrap._qjd
        method_155: (arg0: unknown) => { method_156: (arg0: unknown) => number };

        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: bootstrap.ew.m
    static #field_4794: unknown;

    // 855 obf: bootstrap.ew.i
    static #field_4795: number;

    // 855 obf: bootstrap.ew.h
    static #field_4796: number;

    // 855 obf: bootstrap.ew.c
    static #field_4797 = 0;

    // 855 obf: bootstrap.ew.a
    static #field_4798 = 0;

    // 855 obf: bootstrap.ew.j
    static #field_4799: class_125[] | null = null;

    // 855 obf: bootstrap.ew.b
    static #field_4800 = 0;

    // 855 obf: bootstrap.ew.g
    static #field_4801 = 0;

    // 855 obf: bootstrap.ew.e
    static #field_4802: class_60[] | null = null;

    private constructor() {}

    // 855 obf: bootstrap.ew._ixz
    static method_846(): number {
        return ParticleRawLoader.#field_4797;
    }

    // 855 obf: bootstrap.ew._iyb
    static method_847(): number {
        return ParticleRawLoader.#field_4798;
    }

    // 855 obf: bootstrap.ew._iyc
    static method_848(): class_125[] | null {
        return ParticleRawLoader.#field_4799;
    }

    // 855 obf: bootstrap.ew._iye
    static method_849(): number {
        return ParticleRawLoader.#field_4801;
    }

    // 855 obf: bootstrap.ew._iyf
    static method_850(): class_60[] | null {
        return ParticleRawLoader.#field_4802;
    }

    // 855 obf: bootstrap.ew._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._ucr
            method_153: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._ucw
            method_154: (arg0: unknown, arg1: unknown) => unknown;

            // 855 obf: bootstrap._qjd
            method_155: (arg0: unknown) => { method_156: (arg0: unknown) => number };

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_4793 = arg0;
        ParticleRawLoader.#field_4794 = arg1;
        ParticleRawLoader.#field_4795 = arg2;
        ParticleRawLoader.#field_4796 = arg3;
    }

    // 855 obf: bootstrap.ew._jd
    static method_93(): void {
        ParticleRawLoader.#field_4797 = 0;
        ParticleRawLoader.#field_4798 = 0;
        ParticleRawLoader.#field_4799 = null;
        ParticleRawLoader.#field_4800 = 0;
        ParticleRawLoader.#field_4801 = 0;
        ParticleRawLoader.#field_4802 = null;
    }

    // 855 obf: bootstrap.ew._iyg
    static method_851(arg0: number): class_125 {
        return ParticleRawLoader.#field_4799![arg0];
    }

    // 855 obf: bootstrap.ew._pn
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_4793.method_153(ParticleRawLoader.#field_4794)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_4799 === null) {
            const var3: unknown = ParticleRawLoader.#field_4793.method_154(ParticleRawLoader.#field_4794, ParticleRawLoader.#field_4795);
            if (var3) {
                ParticleRawLoader.#field_4798 = ParticleRawLoader.#field_4793
                    .method_155(ParticleRawLoader.#field_4794)
                    .method_156(ParticleRawLoader.#field_4795);
                ParticleRawLoader.#field_4799 = new Array<class_125>(ParticleRawLoader.#field_4798 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_4798; var4++) {
                    var1 = ParticleRawLoader.#field_4793.getFile(
                        ParticleRawLoader.#field_4794,
                        ParticleRawLoader.#field_4795,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4799[var4] = new (class_125 as (new (arg0: typeof var1) => class_125) & typeof class_125)(
                            var1
                        );
                        ParticleRawLoader.#field_4797++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_4802 === null) {
            const var5: unknown = ParticleRawLoader.#field_4793.method_154(ParticleRawLoader.#field_4794, ParticleRawLoader.#field_4796);
            if (var5) {
                ParticleRawLoader.#field_4801 = ParticleRawLoader.#field_4793
                    .method_155(ParticleRawLoader.#field_4794)
                    .method_156(ParticleRawLoader.#field_4796);
                ParticleRawLoader.#field_4802 = new Array<class_60>(ParticleRawLoader.#field_4801 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_4801; var6++) {
                    var1 = ParticleRawLoader.#field_4793.getFile(
                        ParticleRawLoader.#field_4794,
                        ParticleRawLoader.#field_4796,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4802[var6] = new (class_60 as (new (arg0: typeof var1) => class_60) & typeof class_60)(
                            var1
                        );
                        ParticleRawLoader.#field_4800++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

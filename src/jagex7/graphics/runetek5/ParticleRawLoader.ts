import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_125 } from '../../unidentified/class_125';
import { class_145 } from '../../unidentified/class_145';

// 822 obf: bootstrap.bjd.b
// 822 obf: bootstrap.bjd
export class ParticleRawLoader {
    // 822 obf: bootstrap.bjd.m
    static #field_4620: {
        // 822 obf: bootstrap._tql
        method_144: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._tqr
        method_145: (arg0: unknown, arg1: unknown) => unknown;

        // 822 obf: bootstrap._pzr
        method_146: (arg0: unknown) => { method_147: (arg0: unknown) => number };

        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: bootstrap.bjd.e
    static #field_4621: unknown;

    // 822 obf: bootstrap.bjd.d
    static #field_4622: number;

    // 822 obf: bootstrap.bjd.c
    static #field_4623: number;

    // 822 obf: bootstrap.bjd.k
    static #field_4624 = 0;

    // 822 obf: bootstrap.bjd.j
    static #field_4625 = 0;

    // 822 obf: bootstrap.bjd.i
    static #field_4626: class_145[] | null = null;

    // 822 obf: bootstrap.bjd.a
    static #field_4627 = 0;

    // 822 obf: bootstrap.bjd.h
    static #field_4628 = 0;

    // 822 obf: bootstrap.bjd.g
    static #field_4629: class_125[] | null = null;

    private constructor() {}

    // 822 obf: bootstrap.bjd._iui
    static method_675(): number {
        return ParticleRawLoader.#field_4624;
    }

    // 822 obf: bootstrap.bjd._iuk
    static method_676(): number {
        return ParticleRawLoader.#field_4625;
    }

    // 822 obf: bootstrap.bjd._ium
    static method_677(): class_145[] | null {
        return ParticleRawLoader.#field_4626;
    }

    // 822 obf: bootstrap.bjd._iuo
    static method_678(): number {
        return ParticleRawLoader.#field_4628;
    }

    // 822 obf: bootstrap.bjd._iup
    static method_679(): class_125[] | null {
        return ParticleRawLoader.#field_4629;
    }

    // 822 obf: bootstrap.bjd._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._tql
            method_144: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._tqr
            method_145: (arg0: unknown, arg1: unknown) => unknown;

            // 822 obf: bootstrap._pzr
            method_146: (arg0: unknown) => { method_147: (arg0: unknown) => number };

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_4620 = arg0;
        ParticleRawLoader.#field_4621 = arg1;
        ParticleRawLoader.#field_4622 = arg2;
        ParticleRawLoader.#field_4623 = arg3;
    }

    // 822 obf: bootstrap.bjd._jk
    static method_150(): void {
        ParticleRawLoader.#field_4624 = 0;
        ParticleRawLoader.#field_4625 = 0;
        ParticleRawLoader.#field_4626 = null;
        ParticleRawLoader.#field_4627 = 0;
        ParticleRawLoader.#field_4628 = 0;
        ParticleRawLoader.#field_4629 = null;
    }

    // 822 obf: bootstrap.bjd._iuq
    static method_680(arg0: number): class_145 {
        return ParticleRawLoader.#field_4626![arg0];
    }

    // 822 obf: bootstrap.bjd._pj
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_4620.method_144(ParticleRawLoader.#field_4621)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_4626 === null) {
            const var3: unknown = ParticleRawLoader.#field_4620.method_145(ParticleRawLoader.#field_4621, ParticleRawLoader.#field_4622);
            if (var3) {
                ParticleRawLoader.#field_4625 = ParticleRawLoader.#field_4620
                    .method_146(ParticleRawLoader.#field_4621)
                    .method_147(ParticleRawLoader.#field_4622);
                ParticleRawLoader.#field_4626 = new Array<class_145>(ParticleRawLoader.#field_4625 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_4625; var4++) {
                    var1 = ParticleRawLoader.#field_4620.getFile(
                        ParticleRawLoader.#field_4621,
                        ParticleRawLoader.#field_4622,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4626[var4] = new (class_145 as (new (arg0: typeof var1) => class_145) & typeof class_145)(
                            var1
                        );
                        ParticleRawLoader.#field_4624++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_4629 === null) {
            const var5: unknown = ParticleRawLoader.#field_4620.method_145(ParticleRawLoader.#field_4621, ParticleRawLoader.#field_4623);
            if (var5) {
                ParticleRawLoader.#field_4628 = ParticleRawLoader.#field_4620
                    .method_146(ParticleRawLoader.#field_4621)
                    .method_147(ParticleRawLoader.#field_4623);
                ParticleRawLoader.#field_4629 = new Array<class_125>(ParticleRawLoader.#field_4628 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_4628; var6++) {
                    var1 = ParticleRawLoader.#field_4620.getFile(
                        ParticleRawLoader.#field_4621,
                        ParticleRawLoader.#field_4623,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4629[var6] = new (class_125 as (new (arg0: typeof var1) => class_125) & typeof class_125)(
                            var1
                        );
                        ParticleRawLoader.#field_4627++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

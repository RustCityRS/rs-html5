import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_93 } from '../../unidentified/class_93';
import { class_134 } from '../../unidentified/class_134';

// 831 obf: bootstrap.cbq.h
// 831 obf: bootstrap.cbq
export class ParticleRawLoader {
    // 831 obf: bootstrap.cbq.m
    static #field_4953: {
        // 831 obf: bootstrap._uap
        method_667: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._uaw
        method_668: (arg0: unknown, arg1: unknown) => unknown;

        // 831 obf: bootstrap._qhg
        method_669: (arg0: unknown) => { method_670: (arg0: unknown) => number };

        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: bootstrap.cbq.g
    static #field_4954: unknown;

    // 831 obf: bootstrap.cbq.e
    static #field_4955: number;

    // 831 obf: bootstrap.cbq.d
    static #field_4956: number;

    // 831 obf: bootstrap.cbq.k
    static #field_4957 = 0;

    // 831 obf: bootstrap.cbq.j
    static #field_4958 = 0;

    // 831 obf: bootstrap.cbq.i
    static #field_4959: class_93[] | null = null;

    // 831 obf: bootstrap.cbq.c
    static #field_4960 = 0;

    // 831 obf: bootstrap.cbq.b
    static #field_4961 = 0;

    // 831 obf: bootstrap.cbq.a
    static #field_4962: class_134[] | null = null;

    private constructor() {}

    // 831 obf: bootstrap.cbq._jab
    static method_959(): number {
        return ParticleRawLoader.#field_4957;
    }

    // 831 obf: bootstrap.cbq._jad
    static method_960(): number {
        return ParticleRawLoader.#field_4958;
    }

    // 831 obf: bootstrap.cbq._jaf
    static method_961(): class_93[] | null {
        return ParticleRawLoader.#field_4959;
    }

    // 831 obf: bootstrap.cbq._jah
    static method_962(): number {
        return ParticleRawLoader.#field_4961;
    }

    // 831 obf: bootstrap.cbq._jaj
    static method_963(): class_134[] | null {
        return ParticleRawLoader.#field_4962;
    }

    // 831 obf: bootstrap.cbq._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._uap
            method_667: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._uaw
            method_668: (arg0: unknown, arg1: unknown) => unknown;

            // 831 obf: bootstrap._qhg
            method_669: (arg0: unknown) => { method_670: (arg0: unknown) => number };

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_4953 = arg0;
        ParticleRawLoader.#field_4954 = arg1;
        ParticleRawLoader.#field_4955 = arg2;
        ParticleRawLoader.#field_4956 = arg3;
    }

    // 831 obf: bootstrap.cbq._je
    static method_420(): void {
        ParticleRawLoader.#field_4957 = 0;
        ParticleRawLoader.#field_4958 = 0;
        ParticleRawLoader.#field_4959 = null;
        ParticleRawLoader.#field_4960 = 0;
        ParticleRawLoader.#field_4961 = 0;
        ParticleRawLoader.#field_4962 = null;
    }

    // 831 obf: bootstrap.cbq._jak
    static method_964(arg0: number): class_93 {
        return ParticleRawLoader.#field_4959![arg0];
    }

    // 831 obf: bootstrap.cbq._pz
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_4953.method_667(ParticleRawLoader.#field_4954)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_4959 === null) {
            const var3: unknown = ParticleRawLoader.#field_4953.method_668(ParticleRawLoader.#field_4954, ParticleRawLoader.#field_4955);
            if (var3) {
                ParticleRawLoader.#field_4958 = ParticleRawLoader.#field_4953
                    .method_669(ParticleRawLoader.#field_4954)
                    .method_670(ParticleRawLoader.#field_4955);
                ParticleRawLoader.#field_4959 = new Array<class_93>(ParticleRawLoader.#field_4958 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_4958; var4++) {
                    var1 = ParticleRawLoader.#field_4953.getFile(
                        ParticleRawLoader.#field_4954,
                        ParticleRawLoader.#field_4955,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4959[var4] = new (class_93 as (new (arg0: typeof var1) => class_93) & typeof class_93)(
                            var1
                        );
                        ParticleRawLoader.#field_4957++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_4962 === null) {
            const var5: unknown = ParticleRawLoader.#field_4953.method_668(ParticleRawLoader.#field_4954, ParticleRawLoader.#field_4956);
            if (var5) {
                ParticleRawLoader.#field_4961 = ParticleRawLoader.#field_4953
                    .method_669(ParticleRawLoader.#field_4954)
                    .method_670(ParticleRawLoader.#field_4956);
                ParticleRawLoader.#field_4962 = new Array<class_134>(ParticleRawLoader.#field_4961 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_4961; var6++) {
                    var1 = ParticleRawLoader.#field_4953.getFile(
                        ParticleRawLoader.#field_4954,
                        ParticleRawLoader.#field_4956,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4962[var6] = new (class_134 as (new (arg0: typeof var1) => class_134) & typeof class_134)(
                            var1
                        );
                        ParticleRawLoader.#field_4960++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_35 } from '../../unidentified/class_35';
import { class_36 } from '../../unidentified/class_36';

// 783 obf: bootstrap.vl.j
// 783 obf: bootstrap.vl
export class ParticleRawLoader {
    // Candidate method: _pf = service
    // 783 obf: bootstrap.vl.k
    static #field_4812: {
        // 783 obf: bootstrap._srz
        method_307: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._ssh
        method_308: (arg0: unknown, arg1: unknown) => unknown;

        // 783 obf: bootstrap._ssb
        method_309: (arg0: unknown) => { method_310: (arg0: unknown) => number };

        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: bootstrap.vl.i
    static #field_4813: unknown;

    // 783 obf: bootstrap.vl.g
    static #field_4814: number;

    // 783 obf: bootstrap.vl.e
    static #field_4815: number;

    // 783 obf: bootstrap.vl.h
    static #field_4816 = 0;

    // 783 obf: bootstrap.vl.f
    static #field_4817 = 0;

    // 783 obf: bootstrap.vl.d
    static #field_4818: class_36[] | null = null;

    // 783 obf: bootstrap.vl.c
    static #field_4819 = 0;

    // 783 obf: bootstrap.vl.b
    static #field_4820 = 0;

    // 783 obf: bootstrap.vl.a
    static #field_4821: class_35[] | null = null;

    private constructor() {}

    // 783 obf: bootstrap.vl._inm
    static method_1191(): number {
        return ParticleRawLoader.#field_4816;
    }

    // 783 obf: bootstrap.vl._inn
    static method_1192(): number {
        return ParticleRawLoader.#field_4817;
    }

    // 783 obf: bootstrap.vl._inp
    static method_1193(): class_36[] | null {
        return ParticleRawLoader.#field_4818;
    }

    // 783 obf: bootstrap.vl._inr
    static method_1194(): number {
        return ParticleRawLoader.#field_4820;
    }

    // 783 obf: bootstrap.vl._inu
    static method_1195(): class_35[] | null {
        return ParticleRawLoader.#field_4821;
    }

    // 783 obf: bootstrap.vl._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._srz
            method_307: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._ssh
            method_308: (arg0: unknown, arg1: unknown) => unknown;

            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown) => { method_310: (arg0: unknown) => number };

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_4812 = arg0;
        ParticleRawLoader.#field_4813 = arg1;
        ParticleRawLoader.#field_4814 = arg2;
        ParticleRawLoader.#field_4815 = arg3;
    }

    // 783 obf: bootstrap.vl._it
    static method_68(): void {
        ParticleRawLoader.#field_4816 = 0;
        ParticleRawLoader.#field_4817 = 0;
        ParticleRawLoader.#field_4818 = null;
        ParticleRawLoader.#field_4819 = 0;
        ParticleRawLoader.#field_4820 = 0;
        ParticleRawLoader.#field_4821 = null;
    }

    // 783 obf: bootstrap.vl._inw
    static method_1196(arg0: number): class_36 {
        return ParticleRawLoader.#field_4818![arg0];
    }

    // 783 obf: bootstrap.vl._pf
    static method_46(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_4812.method_307(ParticleRawLoader.#field_4813)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_4818 === null) {
            const var3: unknown = ParticleRawLoader.#field_4812.method_308(ParticleRawLoader.#field_4813, ParticleRawLoader.#field_4814);
            if (var3) {
                ParticleRawLoader.#field_4817 = ParticleRawLoader.#field_4812
                    .method_309(ParticleRawLoader.#field_4813)
                    .method_310(ParticleRawLoader.#field_4814);
                ParticleRawLoader.#field_4818 = new Array<class_36>(ParticleRawLoader.#field_4817 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_4817; var4++) {
                    var1 = ParticleRawLoader.#field_4812.getFile(
                        ParticleRawLoader.#field_4813,
                        ParticleRawLoader.#field_4814,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4818[var4] = new (class_36 as (new (arg0: typeof var1) => class_36) & typeof class_36)(
                            var1
                        );
                        ParticleRawLoader.#field_4816++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_4821 === null) {
            const var5: unknown = ParticleRawLoader.#field_4812.method_308(ParticleRawLoader.#field_4813, ParticleRawLoader.#field_4815);
            if (var5) {
                ParticleRawLoader.#field_4820 = ParticleRawLoader.#field_4812
                    .method_309(ParticleRawLoader.#field_4813)
                    .method_310(ParticleRawLoader.#field_4815);
                ParticleRawLoader.#field_4821 = new Array<class_35>(ParticleRawLoader.#field_4820 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_4820; var6++) {
                    var1 = ParticleRawLoader.#field_4812.getFile(
                        ParticleRawLoader.#field_4813,
                        ParticleRawLoader.#field_4815,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4821[var6] = new (class_35 as (new (arg0: typeof var1) => class_35) & typeof class_35)(
                            var1
                        );
                        ParticleRawLoader.#field_4819++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

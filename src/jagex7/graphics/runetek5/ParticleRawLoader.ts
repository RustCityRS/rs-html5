import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_140 } from '../../unidentified/class_140';
import { class_103 } from '../../unidentified/class_103';

// 789 obf: bootstrap.pv.d
// 789 obf: bootstrap.pv
export class ParticleRawLoader {
    // Candidate method: _ph = service
    // 789 obf: bootstrap.pv.k
    static #field_4732: {
        // 789 obf: bootstrap._tci
        method_129: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._tcn
        method_130: (arg0: unknown, arg1: unknown) => unknown;

        // 789 obf: bootstrap._prr
        method_131: (arg0: unknown) => { method_132: (arg0: unknown) => number };

        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: bootstrap.pv.e
    static #field_4733: unknown;

    // 789 obf: bootstrap.pv.b
    static #field_4734: number;

    // 789 obf: bootstrap.pv.a
    static #field_4735: number;

    // 789 obf: bootstrap.pv.j
    static #field_4736 = 0;

    // 789 obf: bootstrap.pv.i
    static #field_4737 = 0;

    // 789 obf: bootstrap.pv.h
    static #field_4738: class_103[] | null = null;

    // 789 obf: bootstrap.pv.c
    static #field_4739 = 0;

    // 789 obf: bootstrap.pv.g
    static #field_4740 = 0;

    // 789 obf: bootstrap.pv.f
    static #field_4741: class_140[] | null = null;

    private constructor() {}

    // 789 obf: bootstrap.pv._ipg
    static method_913(): number {
        return ParticleRawLoader.#field_4736;
    }

    // 789 obf: bootstrap.pv._iph
    static method_914(): number {
        return ParticleRawLoader.#field_4737;
    }

    // 789 obf: bootstrap.pv._ipj
    static method_915(): class_103[] | null {
        return ParticleRawLoader.#field_4738;
    }

    // 789 obf: bootstrap.pv._ipl
    static method_916(): number {
        return ParticleRawLoader.#field_4740;
    }

    // 789 obf: bootstrap.pv._ipm
    static method_917(): class_140[] | null {
        return ParticleRawLoader.#field_4741;
    }

    // 789 obf: bootstrap.pv._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._tci
            method_129: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._tcn
            method_130: (arg0: unknown, arg1: unknown) => unknown;

            // 789 obf: bootstrap._prr
            method_131: (arg0: unknown) => { method_132: (arg0: unknown) => number };

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_4732 = arg0;
        ParticleRawLoader.#field_4733 = arg1;
        ParticleRawLoader.#field_4734 = arg2;
        ParticleRawLoader.#field_4735 = arg3;
    }

    // 789 obf: bootstrap.pv._jc
    static method_135(): void {
        ParticleRawLoader.#field_4736 = 0;
        ParticleRawLoader.#field_4737 = 0;
        ParticleRawLoader.#field_4738 = null;
        ParticleRawLoader.#field_4739 = 0;
        ParticleRawLoader.#field_4740 = 0;
        ParticleRawLoader.#field_4741 = null;
    }

    // 789 obf: bootstrap.pv._ipo
    static method_918(arg0: number): class_103 {
        return ParticleRawLoader.#field_4738![arg0];
    }

    // 789 obf: bootstrap.pv._ph
    static method_138(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_4732.method_129(ParticleRawLoader.#field_4733)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_4738 === null) {
            const var3: unknown = ParticleRawLoader.#field_4732.method_130(ParticleRawLoader.#field_4733, ParticleRawLoader.#field_4734);
            if (var3) {
                ParticleRawLoader.#field_4737 = ParticleRawLoader.#field_4732
                    .method_131(ParticleRawLoader.#field_4733)
                    .method_132(ParticleRawLoader.#field_4734);
                ParticleRawLoader.#field_4738 = new Array<class_103>(ParticleRawLoader.#field_4737 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_4737; var4++) {
                    var1 = ParticleRawLoader.#field_4732.getFile(
                        ParticleRawLoader.#field_4733,
                        ParticleRawLoader.#field_4734,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4738[var4] = new (class_103 as (new (arg0: typeof var1) => class_103) & typeof class_103)(
                            var1
                        );
                        ParticleRawLoader.#field_4736++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_4741 === null) {
            const var5: unknown = ParticleRawLoader.#field_4732.method_130(ParticleRawLoader.#field_4733, ParticleRawLoader.#field_4735);
            if (var5) {
                ParticleRawLoader.#field_4740 = ParticleRawLoader.#field_4732
                    .method_131(ParticleRawLoader.#field_4733)
                    .method_132(ParticleRawLoader.#field_4735);
                ParticleRawLoader.#field_4741 = new Array<class_140>(ParticleRawLoader.#field_4740 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_4740; var6++) {
                    var1 = ParticleRawLoader.#field_4732.getFile(
                        ParticleRawLoader.#field_4733,
                        ParticleRawLoader.#field_4735,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_4741[var6] = new (class_140 as (new (arg0: typeof var1) => class_140) & typeof class_140)(
                            var1
                        );
                        ParticleRawLoader.#field_4739++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

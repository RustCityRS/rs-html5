import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 858 obf: g.ezv.b
// 858 obf: g.ezv
export class ParticleRawLoader {
    // 858 obf: g.ezv.l
    static #field_7889: {
        // 858 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: g._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 858 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 858 obf: g.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 858 obf: g.ezv.k
    static #field_7890: unknown;

    // 858 obf: g.ezv.i
    static #field_7891: unknown;

    // 858 obf: g.ezv.e
    static #field_7892: unknown;

    // 858 obf: g.ezv.j
    static #field_7893 = 0;

    // 858 obf: g.ezv.h
    static #field_7894 = 0;

    // 858 obf: g.ezv.g
    static #field_7895: ParticleEmitterRaw[] | null = null;

    // 858 obf: g.ezv.a
    static #field_7896 = 0;

    // 858 obf: g.ezv.d
    static #field_7897 = 0;

    // 858 obf: g.ezv.c
    static #field_7898: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 858 obf: g.ezv._kze
    static method_5652(): number {
        return ParticleRawLoader.#field_7893;
    }

    // 858 obf: g.ezv._oqn
    static method_5653(): number {
        return ParticleRawLoader.#field_7894;
    }

    // 858 obf: g.ezv._oqo
    static method_5654(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_7895;
    }

    // 858 obf: g.ezv._oqp
    static method_5655(): number {
        return ParticleRawLoader.#field_7897;
    }

    // 858 obf: g.ezv._oqq
    static method_5656(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_7898;
    }

    // 858 obf: g.ezv._bg
    static init(
        arg0: {
            // 858 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 858 obf: g._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 858 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 858 obf: g.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_7889 = arg0;
        ParticleRawLoader.#field_7890 = arg1;
        ParticleRawLoader.#field_7891 = arg2;
        ParticleRawLoader.#field_7892 = arg3;
    }

    // 858 obf: g.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_7893 = 0;
        ParticleRawLoader.#field_7894 = 0;
        ParticleRawLoader.#field_7895 = null;
        ParticleRawLoader.#field_7896 = 0;
        ParticleRawLoader.#field_7897 = 0;
        ParticleRawLoader.#field_7898 = null;
    }

    // 858 obf: g.ezv._oqs
    static method_5657(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_7895![arg0];
    }

    // 858 obf: g.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_7889.indexReady(ParticleRawLoader.#field_7890)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_7895 === null) {
            const var3: unknown = ParticleRawLoader.#field_7889.groupReady(ParticleRawLoader.#field_7890, ParticleRawLoader.#field_7891);
            if (var3) {
                ParticleRawLoader.#field_7894 = ParticleRawLoader.#field_7889
                    .getIndex(ParticleRawLoader.#field_7890)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_7891);
                ParticleRawLoader.#field_7895 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_7894 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_7894; var4++) {
                    var1 = ParticleRawLoader.#field_7889.getFile(
                        ParticleRawLoader.#field_7890,
                        ParticleRawLoader.#field_7891,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_7895[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_7893++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_7898 === null) {
            const var5: unknown = ParticleRawLoader.#field_7889.groupReady(ParticleRawLoader.#field_7890, ParticleRawLoader.#field_7892);
            if (var5) {
                ParticleRawLoader.#field_7897 = ParticleRawLoader.#field_7889
                    .getIndex(ParticleRawLoader.#field_7890)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_7892);
                ParticleRawLoader.#field_7898 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_7897 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_7897; var6++) {
                    var1 = ParticleRawLoader.#field_7889.getFile(
                        ParticleRawLoader.#field_7890,
                        ParticleRawLoader.#field_7892,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_7898[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_7896++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 854 obf: g.ezv.b
// 854 obf: g.ezv
export class ParticleRawLoader {
    // 854 obf: g.ezv.l
    static #field_9611: {
        // 854 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 854 obf: g._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 854 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 854 obf: g.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: g.ezv.k
    static #field_9612: unknown;

    // 854 obf: g.ezv.i
    static #field_9613: unknown;

    // 854 obf: g.ezv.e
    static #field_9614: unknown;

    // 854 obf: g.ezv.j
    static #field_9615 = 0;

    // 854 obf: g.ezv.h
    static #field_9616 = 0;

    // 854 obf: g.ezv.g
    static #field_9617: ParticleEmitterRaw[] | null = null;

    // 854 obf: g.ezv.a
    static #field_9618 = 0;

    // 854 obf: g.ezv.d
    static #field_9619 = 0;

    // 854 obf: g.ezv.c
    static #field_9620: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 854 obf: g.ezv._kze
    static method_6835(): number {
        return ParticleRawLoader.#field_9615;
    }

    // 854 obf: g.ezv._oqn
    static method_6836(): number {
        return ParticleRawLoader.#field_9616;
    }

    // 854 obf: g.ezv._oqo
    static method_6837(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_9617;
    }

    // 854 obf: g.ezv._oqp
    static method_6838(): number {
        return ParticleRawLoader.#field_9619;
    }

    // 854 obf: g.ezv._oqq
    static method_6839(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_9620;
    }

    // 854 obf: g.ezv._bg
    static init(
        arg0: {
            // 854 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 854 obf: g._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 854 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 854 obf: g.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_9611 = arg0;
        ParticleRawLoader.#field_9612 = arg1;
        ParticleRawLoader.#field_9613 = arg2;
        ParticleRawLoader.#field_9614 = arg3;
    }

    // 854 obf: g.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_9615 = 0;
        ParticleRawLoader.#field_9616 = 0;
        ParticleRawLoader.#field_9617 = null;
        ParticleRawLoader.#field_9618 = 0;
        ParticleRawLoader.#field_9619 = 0;
        ParticleRawLoader.#field_9620 = null;
    }

    // 854 obf: g.ezv._oqs
    static method_6840(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_9617![arg0];
    }

    // 854 obf: g.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_9611.indexReady(ParticleRawLoader.#field_9612)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_9617 === null) {
            const var3: unknown = ParticleRawLoader.#field_9611.groupReady(ParticleRawLoader.#field_9612, ParticleRawLoader.#field_9613);
            if (var3) {
                ParticleRawLoader.#field_9616 = ParticleRawLoader.#field_9611
                    .getIndex(ParticleRawLoader.#field_9612)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9613);
                ParticleRawLoader.#field_9617 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_9616 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_9616; var4++) {
                    var1 = ParticleRawLoader.#field_9611.getFile(
                        ParticleRawLoader.#field_9612,
                        ParticleRawLoader.#field_9613,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9617[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_9615++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_9620 === null) {
            const var5: unknown = ParticleRawLoader.#field_9611.groupReady(ParticleRawLoader.#field_9612, ParticleRawLoader.#field_9614);
            if (var5) {
                ParticleRawLoader.#field_9619 = ParticleRawLoader.#field_9611
                    .getIndex(ParticleRawLoader.#field_9612)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9614);
                ParticleRawLoader.#field_9620 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_9619 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_9619; var6++) {
                    var1 = ParticleRawLoader.#field_9611.getFile(
                        ParticleRawLoader.#field_9612,
                        ParticleRawLoader.#field_9614,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9620[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_9618++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

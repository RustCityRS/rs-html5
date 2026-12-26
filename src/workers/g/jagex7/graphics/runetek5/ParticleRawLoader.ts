import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 780 obf: g.ezv.b
// 780 obf: g.ezv
export class ParticleRawLoader {
    // 780 obf: g.ezv.l
    static #field_9263: {
        // 780 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 780 obf: g._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 780 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 780 obf: g.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: g.ezv.k
    static #field_9264: unknown;

    // 780 obf: g.ezv.i
    static #field_9265: unknown;

    // 780 obf: g.ezv.e
    static #field_9266: unknown;

    // 780 obf: g.ezv.j
    static #field_9267 = 0;

    // 780 obf: g.ezv.h
    static #field_9268 = 0;

    // 780 obf: g.ezv.g
    static #field_9269: ParticleEmitterRaw[] | null = null;

    // 780 obf: g.ezv.a
    static #field_9270 = 0;

    // 780 obf: g.ezv.d
    static #field_9271 = 0;

    // 780 obf: g.ezv.c
    static #field_9272: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 780 obf: g.ezv._kze
    static method_6585(): number {
        return ParticleRawLoader.#field_9267;
    }

    // 780 obf: g.ezv._oqn
    static method_6586(): number {
        return ParticleRawLoader.#field_9268;
    }

    // 780 obf: g.ezv._oqo
    static method_6587(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_9269;
    }

    // 780 obf: g.ezv._oqp
    static method_6588(): number {
        return ParticleRawLoader.#field_9271;
    }

    // 780 obf: g.ezv._oqq
    static method_6589(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_9272;
    }

    // 780 obf: g.ezv._bg
    static init(
        arg0: {
            // 780 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 780 obf: g._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 780 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 780 obf: g.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_9263 = arg0;
        ParticleRawLoader.#field_9264 = arg1;
        ParticleRawLoader.#field_9265 = arg2;
        ParticleRawLoader.#field_9266 = arg3;
    }

    // 780 obf: g.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_9267 = 0;
        ParticleRawLoader.#field_9268 = 0;
        ParticleRawLoader.#field_9269 = null;
        ParticleRawLoader.#field_9270 = 0;
        ParticleRawLoader.#field_9271 = 0;
        ParticleRawLoader.#field_9272 = null;
    }

    // 780 obf: g.ezv._oqs
    static method_6590(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_9269![arg0];
    }

    // 780 obf: g.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_9263.indexReady(ParticleRawLoader.#field_9264)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_9269 === null) {
            const var3: unknown = ParticleRawLoader.#field_9263.groupReady(ParticleRawLoader.#field_9264, ParticleRawLoader.#field_9265);
            if (var3) {
                ParticleRawLoader.#field_9268 = ParticleRawLoader.#field_9263
                    .getIndex(ParticleRawLoader.#field_9264)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9265);
                ParticleRawLoader.#field_9269 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_9268 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_9268; var4++) {
                    var1 = ParticleRawLoader.#field_9263.getFile(
                        ParticleRawLoader.#field_9264,
                        ParticleRawLoader.#field_9265,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9269[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_9267++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_9272 === null) {
            const var5: unknown = ParticleRawLoader.#field_9263.groupReady(ParticleRawLoader.#field_9264, ParticleRawLoader.#field_9266);
            if (var5) {
                ParticleRawLoader.#field_9271 = ParticleRawLoader.#field_9263
                    .getIndex(ParticleRawLoader.#field_9264)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9266);
                ParticleRawLoader.#field_9272 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_9271 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_9271; var6++) {
                    var1 = ParticleRawLoader.#field_9263.getFile(
                        ParticleRawLoader.#field_9264,
                        ParticleRawLoader.#field_9266,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9272[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_9270++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

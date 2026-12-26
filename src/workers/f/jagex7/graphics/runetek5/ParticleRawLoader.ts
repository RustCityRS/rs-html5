import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 854 obf: f.dqn.b
// 854 obf: f.dqn
export class ParticleRawLoader {
    // 854 obf: f.dqn.l
    static #field_8359: {
        // 854 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 854 obf: f._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 854 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 854 obf: f.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: f.dqn.k
    static #field_8360: unknown;

    // 854 obf: f.dqn.i
    static #field_8361: unknown;

    // 854 obf: f.dqn.e
    static #field_8362: unknown;

    // 854 obf: f.dqn.j
    static #field_8363 = 0;

    // 854 obf: f.dqn.h
    static #field_8364 = 0;

    // 854 obf: f.dqn.g
    static #field_8365: ParticleEmitterRaw[] | null = null;

    // 854 obf: f.dqn.a
    static #field_8366 = 0;

    // 854 obf: f.dqn.d
    static #field_8367 = 0;

    // 854 obf: f.dqn.c
    static #field_8368: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 854 obf: f.dqn._kze
    static method_5961(): number {
        return ParticleRawLoader.#field_8363;
    }

    // 854 obf: f.dqn._oqn
    static method_5962(): number {
        return ParticleRawLoader.#field_8364;
    }

    // 854 obf: f.dqn._oqo
    static method_5963(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_8365;
    }

    // 854 obf: f.dqn._oqp
    static method_5964(): number {
        return ParticleRawLoader.#field_8367;
    }

    // 854 obf: f.dqn._oqq
    static method_5965(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_8368;
    }

    // 854 obf: f.dqn._bg
    static init(
        arg0: {
            // 854 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 854 obf: f._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 854 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 854 obf: f.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_8359 = arg0;
        ParticleRawLoader.#field_8360 = arg1;
        ParticleRawLoader.#field_8361 = arg2;
        ParticleRawLoader.#field_8362 = arg3;
    }

    // 854 obf: f.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_8363 = 0;
        ParticleRawLoader.#field_8364 = 0;
        ParticleRawLoader.#field_8365 = null;
        ParticleRawLoader.#field_8366 = 0;
        ParticleRawLoader.#field_8367 = 0;
        ParticleRawLoader.#field_8368 = null;
    }

    // 854 obf: f.dqn._oqs
    static method_5966(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_8365![arg0];
    }

    // 854 obf: f.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_8359.indexReady(ParticleRawLoader.#field_8360)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_8365 === null) {
            const var3: unknown = ParticleRawLoader.#field_8359.groupReady(ParticleRawLoader.#field_8360, ParticleRawLoader.#field_8361);
            if (var3) {
                ParticleRawLoader.#field_8364 = ParticleRawLoader.#field_8359
                    .getIndex(ParticleRawLoader.#field_8360)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8361);
                ParticleRawLoader.#field_8365 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_8364 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_8364; var4++) {
                    var1 = ParticleRawLoader.#field_8359.getFile(
                        ParticleRawLoader.#field_8360,
                        ParticleRawLoader.#field_8361,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8365[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_8363++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_8368 === null) {
            const var5: unknown = ParticleRawLoader.#field_8359.groupReady(ParticleRawLoader.#field_8360, ParticleRawLoader.#field_8362);
            if (var5) {
                ParticleRawLoader.#field_8367 = ParticleRawLoader.#field_8359
                    .getIndex(ParticleRawLoader.#field_8360)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8362);
                ParticleRawLoader.#field_8368 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_8367 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_8367; var6++) {
                    var1 = ParticleRawLoader.#field_8359.getFile(
                        ParticleRawLoader.#field_8360,
                        ParticleRawLoader.#field_8362,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8368[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_8366++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

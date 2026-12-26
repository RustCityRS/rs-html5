import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 822 obf: e.dqn.b
// 822 obf: e.dqn
export class ParticleRawLoader {
    // 822 obf: e.dqn.l
    static #field_8379: {
        // 822 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 822 obf: e._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 822 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 822 obf: e.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: e.dqn.k
    static #field_8380: unknown;

    // 822 obf: e.dqn.i
    static #field_8381: unknown;

    // 822 obf: e.dqn.e
    static #field_8382: unknown;

    // 822 obf: e.dqn.j
    static #field_8383 = 0;

    // 822 obf: e.dqn.h
    static #field_8384 = 0;

    // 822 obf: e.dqn.g
    static #field_8385: ParticleEmitterRaw[] | null = null;

    // 822 obf: e.dqn.a
    static #field_8386 = 0;

    // 822 obf: e.dqn.d
    static #field_8387 = 0;

    // 822 obf: e.dqn.c
    static #field_8388: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 822 obf: e.dqn._kze
    static method_5979(): number {
        return ParticleRawLoader.#field_8383;
    }

    // 822 obf: e.dqn._oqn
    static method_5980(): number {
        return ParticleRawLoader.#field_8384;
    }

    // 822 obf: e.dqn._oqo
    static method_5981(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_8385;
    }

    // 822 obf: e.dqn._oqp
    static method_5982(): number {
        return ParticleRawLoader.#field_8387;
    }

    // 822 obf: e.dqn._oqq
    static method_5983(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_8388;
    }

    // 822 obf: e.dqn._bg
    static init(
        arg0: {
            // 822 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 822 obf: e._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 822 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 822 obf: e.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_8379 = arg0;
        ParticleRawLoader.#field_8380 = arg1;
        ParticleRawLoader.#field_8381 = arg2;
        ParticleRawLoader.#field_8382 = arg3;
    }

    // 822 obf: e.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_8383 = 0;
        ParticleRawLoader.#field_8384 = 0;
        ParticleRawLoader.#field_8385 = null;
        ParticleRawLoader.#field_8386 = 0;
        ParticleRawLoader.#field_8387 = 0;
        ParticleRawLoader.#field_8388 = null;
    }

    // 822 obf: e.dqn._oqs
    static method_5984(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_8385![arg0];
    }

    // 822 obf: e.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_8379.indexReady(ParticleRawLoader.#field_8380)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_8385 === null) {
            const var3: unknown = ParticleRawLoader.#field_8379.groupReady(ParticleRawLoader.#field_8380, ParticleRawLoader.#field_8381);
            if (var3) {
                ParticleRawLoader.#field_8384 = ParticleRawLoader.#field_8379
                    .getIndex(ParticleRawLoader.#field_8380)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8381);
                ParticleRawLoader.#field_8385 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_8384 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_8384; var4++) {
                    var1 = ParticleRawLoader.#field_8379.getFile(
                        ParticleRawLoader.#field_8380,
                        ParticleRawLoader.#field_8381,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8385[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_8383++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_8388 === null) {
            const var5: unknown = ParticleRawLoader.#field_8379.groupReady(ParticleRawLoader.#field_8380, ParticleRawLoader.#field_8382);
            if (var5) {
                ParticleRawLoader.#field_8387 = ParticleRawLoader.#field_8379
                    .getIndex(ParticleRawLoader.#field_8380)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8382);
                ParticleRawLoader.#field_8388 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_8387 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_8387; var6++) {
                    var1 = ParticleRawLoader.#field_8379.getFile(
                        ParticleRawLoader.#field_8380,
                        ParticleRawLoader.#field_8382,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8388[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_8386++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

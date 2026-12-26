import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 831 obf: d.dqn.b
// 831 obf: d.dqn
export class ParticleRawLoader {
    // 831 obf: d.dqn.l
    static #field_8423: {
        // 831 obf: d._lja
        indexReady: (arg0: unknown) => unknown;

        // 831 obf: d._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 831 obf: d._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 831 obf: d.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: d.dqn.k
    static #field_8424: unknown;

    // 831 obf: d.dqn.i
    static #field_8425: unknown;

    // 831 obf: d.dqn.e
    static #field_8426: unknown;

    // 831 obf: d.dqn.j
    static #field_8427 = 0;

    // 831 obf: d.dqn.h
    static #field_8428 = 0;

    // 831 obf: d.dqn.g
    static #field_8429: ParticleEmitterRaw[] | null = null;

    // 831 obf: d.dqn.a
    static #field_8430 = 0;

    // 831 obf: d.dqn.d
    static #field_8431 = 0;

    // 831 obf: d.dqn.c
    static #field_8432: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 831 obf: d.dqn._kze
    static method_5954(): number {
        return ParticleRawLoader.#field_8427;
    }

    // 831 obf: d.dqn._oqn
    static method_5955(): number {
        return ParticleRawLoader.#field_8428;
    }

    // 831 obf: d.dqn._oqo
    static method_5956(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_8429;
    }

    // 831 obf: d.dqn._oqp
    static method_5957(): number {
        return ParticleRawLoader.#field_8431;
    }

    // 831 obf: d.dqn._oqq
    static method_5958(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_8432;
    }

    // 831 obf: d.dqn._bg
    static init(
        arg0: {
            // 831 obf: d._lja
            indexReady: (arg0: unknown) => unknown;

            // 831 obf: d._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 831 obf: d._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 831 obf: d.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_8423 = arg0;
        ParticleRawLoader.#field_8424 = arg1;
        ParticleRawLoader.#field_8425 = arg2;
        ParticleRawLoader.#field_8426 = arg3;
    }

    // 831 obf: d.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_8427 = 0;
        ParticleRawLoader.#field_8428 = 0;
        ParticleRawLoader.#field_8429 = null;
        ParticleRawLoader.#field_8430 = 0;
        ParticleRawLoader.#field_8431 = 0;
        ParticleRawLoader.#field_8432 = null;
    }

    // 831 obf: d.dqn._oqs
    static method_5959(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_8429![arg0];
    }

    // 831 obf: d.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_8423.indexReady(ParticleRawLoader.#field_8424)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_8429 === null) {
            const var3: unknown = ParticleRawLoader.#field_8423.groupReady(ParticleRawLoader.#field_8424, ParticleRawLoader.#field_8425);
            if (var3) {
                ParticleRawLoader.#field_8428 = ParticleRawLoader.#field_8423
                    .getIndex(ParticleRawLoader.#field_8424)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8425);
                ParticleRawLoader.#field_8429 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_8428 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_8428; var4++) {
                    var1 = ParticleRawLoader.#field_8423.getFile(
                        ParticleRawLoader.#field_8424,
                        ParticleRawLoader.#field_8425,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8429[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_8427++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_8432 === null) {
            const var5: unknown = ParticleRawLoader.#field_8423.groupReady(ParticleRawLoader.#field_8424, ParticleRawLoader.#field_8426);
            if (var5) {
                ParticleRawLoader.#field_8431 = ParticleRawLoader.#field_8423
                    .getIndex(ParticleRawLoader.#field_8424)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8426);
                ParticleRawLoader.#field_8432 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_8431 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_8431; var6++) {
                    var1 = ParticleRawLoader.#field_8423.getFile(
                        ParticleRawLoader.#field_8424,
                        ParticleRawLoader.#field_8426,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8432[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_8430++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

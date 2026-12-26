import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 780 obf: e.dqn.b
// 780 obf: e.dqn
export class ParticleRawLoader {
    // 780 obf: e.dqn.l
    static #field_8015: {
        // 780 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 780 obf: e._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 780 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 780 obf: e.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: e.dqn.k
    static #field_8016: unknown;

    // 780 obf: e.dqn.i
    static #field_8017: unknown;

    // 780 obf: e.dqn.e
    static #field_8018: unknown;

    // 780 obf: e.dqn.j
    static #field_8019 = 0;

    // 780 obf: e.dqn.h
    static #field_8020 = 0;

    // 780 obf: e.dqn.g
    static #field_8021: ParticleEmitterRaw[] | null = null;

    // 780 obf: e.dqn.a
    static #field_8022 = 0;

    // 780 obf: e.dqn.d
    static #field_8023 = 0;

    // 780 obf: e.dqn.c
    static #field_8024: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 780 obf: e.dqn._kze
    static method_5715(): number {
        return ParticleRawLoader.#field_8019;
    }

    // 780 obf: e.dqn._oqn
    static method_5716(): number {
        return ParticleRawLoader.#field_8020;
    }

    // 780 obf: e.dqn._oqo
    static method_5717(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_8021;
    }

    // 780 obf: e.dqn._oqp
    static method_5718(): number {
        return ParticleRawLoader.#field_8023;
    }

    // 780 obf: e.dqn._oqq
    static method_5719(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_8024;
    }

    // 780 obf: e.dqn._bg
    static init(
        arg0: {
            // 780 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 780 obf: e._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 780 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 780 obf: e.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_8015 = arg0;
        ParticleRawLoader.#field_8016 = arg1;
        ParticleRawLoader.#field_8017 = arg2;
        ParticleRawLoader.#field_8018 = arg3;
    }

    // 780 obf: e.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_8019 = 0;
        ParticleRawLoader.#field_8020 = 0;
        ParticleRawLoader.#field_8021 = null;
        ParticleRawLoader.#field_8022 = 0;
        ParticleRawLoader.#field_8023 = 0;
        ParticleRawLoader.#field_8024 = null;
    }

    // 780 obf: e.dqn._oqs
    static method_5720(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_8021![arg0];
    }

    // 780 obf: e.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_8015.indexReady(ParticleRawLoader.#field_8016)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_8021 === null) {
            const var3: unknown = ParticleRawLoader.#field_8015.groupReady(ParticleRawLoader.#field_8016, ParticleRawLoader.#field_8017);
            if (var3) {
                ParticleRawLoader.#field_8020 = ParticleRawLoader.#field_8015
                    .getIndex(ParticleRawLoader.#field_8016)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8017);
                ParticleRawLoader.#field_8021 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_8020 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_8020; var4++) {
                    var1 = ParticleRawLoader.#field_8015.getFile(
                        ParticleRawLoader.#field_8016,
                        ParticleRawLoader.#field_8017,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8021[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_8019++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_8024 === null) {
            const var5: unknown = ParticleRawLoader.#field_8015.groupReady(ParticleRawLoader.#field_8016, ParticleRawLoader.#field_8018);
            if (var5) {
                ParticleRawLoader.#field_8023 = ParticleRawLoader.#field_8015
                    .getIndex(ParticleRawLoader.#field_8016)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8018);
                ParticleRawLoader.#field_8024 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_8023 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_8023; var6++) {
                    var1 = ParticleRawLoader.#field_8015.getFile(
                        ParticleRawLoader.#field_8016,
                        ParticleRawLoader.#field_8018,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8024[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_8022++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

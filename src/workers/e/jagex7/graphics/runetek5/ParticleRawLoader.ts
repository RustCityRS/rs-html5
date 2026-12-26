import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 783 obf: e.dqn.b
// 783 obf: e.dqn
export class ParticleRawLoader {
    // 783 obf: e.dqn.l
    static #field_8043: {
        // 783 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 783 obf: e._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 783 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 783 obf: e.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: e.dqn.k
    static #field_8044: unknown;

    // 783 obf: e.dqn.i
    static #field_8045: unknown;

    // 783 obf: e.dqn.e
    static #field_8046: unknown;

    // 783 obf: e.dqn.j
    static #field_8047 = 0;

    // 783 obf: e.dqn.h
    static #field_8048 = 0;

    // 783 obf: e.dqn.g
    static #field_8049: ParticleEmitterRaw[] | null = null;

    // 783 obf: e.dqn.a
    static #field_8050 = 0;

    // 783 obf: e.dqn.d
    static #field_8051 = 0;

    // 783 obf: e.dqn.c
    static #field_8052: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 783 obf: e.dqn._kze
    static method_5744(): number {
        return ParticleRawLoader.#field_8047;
    }

    // 783 obf: e.dqn._oqn
    static method_5745(): number {
        return ParticleRawLoader.#field_8048;
    }

    // 783 obf: e.dqn._oqo
    static method_5746(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_8049;
    }

    // 783 obf: e.dqn._oqp
    static method_5747(): number {
        return ParticleRawLoader.#field_8051;
    }

    // 783 obf: e.dqn._oqq
    static method_5748(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_8052;
    }

    // 783 obf: e.dqn._bg
    static init(
        arg0: {
            // 783 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 783 obf: e._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 783 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 783 obf: e.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_8043 = arg0;
        ParticleRawLoader.#field_8044 = arg1;
        ParticleRawLoader.#field_8045 = arg2;
        ParticleRawLoader.#field_8046 = arg3;
    }

    // 783 obf: e.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_8047 = 0;
        ParticleRawLoader.#field_8048 = 0;
        ParticleRawLoader.#field_8049 = null;
        ParticleRawLoader.#field_8050 = 0;
        ParticleRawLoader.#field_8051 = 0;
        ParticleRawLoader.#field_8052 = null;
    }

    // 783 obf: e.dqn._oqs
    static method_5749(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_8049![arg0];
    }

    // 783 obf: e.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_8043.indexReady(ParticleRawLoader.#field_8044)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_8049 === null) {
            const var3: unknown = ParticleRawLoader.#field_8043.groupReady(ParticleRawLoader.#field_8044, ParticleRawLoader.#field_8045);
            if (var3) {
                ParticleRawLoader.#field_8048 = ParticleRawLoader.#field_8043
                    .getIndex(ParticleRawLoader.#field_8044)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8045);
                ParticleRawLoader.#field_8049 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_8048 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_8048; var4++) {
                    var1 = ParticleRawLoader.#field_8043.getFile(
                        ParticleRawLoader.#field_8044,
                        ParticleRawLoader.#field_8045,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8049[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_8047++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_8052 === null) {
            const var5: unknown = ParticleRawLoader.#field_8043.groupReady(ParticleRawLoader.#field_8044, ParticleRawLoader.#field_8046);
            if (var5) {
                ParticleRawLoader.#field_8051 = ParticleRawLoader.#field_8043
                    .getIndex(ParticleRawLoader.#field_8044)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8046);
                ParticleRawLoader.#field_8052 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_8051 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_8051; var6++) {
                    var1 = ParticleRawLoader.#field_8043.getFile(
                        ParticleRawLoader.#field_8044,
                        ParticleRawLoader.#field_8046,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8052[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_8050++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

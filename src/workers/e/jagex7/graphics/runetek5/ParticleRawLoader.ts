import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 789 obf: e.dqn.b
// 789 obf: e.dqn
export class ParticleRawLoader {
    // 789 obf: e.dqn.l
    static #field_8152: {
        // 789 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 789 obf: e._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 789 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 789 obf: e.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: e.dqn.k
    static #field_8153: unknown;

    // 789 obf: e.dqn.i
    static #field_8154: unknown;

    // 789 obf: e.dqn.e
    static #field_8155: unknown;

    // 789 obf: e.dqn.j
    static #field_8156 = 0;

    // 789 obf: e.dqn.h
    static #field_8157 = 0;

    // 789 obf: e.dqn.g
    static #field_8158: ParticleEmitterRaw[] | null = null;

    // 789 obf: e.dqn.a
    static #field_8159 = 0;

    // 789 obf: e.dqn.d
    static #field_8160 = 0;

    // 789 obf: e.dqn.c
    static #field_8161: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 789 obf: e.dqn._kze
    static method_5825(): number {
        return ParticleRawLoader.#field_8156;
    }

    // 789 obf: e.dqn._oqn
    static method_5826(): number {
        return ParticleRawLoader.#field_8157;
    }

    // 789 obf: e.dqn._oqo
    static method_5827(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_8158;
    }

    // 789 obf: e.dqn._oqp
    static method_5828(): number {
        return ParticleRawLoader.#field_8160;
    }

    // 789 obf: e.dqn._oqq
    static method_5829(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_8161;
    }

    // 789 obf: e.dqn._bg
    static init(
        arg0: {
            // 789 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 789 obf: e._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 789 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 789 obf: e.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_8152 = arg0;
        ParticleRawLoader.#field_8153 = arg1;
        ParticleRawLoader.#field_8154 = arg2;
        ParticleRawLoader.#field_8155 = arg3;
    }

    // 789 obf: e.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_8156 = 0;
        ParticleRawLoader.#field_8157 = 0;
        ParticleRawLoader.#field_8158 = null;
        ParticleRawLoader.#field_8159 = 0;
        ParticleRawLoader.#field_8160 = 0;
        ParticleRawLoader.#field_8161 = null;
    }

    // 789 obf: e.dqn._oqs
    static method_5830(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_8158![arg0];
    }

    // 789 obf: e.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_8152.indexReady(ParticleRawLoader.#field_8153)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_8158 === null) {
            const var3: unknown = ParticleRawLoader.#field_8152.groupReady(ParticleRawLoader.#field_8153, ParticleRawLoader.#field_8154);
            if (var3) {
                ParticleRawLoader.#field_8157 = ParticleRawLoader.#field_8152
                    .getIndex(ParticleRawLoader.#field_8153)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8154);
                ParticleRawLoader.#field_8158 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_8157 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_8157; var4++) {
                    var1 = ParticleRawLoader.#field_8152.getFile(
                        ParticleRawLoader.#field_8153,
                        ParticleRawLoader.#field_8154,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8158[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_8156++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_8161 === null) {
            const var5: unknown = ParticleRawLoader.#field_8152.groupReady(ParticleRawLoader.#field_8153, ParticleRawLoader.#field_8155);
            if (var5) {
                ParticleRawLoader.#field_8160 = ParticleRawLoader.#field_8152
                    .getIndex(ParticleRawLoader.#field_8153)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8155);
                ParticleRawLoader.#field_8161 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_8160 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_8160; var6++) {
                    var1 = ParticleRawLoader.#field_8152.getFile(
                        ParticleRawLoader.#field_8153,
                        ParticleRawLoader.#field_8155,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8161[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_8159++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 855 obf: f.dqn.b
// 855 obf: f.dqn
export class ParticleRawLoader {
    // 855 obf: f.dqn.l
    static #field_8351: {
        // 855 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 855 obf: f._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 855 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 855 obf: f.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: f.dqn.k
    static #field_8352: unknown;

    // 855 obf: f.dqn.i
    static #field_8353: unknown;

    // 855 obf: f.dqn.e
    static #field_8354: unknown;

    // 855 obf: f.dqn.j
    static #field_8355 = 0;

    // 855 obf: f.dqn.h
    static #field_8356 = 0;

    // 855 obf: f.dqn.g
    static #field_8357: ParticleEmitterRaw[] | null = null;

    // 855 obf: f.dqn.a
    static #field_8358 = 0;

    // 855 obf: f.dqn.d
    static #field_8359 = 0;

    // 855 obf: f.dqn.c
    static #field_8360: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 855 obf: f.dqn._kze
    static method_5969(): number {
        return ParticleRawLoader.#field_8355;
    }

    // 855 obf: f.dqn._oqn
    static method_5970(): number {
        return ParticleRawLoader.#field_8356;
    }

    // 855 obf: f.dqn._oqo
    static method_5971(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_8357;
    }

    // 855 obf: f.dqn._oqp
    static method_5972(): number {
        return ParticleRawLoader.#field_8359;
    }

    // 855 obf: f.dqn._oqq
    static method_5973(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_8360;
    }

    // 855 obf: f.dqn._bg
    static init(
        arg0: {
            // 855 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 855 obf: f._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 855 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 855 obf: f.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_8351 = arg0;
        ParticleRawLoader.#field_8352 = arg1;
        ParticleRawLoader.#field_8353 = arg2;
        ParticleRawLoader.#field_8354 = arg3;
    }

    // 855 obf: f.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_8355 = 0;
        ParticleRawLoader.#field_8356 = 0;
        ParticleRawLoader.#field_8357 = null;
        ParticleRawLoader.#field_8358 = 0;
        ParticleRawLoader.#field_8359 = 0;
        ParticleRawLoader.#field_8360 = null;
    }

    // 855 obf: f.dqn._oqs
    static method_5974(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_8357![arg0];
    }

    // 855 obf: f.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_8351.indexReady(ParticleRawLoader.#field_8352)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_8357 === null) {
            const var3: unknown = ParticleRawLoader.#field_8351.groupReady(ParticleRawLoader.#field_8352, ParticleRawLoader.#field_8353);
            if (var3) {
                ParticleRawLoader.#field_8356 = ParticleRawLoader.#field_8351
                    .getIndex(ParticleRawLoader.#field_8352)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8353);
                ParticleRawLoader.#field_8357 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_8356 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_8356; var4++) {
                    var1 = ParticleRawLoader.#field_8351.getFile(
                        ParticleRawLoader.#field_8352,
                        ParticleRawLoader.#field_8353,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8357[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_8355++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_8360 === null) {
            const var5: unknown = ParticleRawLoader.#field_8351.groupReady(ParticleRawLoader.#field_8352, ParticleRawLoader.#field_8354);
            if (var5) {
                ParticleRawLoader.#field_8359 = ParticleRawLoader.#field_8351
                    .getIndex(ParticleRawLoader.#field_8352)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_8354);
                ParticleRawLoader.#field_8360 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_8359 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_8359; var6++) {
                    var1 = ParticleRawLoader.#field_8351.getFile(
                        ParticleRawLoader.#field_8352,
                        ParticleRawLoader.#field_8354,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_8360[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_8358++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

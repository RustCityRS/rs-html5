import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 858 obf: f.dqn.b
// 858 obf: f.dqn
export class ParticleRawLoader {
    // 858 obf: f.dqn.l
    static #field_6635: {
        // 858 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: f._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 858 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 858 obf: f.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 858 obf: f.dqn.k
    static #field_6636: unknown;

    // 858 obf: f.dqn.i
    static #field_6637: unknown;

    // 858 obf: f.dqn.e
    static #field_6638: unknown;

    // 858 obf: f.dqn.j
    static #field_6639 = 0;

    // 858 obf: f.dqn.h
    static #field_6640 = 0;

    // 858 obf: f.dqn.g
    static #field_6641: ParticleEmitterRaw[] | null = null;

    // 858 obf: f.dqn.a
    static #field_6642 = 0;

    // 858 obf: f.dqn.d
    static #field_6643 = 0;

    // 858 obf: f.dqn.c
    static #field_6644: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 858 obf: f.dqn._kze
    static method_4778(): number {
        return ParticleRawLoader.#field_6639;
    }

    // 858 obf: f.dqn._oqn
    static method_4779(): number {
        return ParticleRawLoader.#field_6640;
    }

    // 858 obf: f.dqn._oqo
    static method_4780(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_6641;
    }

    // 858 obf: f.dqn._oqp
    static method_4781(): number {
        return ParticleRawLoader.#field_6643;
    }

    // 858 obf: f.dqn._oqq
    static method_4782(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_6644;
    }

    // 858 obf: f.dqn._bg
    static init(
        arg0: {
            // 858 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 858 obf: f._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 858 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 858 obf: f.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_6635 = arg0;
        ParticleRawLoader.#field_6636 = arg1;
        ParticleRawLoader.#field_6637 = arg2;
        ParticleRawLoader.#field_6638 = arg3;
    }

    // 858 obf: f.dqn._kb
    static destroy(): void {
        ParticleRawLoader.#field_6639 = 0;
        ParticleRawLoader.#field_6640 = 0;
        ParticleRawLoader.#field_6641 = null;
        ParticleRawLoader.#field_6642 = 0;
        ParticleRawLoader.#field_6643 = 0;
        ParticleRawLoader.#field_6644 = null;
    }

    // 858 obf: f.dqn._oqs
    static method_4783(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_6641![arg0];
    }

    // 858 obf: f.dqn._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_6635.indexReady(ParticleRawLoader.#field_6636)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_6641 === null) {
            const var3: unknown = ParticleRawLoader.#field_6635.groupReady(ParticleRawLoader.#field_6636, ParticleRawLoader.#field_6637);
            if (var3) {
                ParticleRawLoader.#field_6640 = ParticleRawLoader.#field_6635
                    .getIndex(ParticleRawLoader.#field_6636)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_6637);
                ParticleRawLoader.#field_6641 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_6640 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_6640; var4++) {
                    var1 = ParticleRawLoader.#field_6635.getFile(
                        ParticleRawLoader.#field_6636,
                        ParticleRawLoader.#field_6637,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_6641[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_6639++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_6644 === null) {
            const var5: unknown = ParticleRawLoader.#field_6635.groupReady(ParticleRawLoader.#field_6636, ParticleRawLoader.#field_6638);
            if (var5) {
                ParticleRawLoader.#field_6643 = ParticleRawLoader.#field_6635
                    .getIndex(ParticleRawLoader.#field_6636)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_6638);
                ParticleRawLoader.#field_6644 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_6643 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_6643; var6++) {
                    var1 = ParticleRawLoader.#field_6635.getFile(
                        ParticleRawLoader.#field_6636,
                        ParticleRawLoader.#field_6638,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_6644[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_6642++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

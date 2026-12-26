import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 822 obf: g.ezv.b
// 822 obf: g.ezv
export class ParticleRawLoader {
    // 822 obf: g.ezv.l
    static #field_9632: {
        // 822 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 822 obf: g._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 822 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 822 obf: g.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: g.ezv.k
    static #field_9633: unknown;

    // 822 obf: g.ezv.i
    static #field_9634: unknown;

    // 822 obf: g.ezv.e
    static #field_9635: unknown;

    // 822 obf: g.ezv.j
    static #field_9636 = 0;

    // 822 obf: g.ezv.h
    static #field_9637 = 0;

    // 822 obf: g.ezv.g
    static #field_9638: ParticleEmitterRaw[] | null = null;

    // 822 obf: g.ezv.a
    static #field_9639 = 0;

    // 822 obf: g.ezv.d
    static #field_9640 = 0;

    // 822 obf: g.ezv.c
    static #field_9641: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 822 obf: g.ezv._kze
    static method_6851(): number {
        return ParticleRawLoader.#field_9636;
    }

    // 822 obf: g.ezv._oqn
    static method_6852(): number {
        return ParticleRawLoader.#field_9637;
    }

    // 822 obf: g.ezv._oqo
    static method_6853(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_9638;
    }

    // 822 obf: g.ezv._oqp
    static method_6854(): number {
        return ParticleRawLoader.#field_9640;
    }

    // 822 obf: g.ezv._oqq
    static method_6855(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_9641;
    }

    // 822 obf: g.ezv._bg
    static init(
        arg0: {
            // 822 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 822 obf: g._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 822 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 822 obf: g.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_9632 = arg0;
        ParticleRawLoader.#field_9633 = arg1;
        ParticleRawLoader.#field_9634 = arg2;
        ParticleRawLoader.#field_9635 = arg3;
    }

    // 822 obf: g.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_9636 = 0;
        ParticleRawLoader.#field_9637 = 0;
        ParticleRawLoader.#field_9638 = null;
        ParticleRawLoader.#field_9639 = 0;
        ParticleRawLoader.#field_9640 = 0;
        ParticleRawLoader.#field_9641 = null;
    }

    // 822 obf: g.ezv._oqs
    static method_6856(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_9638![arg0];
    }

    // 822 obf: g.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_9632.indexReady(ParticleRawLoader.#field_9633)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_9638 === null) {
            const var3: unknown = ParticleRawLoader.#field_9632.groupReady(ParticleRawLoader.#field_9633, ParticleRawLoader.#field_9634);
            if (var3) {
                ParticleRawLoader.#field_9637 = ParticleRawLoader.#field_9632
                    .getIndex(ParticleRawLoader.#field_9633)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9634);
                ParticleRawLoader.#field_9638 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_9637 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_9637; var4++) {
                    var1 = ParticleRawLoader.#field_9632.getFile(
                        ParticleRawLoader.#field_9633,
                        ParticleRawLoader.#field_9634,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9638[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_9636++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_9641 === null) {
            const var5: unknown = ParticleRawLoader.#field_9632.groupReady(ParticleRawLoader.#field_9633, ParticleRawLoader.#field_9635);
            if (var5) {
                ParticleRawLoader.#field_9640 = ParticleRawLoader.#field_9632
                    .getIndex(ParticleRawLoader.#field_9633)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9635);
                ParticleRawLoader.#field_9641 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_9640 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_9640; var6++) {
                    var1 = ParticleRawLoader.#field_9632.getFile(
                        ParticleRawLoader.#field_9633,
                        ParticleRawLoader.#field_9635,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9641[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_9639++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 855 obf: h.ezv.b
// 855 obf: h.ezv
export class ParticleRawLoader {
    // 855 obf: h.ezv.l
    static #field_9605: {
        // 855 obf: h._lja
        indexReady: (arg0: unknown) => unknown;

        // 855 obf: h._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 855 obf: h._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 855 obf: h.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: h.ezv.k
    static #field_9606: unknown;

    // 855 obf: h.ezv.i
    static #field_9607: unknown;

    // 855 obf: h.ezv.e
    static #field_9608: unknown;

    // 855 obf: h.ezv.j
    static #field_9609 = 0;

    // 855 obf: h.ezv.h
    static #field_9610 = 0;

    // 855 obf: h.ezv.g
    static #field_9611: ParticleEmitterRaw[] | null = null;

    // 855 obf: h.ezv.a
    static #field_9612 = 0;

    // 855 obf: h.ezv.d
    static #field_9613 = 0;

    // 855 obf: h.ezv.c
    static #field_9614: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 855 obf: h.ezv._kze
    static method_6840(): number {
        return ParticleRawLoader.#field_9609;
    }

    // 855 obf: h.ezv._oqn
    static method_6841(): number {
        return ParticleRawLoader.#field_9610;
    }

    // 855 obf: h.ezv._oqo
    static method_6842(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_9611;
    }

    // 855 obf: h.ezv._oqp
    static method_6843(): number {
        return ParticleRawLoader.#field_9613;
    }

    // 855 obf: h.ezv._oqq
    static method_6844(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_9614;
    }

    // 855 obf: h.ezv._bg
    static init(
        arg0: {
            // 855 obf: h._lja
            indexReady: (arg0: unknown) => unknown;

            // 855 obf: h._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 855 obf: h._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 855 obf: h.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_9605 = arg0;
        ParticleRawLoader.#field_9606 = arg1;
        ParticleRawLoader.#field_9607 = arg2;
        ParticleRawLoader.#field_9608 = arg3;
    }

    // 855 obf: h.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_9609 = 0;
        ParticleRawLoader.#field_9610 = 0;
        ParticleRawLoader.#field_9611 = null;
        ParticleRawLoader.#field_9612 = 0;
        ParticleRawLoader.#field_9613 = 0;
        ParticleRawLoader.#field_9614 = null;
    }

    // 855 obf: h.ezv._oqs
    static method_6845(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_9611![arg0];
    }

    // 855 obf: h.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_9605.indexReady(ParticleRawLoader.#field_9606)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_9611 === null) {
            const var3: unknown = ParticleRawLoader.#field_9605.groupReady(ParticleRawLoader.#field_9606, ParticleRawLoader.#field_9607);
            if (var3) {
                ParticleRawLoader.#field_9610 = ParticleRawLoader.#field_9605
                    .getIndex(ParticleRawLoader.#field_9606)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9607);
                ParticleRawLoader.#field_9611 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_9610 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_9610; var4++) {
                    var1 = ParticleRawLoader.#field_9605.getFile(
                        ParticleRawLoader.#field_9606,
                        ParticleRawLoader.#field_9607,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9611[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_9609++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_9614 === null) {
            const var5: unknown = ParticleRawLoader.#field_9605.groupReady(ParticleRawLoader.#field_9606, ParticleRawLoader.#field_9608);
            if (var5) {
                ParticleRawLoader.#field_9613 = ParticleRawLoader.#field_9605
                    .getIndex(ParticleRawLoader.#field_9606)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9608);
                ParticleRawLoader.#field_9614 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_9613 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_9613; var6++) {
                    var1 = ParticleRawLoader.#field_9605.getFile(
                        ParticleRawLoader.#field_9606,
                        ParticleRawLoader.#field_9608,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9614[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_9612++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

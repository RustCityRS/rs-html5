import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 831 obf: f.ezv.b
// 831 obf: f.ezv
export class ParticleRawLoader {
    // 831 obf: f.ezv.l
    static #field_9675: {
        // 831 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 831 obf: f._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 831 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 831 obf: f.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: f.ezv.k
    static #field_9676: unknown;

    // 831 obf: f.ezv.i
    static #field_9677: unknown;

    // 831 obf: f.ezv.e
    static #field_9678: unknown;

    // 831 obf: f.ezv.j
    static #field_9679 = 0;

    // 831 obf: f.ezv.h
    static #field_9680 = 0;

    // 831 obf: f.ezv.g
    static #field_9681: ParticleEmitterRaw[] | null = null;

    // 831 obf: f.ezv.a
    static #field_9682 = 0;

    // 831 obf: f.ezv.d
    static #field_9683 = 0;

    // 831 obf: f.ezv.c
    static #field_9684: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 831 obf: f.ezv._kze
    static method_6827(): number {
        return ParticleRawLoader.#field_9679;
    }

    // 831 obf: f.ezv._oqn
    static method_6828(): number {
        return ParticleRawLoader.#field_9680;
    }

    // 831 obf: f.ezv._oqo
    static method_6829(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_9681;
    }

    // 831 obf: f.ezv._oqp
    static method_6830(): number {
        return ParticleRawLoader.#field_9683;
    }

    // 831 obf: f.ezv._oqq
    static method_6831(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_9684;
    }

    // 831 obf: f.ezv._bg
    static init(
        arg0: {
            // 831 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 831 obf: f._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 831 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 831 obf: f.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_9675 = arg0;
        ParticleRawLoader.#field_9676 = arg1;
        ParticleRawLoader.#field_9677 = arg2;
        ParticleRawLoader.#field_9678 = arg3;
    }

    // 831 obf: f.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_9679 = 0;
        ParticleRawLoader.#field_9680 = 0;
        ParticleRawLoader.#field_9681 = null;
        ParticleRawLoader.#field_9682 = 0;
        ParticleRawLoader.#field_9683 = 0;
        ParticleRawLoader.#field_9684 = null;
    }

    // 831 obf: f.ezv._oqs
    static method_6832(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_9681![arg0];
    }

    // 831 obf: f.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_9675.indexReady(ParticleRawLoader.#field_9676)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_9681 === null) {
            const var3: unknown = ParticleRawLoader.#field_9675.groupReady(ParticleRawLoader.#field_9676, ParticleRawLoader.#field_9677);
            if (var3) {
                ParticleRawLoader.#field_9680 = ParticleRawLoader.#field_9675
                    .getIndex(ParticleRawLoader.#field_9676)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9677);
                ParticleRawLoader.#field_9681 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_9680 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_9680; var4++) {
                    var1 = ParticleRawLoader.#field_9675.getFile(
                        ParticleRawLoader.#field_9676,
                        ParticleRawLoader.#field_9677,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9681[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_9679++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_9684 === null) {
            const var5: unknown = ParticleRawLoader.#field_9675.groupReady(ParticleRawLoader.#field_9676, ParticleRawLoader.#field_9678);
            if (var5) {
                ParticleRawLoader.#field_9683 = ParticleRawLoader.#field_9675
                    .getIndex(ParticleRawLoader.#field_9676)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9678);
                ParticleRawLoader.#field_9684 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_9683 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_9683; var6++) {
                    var1 = ParticleRawLoader.#field_9675.getFile(
                        ParticleRawLoader.#field_9676,
                        ParticleRawLoader.#field_9678,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9684[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_9682++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

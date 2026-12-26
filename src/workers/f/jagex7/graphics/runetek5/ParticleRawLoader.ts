import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 789 obf: f.ezv.b
// 789 obf: f.ezv
export class ParticleRawLoader {
    // 789 obf: f.ezv.l
    static #field_9403: {
        // 789 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 789 obf: f._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 789 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 789 obf: f.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: f.ezv.k
    static #field_9404: unknown;

    // 789 obf: f.ezv.i
    static #field_9405: unknown;

    // 789 obf: f.ezv.e
    static #field_9406: unknown;

    // 789 obf: f.ezv.j
    static #field_9407 = 0;

    // 789 obf: f.ezv.h
    static #field_9408 = 0;

    // 789 obf: f.ezv.g
    static #field_9409: ParticleEmitterRaw[] | null = null;

    // 789 obf: f.ezv.a
    static #field_9410 = 0;

    // 789 obf: f.ezv.d
    static #field_9411 = 0;

    // 789 obf: f.ezv.c
    static #field_9412: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 789 obf: f.ezv._kze
    static method_6696(): number {
        return ParticleRawLoader.#field_9407;
    }

    // 789 obf: f.ezv._oqn
    static method_6697(): number {
        return ParticleRawLoader.#field_9408;
    }

    // 789 obf: f.ezv._oqo
    static method_6698(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_9409;
    }

    // 789 obf: f.ezv._oqp
    static method_6699(): number {
        return ParticleRawLoader.#field_9411;
    }

    // 789 obf: f.ezv._oqq
    static method_6700(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_9412;
    }

    // 789 obf: f.ezv._bg
    static init(
        arg0: {
            // 789 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 789 obf: f._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 789 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 789 obf: f.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_9403 = arg0;
        ParticleRawLoader.#field_9404 = arg1;
        ParticleRawLoader.#field_9405 = arg2;
        ParticleRawLoader.#field_9406 = arg3;
    }

    // 789 obf: f.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_9407 = 0;
        ParticleRawLoader.#field_9408 = 0;
        ParticleRawLoader.#field_9409 = null;
        ParticleRawLoader.#field_9410 = 0;
        ParticleRawLoader.#field_9411 = 0;
        ParticleRawLoader.#field_9412 = null;
    }

    // 789 obf: f.ezv._oqs
    static method_6701(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_9409![arg0];
    }

    // 789 obf: f.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_9403.indexReady(ParticleRawLoader.#field_9404)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_9409 === null) {
            const var3: unknown = ParticleRawLoader.#field_9403.groupReady(ParticleRawLoader.#field_9404, ParticleRawLoader.#field_9405);
            if (var3) {
                ParticleRawLoader.#field_9408 = ParticleRawLoader.#field_9403
                    .getIndex(ParticleRawLoader.#field_9404)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9405);
                ParticleRawLoader.#field_9409 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_9408 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_9408; var4++) {
                    var1 = ParticleRawLoader.#field_9403.getFile(
                        ParticleRawLoader.#field_9404,
                        ParticleRawLoader.#field_9405,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9409[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_9407++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_9412 === null) {
            const var5: unknown = ParticleRawLoader.#field_9403.groupReady(ParticleRawLoader.#field_9404, ParticleRawLoader.#field_9406);
            if (var5) {
                ParticleRawLoader.#field_9411 = ParticleRawLoader.#field_9403
                    .getIndex(ParticleRawLoader.#field_9404)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9406);
                ParticleRawLoader.#field_9412 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_9411 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_9411; var6++) {
                    var1 = ParticleRawLoader.#field_9403.getFile(
                        ParticleRawLoader.#field_9404,
                        ParticleRawLoader.#field_9406,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9412[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_9410++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

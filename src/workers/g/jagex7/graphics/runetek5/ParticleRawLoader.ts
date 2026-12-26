import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 783 obf: g.ezv.b
// 783 obf: g.ezv
export class ParticleRawLoader {
    // 783 obf: g.ezv.l
    static #field_9292: {
        // 783 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 783 obf: g._lje
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 783 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 783 obf: g.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: g.ezv.k
    static #field_9293: unknown;

    // 783 obf: g.ezv.i
    static #field_9294: unknown;

    // 783 obf: g.ezv.e
    static #field_9295: unknown;

    // 783 obf: g.ezv.j
    static #field_9296 = 0;

    // 783 obf: g.ezv.h
    static #field_9297 = 0;

    // 783 obf: g.ezv.g
    static #field_9298: ParticleEmitterRaw[] | null = null;

    // 783 obf: g.ezv.a
    static #field_9299 = 0;

    // 783 obf: g.ezv.d
    static #field_9300 = 0;

    // 783 obf: g.ezv.c
    static #field_9301: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 783 obf: g.ezv._kze
    static method_6612(): number {
        return ParticleRawLoader.#field_9296;
    }

    // 783 obf: g.ezv._oqn
    static method_6613(): number {
        return ParticleRawLoader.#field_9297;
    }

    // 783 obf: g.ezv._oqo
    static method_6614(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_9298;
    }

    // 783 obf: g.ezv._oqp
    static method_6615(): number {
        return ParticleRawLoader.#field_9300;
    }

    // 783 obf: g.ezv._oqq
    static method_6616(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_9301;
    }

    // 783 obf: g.ezv._bg
    static init(
        arg0: {
            // 783 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 783 obf: g._lje
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 783 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 783 obf: g.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void {
        ParticleRawLoader.#field_9292 = arg0;
        ParticleRawLoader.#field_9293 = arg1;
        ParticleRawLoader.#field_9294 = arg2;
        ParticleRawLoader.#field_9295 = arg3;
    }

    // 783 obf: g.ezv._kb
    static destroy(): void {
        ParticleRawLoader.#field_9296 = 0;
        ParticleRawLoader.#field_9297 = 0;
        ParticleRawLoader.#field_9298 = null;
        ParticleRawLoader.#field_9299 = 0;
        ParticleRawLoader.#field_9300 = 0;
        ParticleRawLoader.#field_9301 = null;
    }

    // 783 obf: g.ezv._oqs
    static method_6617(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_9298![arg0];
    }

    // 783 obf: g.ezv._qf
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_9292.indexReady(ParticleRawLoader.#field_9293)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_9298 === null) {
            const var3: unknown = ParticleRawLoader.#field_9292.groupReady(ParticleRawLoader.#field_9293, ParticleRawLoader.#field_9294);
            if (var3) {
                ParticleRawLoader.#field_9297 = ParticleRawLoader.#field_9292
                    .getIndex(ParticleRawLoader.#field_9293)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9294);
                ParticleRawLoader.#field_9298 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_9297 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_9297; var4++) {
                    var1 = ParticleRawLoader.#field_9292.getFile(
                        ParticleRawLoader.#field_9293,
                        ParticleRawLoader.#field_9294,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9298[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_9296++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_9301 === null) {
            const var5: unknown = ParticleRawLoader.#field_9292.groupReady(ParticleRawLoader.#field_9293, ParticleRawLoader.#field_9295);
            if (var5) {
                ParticleRawLoader.#field_9300 = ParticleRawLoader.#field_9292
                    .getIndex(ParticleRawLoader.#field_9293)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_9295);
                ParticleRawLoader.#field_9301 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_9300 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_9300; var6++) {
                    var1 = ParticleRawLoader.#field_9292.getFile(
                        ParticleRawLoader.#field_9293,
                        ParticleRawLoader.#field_9295,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_9301[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_9299++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

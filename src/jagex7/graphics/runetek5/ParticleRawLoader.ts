import type { Packet } from '../../bytepacking/Packet';
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ParticleEffectorRaw } from './ParticleEffectorRaw';
import { ParticleEmitterRaw } from './ParticleEmitterRaw';

// 858 obf: bootstrap.bve.d
// 858 obf: bootstrap.bve
export class ParticleRawLoader {
    // Candidate method: _bf = init
    // 858 obf: bootstrap.bve.m
    static #field_2617: {
        // 858 obf: bootstrap._ubg
        indexReady: (arg0: Js5ArchiveSettings | undefined) => boolean;

        // 858 obf: bootstrap._ubm
        groupReady: (arg0: Js5ArchiveSettings, arg1: number) => boolean | undefined;

        // 858 obf: bootstrap._qia
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: unknown) => number };

        // 858 obf: bootstrap.getFile
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    // 858 obf: bootstrap.bve.k
    static #field_2618: Js5ArchiveSettings;

    // 858 obf: bootstrap.bve.j
    static #field_2619: number;

    // 858 obf: bootstrap.bve.i
    static #field_2620: number;

    // 858 obf: bootstrap.bve.h
    static #field_2621 = 0;

    // 858 obf: bootstrap.bve.g
    static #field_2622 = 0;

    // 858 obf: bootstrap.bve.e
    static #field_2623: ParticleEmitterRaw[] | null = null;

    // 858 obf: bootstrap.bve.c
    static #field_2624 = 0;

    // 858 obf: bootstrap.bve.b
    static #field_2625 = 0;

    // 858 obf: bootstrap.bve.a
    static #field_2626: ParticleEffectorRaw[] | null = null;

    private constructor() {}

    // 858 obf: bootstrap.bve._ixy
    static method_77(): number {
        return ParticleRawLoader.#field_2621;
    }

    // 858 obf: bootstrap.bve._iya
    static method_78(): number {
        return ParticleRawLoader.#field_2622;
    }

    // 858 obf: bootstrap.bve._iyc
    static method_79(): ParticleEmitterRaw[] | null {
        return ParticleRawLoader.#field_2623;
    }

    // 858 obf: bootstrap.bve._iye
    static method_80(): number {
        return ParticleRawLoader.#field_2625;
    }

    // 858 obf: bootstrap.bve._iyg
    static method_81(): ParticleEffectorRaw[] | null {
        return ParticleRawLoader.#field_2626;
    }

    // 858 obf: bootstrap.bve._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._ubg
            indexReady: (arg0: Js5ArchiveSettings | undefined) => boolean;

            // 858 obf: bootstrap._ubm
            groupReady: (arg0: Js5ArchiveSettings, arg1: number) => boolean | undefined;

            // 858 obf: bootstrap._qia
            getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 858 obf: bootstrap.getFile
            getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
        },
        arg1: Js5ArchiveSettings,
        arg2: number,
        arg3: number
    ): void {
        ParticleRawLoader.#field_2617 = arg0;
        ParticleRawLoader.#field_2618 = arg1;
        ParticleRawLoader.#field_2619 = arg2;
        ParticleRawLoader.#field_2620 = arg3;
    }

    // 858 obf: bootstrap.bve._iv
    static destroy(): void {
        ParticleRawLoader.#field_2621 = 0;
        ParticleRawLoader.#field_2622 = 0;
        ParticleRawLoader.#field_2623 = null;
        ParticleRawLoader.#field_2624 = 0;
        ParticleRawLoader.#field_2625 = 0;
        ParticleRawLoader.#field_2626 = null;
    }

    // 858 obf: bootstrap.bve._iyi
    static method_82(arg0: number): ParticleEmitterRaw {
        return ParticleRawLoader.#field_2623![arg0];
    }

    // 858 obf: bootstrap.bve._pk
    static service(): boolean {
        let var1: unknown;

        if (!ParticleRawLoader.#field_2617.indexReady(ParticleRawLoader.#field_2618)) {
            return false;
        }
        let var2 = true;
        if (ParticleRawLoader.#field_2623 === null) {
            const var3: unknown = ParticleRawLoader.#field_2617.groupReady(ParticleRawLoader.#field_2618, ParticleRawLoader.#field_2619);
            if (var3) {
                ParticleRawLoader.#field_2622 = ParticleRawLoader.#field_2617
                    .getIndex(ParticleRawLoader.#field_2618)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_2619);
                ParticleRawLoader.#field_2623 = new Array<ParticleEmitterRaw>(ParticleRawLoader.#field_2622 + 1);
                for (let var4 = 0; var4 < ParticleRawLoader.#field_2622; var4++) {
                    var1 = ParticleRawLoader.#field_2617.getFile(
                        ParticleRawLoader.#field_2618,
                        ParticleRawLoader.#field_2619,
                        var4,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_2623[var4] = new (
                            ParticleEmitterRaw as (new (arg0: typeof var1) => ParticleEmitterRaw) & typeof ParticleEmitterRaw
                        )(var1);
                        ParticleRawLoader.#field_2621++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        if (ParticleRawLoader.#field_2626 === null) {
            const var5: unknown = ParticleRawLoader.#field_2617.groupReady(ParticleRawLoader.#field_2618, ParticleRawLoader.#field_2620);
            if (var5) {
                ParticleRawLoader.#field_2625 = ParticleRawLoader.#field_2617
                    .getIndex(ParticleRawLoader.#field_2618)
                    .getGroupFileArrayLength(ParticleRawLoader.#field_2620);
                ParticleRawLoader.#field_2626 = new Array<ParticleEffectorRaw>(ParticleRawLoader.#field_2625 + 1);
                for (let var6 = 0; var6 < ParticleRawLoader.#field_2625; var6++) {
                    var1 = ParticleRawLoader.#field_2617.getFile(
                        ParticleRawLoader.#field_2618,
                        ParticleRawLoader.#field_2620,
                        var6,
                        Js5FetchPriority.COPY
                    );
                    if (var1 !== undefined) {
                        ParticleRawLoader.#field_2626[var6] = new (
                            ParticleEffectorRaw as (new (arg0: typeof var1) => ParticleEffectorRaw) & typeof ParticleEffectorRaw
                        )(var1);
                        ParticleRawLoader.#field_2624++;
                    }
                }
            } else {
                var2 = false;
            }
        }
        return var2;
    }
}

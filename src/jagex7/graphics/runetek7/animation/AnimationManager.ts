import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bg = init

// 783 obf: bootstrap.bkn.b
// 783 obf: bootstrap.bkn
export class AnimationManager {
    // 783 obf: bootstrap.bkn.i
    static #field_4996: {
        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 783 obf: bootstrap.bkn.e
    static #field_4997: unknown;

    // 783 obf: bootstrap.bkn.c
    static #field_4998: unknown;

    private constructor() {}

    // 783 obf: bootstrap.bkn._mlb
    static method_1533(): Animation {
        return AnimationManager.#field_4999;
    }

    // 783 obf: bootstrap.bkn._mld
    static method_1534(): Float32Array {
        return AnimationManager.#field_5000;
    }

    // 783 obf: bootstrap.bkn._mle
    static method_1535(): Float32Array {
        return AnimationManager.#field_5001;
    }

    // 783 obf: bootstrap.bkn._mlg
    static method_1536(): Float32Array {
        return AnimationManager.#field_5002;
    }

    // 783 obf: bootstrap.bkn._mlh
    static method_1537(): boolean {
        return AnimationManager.#field_5003;
    }

    // 783 obf: bootstrap.bkn._mli
    static method_1538(arg0: boolean): void {
        AnimationManager.#field_5003 = arg0;
    }

    // 783 obf: bootstrap.bkn._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 783 obf: bootstrap._cox
        field_1568: unknown;
        // 783 obf: bootstrap._coz
        field_1569: unknown;
    }): void {
        AnimationManager.#field_4996 = arg0.js5ResourceProvider;
        AnimationManager.#field_4997 = arg0.field_1568;
        AnimationManager.#field_4998 = arg0.field_1569;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.field_854; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_5000[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 783 obf: bootstrap.bkn._mlk
    static method_1539(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_4996.getFile(AnimationManager.#field_4998, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return new (
            Animation as (new (
                arg0: typeof AnimationManager,
                arg1_2: undefined,
                arg2: undefined,
                arg3: undefined,
                arg4: typeof var1,
                arg5: typeof arg1
            ) => Animation) &
                typeof Animation
        )(AnimationManager, undefined, undefined, undefined, var1, arg1);
    }

    // 783 obf: bootstrap.bkn._mlm
    static method_1540(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_4996.getFile(AnimationManager.#field_4997, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 783 obf: bootstrap.bkn._mlo
    static method_1541(arg0: unknown, arg1: unknown, arg2: unknown): Animation {
        return new (
            Animation as (new (
                arg0: typeof AnimationManager,
                arg1_2: unknown[] | undefined,
                arg2_2: typeof arg1,
                arg3: typeof arg2
            ) => Animation) &
                typeof Animation
        )(AnimationManager, arg0 as unknown[] | undefined, arg1, arg2);
    }

    // 783 obf: bootstrap.bkn.a
    static readonly #field_4999 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 783 obf: bootstrap.bkn.g
    static readonly #field_5000 = new Float32Array(AnimationConstants.field_854 * 3 * 4);

    // 783 obf: bootstrap.bkn.j
    static readonly #field_5001 = new Float32Array(AnimationConstants.field_855 * 4);

    // 783 obf: bootstrap.bkn.h
    static readonly #field_5002 = new Float32Array(AnimationConstants.field_856 * 4);

    // 783 obf: bootstrap.bkn.d
    static #field_5003 = true;
}

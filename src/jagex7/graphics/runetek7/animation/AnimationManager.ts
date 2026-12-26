import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bg = init

// 854 obf: bootstrap.mh.d
// 854 obf: bootstrap.mh
export class AnimationManager {
    // 854 obf: bootstrap.mh.h
    static #field_4809: {
        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 854 obf: bootstrap.mh.c
    static #field_4810: unknown;

    // 854 obf: bootstrap.mh.b
    static #field_4811: unknown;

    private constructor() {}

    // 854 obf: bootstrap.mh._naf
    static method_938(): Animation {
        return AnimationManager.#field_4812;
    }

    // 854 obf: bootstrap.mh._nah
    static method_939(): Float32Array {
        return AnimationManager.#field_4813;
    }

    // 854 obf: bootstrap.mh._naj
    static method_940(): Float32Array {
        return AnimationManager.#field_4814;
    }

    // 854 obf: bootstrap.mh._nal
    static method_941(): Float32Array {
        return AnimationManager.#field_4815;
    }

    // 854 obf: bootstrap.mh._nan
    static method_942(): boolean {
        return AnimationManager.#field_4816;
    }

    // 854 obf: bootstrap.mh._nap
    static method_943(arg0: boolean): void {
        AnimationManager.#field_4816 = arg0;
    }

    // 854 obf: bootstrap.mh._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 854 obf: bootstrap._mhf
        field_934: unknown;
        // 854 obf: bootstrap._mhg
        field_935: unknown;
    }): void {
        AnimationManager.#field_4809 = arg0.js5ResourceProvider;
        AnimationManager.#field_4810 = arg0.field_934;
        AnimationManager.#field_4811 = arg0.field_935;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.field_346; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_4813[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 854 obf: bootstrap.mh._naq
    static method_944(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_4809.getFile(AnimationManager.#field_4811, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 854 obf: bootstrap.mh._nas
    static method_945(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_4809.getFile(AnimationManager.#field_4810, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 854 obf: bootstrap.mh._nau
    static method_946(arg0: unknown, arg1: number[] | null, arg2: unknown): Animation {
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

    // 854 obf: bootstrap.mh.a
    static readonly #field_4812 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 854 obf: bootstrap.mh.g
    static readonly #field_4813 = new Float32Array(AnimationConstants.field_346 * 3 * 4);

    // 854 obf: bootstrap.mh.j
    static readonly #field_4814 = new Float32Array(AnimationConstants.field_347 * 4);

    // 854 obf: bootstrap.mh.i
    static readonly #field_4815 = new Float32Array(AnimationConstants.field_348 * 4);

    // 854 obf: bootstrap.mh.e
    static #field_4816 = true;
}

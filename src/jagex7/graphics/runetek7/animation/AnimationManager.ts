import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bg = init

// 855 obf: bootstrap.bqv.b
// 855 obf: bootstrap.bqv
export class AnimationManager {
    // 855 obf: bootstrap.bqv.g
    static #field_4913: {
        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 855 obf: bootstrap.bqv.h
    static #field_4914: unknown;

    // 855 obf: bootstrap.bqv.d
    static #field_4915: unknown;

    private constructor() {}

    // 855 obf: bootstrap.bqv._naf
    static method_1060(): Animation {
        return AnimationManager.#field_4916;
    }

    // 855 obf: bootstrap.bqv._nag
    static method_1061(): Float32Array {
        return AnimationManager.#field_4917;
    }

    // 855 obf: bootstrap.bqv._nah
    static method_1062(): Float32Array {
        return AnimationManager.#field_4918;
    }

    // 855 obf: bootstrap.bqv._naj
    static method_1063(): Float32Array {
        return AnimationManager.#field_4919;
    }

    // 855 obf: bootstrap.bqv._nak
    static method_1064(): boolean {
        return AnimationManager.#field_4920;
    }

    // 855 obf: bootstrap.bqv._nal
    static method_1065(arg0: boolean): void {
        AnimationManager.#field_4920 = arg0;
    }

    // 855 obf: bootstrap.bqv._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 855 obf: bootstrap._mhn
        field_1091: unknown;
        // 855 obf: bootstrap._mho
        field_1092: unknown;
    }): void {
        AnimationManager.#field_4913 = arg0.js5ResourceProvider;
        AnimationManager.#field_4914 = arg0.field_1091;
        AnimationManager.#field_4915 = arg0.field_1092;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.field_669; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_4917[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 855 obf: bootstrap.bqv._nan
    static method_1066(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_4913.getFile(AnimationManager.#field_4915, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 855 obf: bootstrap.bqv._nap
    static method_1067(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_4913.getFile(AnimationManager.#field_4914, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 855 obf: bootstrap.bqv._nar
    static method_1068(arg0: unknown, arg1: number[] | null, arg2: unknown): Animation {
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

    // 855 obf: bootstrap.bqv.a
    static readonly #field_4916 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 855 obf: bootstrap.bqv.e
    static readonly #field_4917 = new Float32Array(AnimationConstants.field_669 * 3 * 4);

    // 855 obf: bootstrap.bqv.j
    static readonly #field_4918 = new Float32Array(AnimationConstants.field_670 * 4);

    // 855 obf: bootstrap.bqv.i
    static readonly #field_4919 = new Float32Array(AnimationConstants.field_671 * 4);

    // 855 obf: bootstrap.bqv.c
    static #field_4920 = true;
}

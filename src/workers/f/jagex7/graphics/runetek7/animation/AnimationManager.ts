import type { Model } from '../../runetek5/model/Model';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// 858 obf: f.eir.c
// 858 obf: f.eir
export class AnimationManager {
    // 858 obf: f.eir.e
    static #field_6677: {
        // 858 obf: f.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 858 obf: f.eir.a
    static #field_6678: unknown;

    // 858 obf: f.eir.h
    static #field_6679: unknown;

    private constructor() {}

    // 858 obf: f.eir._cik
    static method_4833(): Animation {
        return AnimationManager.#field_6680;
    }

    // 858 obf: f.eir._cil
    static method_4834(): Float32Array {
        return AnimationManager.#field_6681;
    }

    // 858 obf: f.eir._cin
    static method_4835(): Float32Array {
        return AnimationManager.#field_6682;
    }

    // 858 obf: f.eir._cip
    static method_4836(): Float32Array {
        return AnimationManager.#field_6683;
    }

    // 858 obf: f.eir._ciq
    static method_4837(): boolean {
        return AnimationManager.#field_6684;
    }

    // 858 obf: f.eir._cis
    static method_4838(arg0: boolean): void {
        AnimationManager.#field_6684 = arg0;
    }

    // 858 obf: f.eir._bg
    static init(arg0: {
        // 858 obf: f._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 858 obf: f._bed
        field_6042: unknown;
        // 858 obf: f._bef
        field_6043: unknown;
    }): void {
        AnimationManager.#field_6677 = arg0.js5ResourceProvider;
        AnimationManager.#field_6678 = arg0.field_6042;
        AnimationManager.#field_6679 = arg0.field_6043;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.MAX_BONECOUNT; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_6681[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 858 obf: f.eir._cit
    static method_4839(arg0: unknown, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_6677.getFile(AnimationManager.#field_6679, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 858 obf: f.eir._ciu
    static method_4840(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_6677.getFile(AnimationManager.#field_6678, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 858 obf: f.eir._ciw
    static method_4841(arg0: unknown, arg1: unknown, arg2: Model): Animation {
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

    // 858 obf: f.eir.b
    static readonly #field_6680 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 858 obf: f.eir.g
    static readonly #field_6681 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);

    // 858 obf: f.eir.j
    static readonly #field_6682 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);

    // 858 obf: f.eir.i
    static readonly #field_6683 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);

    // 858 obf: f.eir.d
    static #field_6684 = true;
}

import type { Model } from '../../runetek5/model/Model';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// 854 obf: f.eir.c
// 854 obf: f.eir
export class AnimationManager {
    // 854 obf: f.eir.e
    static #field_8401: {
        // 854 obf: f.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 854 obf: f.eir.a
    static #field_8402: unknown;

    // 854 obf: f.eir.h
    static #field_8403: unknown;

    private constructor() {}

    // 854 obf: f.eir._cik
    static method_6016(): Animation {
        return AnimationManager.#field_8404;
    }

    // 854 obf: f.eir._cil
    static method_6017(): Float32Array {
        return AnimationManager.#field_8405;
    }

    // 854 obf: f.eir._cin
    static method_6018(): Float32Array {
        return AnimationManager.#field_8406;
    }

    // 854 obf: f.eir._cip
    static method_6019(): Float32Array {
        return AnimationManager.#field_8407;
    }

    // 854 obf: f.eir._ciq
    static method_6020(): boolean {
        return AnimationManager.#field_8408;
    }

    // 854 obf: f.eir._cis
    static method_6021(arg0: boolean): void {
        AnimationManager.#field_8408 = arg0;
    }

    // 854 obf: f.eir._bg
    static init(arg0: {
        // 854 obf: f._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 854 obf: f._bed
        field_7766: unknown;
        // 854 obf: f._bef
        field_7767: unknown;
    }): void {
        AnimationManager.#field_8401 = arg0.js5ResourceProvider;
        AnimationManager.#field_8402 = arg0.field_7766;
        AnimationManager.#field_8403 = arg0.field_7767;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.MAX_BONECOUNT; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_8405[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 854 obf: f.eir._cit
    static method_6022(arg0: unknown, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_8401.getFile(AnimationManager.#field_8403, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 854 obf: f.eir._ciu
    static method_6023(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_8401.getFile(AnimationManager.#field_8402, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 854 obf: f.eir._ciw
    static method_6024(arg0: unknown, arg1: unknown, arg2: Model): Animation {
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

    // 854 obf: f.eir.b
    static readonly #field_8404 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 854 obf: f.eir.g
    static readonly #field_8405 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);

    // 854 obf: f.eir.j
    static readonly #field_8406 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);

    // 854 obf: f.eir.i
    static readonly #field_8407 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);

    // 854 obf: f.eir.d
    static #field_8408 = true;
}

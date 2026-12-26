import type { Model } from '../../runetek5/model/Model';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// 780 obf: e.eir.c
// 780 obf: e.eir
export class AnimationManager {
    // 780 obf: e.eir.e
    static #field_8057: {
        // 780 obf: e.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 780 obf: e.eir.a
    static #field_8058: unknown;

    // 780 obf: e.eir.h
    static #field_8059: unknown;

    private constructor() {}

    // 780 obf: e.eir._internal_cik
    static _internal_cik(): Animation {
        return AnimationManager.#field_8060;
    }

    // 780 obf: e.eir._cil
    static method_5768(): Float32Array {
        return AnimationManager.#field_8061;
    }

    // 780 obf: e.eir._cin
    static method_5769(): Float32Array {
        return AnimationManager.#field_8062;
    }

    // 780 obf: e.eir._cip
    static method_5770(): Float32Array {
        return AnimationManager.#field_8063;
    }

    // 780 obf: e.eir._ciq
    static method_5771(): boolean {
        return AnimationManager.#field_8064;
    }

    // 780 obf: e.eir._cis
    static method_5772(arg0: boolean): void {
        AnimationManager.#field_8064 = arg0;
    }

    // 780 obf: e.eir._bg
    static init(arg0: {
        // 780 obf: e._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 780 obf: e._bed
        field_7422: unknown;
        // 780 obf: e._bef
        field_7423: unknown;
    }): void {
        AnimationManager.#field_8057 = arg0.js5ResourceProvider;
        AnimationManager.#field_8058 = arg0.field_7422;
        AnimationManager.#field_8059 = arg0.field_7423;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.MAX_BONECOUNT; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_8061[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 780 obf: e.eir._cit
    static method_5773(arg0: unknown, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_8057.getFile(AnimationManager.#field_8059, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 780 obf: e.eir._ciu
    static method_5774(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_8057.getFile(AnimationManager.#field_8058, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 780 obf: e.eir._ciw
    static method_5775(arg0: unknown, arg1: unknown, arg2: Model): Animation {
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

    // 780 obf: e.eir.b
    static readonly #field_8060 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 780 obf: e.eir.g
    static readonly #field_8061 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);

    // 780 obf: e.eir.j
    static readonly #field_8062 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);

    // 780 obf: e.eir.i
    static readonly #field_8063 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);

    // 780 obf: e.eir.d
    static #field_8064 = true;
}

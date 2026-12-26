import type { Model } from '../../runetek5/model/Model';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// 831 obf: d.eir.c
// 831 obf: d.eir
export class AnimationManager {
    // 831 obf: d.eir.e
    static #field_8465: {
        // 831 obf: d.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 831 obf: d.eir.a
    static #field_8466: unknown;

    // 831 obf: d.eir.h
    static #field_8467: unknown;

    private constructor() {}

    // 831 obf: d.eir._cik
    static method_6009(): Animation {
        return AnimationManager.#field_8468;
    }

    // 831 obf: d.eir._cil
    static method_6010(): Float32Array {
        return AnimationManager.#field_8469;
    }

    // 831 obf: d.eir._cin
    static method_6011(): Float32Array {
        return AnimationManager.#field_8470;
    }

    // 831 obf: d.eir._cip
    static method_6012(): Float32Array {
        return AnimationManager.#field_8471;
    }

    // 831 obf: d.eir._ciq
    static method_6013(): boolean {
        return AnimationManager.#field_8472;
    }

    // 831 obf: d.eir._cis
    static method_6014(arg0: boolean): void {
        AnimationManager.#field_8472 = arg0;
    }

    // 831 obf: d.eir._bg
    static init(arg0: {
        // 831 obf: d._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 831 obf: d._bed
        field_7830: unknown;
        // 831 obf: d._bef
        field_7831: unknown;
    }): void {
        AnimationManager.#field_8465 = arg0.js5ResourceProvider;
        AnimationManager.#field_8466 = arg0.field_7830;
        AnimationManager.#field_8467 = arg0.field_7831;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.MAX_BONECOUNT; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_8469[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 831 obf: d.eir._cit
    static method_6015(arg0: unknown, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_8465.getFile(AnimationManager.#field_8467, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 831 obf: d.eir._ciu
    static method_6016(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_8465.getFile(AnimationManager.#field_8466, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 831 obf: d.eir._ciw
    static method_6017(arg0: unknown, arg1: unknown, arg2: Model): Animation {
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

    // 831 obf: d.eir.b
    static readonly #field_8468 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 831 obf: d.eir.g
    static readonly #field_8469 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);

    // 831 obf: d.eir.j
    static readonly #field_8470 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);

    // 831 obf: d.eir.i
    static readonly #field_8471 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);

    // 831 obf: d.eir.d
    static #field_8472 = true;
}

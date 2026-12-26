import type { Model } from '../../runetek5/model/Model';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// 789 obf: e.eir.c
// 789 obf: e.eir
export class AnimationManager {
    // 789 obf: e.eir.e
    static #field_8194: {
        // 789 obf: e.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 789 obf: e.eir.a
    static #field_8195: unknown;

    // 789 obf: e.eir.h
    static #field_8196: unknown;

    private constructor() {}

    // 789 obf: e.eir._cik
    static method_5880(): Animation {
        return AnimationManager.#field_8197;
    }

    // 789 obf: e.eir._cil
    static method_5881(): Float32Array {
        return AnimationManager.#field_8198;
    }

    // 789 obf: e.eir._cin
    static method_5882(): Float32Array {
        return AnimationManager.#field_8199;
    }

    // 789 obf: e.eir._cip
    static method_5883(): Float32Array {
        return AnimationManager.#field_8200;
    }

    // 789 obf: e.eir._internal_ciq
    static _internal_ciq(): boolean {
        return AnimationManager.#field_8201;
    }

    // 789 obf: e.eir._internal_cis
    static _internal_cis(arg0: boolean): void {
        AnimationManager.#field_8201 = arg0;
    }

    // 789 obf: e.eir._bg
    static init(arg0: {
        // 789 obf: e._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 789 obf: e._bed
        field_7562: unknown;
        // 789 obf: e._bef
        field_7563: unknown;
    }): void {
        AnimationManager.#field_8194 = arg0.js5ResourceProvider;
        AnimationManager.#field_8195 = arg0.field_7562;
        AnimationManager.#field_8196 = arg0.field_7563;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.MAX_BONECOUNT; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_8198[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 789 obf: e.eir._cit
    static method_5884(arg0: unknown, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_8194.getFile(AnimationManager.#field_8196, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 789 obf: e.eir._internal_ciu
    static _internal_ciu(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_8194.getFile(AnimationManager.#field_8195, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 789 obf: e.eir._ciw
    static method_5885(arg0: unknown, arg1: unknown, arg2: Model): Animation {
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

    // 789 obf: e.eir.b
    static readonly #field_8197 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 789 obf: e.eir.g
    static readonly #field_8198 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);

    // 789 obf: e.eir.j
    static readonly #field_8199 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);

    // 789 obf: e.eir.i
    static readonly #field_8200 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);

    // 789 obf: e.eir.d
    static #field_8201 = true;
}

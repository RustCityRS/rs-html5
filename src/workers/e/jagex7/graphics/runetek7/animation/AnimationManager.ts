import type { Model } from '../../runetek5/model/Model';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// 822 obf: e.eir.c
// 822 obf: e.eir
export class AnimationManager {
    // 822 obf: e.eir.e
    static #field_8421: {
        // 822 obf: e.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 822 obf: e.eir.a
    static #field_8422: unknown;

    // 822 obf: e.eir.h
    static #field_8423: unknown;

    private constructor() {}

    // 822 obf: e.eir._cik
    static method_6034(): Animation {
        return AnimationManager.#field_8424;
    }

    // 822 obf: e.eir._cil
    static method_6035(): Float32Array {
        return AnimationManager.#field_8425;
    }

    // 822 obf: e.eir._cin
    static method_6036(): Float32Array {
        return AnimationManager.#field_8426;
    }

    // 822 obf: e.eir._cip
    static method_6037(): Float32Array {
        return AnimationManager.#field_8427;
    }

    // 822 obf: e.eir._ciq
    static method_6038(): boolean {
        return AnimationManager.#field_8428;
    }

    // 822 obf: e.eir._cis
    static method_6039(arg0: boolean): void {
        AnimationManager.#field_8428 = arg0;
    }

    // 822 obf: e.eir._bg
    static init(arg0: {
        // 822 obf: e._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 822 obf: e._bed
        field_7786: unknown;
        // 822 obf: e._bef
        field_7787: unknown;
    }): void {
        AnimationManager.#field_8421 = arg0.js5ResourceProvider;
        AnimationManager.#field_8422 = arg0.field_7786;
        AnimationManager.#field_8423 = arg0.field_7787;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.MAX_BONECOUNT; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_8425[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 822 obf: e.eir._cit
    static method_6040(arg0: unknown, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_8421.getFile(AnimationManager.#field_8423, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 822 obf: e.eir._internal_ciu
    static _internal_ciu(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_8421.getFile(AnimationManager.#field_8422, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 822 obf: e.eir._internal_ciw
    static _internal_ciw(arg0: unknown, arg1: unknown, arg2: Model): Animation {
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

    // 822 obf: e.eir.b
    static readonly #field_8424 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 822 obf: e.eir.g
    static readonly #field_8425 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);

    // 822 obf: e.eir.j
    static readonly #field_8426 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);

    // 822 obf: e.eir.i
    static readonly #field_8427 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);

    // 822 obf: e.eir.d
    static #field_8428 = true;
}

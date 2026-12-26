import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bf = init

// 858 obf: bootstrap.bjq.c
// 858 obf: bootstrap.bjq
export class AnimationManager {
    // 858 obf: bootstrap.bjq.i
    static #field_3025: {
        // 858 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 858 obf: bootstrap.bjq.d
    static #field_3026: unknown;

    // 858 obf: bootstrap.bjq.b
    static #field_3027: unknown;

    private constructor() {}

    // 858 obf: bootstrap.bjq._mzx
    static method_604(): Animation {
        return AnimationManager.#field_3028;
    }

    // 858 obf: bootstrap.bjq._mzy
    static method_605(): Float32Array {
        return AnimationManager.#field_3029;
    }

    // 858 obf: bootstrap.bjq._naa
    static method_606(): Float32Array {
        return AnimationManager.#field_3030;
    }

    // 858 obf: bootstrap.bjq._nac
    static method_607(): Float32Array {
        return AnimationManager.#field_3031;
    }

    // 858 obf: bootstrap.bjq._nae
    static method_608(): boolean {
        return AnimationManager.#field_3032;
    }

    // 858 obf: bootstrap.bjq._naf
    static method_609(arg0: boolean): void {
        AnimationManager.#field_3032 = arg0;
    }

    // 858 obf: bootstrap.bjq._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 858 obf: bootstrap._mhd
        field_601: unknown;
        // 858 obf: bootstrap._mhe
        field_602: unknown;
    }): void {
        AnimationManager.#field_3025 = arg0.js5ResourceProvider;
        AnimationManager.#field_3026 = arg0.field_601;
        AnimationManager.#field_3027 = arg0.field_602;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.MAX_BONECOUNT; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_3029[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 858 obf: bootstrap.bjq._nag
    static method_610(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_3025.getFile(AnimationManager.#field_3027, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 858 obf: bootstrap.bjq._nai
    static method_611(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_3025.getFile(AnimationManager.#field_3026, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 858 obf: bootstrap.bjq._nak
    static method_612(arg0: unknown, arg1: number[] | null, arg2: unknown): Animation {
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

    // 858 obf: bootstrap.bjq.a
    static readonly #field_3028 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 858 obf: bootstrap.bjq.g
    static readonly #field_3029 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 3 * 4);

    // 858 obf: bootstrap.bjq.j
    static readonly #field_3030 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);

    // 858 obf: bootstrap.bjq.h
    static readonly #field_3031 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * 4);

    // 858 obf: bootstrap.bjq.e
    static #field_3032 = true;
}

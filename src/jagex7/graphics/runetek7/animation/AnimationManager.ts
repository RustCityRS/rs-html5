import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bi = init

// 789 obf: bootstrap.bzy.b
// 789 obf: bootstrap.bzy
export class AnimationManager {
    // 789 obf: bootstrap.bzy.f
    static #field_5094: {
        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 789 obf: bootstrap.bzy.d
    static #field_5095: unknown;

    // 789 obf: bootstrap.bzy.c
    static #field_5096: unknown;

    private constructor() {}

    // 789 obf: bootstrap.bzy._mqf
    static method_1256(): Animation {
        return AnimationManager.#field_5097;
    }

    // 789 obf: bootstrap.bzy._mqh
    static method_1257(): Float32Array {
        return AnimationManager.#field_5098;
    }

    // 789 obf: bootstrap.bzy._mqi
    static method_1258(): Float32Array {
        return AnimationManager.#field_5099;
    }

    // 789 obf: bootstrap.bzy._mqj
    static method_1259(): Float32Array {
        return AnimationManager.#field_5100;
    }

    // 789 obf: bootstrap.bzy._mql
    static method_1260(): boolean {
        return AnimationManager.#field_5101;
    }

    // 789 obf: bootstrap.bzy._mqm
    static method_1261(arg0: boolean): void {
        AnimationManager.#field_5101 = arg0;
    }

    // 789 obf: bootstrap.bzy._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 789 obf: bootstrap._cpt
        field_1308: unknown;
        // 789 obf: bootstrap._cpv
        field_1309: unknown;
    }): void {
        AnimationManager.#field_5094 = arg0.js5ResourceProvider;
        AnimationManager.#field_5095 = arg0.field_1308;
        AnimationManager.#field_5096 = arg0.field_1309;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.field_637; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_5098[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 789 obf: bootstrap.bzy._mqn
    static method_1262(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_5094.getFile(AnimationManager.#field_5096, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 789 obf: bootstrap.bzy._mqp
    static method_1263(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_5094.getFile(AnimationManager.#field_5095, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 789 obf: bootstrap.bzy._mqr
    static method_1264(arg0: unknown, arg1: number[] | null, arg2: unknown): Animation {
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

    // 789 obf: bootstrap.bzy.a
    static readonly #field_5097 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 789 obf: bootstrap.bzy.g
    static readonly #field_5098 = new Float32Array(AnimationConstants.field_637 * 3 * 4);

    // 789 obf: bootstrap.bzy.i
    static readonly #field_5099 = new Float32Array(AnimationConstants.field_638 * 4);

    // 789 obf: bootstrap.bzy.h
    static readonly #field_5100 = new Float32Array(AnimationConstants.field_639 * 4);

    // 789 obf: bootstrap.bzy.e
    static #field_5101 = true;
}

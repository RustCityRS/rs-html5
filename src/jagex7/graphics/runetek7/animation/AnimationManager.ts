import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bi = init

// 780 obf: bootstrap.bto.c
// 780 obf: bootstrap.bto
export class AnimationManager {
    // 780 obf: bootstrap.bto.e
    static #field_4937: {
        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 780 obf: bootstrap.bto.d
    static #field_4938: unknown;

    // 780 obf: bootstrap.bto.b
    static #field_4939: unknown;

    private constructor() {}

    // 780 obf: bootstrap.bto._mlr
    static method_1261(): Animation {
        return AnimationManager.#field_4940;
    }

    // 780 obf: bootstrap.bto._mls
    static method_265(): Float32Array {
        return AnimationManager.#field_4941;
    }

    // 780 obf: bootstrap.bto._mlt
    static method_267(): Float32Array {
        return AnimationManager.#field_4942;
    }

    // 780 obf: bootstrap.bto._mlv
    static method_268(): Float32Array {
        return AnimationManager.#field_4943;
    }

    // 780 obf: bootstrap.bto._mlx
    static method_266(): boolean {
        return AnimationManager.#field_4944;
    }

    // 780 obf: bootstrap.bto._mly
    static method_1262(arg0: boolean): void {
        AnimationManager.#field_4944 = arg0;
    }

    // 780 obf: bootstrap.bto._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 780 obf: bootstrap._cpd
        field_1252: unknown;
        // 780 obf: bootstrap._cpf
        field_1253: unknown;
    }): void {
        AnimationManager.#field_4937 = arg0.js5ResourceProvider;
        AnimationManager.#field_4938 = arg0.field_1252;
        AnimationManager.#field_4939 = arg0.field_1253;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.field_478; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_4941[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 780 obf: bootstrap.bto._mma
    static method_1263(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_4937.getFile(AnimationManager.#field_4939, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 780 obf: bootstrap.bto._mmb
    static method_1264(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_4937.getFile(AnimationManager.#field_4938, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 780 obf: bootstrap.bto._mmc
    static method_1265(arg0: unknown, arg1: unknown, arg2: unknown): Animation {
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

    // 780 obf: bootstrap.bto.a
    static readonly #field_4940 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 780 obf: bootstrap.bto.h
    static readonly #field_4941 = new Float32Array(AnimationConstants.field_478 * 3 * 4);

    // 780 obf: bootstrap.bto.j
    static readonly #field_4942 = new Float32Array(AnimationConstants.field_479 * 4);

    // 780 obf: bootstrap.bto.i
    static readonly #field_4943 = new Float32Array(AnimationConstants.field_480 * 4);

    // 780 obf: bootstrap.bto.f
    static #field_4944 = true;
}

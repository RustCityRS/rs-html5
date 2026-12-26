import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bg = init

// 831 obf: bootstrap.bum.b
// 831 obf: bootstrap.bum
export class AnimationManager {
    // 831 obf: bootstrap.bum.i
    static #field_5070: {
        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 831 obf: bootstrap.bum.d
    static #field_5071: unknown;

    // 831 obf: bootstrap.bum.c
    static #field_5072: unknown;

    private constructor() {}

    // 831 obf: bootstrap.bum._nbx
    static method_1090(): Animation {
        return AnimationManager.#field_5073;
    }

    // 831 obf: bootstrap.bum._nby
    static method_1091(): Float32Array {
        return AnimationManager.#field_5074;
    }

    // 831 obf: bootstrap.bum._nbz
    static method_1092(): Float32Array {
        return AnimationManager.#field_5075;
    }

    // 831 obf: bootstrap.bum._nca
    static method_1093(): Float32Array {
        return AnimationManager.#field_5076;
    }

    // 831 obf: bootstrap.bum._ncb
    static method_1094(): boolean {
        return AnimationManager.#field_5077;
    }

    // 831 obf: bootstrap.bum._ncd
    static method_1095(arg0: boolean): void {
        AnimationManager.#field_5077 = arg0;
    }

    // 831 obf: bootstrap.bum._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 831 obf: bootstrap._mip
        field_1527: unknown;
        // 831 obf: bootstrap._mir
        field_1528: unknown;
    }): void {
        AnimationManager.#field_5070 = arg0.js5ResourceProvider;
        AnimationManager.#field_5071 = arg0.field_1527;
        AnimationManager.#field_5072 = arg0.field_1528;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.field_946; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_5074[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 831 obf: bootstrap.bum._nce
    static method_1096(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_5070.getFile(AnimationManager.#field_5072, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 831 obf: bootstrap.bum._ncf
    static method_1097(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_5070.getFile(AnimationManager.#field_5071, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 831 obf: bootstrap.bum._ncg
    static method_1098(arg0: unknown, arg1: number[] | null, arg2: unknown): Animation {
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

    // 831 obf: bootstrap.bum.a
    static readonly #field_5073 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 831 obf: bootstrap.bum.g
    static readonly #field_5074 = new Float32Array(AnimationConstants.field_946 * 3 * 4);

    // 831 obf: bootstrap.bum.j
    static readonly #field_5075 = new Float32Array(AnimationConstants.field_947 * 4);

    // 831 obf: bootstrap.bum.h
    static readonly #field_5076 = new Float32Array(AnimationConstants.field_948 * 4);

    // 831 obf: bootstrap.bum.e
    static #field_5077 = true;
}

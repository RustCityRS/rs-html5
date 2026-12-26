import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { Animation } from './Animation';
import { AnimationConstants } from './AnimationConstants';
import { Skeleton } from './Skeleton';

// Candidate method: _bg = init

// 822 obf: bootstrap.ex.b
// 822 obf: bootstrap.ex
export class AnimationManager {
    // 822 obf: bootstrap.ex.h
    static #field_5106: {
        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
    };

    // 822 obf: bootstrap.ex.d
    static #field_5107: unknown;

    // 822 obf: bootstrap.ex.c
    static #field_5108: unknown;

    private constructor() {}

    // 822 obf: bootstrap.ex._mvg
    static method_1240(): Animation {
        return AnimationManager.#field_5109;
    }

    // 822 obf: bootstrap.ex._mvi
    static method_1158(): Float32Array {
        return AnimationManager.#field_5110;
    }

    // 822 obf: bootstrap.ex._mvk
    static method_1160(): Float32Array {
        return AnimationManager.#field_5111;
    }

    // 822 obf: bootstrap.ex._mvm
    static method_1161(): Float32Array {
        return AnimationManager.#field_5112;
    }

    // 822 obf: bootstrap.ex._mvo
    static method_1159(): boolean {
        return AnimationManager.#field_5113;
    }

    // 822 obf: bootstrap.ex._mvp
    static method_1241(arg0: boolean): void {
        AnimationManager.#field_5113 = arg0;
    }

    // 822 obf: bootstrap.ex._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 822 obf: bootstrap._cqk
        field_1269: unknown;
        // 822 obf: bootstrap._cqm
        field_1270: unknown;
    }): void {
        AnimationManager.#field_5106 = arg0.js5ResourceProvider;
        AnimationManager.#field_5107 = arg0.field_1269;
        AnimationManager.#field_5108 = arg0.field_1270;
        const var1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]);
        for (let var2 = 0; var2 < AnimationConstants.field_416; var2++) {
            for (let var3 = 0; var3 < 12; var3++) {
                AnimationManager.#field_5110[var2 * 12 + var3] = var1[var3];
            }
        }
    }

    // 822 obf: bootstrap.ex._mvr
    static method_1242(arg0: number, arg1: unknown): Animation | null {
        const var1 = AnimationManager.#field_5106.getFile(AnimationManager.#field_5108, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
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

    // 822 obf: bootstrap.ex._mvt
    static method_1243(arg0: unknown): Skeleton | null {
        const var1 = AnimationManager.#field_5106.getFile(AnimationManager.#field_5107, arg0, 0, Js5FetchPriority.COPY, Priority.LOW);
        if (var1 === null) {
            return null;
        }
        return (Skeleton as ((arg0: { data: {} | undefined }) => Skeleton) & typeof Skeleton)({
            data: var1
        });
    }

    // 822 obf: bootstrap.ex._mvu
    static method_1244(arg0: unknown, arg1: number[] | null, arg2: unknown): Animation {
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

    // 822 obf: bootstrap.ex.a
    static readonly #field_5109 = new Animation(AnimationManager, undefined, undefined, undefined, undefined, undefined, true);

    // 822 obf: bootstrap.ex.g
    static readonly #field_5110 = new Float32Array(AnimationConstants.field_416 * 3 * 4);

    // 822 obf: bootstrap.ex.j
    static readonly #field_5111 = new Float32Array(AnimationConstants.field_417 * 4);

    // 822 obf: bootstrap.ex.i
    static readonly #field_5112 = new Float32Array(AnimationConstants.field_418 * 4);

    // 822 obf: bootstrap.ex.e
    static #field_5113 = true;
}

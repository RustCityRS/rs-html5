import { vec3 } from '../glMatrix/vec3';

// Candidate method: _twc = isPointInTriangle

// 789 obf: bootstrap.ji.f
const field_5416 = vec3.create();
// 789 obf: bootstrap.ji.a
const field_5417 = vec3.create();
// 789 obf: bootstrap.ji.c
const field_5418 = vec3.create();
// 789 obf: bootstrap.ji.e
// 789 obf: bootstrap.ji
export class IntersectionTests {
    // 789 obf: bootstrap.ji.d
    static readonly #field_5419 = 1 / 1024;

    // 789 obf: bootstrap.ji.b
    static #method_4592(
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 789 obf: bootstrap.ji._tvy
    static method_2022(
        arg0: number[],
        arg1: number[],
        arg2: unknown,
        arg3: number
    ): { field_2179: unknown[]; field_2180: unknown[] } | { field_2179: unknown[]; field_2180: undefined } | undefined {
        const var1 = field_5416;
        (vec3.method_370 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof var1) => number[]) & typeof vec3.method_370)(
            arg0,
            arg2,
            var1
        );
        const var2 =
            (vec3.method_375 as ((arg0: typeof var1, arg1: typeof var1) => number) & typeof vec3.method_375)(var1, var1) - arg3 * arg3;
        const var3 = (vec3.method_375 as ((arg0: number[], arg1: typeof var1) => number) & typeof vec3.method_375)(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_5419) {
            const var5:
                Float32Array[] | { field_2179: unknown[]; field_2180: unknown[] } | { field_2179: unknown[]; field_2180: undefined } = {
                field_2179: (vec3.set as ((arg0: unknown[], arg1: typeof field_5417) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5417
                ),
                field_2180: (vec3.set as ((arg0: unknown[], arg1: typeof field_5418) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5418
                )
            };
            const var6 = Math.sqrt(var4);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5416) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 - var6,
                field_5416
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5416) => unknown[]) & typeof vec3.add)(var5.field_2179, field_5416);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5416) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 + var6,
                field_5416
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5416) => unknown[]) & typeof vec3.add)(var5.field_2180, field_5416);
            return var5;
        } else {
            const var7:
                Float32Array[] | { field_2179: unknown[]; field_2180: unknown[] } | { field_2179: unknown[]; field_2180: undefined } = {
                field_2179: (vec3.set as ((arg0: unknown[], arg1: typeof field_5417) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5417
                ),
                field_2180: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0] = vec3.create(arg0);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5416) => number[]) & typeof vec3.scale)(
                arg1,
                -var3,
                field_5416
            );
            (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof field_5416) => unknown[]) & typeof vec3.add)(
                (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0],
                field_5416
            );
            return var7;
        }
    }

    // 789 obf: bootstrap.ji._twc
    static method_2023(
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_4592(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_4592(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_4592(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

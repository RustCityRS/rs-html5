import { vec3 } from '../glMatrix/vec3';

// Candidate method: _uxu = isPointInTriangle

// 854 obf: bootstrap.rd.g
const field_4818 = vec3.create();
// 854 obf: bootstrap.rd.a
const field_4819 = vec3.create();
// 854 obf: bootstrap.rd.c
const field_4820 = vec3.create();
// 854 obf: bootstrap.rd.e
// 854 obf: bootstrap.rd
export class IntersectionTests {
    // 854 obf: bootstrap.rd.d
    static readonly #field_4821 = 1 / 1024;

    // 854 obf: bootstrap.rd.b
    static #method_4325(
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 854 obf: bootstrap.rd._uxr
    static method_947(
        arg0: number[],
        arg1: number[],
        arg2: unknown,
        arg3: number
    ): { field_946: unknown[]; field_947: unknown[] } | { field_946: unknown[]; field_947: undefined } | undefined {
        const var1 = field_4818;
        (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof var1) => number[]) & typeof vec3.method_23)(
            arg0,
            arg2,
            var1
        );
        const var2 =
            (vec3.method_28 as ((arg0: typeof var1, arg1: typeof var1) => number) & typeof vec3.method_28)(var1, var1) - arg3 * arg3;
        const var3 = (vec3.method_28 as ((arg0: number[], arg1: typeof var1) => number) & typeof vec3.method_28)(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_4821) {
            const var5: Float32Array[] | { field_946: unknown[]; field_947: unknown[] } | { field_946: unknown[]; field_947: undefined } = {
                field_946: (vec3.set as ((arg0: unknown[], arg1: typeof field_4819) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_4819
                ),
                field_947: (vec3.set as ((arg0: unknown[], arg1: typeof field_4820) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_4820
                )
            };
            const var6 = Math.sqrt(var4);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_4818) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 - var6,
                field_4818
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_4818) => unknown[]) & typeof vec3.add)(var5.field_946, field_4818);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_4818) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 + var6,
                field_4818
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_4818) => unknown[]) & typeof vec3.add)(var5.field_947, field_4818);
            return var5;
        } else {
            const var7: Float32Array[] | { field_946: unknown[]; field_947: unknown[] } | { field_946: unknown[]; field_947: undefined } = {
                field_946: (vec3.set as ((arg0: unknown[], arg1: typeof field_4819) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_4819
                ),
                field_947: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0] = vec3.create(arg0);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_4818) => number[]) & typeof vec3.scale)(
                arg1,
                -var3,
                field_4818
            );
            (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof field_4818) => unknown[]) & typeof vec3.add)(
                (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0],
                field_4818
            );
            return var7;
        }
    }

    // 854 obf: bootstrap.rd._uxu
    static method_948(
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_4325(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_4325(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_4325(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

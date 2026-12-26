import { vec3 } from '../glMatrix/vec3';

// Candidate method: _uxp = isPointInTriangle

// 855 obf: bootstrap.pi.g
const field_5854 = vec3.create();
// 855 obf: bootstrap.pi.a
const field_5855 = vec3.create();
// 855 obf: bootstrap.pi.b
const field_5856 = vec3.create();
// 855 obf: bootstrap.pi.d
// 855 obf: bootstrap.pi
export class IntersectionTests {
    // 855 obf: bootstrap.pi.c
    static readonly #field_5857 = 1 / 1024;

    // 855 obf: bootstrap.pi.e
    static #method_4764(
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 855 obf: bootstrap.pi._uxm
    static method_2560(
        arg0: number[],
        arg1: number[],
        arg2: unknown,
        arg3: number
    ): { field_2863: unknown[]; field_2864: unknown[] } | { field_2863: unknown[]; field_2864: undefined } | undefined {
        const var1 = field_5854;
        (vec3.method_325 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof var1) => number[]) & typeof vec3.method_325)(
            arg0,
            arg2,
            var1
        );
        const var2 =
            (vec3.method_330 as ((arg0: typeof var1, arg1: typeof var1) => number) & typeof vec3.method_330)(var1, var1) - arg3 * arg3;
        const var3 = (vec3.method_330 as ((arg0: number[], arg1: typeof var1) => number) & typeof vec3.method_330)(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_5857) {
            const var5:
                Float32Array[] | { field_2863: unknown[]; field_2864: unknown[] } | { field_2863: unknown[]; field_2864: undefined } = {
                field_2863: (vec3.set as ((arg0: unknown[], arg1: typeof field_5855) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5855
                ),
                field_2864: (vec3.set as ((arg0: unknown[], arg1: typeof field_5856) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5856
                )
            };
            const var6 = Math.sqrt(var4);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5854) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 - var6,
                field_5854
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5854) => unknown[]) & typeof vec3.add)(var5.field_2863, field_5854);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5854) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 + var6,
                field_5854
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5854) => unknown[]) & typeof vec3.add)(var5.field_2864, field_5854);
            return var5;
        } else {
            const var7:
                Float32Array[] | { field_2863: unknown[]; field_2864: unknown[] } | { field_2863: unknown[]; field_2864: undefined } = {
                field_2863: (vec3.set as ((arg0: unknown[], arg1: typeof field_5855) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5855
                ),
                field_2864: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0] = vec3.create(arg0);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5854) => number[]) & typeof vec3.scale)(
                arg1,
                -var3,
                field_5854
            );
            (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof field_5854) => unknown[]) & typeof vec3.add)(
                (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0],
                field_5854
            );
            return var7;
        }
    }

    // 855 obf: bootstrap.pi._uxp
    static method_2561(
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_4764(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_4764(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_4764(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

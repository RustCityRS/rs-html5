import { vec3 } from '../glMatrix/vec3';

// Candidate method: _tjz = isPointInTriangle

// 780 obf: bootstrap.bgq.f
const field_5897 = vec3.create();
// 780 obf: bootstrap.bgq.b
const field_5898 = vec3.create();
// 780 obf: bootstrap.bgq.c
const field_5899 = vec3.create();
// 780 obf: bootstrap.bgq.e
// 780 obf: bootstrap.bgq
export class IntersectionTests {
    // 780 obf: bootstrap.bgq.d
    static readonly #field_5900 = 1 / 1024;

    // 780 obf: bootstrap.bgq.a
    static #method_4659(
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 780 obf: bootstrap.bgq._tjt
    static method_3212(
        arg0: number[],
        arg1: number[],
        arg2: unknown,
        arg3: number
    ): { field_3538: unknown[]; field_3539: unknown[] } | { field_3538: unknown[]; field_3539: undefined } | undefined {
        const var1 = field_5897;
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
        } else if (var4 >= IntersectionTests.#field_5900) {
            const var5:
                Float32Array[] | { field_3538: unknown[]; field_3539: unknown[] } | { field_3538: unknown[]; field_3539: undefined } = {
                field_3538: (vec3.set as ((arg0: unknown[], arg1: typeof field_5898) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5898
                ),
                field_3539: (vec3.set as ((arg0: unknown[], arg1: typeof field_5899) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5899
                )
            };
            const var6 = Math.sqrt(var4);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5897) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 - var6,
                field_5897
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5897) => unknown[]) & typeof vec3.add)(var5.field_3538, field_5897);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5897) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 + var6,
                field_5897
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5897) => unknown[]) & typeof vec3.add)(var5.field_3539, field_5897);
            return var5;
        } else {
            const var7:
                Float32Array[] | { field_3538: unknown[]; field_3539: unknown[] } | { field_3538: unknown[]; field_3539: undefined } = {
                field_3538: (vec3.set as ((arg0: unknown[], arg1: typeof field_5898) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5898
                ),
                field_3539: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0] = vec3.create(arg0);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5897) => number[]) & typeof vec3.scale)(
                arg1,
                -var3,
                field_5897
            );
            (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof field_5897) => unknown[]) & typeof vec3.add)(
                (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0],
                field_5897
            );
            return var7;
        }
    }

    // 780 obf: bootstrap.bgq._tjz
    static method_3213(
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_4659(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_4659(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_4659(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

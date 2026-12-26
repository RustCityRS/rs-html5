import { vec3 } from '../glMatrix/vec3';

// 822 obf: bootstrap.xo.g
const field_6353 = vec3.create();
// 822 obf: bootstrap.xo.a
const field_6354 = vec3.create();
// 822 obf: bootstrap.xo.b
const field_6355 = vec3.create();
// 822 obf: bootstrap.xo.e
// 822 obf: bootstrap.xo
export class IntersectionTests {
    // 822 obf: bootstrap.xo.d
    static readonly #field_6356 = 1 / 1024;

    // 822 obf: bootstrap.xo.c
    static #method_4938(
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 822 obf: bootstrap.xo._uko
    static method_3528(
        arg0: number[],
        arg1: number[],
        arg2: unknown,
        arg3: number
    ): { field_3641: unknown[]; field_3642: unknown[] } | { field_3641: unknown[]; field_3642: undefined } | undefined {
        const var1 = field_6353;
        (vec3.method_226 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof var1) => number[]) & typeof vec3.method_226)(
            arg0,
            arg2,
            var1
        );
        const var2 =
            (vec3.method_231 as ((arg0: typeof var1, arg1: typeof var1) => number) & typeof vec3.method_231)(var1, var1) - arg3 * arg3;
        const var3 = (vec3.method_231 as ((arg0: number[], arg1: typeof var1) => number) & typeof vec3.method_231)(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_6356) {
            const var5:
                Float32Array[] | { field_3641: unknown[]; field_3642: unknown[] } | { field_3641: unknown[]; field_3642: undefined } = {
                field_3641: (vec3.set as ((arg0: unknown[], arg1: typeof field_6354) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_6354
                ),
                field_3642: (vec3.set as ((arg0: unknown[], arg1: typeof field_6355) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_6355
                )
            };
            const var6 = Math.sqrt(var4);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6353) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 - var6,
                field_6353
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_6353) => unknown[]) & typeof vec3.add)(var5.field_3641, field_6353);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6353) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 + var6,
                field_6353
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_6353) => unknown[]) & typeof vec3.add)(var5.field_3642, field_6353);
            return var5;
        } else {
            const var7:
                Float32Array[] | { field_3641: unknown[]; field_3642: unknown[] } | { field_3641: unknown[]; field_3642: undefined } = {
                field_3641: (vec3.set as ((arg0: unknown[], arg1: typeof field_6354) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_6354
                ),
                field_3642: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0] = vec3.create(arg0);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6353) => number[]) & typeof vec3.scale)(
                arg1,
                -var3,
                field_6353
            );
            (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof field_6353) => unknown[]) & typeof vec3.add)(
                (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0],
                field_6353
            );
            return var7;
        }
    }

    // 822 obf: bootstrap.xo._ukr
    static isPointInTriangle(
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_4938(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_4938(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_4938(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

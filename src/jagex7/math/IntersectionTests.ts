import { vec3 } from '../glMatrix/vec3';

// 783 obf: bootstrap.bnq.e
const field_5103 = vec3.create();
// 783 obf: bootstrap.bnq.a
const field_5104 = vec3.create();
// 783 obf: bootstrap.bnq.b
const field_5105 = vec3.create();
// 783 obf: bootstrap.bnq.d
// 783 obf: bootstrap.bnq
export class IntersectionTests {
    // 783 obf: bootstrap.bnq.c
    static readonly #field_5106 = 1 / 1024;

    // 783 obf: bootstrap.bnq.f
    static #method_4431(
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 783 obf: bootstrap.bnq._tkx
    static method_1674(
        arg0: number[],
        arg1: number[],
        arg2: unknown,
        arg3: number
    ): { field_1675: unknown[]; field_1676: unknown[] } | { field_1675: unknown[]; field_1676: undefined } | undefined {
        const var1 = field_5103;
        (vec3.method_597 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof var1) => number[]) & typeof vec3.method_597)(
            arg0,
            arg2,
            var1
        );
        const var2 =
            (vec3.method_602 as ((arg0: typeof var1, arg1: typeof var1) => number) & typeof vec3.method_602)(var1, var1) - arg3 * arg3;
        const var3 = (vec3.method_602 as ((arg0: number[], arg1: typeof var1) => number) & typeof vec3.method_602)(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_5106) {
            const var5:
                Float32Array[] | { field_1675: unknown[]; field_1676: unknown[] } | { field_1675: unknown[]; field_1676: undefined } = {
                field_1675: (vec3.set as ((arg0: unknown[], arg1: typeof field_5104) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5104
                ),
                field_1676: (vec3.set as ((arg0: unknown[], arg1: typeof field_5105) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5105
                )
            };
            const var6 = Math.sqrt(var4);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5103) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 - var6,
                field_5103
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5103) => unknown[]) & typeof vec3.add)(var5.field_1675, field_5103);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5103) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 + var6,
                field_5103
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5103) => unknown[]) & typeof vec3.add)(var5.field_1676, field_5103);
            return var5;
        } else {
            const var7:
                Float32Array[] | { field_1675: unknown[]; field_1676: unknown[] } | { field_1675: unknown[]; field_1676: undefined } = {
                field_1675: (vec3.set as ((arg0: unknown[], arg1: typeof field_5104) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_5104
                ),
                field_1676: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0] = vec3.create(arg0);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5103) => number[]) & typeof vec3.scale)(
                arg1,
                -var3,
                field_5103
            );
            (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof field_5103) => unknown[]) & typeof vec3.add)(
                (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0],
                field_5103
            );
            return var7;
        }
    }

    // 783 obf: bootstrap.bnq._tlc
    static isPointInTriangle(
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_4431(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_4431(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_4431(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

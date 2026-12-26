import { vec3 } from '../glMatrix/vec3';

// 831 obf: bootstrap.bpw.g
const field_6066 = vec3.create();
// 831 obf: bootstrap.bpw.a
const field_6067 = vec3.create();
// 831 obf: bootstrap.bpw.b
const field_6068 = vec3.create();
// 831 obf: bootstrap.bpw.e
// 831 obf: bootstrap.bpw
export class IntersectionTests {
    // 831 obf: bootstrap.bpw.d
    static readonly #field_6069 = 1 / 1024;

    // 831 obf: bootstrap.bpw.c
    static #method_4801(
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 831 obf: bootstrap.bpw._uuz
    static method_2811(
        arg0: number[],
        arg1: number[],
        arg2: unknown,
        arg3: number
    ): { field_3434: unknown[]; field_3435: unknown[] } | { field_3434: unknown[]; field_3435: undefined } | undefined {
        const var1 = field_6066;
        (vec3.method_184 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof var1) => number[]) & typeof vec3.method_184)(
            arg0,
            arg2,
            var1
        );
        const var2 =
            (vec3.method_189 as ((arg0: typeof var1, arg1: typeof var1) => number) & typeof vec3.method_189)(var1, var1) - arg3 * arg3;
        const var3 = (vec3.method_189 as ((arg0: number[], arg1: typeof var1) => number) & typeof vec3.method_189)(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_6069) {
            const var5:
                Float32Array[] | { field_3434: unknown[]; field_3435: unknown[] } | { field_3434: unknown[]; field_3435: undefined } = {
                field_3434: (vec3.set as ((arg0: unknown[], arg1: typeof field_6067) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_6067
                ),
                field_3435: (vec3.set as ((arg0: unknown[], arg1: typeof field_6068) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_6068
                )
            };
            const var6 = Math.sqrt(var4);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6066) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 - var6,
                field_6066
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_6066) => unknown[]) & typeof vec3.add)(var5.field_3434, field_6066);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6066) => number[]) & typeof vec3.scale)(
                arg1,
                -var3 + var6,
                field_6066
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_6066) => unknown[]) & typeof vec3.add)(var5.field_3435, field_6066);
            return var5;
        } else {
            const var7:
                Float32Array[] | { field_3434: unknown[]; field_3435: unknown[] } | { field_3434: unknown[]; field_3435: undefined } = {
                field_3434: (vec3.set as ((arg0: unknown[], arg1: typeof field_6067) => unknown[]) & typeof vec3.set)(
                    arg0 as unknown[],
                    field_6067
                ),
                field_3435: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0] = vec3.create(arg0);
            (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6066) => number[]) & typeof vec3.scale)(
                arg1,
                -var3,
                field_6066
            );
            (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof field_6066) => unknown[]) & typeof vec3.add)(
                (var7 as typeof var7 & Float32Array<ArrayBufferLike>[])[0],
                field_6066
            );
            return var7;
        }
    }

    // 831 obf: bootstrap.bpw._uve
    static isPointInTriangle(
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_4801(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_4801(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_4801(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

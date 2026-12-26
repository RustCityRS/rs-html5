import { vec3 } from '../glMatrix/vec3';

// 858 obf: bootstrap.ccc.d
// 858 obf: bootstrap.ccc
export class IntersectionTests {
    // 858 obf: bootstrap.ccc.e
    static readonly #field_3693 = vec3.create();

    // 858 obf: bootstrap.ccc.a
    static readonly #field_3694 = vec3.create();

    // 858 obf: bootstrap.ccc.b
    static readonly #field_3695 = vec3.create();

    // 858 obf: bootstrap.ccc.c
    static readonly #field_3696 = 1 / 1024;

    // 858 obf: bootstrap.ccc.g
    static #method_3450(
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        }
    ): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 858 obf: bootstrap.ccc._uvy
    static method_1289(
        arg0: Float64Array,
        arg1: Float64Array,
        arg2: Float64Array,
        arg3: number
    ):
        | { field_1285: number[] | Float32Array<ArrayBufferLike>; field_1286: number[] | Float32Array<ArrayBufferLike> }
        | { field_1285: number[] | Float32Array<ArrayBufferLike>; field_1286: undefined }
        | undefined {
        const var1 = IntersectionTests.#field_3693;
        vec3.subtract(arg0, arg2, var1);
        const var2 = vec3.dot(var1, var1) - arg3 * arg3;
        const var3 = vec3.dot(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_3696) {
            const var5:
                | Float32Array[]
                | { field_1285: number[] | Float32Array<ArrayBufferLike>; field_1286: number[] | Float32Array<ArrayBufferLike> }
                | { field_1285: number[] | Float32Array<ArrayBufferLike>; field_1286: undefined } = {
                field_1285: vec3.set(arg0, IntersectionTests.#field_3694),
                field_1286: vec3.set(arg0, IntersectionTests.#field_3695)
            };
            const var6 = Math.sqrt(var4);
            vec3.scale(arg1, -var3 - var6, IntersectionTests.#field_3693);
            vec3.add(var5.field_1285, IntersectionTests.#field_3693);
            vec3.scale(arg1, -var3 + var6, IntersectionTests.#field_3693);
            vec3.add(var5.field_1286, IntersectionTests.#field_3693);
            return var5;
        } else {
            const var7:
                | Float32Array[]
                | { field_1285: number[] | Float32Array<ArrayBufferLike>; field_1286: number[] | Float32Array<ArrayBufferLike> }
                | { field_1285: number[] | Float32Array<ArrayBufferLike>; field_1286: undefined } = {
                field_1285: vec3.set(arg0, IntersectionTests.#field_3694),
                field_1286: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBuffer>[])[0] = vec3.create(arg0);
            vec3.scale(arg1, -var3, IntersectionTests.#field_3693);
            vec3.add((var7 as typeof var7 & (number[] | Float32Array<ArrayBufferLike>)[])[0], IntersectionTests.#field_3693);
            return var7;
        }
    }

    // 858 obf: bootstrap.ccc._uwd
    static isPointInTriangle(
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg1: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg2: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg3: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        }
    ): boolean {
        const var1 = IntersectionTests.#method_3450(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_3450(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_3450(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

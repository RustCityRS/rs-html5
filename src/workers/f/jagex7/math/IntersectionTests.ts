import type { ScreenQuad } from '../graphics/runetek7/renderer/ScreenQuad';
import { vec3 } from '../glMatrix/vec3';

// 858 obf: f.dbe.e
// 858 obf: f.dbe
export class IntersectionTests {
    // 858 obf: f.dbe.g
    static readonly #field_6509 = vec3.create();

    // 858 obf: f.dbe.a
    static readonly #field_6510 = vec3.create();

    // 858 obf: f.dbe.c
    static readonly #field_6511 = vec3.create();

    // 858 obf: f.dbe.d
    static readonly #field_6512 = 1 / 1024;

    // 858 obf: f.dbe.b
    static #method_5143(arg0: ScreenQuad, arg1: ScreenQuad, arg2: ScreenQuad): number {
        return (arg0.x - arg2.x) * (arg1.y - arg2.y) - (arg1.x - arg2.x) * (arg0.y - arg2.y);
    }

    private constructor() {}

    // 858 obf: f.dbe._nwz
    static method_4612(
        arg0: number[] | Float32Array<ArrayBufferLike>,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: Float32Array | number[],
        arg3: number
    ):
        | { field_5870: number[] | Float32Array<ArrayBufferLike>; field_5871: number[] | Float32Array<ArrayBufferLike> }
        | { field_5870: number[] | Float32Array<ArrayBufferLike>; field_5871: undefined }
        | undefined {
        const var1 = IntersectionTests.#field_6509;
        vec3.subtract(arg0, arg2, var1);
        const var2 = vec3.dot(var1, var1) - arg3 * arg3;
        const var3 = vec3.dot(arg1, var1);
        const var4 = var3 * var3 - var2;
        if (var4 < 0) {
            return undefined;
        } else if (var4 >= IntersectionTests.#field_6512) {
            const var5:
                | Float32Array[]
                | { field_5870: number[] | Float32Array<ArrayBufferLike>; field_5871: number[] | Float32Array<ArrayBufferLike> }
                | { field_5870: number[] | Float32Array<ArrayBufferLike>; field_5871: undefined } = {
                field_5870: vec3.set(arg0, IntersectionTests.#field_6510),
                field_5871: vec3.set(arg0, IntersectionTests.#field_6511)
            };
            const var6 = Math.sqrt(var4);
            vec3.scale(arg1, -var3 - var6, IntersectionTests.#field_6509);
            vec3.add(var5.field_5870, IntersectionTests.#field_6509);
            vec3.scale(arg1, -var3 + var6, IntersectionTests.#field_6509);
            vec3.add(var5.field_5871, IntersectionTests.#field_6509);
            return var5;
        } else {
            const var7:
                | Float32Array[]
                | { field_5870: number[] | Float32Array<ArrayBufferLike>; field_5871: number[] | Float32Array<ArrayBufferLike> }
                | { field_5870: number[] | Float32Array<ArrayBufferLike>; field_5871: undefined } = {
                field_5870: vec3.set(arg0, IntersectionTests.#field_6510),
                field_5871: undefined
            };
            (var7 as typeof var7 & Float32Array<ArrayBuffer>[])[0] = vec3.create(arg0);
            vec3.scale(arg1, -var3, IntersectionTests.#field_6509);
            vec3.add((var7 as typeof var7 & (number[] | Float32Array<ArrayBufferLike>)[])[0], IntersectionTests.#field_6509);
            return var7;
        }
    }

    // 858 obf: f.dbe._nxe
    static isPointInTriangle(arg0: ScreenQuad, arg1: ScreenQuad, arg2: ScreenQuad, arg3: ScreenQuad): boolean {
        const var1 = IntersectionTests.#method_5143(arg0, arg1, arg2) < 0;
        const var2 = IntersectionTests.#method_5143(arg0, arg2, arg3) < 0;
        const var3 = IntersectionTests.#method_5143(arg0, arg3, arg1) < 0;
        return var1 === var2 && var1 === var3;
    }
}

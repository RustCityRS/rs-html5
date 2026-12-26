import { vec3 } from '../../../glMatrix/vec3';

// 858 obf: bootstrap.bsn.a
// 858 obf: bootstrap.bsn
export class DeceleratingMovement {
    private constructor() {}

    // 858 obf: bootstrap.bsn._fav
    static method_1442(arg0: number, arg1: number, arg2: unknown, arg3: Float64Array, arg4: Float64Array): boolean {
        if (arg0 >= arg1) {
            vec3.set(arg3, arg4);
            return true;
        }
        const var1 = arg1 - arg0;
        const var2 = 1 - (var1 * var1 * var1) / (arg1 * arg1 * arg1);
        vec3.lerp(arg2 as number[] | Float32Array<ArrayBufferLike>, arg4, var2, arg3);
        return false;
    }
}

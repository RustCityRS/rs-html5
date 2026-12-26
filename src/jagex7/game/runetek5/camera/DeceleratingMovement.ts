import { vec3 } from '../../../glMatrix/vec3';

// 831 obf: bootstrap.tw.a
// 831 obf: bootstrap.tw
export class DeceleratingMovement {
    private constructor() {}

    // 831 obf: bootstrap.tw._feq
    static method_2998(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        if (arg0 >= arg1) {
            (vec3.set as ((arg0: unknown[], arg1: typeof arg4) => unknown[]) & typeof vec3.set)(arg3 as unknown[], arg4);
            return true;
        }
        const var1 = arg1 - arg0;
        const var2 = 1 - (var1 * var1 * var1) / (arg1 * arg1 * arg1);
        (vec3.method_191 as ((arg0: number[], arg1: typeof arg4, arg2: number, arg3_2: typeof arg3) => number[]) & typeof vec3.method_191)(
            arg2 as number[],
            arg4,
            var2,
            arg3
        );
        return false;
    }
}

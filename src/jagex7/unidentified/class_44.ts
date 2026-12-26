import { mat4 } from '../glMatrix/mat4';
import { class_35 } from './class_35';

// 854 obf: bootstrap.bqi
export interface class_44 {
    // 854 obf: bootstrap.bqi._dtf
    method_2353: () => number;

    // 854 obf: bootstrap.bqi._dth
    method_2354: () => unknown;

    // 854 obf: bootstrap.bqi._dti
    method_2355: (arg0: number) => void;

    // 854 obf: bootstrap.bqi._kf
    method_87: (arg0?: unknown) => void;

    // 854 obf: bootstrap.bqi.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 854 obf: bootstrap.bqi._kl
    method_2288: (arg0: {
        // 854 obf: bootstrap._jfh
        method_20: () => number;
    }) => void;
}

// 854 obf: bootstrap.bqi.a
// 854 obf: bootstrap.bqi
export const class_44 = (arg0: {
    // 854 obf: bootstrap._dtk
    field_2926: number;
    // 854 obf: bootstrap._dtm
    field_2927: number;
    // 854 obf: bootstrap._ko
    field_1519?: { method_20: () => number };
}) => {
    const var1 = class_35.field_2726;

    let var2: number;

    let var3: number;

    const var4: class_44 = {
        // 854 obf: bootstrap.bqi._dtf
        method_2353(): number {
            return var1;
        },

        // 854 obf: bootstrap.bqi._dth
        method_2354() {
            return var2;
        },

        // 854 obf: bootstrap.bqi._dti
        method_2355(arg0: number): void {
            var3 = arg0;
        },

        // 854 obf: bootstrap.bqi._kf
        method_87(arg0?: unknown): void {},

        // 854 obf: bootstrap.bqi.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.method_51(arg0, var3);
        },

        // 854 obf: bootstrap.bqi._kl
        method_2288(arg0): void {
            var3 = arg0.method_20();
        }
    };
    if (arg0.field_2926 !== undefined && arg0.field_2927 !== undefined) {
        var2 = arg0.field_2926;
        var3 = arg0.field_2927;
    } else if (arg0.field_2926 !== undefined && arg0.field_1519 !== undefined) {
        var2 = arg0.field_2926;
        var3 = arg0.field_1519.method_20();
    } else {
        throw new Error('1100 ');
    }

    return var4;
};

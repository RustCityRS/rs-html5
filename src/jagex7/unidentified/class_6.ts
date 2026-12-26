import { mat4 } from '../glMatrix/mat4';
import { class_19 } from './class_19';

// 822 obf: bootstrap.bcv
export interface class_6 {
    // 822 obf: bootstrap.bcv._dvt
    method_1934: () => number;

    // 822 obf: bootstrap.bcv._dvv
    method_1935: () => unknown;

    // 822 obf: bootstrap.bcv._dvw
    method_2575: (arg0: number) => void;

    // 822 obf: bootstrap.bcv._kd
    method_1052: (arg0?: unknown) => void;

    // 822 obf: bootstrap.bcv.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 822 obf: bootstrap.bcv._kj
    method_1936: (arg0: {
        // 822 obf: bootstrap._jbt
        method_130: () => number;
    }) => void;
}

// 822 obf: bootstrap.bcv.a
// 822 obf: bootstrap.bcv
export const class_6 = (arg0: {
    // 822 obf: bootstrap._dvx
    field_1837: number;
    // 822 obf: bootstrap._dvz
    field_3056: number;
    // 822 obf: bootstrap._kl
    field_1521?: { method_130: () => number };
}) => {
    const var1 = class_19.field_1836;

    let var2: number;

    let var3: number;

    const var4: class_6 = {
        // 822 obf: bootstrap.bcv._dvt
        method_1934(): number {
            return var1;
        },

        // 822 obf: bootstrap.bcv._dvv
        method_1935() {
            return var2;
        },

        // 822 obf: bootstrap.bcv._dvw
        method_2575(arg0: number): void {
            var3 = arg0;
        },

        // 822 obf: bootstrap.bcv._kd
        method_1052(arg0?: unknown): void {},

        // 822 obf: bootstrap.bcv.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.method_254(arg0, var3);
        },

        // 822 obf: bootstrap.bcv._kj
        method_1936(arg0): void {
            var3 = arg0.method_130();
        }
    };
    if (arg0.field_1837 !== undefined && arg0.field_3056 !== undefined) {
        var2 = arg0.field_1837;
        var3 = arg0.field_3056;
    } else if (arg0.field_1837 !== undefined && arg0.field_1521 !== undefined) {
        var2 = arg0.field_1837;
        var3 = arg0.field_1521.method_130();
    } else {
        throw new Error('837 ');
    }

    return var4;
};

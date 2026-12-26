import { mat4 } from '../glMatrix/mat4';
import { class_108 } from './class_108';

// 855 obf: bootstrap.bfq
export interface class_14 {
    // 855 obf: bootstrap.bfq._dss
    method_354: () => number;

    // 855 obf: bootstrap.bfq._dsu
    method_355: () => unknown;

    // 855 obf: bootstrap.bfq._dsv
    method_2008: (arg0: number) => void;

    // 855 obf: bootstrap.bfq._jz
    method_356: (arg0?: unknown) => void;

    // 855 obf: bootstrap.bfq.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 855 obf: bootstrap.bfq._kh
    method_2009: (arg0: {
        // 855 obf: bootstrap._jfg
        method_144: () => number;
    }) => void;
}

// 855 obf: bootstrap.bfq.a
// 855 obf: bootstrap.bfq
export const class_14 = function method_4700(arg0: {
    // 855 obf: bootstrap._dsw
    field_2314: number;
    // 855 obf: bootstrap._dsx
    field_2315: number;
    // 855 obf: bootstrap._kj
    field_2063: { method_144: () => number };
}) {
    const var1 = class_108.field_445;

    let var2: number;

    let var3: number;

    const var4: class_14 = {
        // 855 obf: bootstrap.bfq._dss
        method_354(): number {
            return var1;
        },

        // 855 obf: bootstrap.bfq._dsu
        method_355() {
            return var2;
        },

        // 855 obf: bootstrap.bfq._dsv
        method_2008(arg0: number): void {
            var3 = arg0;
        },

        // 855 obf: bootstrap.bfq._jz
        method_356(arg0?: unknown): void {},

        // 855 obf: bootstrap.bfq.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.method_346(arg0, var3);
        },

        // 855 obf: bootstrap.bfq._kh
        method_2009(arg0): void {
            var3 = arg0.method_144();
        }
    };
    if (arg0.field_2314 !== undefined && arg0.field_2315 !== undefined) {
        var2 = arg0.field_2314;
        var3 = arg0.field_2315;
    } else if (arg0.field_2314 !== undefined && arg0.field_2063 !== undefined) {
        var2 = arg0.field_2314;
        var3 = arg0.field_2063.method_144();
    } else {
        throw new Error('891 ');
    }

    return var4;
};

import { mat4 } from '../glMatrix/mat4';
import { class_28 } from './class_28';

// 780 obf: bootstrap.bhl
export interface class_31 {
    // 780 obf: bootstrap.bhl._dtj
    method_57: () => number;

    // 780 obf: bootstrap.bhl._dtl
    method_58: () => unknown;

    // 780 obf: bootstrap.bhl._dtm
    method_59: (arg0: number) => void;

    // 780 obf: bootstrap.bhl._jl
    method_60: (arg0?: unknown) => void;

    // 780 obf: bootstrap.bhl.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 780 obf: bootstrap.bhl._js
    method_61: (arg0: {
        // 780 obf: bootstrap._iun
        method_20: () => number;
    }) => void;
}

// 780 obf: bootstrap.bhl.a
// 780 obf: bootstrap.bhl
export const class_31 = function method_3932(arg0: {
    // 780 obf: bootstrap._dto
    field_47: number;
    // 780 obf: bootstrap._dtp
    field_48: number;
    // 780 obf: bootstrap._ju
    field_49: { method_20: () => number };
}) {
    const var1 = class_28.field_41;

    let var2: number;

    let var3: number;

    const var4: class_31 = {
        // 780 obf: bootstrap.bhl._dtj
        method_57(): number {
            return var1;
        },

        // 780 obf: bootstrap.bhl._dtl
        method_58() {
            return var2;
        },

        // 780 obf: bootstrap.bhl._dtm
        method_59(arg0: number): void {
            var3 = arg0;
        },

        // 780 obf: bootstrap.bhl._jl
        method_60(arg0?: unknown): void {},

        // 780 obf: bootstrap.bhl.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.method_49(arg0, var3);
        },

        // 780 obf: bootstrap.bhl._js
        method_61(arg0): void {
            var3 = arg0.method_20();
        }
    };
    if (arg0.field_47 !== undefined && arg0.field_48 !== undefined) {
        var2 = arg0.field_47;
        var3 = arg0.field_48;
    } else if (arg0.field_47 !== undefined && arg0.field_49 !== undefined) {
        var2 = arg0.field_47;
        var3 = arg0.field_49.method_20();
    } else {
        throw new Error('726 ');
    }

    return var4;
};

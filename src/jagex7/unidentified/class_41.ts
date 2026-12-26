import { mat4 } from '../glMatrix/mat4';
import { class_25 } from './class_25';

// 783 obf: bootstrap.bkq
export interface class_41 {
    // 783 obf: bootstrap.bkq._dso
    method_1495: () => number;

    // 783 obf: bootstrap.bkq._dsq
    method_1496: () => unknown;

    // 783 obf: bootstrap.bkq._dss
    method_1673: (arg0: number) => void;

    // 783 obf: bootstrap.bkq._jq
    method_1497: (arg0?: unknown) => void;

    // 783 obf: bootstrap.bkq.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 783 obf: bootstrap.bkq._jw
    method_1498: (arg0: {
        // 783 obf: bootstrap._iuc
        method_481: () => number;
    }) => void;
}

// 783 obf: bootstrap.bkq.a
// 783 obf: bootstrap.bkq
export const class_41 = (arg0: {
    // 783 obf: bootstrap._dsu
    field_1515: number;
    // 783 obf: bootstrap._dsw
    field_1674: number;
    // 783 obf: bootstrap._jz
    field_1518?: { method_481: () => number };
}) => {
    const var1 = class_25.field_1506;

    let var2: number;

    let var3: number;

    const var4: class_41 = {
        // 783 obf: bootstrap.bkq._dso
        method_1495(): number {
            return var1;
        },

        // 783 obf: bootstrap.bkq._dsq
        method_1496() {
            return var2;
        },

        // 783 obf: bootstrap.bkq._dss
        method_1673(arg0: number): void {
            var3 = arg0;
        },

        // 783 obf: bootstrap.bkq._jq
        method_1497(arg0?: unknown): void {},

        // 783 obf: bootstrap.bkq.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.method_618(arg0, var3);
        },

        // 783 obf: bootstrap.bkq._jw
        method_1498(arg0): void {
            var3 = arg0.method_481();
        }
    };
    if (arg0.field_1515 !== undefined && arg0.field_1674 !== undefined) {
        var2 = arg0.field_1515;
        var3 = arg0.field_1674;
    } else if (arg0.field_1515 !== undefined && arg0.field_1518 !== undefined) {
        var2 = arg0.field_1515;
        var3 = arg0.field_1518.method_481();
    } else {
        throw new Error('1002 ');
    }

    return var4;
};

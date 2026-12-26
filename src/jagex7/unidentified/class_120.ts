import { mat4 } from '../glMatrix/mat4';
import { class_51 } from './class_51';

// 831 obf: bootstrap.sp
export interface class_120 {
    // 831 obf: bootstrap.sp._dvv
    method_2388: () => number;

    // 831 obf: bootstrap.sp._dvw
    method_2389: () => unknown;

    // 831 obf: bootstrap.sp._dvy
    method_2390: (arg0: number) => void;

    // 831 obf: bootstrap.sp._kc
    method_1367: (arg0?: unknown) => void;

    // 831 obf: bootstrap.sp.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 831 obf: bootstrap.sp._kj
    method_2391: (arg0: {
        // 831 obf: bootstrap._jhl
        method_182: () => number;
    }) => void;
}

// 831 obf: bootstrap.sp.a
// 831 obf: bootstrap.sp
export const class_120 = (arg0: {
    // 831 obf: bootstrap._dwa
    field_2821: number;
    // 831 obf: bootstrap._dwc
    field_2822: number;
    // 831 obf: bootstrap._kl
    field_1991?: { method_182: () => number };
}) => {
    const var1 = class_51.field_2820;

    let var2: number;

    let var3: number;

    const var4: class_120 = {
        // 831 obf: bootstrap.sp._dvv
        method_2388(): number {
            return var1;
        },

        // 831 obf: bootstrap.sp._dvw
        method_2389() {
            return var2;
        },

        // 831 obf: bootstrap.sp._dvy
        method_2390(arg0: number): void {
            var3 = arg0;
        },

        // 831 obf: bootstrap.sp._kc
        method_1367(arg0?: unknown): void {},

        // 831 obf: bootstrap.sp.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.method_378(arg0, var3);
        },

        // 831 obf: bootstrap.sp._kj
        method_2391(arg0): void {
            var3 = arg0.method_182();
        }
    };
    if (arg0.field_2821 !== undefined && arg0.field_2822 !== undefined) {
        var2 = arg0.field_2821;
        var3 = arg0.field_2822;
    } else if (arg0.field_2821 !== undefined && arg0.field_1991 !== undefined) {
        var2 = arg0.field_2821;
        var3 = arg0.field_1991.method_182();
    } else {
        throw new Error('100 ');
    }

    return var4;
};

import { mat4 } from '../glMatrix/mat4';
import { class_169 } from './class_169';

// 789 obf: bootstrap.oh
export interface class_152 {
    // 789 obf: bootstrap.oh._dtz
    method_2970: () => number;

    // 789 obf: bootstrap.oh._dua
    method_2971: () => unknown;

    // 789 obf: bootstrap.oh._dub
    method_2972: (arg0: number) => void;

    // 789 obf: bootstrap.oh._jw
    method_1512: (arg0?: unknown) => void;

    // 789 obf: bootstrap.oh.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 789 obf: bootstrap.oh._kf
    method_2020: (arg0: {
        // 789 obf: bootstrap._iwm
        method_47: () => number;
    }) => void;
}

// 789 obf: bootstrap.oh.a
// 789 obf: bootstrap.oh
export const class_152 = (arg0: {
    // 789 obf: bootstrap._dud
    field_3340: number;
    // 789 obf: bootstrap._duf
    field_3343: number;
    // 789 obf: bootstrap._kg
    field_120?: { method_47: () => number };
}) => {
    const var1 = class_169.field_3339;

    let var2: number;

    let var3: number;

    const var4: class_152 = {
        // 789 obf: bootstrap.oh._dtz
        method_2970(): number {
            return var1;
        },

        // 789 obf: bootstrap.oh._dua
        method_2971() {
            return var2;
        },

        // 789 obf: bootstrap.oh._dub
        method_2972(arg0: number): void {
            var3 = arg0;
        },

        // 789 obf: bootstrap.oh._jw
        method_1512(arg0?: unknown): void {},

        // 789 obf: bootstrap.oh.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            mat4.method_425(arg0, var3);
        },

        // 789 obf: bootstrap.oh._kf
        method_2020(arg0): void {
            var3 = arg0.method_47();
        }
    };
    if (arg0.field_3340 !== undefined && arg0.field_3343 !== undefined) {
        var2 = arg0.field_3340;
        var3 = arg0.field_3343;
    } else if (arg0.field_3340 !== undefined && arg0.field_120 !== undefined) {
        var2 = arg0.field_3340;
        var3 = arg0.field_120.method_47();
    } else {
        throw new Error('540 ');
    }

    return var4;
};

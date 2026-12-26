import { mat4 } from '../../../glMatrix/mat4';

// 789 obf: bootstrap.bve
export interface Joint {
    // 789 obf: bootstrap.bve._bbt
    method_394: () => number;

    // 789 obf: bootstrap.bve._oli
    method_433: () => unknown;

    // 789 obf: bootstrap.bve._olj
    method_434: (arg0: unknown) => void;

    // 789 obf: bootstrap.bve._fsr
    method_435: () => Joint;

    // 789 obf: bootstrap.bve._gtn
    method_436: () => unknown[];

    // 789 obf: bootstrap.bve._gtv
    method_437: (arg0: unknown) => void;

    // 789 obf: bootstrap.bve._oll
    method_438: () => Float32Array;

    // 789 obf: bootstrap.bve._oln
    method_439: () => Float32Array;
}

// 789 obf: bootstrap.bve.a
// 789 obf: bootstrap.bve
export const Joint = (arg0: {
    // 789 obf: bootstrap._bbz
    field_587: number;
    // 789 obf: bootstrap._lmo
    field_588: unknown;
    // 789 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_587 !== undefined && arg0.field_588 !== undefined) {
        var1 = arg0.field_587;
        var2 = arg0.field_588;
        var4 = arg0.parent;
    } else {
        throw new Error('1103 ');
    }

    const var6: Joint = {
        // 789 obf: bootstrap.bve._bbt
        method_394(): number {
            return var1;
        },

        // 789 obf: bootstrap.bve._oli
        method_433() {
            return var2;
        },

        // 789 obf: bootstrap.bve._olj
        method_434(arg0: unknown): void {
            var3 = arg0;
        },

        // 789 obf: bootstrap.bve._fsr
        method_435() {
            return var4;
        },

        // 789 obf: bootstrap.bve._gtn
        method_436() {
            return var5;
        },

        // 789 obf: bootstrap.bve._gtv
        method_437(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 789 obf: bootstrap.bve._oll
        method_438() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_438();
            } else {
                var1 = mat4.method_369();
            }
            const var2_2 = mat4.create();
            if (var3 === undefined) {
                (
                    mat4.method_371 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_371
                )(var1, var2, var2_2);
            } else {
                (
                    mat4.method_371 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_371
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 789 obf: bootstrap.bve._oln
        method_439() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_439();
            } else {
                var1 = mat4.method_369();
            }
            const var2_2 = mat4.create();
            (
                mat4.method_371 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_371
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};

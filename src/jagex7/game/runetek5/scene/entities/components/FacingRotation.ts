import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 854 obf: bootstrap.yo
export interface FacingRotation {
    // 854 obf: bootstrap.yo._cce
    method_3736: (arg0: Float32Array | number[]) => void;

    // 854 obf: bootstrap.yo._ccg
    method_3646: () => number;

    // 854 obf: bootstrap.yo._vjd
    method_3737: () => number;

    // 854 obf: bootstrap.yo._cch
    method_3738: () => boolean;

    // 854 obf: bootstrap.yo._vje
    method_3739: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 854 obf: bootstrap.yo.rotate
    rotate: () => Float32Array;

    // 854 obf: bootstrap.yo._ir
    method_789: () => boolean;

    // 854 obf: bootstrap.yo._vjf
    method_3740: (arg0: {
        // 854 obf: bootstrap._cbx
        field_3874: Float32Array | number[];
        // 854 obf: bootstrap._cbz
        field_3875: number;
        // 854 obf: bootstrap._cbv
        field_3687: unknown;
        // 854 obf: bootstrap._ccb
        field_3876: unknown;
        // 854 obf: bootstrap._ccc
        field_3877: number;
    }) => FacingRotation | undefined;
}

// 854 obf: bootstrap.yo.a
// 854 obf: bootstrap.yo
export const FacingRotation = (arg0: {
    // 854 obf: bootstrap._cbx
    field_3874: Float32Array | number[];
    // 854 obf: bootstrap._cbz
    field_3875: number;
    // 854 obf: bootstrap._cbv
    field_3687: unknown;
    // 854 obf: bootstrap._ccb
    field_3876: unknown;
    // 854 obf: bootstrap._ccc
    field_3877: number;
}) => {
    let var1: () => Float32Array;
    let var2: () => boolean;

    const var3 = quat4.create();
    const var4 = quat4.create();

    let var5 = 0;
    let var6 = 0;

    let var7 = 0;
    let var8 = true;

    const var9 = vec3.create();
    const var10 = vec3.create();
    const var11 = quat4.create();
    const var12 = vec3.create([0, 1, 0]);
    const var13 = vec3.create([0, 0, -1]);
    const var14 = vec3.create();
    const method_7945 = (arg0: number): void => {
        quat4.method_40(var3, var13, var14);
        const var1 = AngleUtils_.method_1846(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.method_705(var12, var2, var4);
        quat4.method_24(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 854 obf: bootstrap.yo._cce
        method_3736(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 854 obf: bootstrap.yo._ccg
        method_3646() {
            quat4.method_40(var4, var13, var14);
            return AngleUtils_.method_1846(var14[0], var14[2]);
        },

        // 854 obf: bootstrap.yo._vjd
        method_3737(): number {
            return var6;
        },

        // 854 obf: bootstrap.yo._cch
        method_3738(): boolean {
            return var8;
        },

        // 854 obf: bootstrap.yo._vje
        method_3739(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('1848 ');
            }
            if (var7 > 0) {
                let var1_2 = false;
                if (arg0 !== undefined) {
                    if (var10[0] - var9[0] !== arg0[0] - arg1![0] || var10[2] - var9[2] !== arg0[2] - arg1![2]) {
                        vec3.set(arg0, var10);
                        vec3.set(arg1!, var9);
                        var1_2 = true;
                    }
                } else if (var9[0] !== arg1![0] || var9[2] !== arg1![2]) {
                    vec3.set(arg1!, var9);
                    var1_2 = true;
                }

                if (var1_2) {
                    if (var10[0] !== var9[0] || var10[2] !== var9[2]) {
                        quat4.set(arg2 as number[] | Float32Array<ArrayBufferLike>, var3);
                        const var2 = AngleUtils_.method_1846(var10[0] - var9[0], var10[2] - var9[2]);
                        method_7945(var2);
                    }
                }
            }
            return var1();
        },

        rotate() {
            if (var2()) {
                return var4;
            }
            var6++;
            const var1 = var6 / var5;
            if (var1 > 1) {
                return var4;
            }
            quat4.method_708(var3, var4, var1, var11);
            return var11;
        },

        method_789(): boolean {
            return var6 >= var5;
        },

        method_3740(arg0) {
            if (arg0.field_3874 === undefined || arg0.field_3875 === undefined) {
                throw new Error('1849 ');
            }
            quat4.set(arg0.field_3874, var3);
            var7 = arg0.field_3875;
            if (var7 <= 0) {
                quat4.set(arg0.field_3874, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_3687 !== undefined && arg0.field_3876 !== undefined) {
                vec3.set(arg0.field_3876 as unknown[], var10);
                vec3.set(arg0.field_3687 as unknown[], var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_3874, var4);
                    return;
                }
                arg0.field_3877 = AngleUtils_.method_1846(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_3877 !== undefined) {
                (method_7945 as ((arg0: number, arg1: number) => void) & typeof method_7945)(arg0.field_3877, var7);
            } else {
                throw new Error('1850 ');
            }
        }
    };

    const var17 = var16.method_3739;

    var1 = var16.rotate;

    var2 = var16.method_789;

    const var18 = var16.method_3740;
    var18(arg0);
    return var16;
};

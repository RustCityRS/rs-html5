import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 780 obf: bootstrap.pl
export interface FacingRotation {
    // 780 obf: bootstrap.pl._cbz
    method_1826: (arg0: Float32Array | number[]) => void;

    // 780 obf: bootstrap.pl._ccb
    method_1827: () => number;

    // 780 obf: bootstrap.pl._tuw
    method_1828: () => number;

    // 780 obf: bootstrap.pl._ccc
    method_1829: () => boolean;

    // 780 obf: bootstrap.pl._tuy
    method_1830: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 780 obf: bootstrap.pl.rotate
    rotate: () => Float32Array;

    // 780 obf: bootstrap.pl._hu
    method_1139: () => boolean;

    // 780 obf: bootstrap.pl._tuz
    method_1831: (arg0: {
        // 780 obf: bootstrap._cbs
        field_2328: Float32Array | number[];
        // 780 obf: bootstrap._cbt
        field_2329: number;
        // 780 obf: bootstrap._cbq
        field_2330: unknown;
        // 780 obf: bootstrap._cbv
        field_2331: unknown;
        // 780 obf: bootstrap._cbx
        field_2332: number;
    }) => FacingRotation | undefined;
}

// 780 obf: bootstrap.pl.a
// 780 obf: bootstrap.pl
export const FacingRotation = (arg0: {
    // 780 obf: bootstrap._cbs
    field_2328: Float32Array | number[];
    // 780 obf: bootstrap._cbt
    field_2329: number;
    // 780 obf: bootstrap._cbq
    field_2330: unknown;
    // 780 obf: bootstrap._cbv
    field_2331: unknown;
    // 780 obf: bootstrap._cbx
    field_2332: number;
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
    const method_7557 = (arg0: number): void => {
        quat4.method_38(var3, var13, var14);
        const var1 = AngleUtils_.method_1478(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.method_957(var12, var2, var4);
        quat4.method_24(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 780 obf: bootstrap.pl._cbz
        method_1826(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 780 obf: bootstrap.pl._ccb
        method_1827() {
            quat4.method_38(var4, var13, var14);
            return AngleUtils_.method_1478(var14[0], var14[2]);
        },

        // 780 obf: bootstrap.pl._tuw
        method_1828(): number {
            return var6;
        },

        // 780 obf: bootstrap.pl._ccc
        method_1829(): boolean {
            return var8;
        },

        // 780 obf: bootstrap.pl._tuy
        method_1830(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('1426 ');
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
                        const var2 = AngleUtils_.method_1478(var10[0] - var9[0], var10[2] - var9[2]);
                        method_7557(var2);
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
            quat4.method_960(var3, var4, var1, var11);
            return var11;
        },

        method_1139(): boolean {
            return var6 >= var5;
        },

        method_1831(arg0) {
            if (arg0.field_2328 === undefined || arg0.field_2329 === undefined) {
                throw new Error('1427 ');
            }
            quat4.set(arg0.field_2328, var3);
            var7 = arg0.field_2329;
            if (var7 <= 0) {
                quat4.set(arg0.field_2328, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_2330 !== undefined && arg0.field_2331 !== undefined) {
                vec3.set(arg0.field_2331 as unknown[], var10);
                vec3.set(arg0.field_2330 as unknown[], var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_2328, var4);
                    return;
                }
                arg0.field_2332 = AngleUtils_.method_1478(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_2332 !== undefined) {
                (method_7557 as ((arg0: number, arg1: number) => void) & typeof method_7557)(arg0.field_2332, var7);
            } else {
                throw new Error('1428 ');
            }
        }
    };

    const var17 = var16.method_1830;

    var1 = var16.rotate;

    var2 = var16.method_1139;

    const var18 = var16.method_1831;
    var18(arg0);
    return var16;
};

import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 789 obf: bootstrap.rt
export interface FacingRotation {
    // 789 obf: bootstrap.rt._cce
    method_1623: (arg0: Float32Array | number[]) => void;

    // 789 obf: bootstrap.rt._ccg
    method_1624: () => number;

    // 789 obf: bootstrap.rt._ugx
    method_1625: () => number;

    // 789 obf: bootstrap.rt._cch
    method_1626: () => boolean;

    // 789 obf: bootstrap.rt._ugy
    method_1627: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 789 obf: bootstrap.rt.rotate
    rotate: () => Float32Array;

    // 789 obf: bootstrap.rt._ia
    method_1237: () => boolean;

    // 789 obf: bootstrap.rt._uha
    method_1628: (arg0: {
        // 789 obf: bootstrap._cby
        field_1657: Float32Array | number[];
        // 789 obf: bootstrap._cca
        field_1658: number;
        // 789 obf: bootstrap._cbw
        field_1659: unknown;
        // 789 obf: bootstrap._ccc
        field_1660: unknown;
        // 789 obf: bootstrap._ccd
        field_1661: number;
    }) => FacingRotation | undefined;
}

// 789 obf: bootstrap.rt.a
// 789 obf: bootstrap.rt
export const FacingRotation = (arg0: {
    // 789 obf: bootstrap._cby
    field_1657: Float32Array | number[];
    // 789 obf: bootstrap._cca
    field_1658: number;
    // 789 obf: bootstrap._cbw
    field_1659: unknown;
    // 789 obf: bootstrap._ccc
    field_1660: unknown;
    // 789 obf: bootstrap._ccd
    field_1661: number;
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
    const method_7676 = (arg0: number): void => {
        quat4.method_414(var3, var13, var14);
        const var1 = AngleUtils_.method_1575(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.method_567(var12, var2, var4);
        quat4.method_371(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 789 obf: bootstrap.rt._cce
        method_1623(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 789 obf: bootstrap.rt._ccg
        method_1624() {
            quat4.method_414(var4, var13, var14);
            return AngleUtils_.method_1575(var14[0], var14[2]);
        },

        // 789 obf: bootstrap.rt._ugx
        method_1625(): number {
            return var6;
        },

        // 789 obf: bootstrap.rt._cch
        method_1626(): boolean {
            return var8;
        },

        // 789 obf: bootstrap.rt._ugy
        method_1627(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('1252 ');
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
                        const var2 = AngleUtils_.method_1575(var10[0] - var9[0], var10[2] - var9[2]);
                        method_7676(var2);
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
            quat4.method_570(var3, var4, var1, var11);
            return var11;
        },

        method_1237(): boolean {
            return var6 >= var5;
        },

        method_1628(arg0) {
            if (arg0.field_1657 === undefined || arg0.field_1658 === undefined) {
                throw new Error('1253 ');
            }
            quat4.set(arg0.field_1657, var3);
            var7 = arg0.field_1658;
            if (var7 <= 0) {
                quat4.set(arg0.field_1657, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_1659 !== undefined && arg0.field_1660 !== undefined) {
                vec3.set(arg0.field_1660 as unknown[], var10);
                vec3.set(arg0.field_1659 as unknown[], var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_1657, var4);
                    return;
                }
                arg0.field_1661 = AngleUtils_.method_1575(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_1661 !== undefined) {
                (method_7676 as ((arg0: number, arg1: number) => void) & typeof method_7676)(arg0.field_1661, var7);
            } else {
                throw new Error('1254 ');
            }
        }
    };

    const var17 = var16.method_1627;

    var1 = var16.rotate;

    var2 = var16.method_1237;

    const var18 = var16.method_1628;
    var18(arg0);
    return var16;
};

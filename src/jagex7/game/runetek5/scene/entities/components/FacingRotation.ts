import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 858 obf: bootstrap.cd
export interface FacingRotation {
    // 858 obf: bootstrap.cd._cda
    method_1821: (arg0: Float32Array | number[]) => void;

    // 858 obf: bootstrap.cd._cdb
    method_1822: () => number;

    // 858 obf: bootstrap.cd._vhs
    method_1823: () => number;

    // 858 obf: bootstrap.cd._cdc
    method_1824: () => boolean;

    // 858 obf: bootstrap.cd._vhu
    method_1825: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 858 obf: bootstrap.cd.rotate
    rotate: () => Float32Array;

    // 858 obf: bootstrap.cd._hu
    method_587: () => boolean;

    // 858 obf: bootstrap.cd._vhw
    method_1826: (arg0: {
        // 858 obf: bootstrap._ccu
        field_1676: Float32Array | number[];
        // 858 obf: bootstrap._ccw
        field_1677: number;
        // 858 obf: bootstrap._cct
        field_1678: Float32Array | Float64Array | number[];
        // 858 obf: bootstrap._ccy
        field_1679: Float32Array | Float64Array | number[];
        // 858 obf: bootstrap._ccz
        field_1680: number;
    }) => FacingRotation | undefined;
}

// 858 obf: bootstrap.cd.a
// 858 obf: bootstrap.cd
export const FacingRotation = (arg0: {
    // 858 obf: bootstrap._ccu
    field_1676: Float32Array | number[];
    // 858 obf: bootstrap._ccw
    field_1677: number;
    // 858 obf: bootstrap._cct
    field_1678: Float32Array | Float64Array | number[];
    // 858 obf: bootstrap._ccy
    field_1679: Float32Array | Float64Array | number[];
    // 858 obf: bootstrap._ccz
    field_1680: number;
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
    const method_6567 = (arg0: number): void => {
        quat4.multiplyVec3(var3, var13, var14);
        const var1 = AngleUtils_.method_1308(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.fromAngleAxis(var12, var2, var4);
        quat4.multiply(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 858 obf: bootstrap.cd._cda
        method_1821(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 858 obf: bootstrap.cd._cdb
        method_1822() {
            quat4.multiplyVec3(var4, var13, var14);
            return AngleUtils_.method_1308(var14[0], var14[2]);
        },

        // 858 obf: bootstrap.cd._vhs
        method_1823(): number {
            return var6;
        },

        // 858 obf: bootstrap.cd._cdc
        method_1824(): boolean {
            return var8;
        },

        // 858 obf: bootstrap.cd._vhu
        method_1825(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('1712 ');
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
                        const var2 = AngleUtils_.method_1308(var10[0] - var9[0], var10[2] - var9[2]);
                        method_6567(var2);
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
            quat4.slerp(var3, var4, var1, var11);
            return var11;
        },

        method_587(): boolean {
            return var6 >= var5;
        },

        method_1826(arg0) {
            if (arg0.field_1676 === undefined || arg0.field_1677 === undefined) {
                throw new Error('1713 ');
            }
            quat4.set(arg0.field_1676, var3);
            var7 = arg0.field_1677;
            if (var7 <= 0) {
                quat4.set(arg0.field_1676, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_1678 !== undefined && arg0.field_1679 !== undefined) {
                vec3.set(arg0.field_1679, var10);
                vec3.set(arg0.field_1678, var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_1676, var4);
                    return;
                }
                arg0.field_1680 = AngleUtils_.method_1308(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_1680 !== undefined) {
                (method_6567 as ((arg0: number, arg1: number) => void) & typeof method_6567)(arg0.field_1680, var7);
            } else {
                throw new Error('1714 ');
            }
        }
    };

    const var17 = var16.method_1825;

    var1 = var16.rotate;

    var2 = var16.method_587;

    const var18 = var16.method_1826;
    var18(arg0);
    return var16;
};

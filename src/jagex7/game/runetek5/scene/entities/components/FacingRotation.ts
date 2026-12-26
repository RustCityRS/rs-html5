import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 831 obf: bootstrap.btj
export interface FacingRotation {
    // 831 obf: bootstrap.btj._cda
    method_1684: (arg0: Float32Array | number[]) => void;

    // 831 obf: bootstrap.btj._cdb
    method_1685: () => number;

    // 831 obf: bootstrap.btj._vgu
    method_1686: () => number;

    // 831 obf: bootstrap.btj._cdc
    method_1687: () => boolean;

    // 831 obf: bootstrap.btj._vgw
    method_1688: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 831 obf: bootstrap.btj.rotate
    rotate: () => Float32Array;

    // 831 obf: bootstrap.btj._ie
    method_1083: () => boolean;

    // 831 obf: bootstrap.btj._vgy
    method_1689: (arg0: {
        // 831 obf: bootstrap._ccu
        field_2172: Float32Array | number[];
        // 831 obf: bootstrap._ccv
        field_2173: number;
        // 831 obf: bootstrap._cct
        field_2174: unknown;
        // 831 obf: bootstrap._ccw
        field_2175: unknown;
        // 831 obf: bootstrap._ccy
        field_2176: number;
    }) => FacingRotation | undefined;
}

// 831 obf: bootstrap.btj.a
// 831 obf: bootstrap.btj
export const FacingRotation = (arg0: {
    // 831 obf: bootstrap._ccu
    field_2172: Float32Array | number[];
    // 831 obf: bootstrap._ccv
    field_2173: number;
    // 831 obf: bootstrap._cct
    field_2174: unknown;
    // 831 obf: bootstrap._ccw
    field_2175: unknown;
    // 831 obf: bootstrap._ccy
    field_2176: number;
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
    const method_7811 = (arg0: number): void => {
        quat4.method_368(var3, var13, var14);
        const var1 = AngleUtils_.method_1628(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.method_605(var12, var2, var4);
        quat4.method_185(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 831 obf: bootstrap.btj._cda
        method_1684(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 831 obf: bootstrap.btj._cdb
        method_1685() {
            quat4.method_368(var4, var13, var14);
            return AngleUtils_.method_1628(var14[0], var14[2]);
        },

        // 831 obf: bootstrap.btj._vgu
        method_1686(): number {
            return var6;
        },

        // 831 obf: bootstrap.btj._cdc
        method_1687(): boolean {
            return var8;
        },

        // 831 obf: bootstrap.btj._vgw
        method_1688(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('831 ');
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
                        const var2 = AngleUtils_.method_1628(var10[0] - var9[0], var10[2] - var9[2]);
                        method_7811(var2);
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
            quat4.method_608(var3, var4, var1, var11);
            return var11;
        },

        method_1083(): boolean {
            return var6 >= var5;
        },

        method_1689(arg0) {
            if (arg0.field_2172 === undefined || arg0.field_2173 === undefined) {
                throw new Error('832 ');
            }
            quat4.set(arg0.field_2172, var3);
            var7 = arg0.field_2173;
            if (var7 <= 0) {
                quat4.set(arg0.field_2172, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_2174 !== undefined && arg0.field_2175 !== undefined) {
                vec3.set(arg0.field_2175 as unknown[], var10);
                vec3.set(arg0.field_2174 as unknown[], var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_2172, var4);
                    return;
                }
                arg0.field_2176 = AngleUtils_.method_1628(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_2176 !== undefined) {
                (method_7811 as ((arg0: number, arg1: number) => void) & typeof method_7811)(arg0.field_2176, var7);
            } else {
                throw new Error('833 ');
            }
        }
    };

    const var17 = var16.method_1688;

    var1 = var16.rotate;

    var2 = var16.method_1083;

    const var18 = var16.method_1689;
    var18(arg0);
    return var16;
};

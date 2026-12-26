import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 783 obf: bootstrap.gb
export interface FacingRotation {
    // 783 obf: bootstrap.gb._cbm
    method_2329: (arg0: Float32Array | number[]) => void;

    // 783 obf: bootstrap.gb._cbn
    method_2330: () => number;

    // 783 obf: bootstrap.gb._twb
    method_2331: () => number;

    // 783 obf: bootstrap.gb._cbp
    method_2332: () => boolean;

    // 783 obf: bootstrap.gb._twd
    method_2333: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 783 obf: bootstrap.gb.rotate
    rotate: () => Float32Array;

    // 783 obf: bootstrap.gb._hy
    method_1350: () => boolean;

    // 783 obf: bootstrap.gb._twf
    method_2334: (arg0: {
        // 783 obf: bootstrap._cbh
        field_2830: Float32Array | number[];
        // 783 obf: bootstrap._cbi
        field_2831: number;
        // 783 obf: bootstrap._cbg
        field_2832: unknown;
        // 783 obf: bootstrap._cbj
        field_2833: unknown;
        // 783 obf: bootstrap._cbk
        field_2834: number;
    }) => FacingRotation | undefined;
}

// 783 obf: bootstrap.gb.a
// 783 obf: bootstrap.gb
export const FacingRotation = (arg0: {
    // 783 obf: bootstrap._cbh
    field_2830: Float32Array | number[];
    // 783 obf: bootstrap._cbi
    field_2831: number;
    // 783 obf: bootstrap._cbg
    field_2832: unknown;
    // 783 obf: bootstrap._cbj
    field_2833: unknown;
    // 783 obf: bootstrap._cbk
    field_2834: number;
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
    const method_7582 = (arg0: number): void => {
        quat4.method_594(var3, var13, var14);
        const var1 = AngleUtils_.method_1324(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.method_626(var12, var2, var4);
        quat4.method_598(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 783 obf: bootstrap.gb._cbm
        method_2329(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 783 obf: bootstrap.gb._cbn
        method_2330() {
            quat4.method_594(var4, var13, var14);
            return AngleUtils_.method_1324(var14[0], var14[2]);
        },

        // 783 obf: bootstrap.gb._twb
        method_2331(): number {
            return var6;
        },

        // 783 obf: bootstrap.gb._cbp
        method_2332(): boolean {
            return var8;
        },

        // 783 obf: bootstrap.gb._twd
        method_2333(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('1711 ');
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
                        const var2 = AngleUtils_.method_1324(var10[0] - var9[0], var10[2] - var9[2]);
                        method_7582(var2);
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
            quat4.method_629(var3, var4, var1, var11);
            return var11;
        },

        method_1350(): boolean {
            return var6 >= var5;
        },

        method_2334(arg0) {
            if (arg0.field_2830 === undefined || arg0.field_2831 === undefined) {
                throw new Error('1712 ');
            }
            quat4.set(arg0.field_2830, var3);
            var7 = arg0.field_2831;
            if (var7 <= 0) {
                quat4.set(arg0.field_2830, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_2832 !== undefined && arg0.field_2833 !== undefined) {
                vec3.set(arg0.field_2833 as unknown[], var10);
                vec3.set(arg0.field_2832 as unknown[], var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_2830, var4);
                    return;
                }
                arg0.field_2834 = AngleUtils_.method_1324(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_2834 !== undefined) {
                (method_7582 as ((arg0: number, arg1: number) => void) & typeof method_7582)(arg0.field_2834, var7);
            } else {
                throw new Error('1713 ');
            }
        }
    };

    const var17 = var16.method_2333;

    var1 = var16.rotate;

    var2 = var16.method_1350;

    const var18 = var16.method_2334;
    var18(arg0);
    return var16;
};

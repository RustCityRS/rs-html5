import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 855 obf: bootstrap.brp
export interface FacingRotation {
    // 855 obf: bootstrap.brp._cbs
    method_2928: (arg0: Float32Array | number[]) => void;

    // 855 obf: bootstrap.brp._cbu
    method_2517: () => number;

    // 855 obf: bootstrap.brp._viy
    method_2929: () => number;

    // 855 obf: bootstrap.brp._cbv
    method_2930: () => boolean;

    // 855 obf: bootstrap.brp._vja
    method_2931: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 855 obf: bootstrap.brp.rotate
    rotate: () => Float32Array;

    // 855 obf: bootstrap.brp._ic
    method_1053: () => boolean;

    // 855 obf: bootstrap.brp._vjc
    method_2932: (arg0: {
        // 855 obf: bootstrap._cbl
        field_3169: Float32Array | number[];
        // 855 obf: bootstrap._cbn
        field_3170: number;
        // 855 obf: bootstrap._cbk
        field_2437: unknown;
        // 855 obf: bootstrap._cbp
        field_3171: unknown;
        // 855 obf: bootstrap._cbr
        field_3172: number;
    }) => FacingRotation | undefined;
}

// 855 obf: bootstrap.brp.a
// 855 obf: bootstrap.brp
export const FacingRotation = (arg0: {
    // 855 obf: bootstrap._cbl
    field_3169: Float32Array | number[];
    // 855 obf: bootstrap._cbn
    field_3170: number;
    // 855 obf: bootstrap._cbk
    field_2437: unknown;
    // 855 obf: bootstrap._cbp
    field_3171: unknown;
    // 855 obf: bootstrap._cbr
    field_3172: number;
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
    const method_7871 = (arg0: number): void => {
        quat4.method_322(var3, var13, var14);
        const var1 = AngleUtils_.method_309(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.method_781(var12, var2, var4);
        quat4.method_326(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 855 obf: bootstrap.brp._cbs
        method_2928(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 855 obf: bootstrap.brp._cbu
        method_2517() {
            quat4.method_322(var4, var13, var14);
            return AngleUtils_.method_309(var14[0], var14[2]);
        },

        // 855 obf: bootstrap.brp._viy
        method_2929(): number {
            return var6;
        },

        // 855 obf: bootstrap.brp._cbv
        method_2930(): boolean {
            return var8;
        },

        // 855 obf: bootstrap.brp._vja
        method_2931(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('1639 ');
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
                        const var2 = AngleUtils_.method_309(var10[0] - var9[0], var10[2] - var9[2]);
                        method_7871(var2);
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
            quat4.method_784(var3, var4, var1, var11);
            return var11;
        },

        method_1053(): boolean {
            return var6 >= var5;
        },

        method_2932(arg0) {
            if (arg0.field_3169 === undefined || arg0.field_3170 === undefined) {
                throw new Error('1640 ');
            }
            quat4.set(arg0.field_3169, var3);
            var7 = arg0.field_3170;
            if (var7 <= 0) {
                quat4.set(arg0.field_3169, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_2437 !== undefined && arg0.field_3171 !== undefined) {
                vec3.set(arg0.field_3171 as unknown[], var10);
                vec3.set(arg0.field_2437 as unknown[], var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_3169, var4);
                    return;
                }
                arg0.field_3172 = AngleUtils_.method_309(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_3172 !== undefined) {
                (method_7871 as ((arg0: number, arg1: number) => void) & typeof method_7871)(arg0.field_3172, var7);
            } else {
                throw new Error('1641 ');
            }
        }
    };

    const var17 = var16.method_2931;

    var1 = var16.rotate;

    var2 = var16.method_1053;

    const var18 = var16.method_2932;
    var18(arg0);
    return var16;
};

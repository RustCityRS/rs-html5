import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../../math/AngleUtils';

// 822 obf: bootstrap.bjv
export interface FacingRotation {
    // 822 obf: bootstrap.bjv._cbw
    method_1594: (arg0: Float32Array | number[]) => void;

    // 822 obf: bootstrap.bjv._cbx
    method_1595: () => number;

    // 822 obf: bootstrap.bjv._uwk
    method_1596: () => number;

    // 822 obf: bootstrap.bjv._cby
    method_1597: () => boolean;

    // 822 obf: bootstrap.bjv._uwm
    method_1598: (arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) => Float32Array;

    // 822 obf: bootstrap.bjv.rotate
    rotate: () => Float32Array;

    // 822 obf: bootstrap.bjv._ic
    method_1044: () => boolean;

    // 822 obf: bootstrap.bjv._uwo
    method_1599: (arg0: {
        // 822 obf: bootstrap._cbs
        field_1565: Float32Array | number[];
        // 822 obf: bootstrap._cbt
        field_1566: number;
        // 822 obf: bootstrap._cbr
        field_1567: unknown;
        // 822 obf: bootstrap._cbu
        field_1568: unknown;
        // 822 obf: bootstrap._cbv
        field_1569: number;
    }) => FacingRotation | undefined;
}

// 822 obf: bootstrap.bjv.a
// 822 obf: bootstrap.bjv
export const FacingRotation = (arg0: {
    // 822 obf: bootstrap._cbs
    field_1565: Float32Array | number[];
    // 822 obf: bootstrap._cbt
    field_1566: number;
    // 822 obf: bootstrap._cbr
    field_1567: unknown;
    // 822 obf: bootstrap._cbu
    field_1568: unknown;
    // 822 obf: bootstrap._cbv
    field_1569: number;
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
    const method_7847 = (arg0: number): void => {
        quat4.method_243(var3, var13, var14);
        const var1 = AngleUtils_.method_1592(var14[0], var14[2]);
        let var2 = arg0 - var1;
        while (var2 > Math.PI) {
            var2 -= Math.PI * 2;
        }
        while (var2 <= -Math.PI) {
            var2 += Math.PI * 2;
        }
        quat4.method_546(var12, var2, var4);
        quat4.method_227(var4, var3);
        var8 = var2 < 0;
        var5 = Math.abs(var2 / var7);
        var6 = 0;
    };

    const var16: FacingRotation = {
        // 822 obf: bootstrap.bjv._cbw
        method_1594(arg0: Float32Array | number[]): void {
            quat4.set(var4, arg0);
        },

        // 822 obf: bootstrap.bjv._cbx
        method_1595() {
            quat4.method_243(var4, var13, var14);
            return AngleUtils_.method_1592(var14[0], var14[2]);
        },

        // 822 obf: bootstrap.bjv._uwk
        method_1596(): number {
            return var6;
        },

        // 822 obf: bootstrap.bjv._cby
        method_1597(): boolean {
            return var8;
        },

        // 822 obf: bootstrap.bjv._uwm
        method_1598(arg0?: number[], arg1?: number[], arg2?: number[] | Float32Array<ArrayBufferLike>) {
            if (arg1 === undefined && arg2 === undefined) {
                throw new Error('1569 ');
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
                        const var2 = AngleUtils_.method_1592(var10[0] - var9[0], var10[2] - var9[2]);
                        method_7847(var2);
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
            quat4.method_549(var3, var4, var1, var11);
            return var11;
        },

        method_1044(): boolean {
            return var6 >= var5;
        },

        method_1599(arg0) {
            if (arg0.field_1565 === undefined || arg0.field_1566 === undefined) {
                throw new Error('1570 ');
            }
            quat4.set(arg0.field_1565, var3);
            var7 = arg0.field_1566;
            if (var7 <= 0) {
                quat4.set(arg0.field_1565, var4);
                var7 = 0;
                return var16;
            }
            if (arg0.field_1567 !== undefined && arg0.field_1568 !== undefined) {
                vec3.set(arg0.field_1568 as unknown[], var10);
                vec3.set(arg0.field_1567 as unknown[], var9);
                if (var10[0] === var9[0] && var10[2] === var9[2]) {
                    quat4.set(arg0.field_1565, var4);
                    return;
                }
                arg0.field_1569 = AngleUtils_.method_1592(var10[0] - var9[0], var10[2] - var9[2]);
            }
            if (arg0.field_1569 !== undefined) {
                (method_7847 as ((arg0: number, arg1: number) => void) & typeof method_7847)(arg0.field_1569, var7);
            } else {
                throw new Error('1571 ');
            }
        }
    };

    const var17 = var16.method_1598;

    var1 = var16.rotate;

    var2 = var16.method_1044;

    const var18 = var16.method_1599;
    var18(arg0);
    return var16;
};

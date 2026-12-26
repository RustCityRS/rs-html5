import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 858 obf: bootstrap.box
export interface BSplineCubic {
    // 858 obf: bootstrap.box._mwn
    method_2225: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 858 obf: bootstrap.box.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 858 obf: bootstrap.box._mwo
    method_2226: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.box.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 858 obf: bootstrap.box._mwp
    method_2227: (arg0: number) => number;

    // 858 obf: bootstrap.box._mwr
    method_2228: () => number;

    // 858 obf: bootstrap.box._mws
    getWorldDistance: () => number;

    // 858 obf: bootstrap.box._mwu
    method_2229: (arg0: number) => number;

    // 858 obf: bootstrap.box.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 858 obf: bootstrap.box._mwv
    method_2230: (arg0: number) => number;

    // 858 obf: bootstrap.box._mwx
    method_2231: (arg0: number) => number;

    // 858 obf: bootstrap.box._mwy
    method_2232: (arg0: number, arg1: unknown) => undefined;

    // 858 obf: bootstrap.box._mwz
    method_2233: (arg0: number) => number;

    // 858 obf: bootstrap.box._mxb
    method_2234: (arg0: number) => number;

    // 858 obf: bootstrap.box._mxc
    method_2224: (arg0: number, arg1: unknown) => undefined;

    // 858 obf: bootstrap.box._mxe
    method_2235: (arg0: number, arg1?: number) => { method_2225: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 858 obf: bootstrap.box.a
// 858 obf: bootstrap.box
export const BSplineCubic = (arg0?: {
    // 858 obf: bootstrap._mlv
    field_1936?: unknown;
    // 858 obf: bootstrap._mlx
    field_1937: number;
    // 858 obf: bootstrap._mlz
    field_1938: number;
    // 858 obf: bootstrap._kb
    field_853: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 858 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => Float32Array | Float64Array | number[];

        // 858 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 858 obf: bootstrap._mws
        getWorldDistance: () => number;

        // 858 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 858 obf: bootstrap._oqe
        getParameterFromWorldDistance: (arg0: number) => number;

        // 858 obf: bootstrap._oqd
        getDistanceUpTo: (arg0: number) => number;

        // 858 obf: bootstrap._mxc
        method_2224: (arg0: number, arg1?: unknown) => void;

        // 858 obf: bootstrap._oqb
        method_2223: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 858 obf: bootstrap.box._mwn
        method_2225(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
            const var1 = var7[var7.length - 1];
            var1.getControlPoint(3, var3);
            var1.getControlPoint(2, var4);
            vec3.subtract(var3, var4, var4);
            vec3.add(var3, var4, var4);
            (var7[var7.length] as BSplineCubicSegment) = BSplineCubicSegment({
                field_1936: [var3, var4, arg1, arg0]
            });
            var8[var8.length] = arg2;
        },

        // 858 obf: bootstrap.box.setControlPoint
        setControlPoint(arg0: number, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>): void {
            if (arg1) {
                if (arg0 === var7.length) {
                    vec3.subtract(arg2, var7[arg0 - 1].getControlPoint(3, var3), var3);
                    var7[arg0 - 1].setControlPoint(3, arg2);
                    var7[arg0 - 1].setControlPoint(2, vec3.add(var3, var7[arg0 - 1].getControlPoint(2, var4), var4));
                } else {
                    vec3.subtract(arg2, var7[arg0].getControlPoint(0, var3), var3);
                    var7[arg0].setControlPoint(0, arg2);
                    var7[arg0].setControlPoint(1, vec3.add(var3, var7[arg0].getControlPoint(1, var4), var4));
                    if (arg0 > 0) {
                        var7[arg0 - 1].setControlPoint(3, arg2);
                        var7[arg0 - 1].setControlPoint(2, vec3.add(var3, var7[arg0 - 1].getControlPoint(2, var4), var4));
                    }
                }
            } else if (arg0 === var7.length) {
                var7[arg0 - 1].setControlPoint(2, arg2);
            } else {
                vec3.subtract(arg2, var7[arg0].getControlPoint(1, var3), var3);
                var7[arg0].setControlPoint(1, arg2);
                if (arg0 > 0) {
                    var7[arg0 - 1].setControlPoint(
                        2,
                        (vec3 as typeof vec3 & { sub: (arg0: unknown, arg1: Float32Array<ArrayBuffer>) => unknown }).sub(
                            var7[arg0 - 1].getControlPoint(2, var4),
                            var3
                        )
                    );
                }
            }
        },

        // 858 obf: bootstrap.box._mwo
        method_2226(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('1372 ');
            }
            var8[arg0] = arg1;
        },

        // 858 obf: bootstrap.box.getControlPoint
        getControlPoint(arg0: number, arg1: unknown, arg2: unknown): void {
            if (arg0 === var7.length) {
                if (arg1) {
                    var7[arg0 - 1].getControlPoint(3, arg2);
                } else {
                    var7[arg0 - 1].getControlPoint(2, arg2);
                }
            } else if (arg1) {
                var7[arg0].getControlPoint(0, arg2);
            } else {
                var7[arg0].getControlPoint(1, arg2);
            }
        },

        // 858 obf: bootstrap.box._mwp
        method_2227(arg0: number): number {
            return var8[arg0];
        },

        // 858 obf: bootstrap.box._mwr
        method_2228(): number {
            return var7.length;
        },

        // 858 obf: bootstrap.box._mws
        getWorldDistance(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].getWorldDistance();
            }
            return var1;
        },

        method_2229(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('1373 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].getWorldDistance();
            }
            return var1;
        },

        // 858 obf: bootstrap.box.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 858 obf: bootstrap.box._mwv
        method_2230(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].getWorldDistance();
                if (arg0 < var2) {
                    return var3 + var7[var3].getParameterFromWorldDistance(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 858 obf: bootstrap.box._mwx
        method_2231(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].getDistanceUpTo(arg0 - var1);
            return var2;
        },

        // 858 obf: bootstrap.box._mwy
        method_2232(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 858 obf: bootstrap.box._mwz
        method_2233(arg0: number): number {
            return var2(var1(arg0));
        },

        // 858 obf: bootstrap.box._mxb
        method_2234(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 858 obf: bootstrap.box._mxc
        method_2224(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_2224(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_2224(1);
        },

        // 858 obf: bootstrap.box._mxe
        method_2235(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('1374 ');
            }
            if (arg0 === arg1) {
                throw new Error('1375 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_1936: unknown; field_1939: number; field_1940: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_1936: var7[arg0].method_2223(),
                field_1939: var8[arg0],
                field_1940: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_2225(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_2225;

    const var11 = var9.getWorldDistance;

    const var12 = var9.method_2229;

    var1 = var9.method_2230;

    var2 = var9.method_2234;

    if (arg0 !== undefined) {
        if (arg0.field_1936 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_1937 !== undefined ? arg0.field_1937 : 0;
            var8[1] = arg0.field_1938 !== undefined ? arg0.field_1938 : 0;
        } else if (arg0.field_853 !== undefined) {
            const var13 = arg0.field_853;
            const var14 = var13.gSmart1or2();
            var13.gFloatArray(var3);
            var13.gFloatArray(var4);
            var8[0] = var13.gFloat();
            var13.gFloatArray(var5);
            var13.gFloatArray(var6);
            vec3.subtract(var5, var6, var6);
            vec3.add(var5, var6, var6);
            var8[1] = var13.gFloat();
            (var7[0] as BSplineCubicSegment) = BSplineCubicSegment({ field_1936: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.gFloatArray(var5);
                var13.gFloatArray(var6);
                vec3.subtract(var5, var6, var6);
                vec3.add(var5, var6, var6);
                var10(var5, var6, var13.gFloat());
            }
        } else {
            throw new Error('1376 ');
        }
    } else {
        throw new Error('1377 ');
    }
    return var9;
};

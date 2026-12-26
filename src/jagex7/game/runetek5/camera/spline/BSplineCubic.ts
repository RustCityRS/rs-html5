import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 854 obf: bootstrap.wq
export interface BSplineCubic {
    // 854 obf: bootstrap.wq._mwp
    method_2271: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 854 obf: bootstrap.wq.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: number[]) => void;

    // 854 obf: bootstrap.wq._mwr
    method_2272: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.wq.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 854 obf: bootstrap.wq._mws
    method_2273: (arg0: number) => number;

    // 854 obf: bootstrap.wq._mwu
    method_2274: () => number;

    // 854 obf: bootstrap.wq._mww
    method_2268: () => number;

    // 854 obf: bootstrap.wq._mwy
    method_2275: (arg0: number) => number;

    // 854 obf: bootstrap.wq.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 854 obf: bootstrap.wq._mxa
    method_2276: (arg0: number) => number;

    // 854 obf: bootstrap.wq._mxc
    method_2277: (arg0: number) => number;

    // 854 obf: bootstrap.wq._mxd
    method_2278: (arg0: number, arg1: unknown) => undefined;

    // 854 obf: bootstrap.wq._mxf
    method_2279: (arg0: number) => number;

    // 854 obf: bootstrap.wq._mxg
    method_2280: (arg0: number) => number;

    // 854 obf: bootstrap.wq._mxi
    method_2267: (arg0: number, arg1: unknown) => undefined;

    // 854 obf: bootstrap.wq._mxk
    method_2281: (arg0: number, arg1?: number) => { method_2271: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 854 obf: bootstrap.wq.a
// 854 obf: bootstrap.wq
export const BSplineCubic = (arg0?: {
    // 854 obf: bootstrap._mlw
    field_2712?: unknown;
    // 854 obf: bootstrap._mly
    field_2713: number;
    // 854 obf: bootstrap._mlz
    field_2714: number;
    // 854 obf: bootstrap._ko
    field_1519: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 854 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => unknown;

        // 854 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 854 obf: bootstrap._mww
        method_2268: () => number;

        // 854 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 854 obf: bootstrap._oqa
        method_2270: (arg0: number) => number;

        // 854 obf: bootstrap._opz
        method_2269: (arg0: number) => number;

        // 854 obf: bootstrap._mxi
        method_2267: (arg0: number, arg1?: unknown) => void;

        // 854 obf: bootstrap._opx
        method_2266: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 854 obf: bootstrap.wq._mwp
        method_2271(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
            const var1 = var7[var7.length - 1];
            var1.getControlPoint(3, var3);
            var1.getControlPoint(2, var4);
            (vec3.method_23 as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => number[]) & typeof vec3.method_23)(
                var3,
                var4,
                var4
            );
            (vec3.add as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => unknown[]) & typeof vec3.add)(var3, var4, var4);
            (var7[var7.length] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_2712: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_2712: [var3, var4, arg1, arg0] });
            var8[var8.length] = arg2;
        },

        // 854 obf: bootstrap.wq.setControlPoint
        setControlPoint(arg0: number, arg1: unknown, arg2: number[]): void {
            if (arg1) {
                if (arg0 === var7.length) {
                    (vec3.method_23 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_23)(
                        arg2,
                        var7[arg0 - 1].getControlPoint(3, var3),
                        var3
                    );
                    var7[arg0 - 1].setControlPoint(3, arg2);
                    var7[arg0 - 1].setControlPoint(
                        2,
                        (vec3.add as ((arg0: typeof var3, arg1: unknown, arg2: typeof var4) => unknown[]) & typeof vec3.add)(
                            var3,
                            var7[arg0 - 1].getControlPoint(2, var4),
                            var4
                        )
                    );
                } else {
                    (vec3.method_23 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_23)(
                        arg2,
                        var7[arg0].getControlPoint(0, var3),
                        var3
                    );
                    var7[arg0].setControlPoint(0, arg2);
                    var7[arg0].setControlPoint(
                        1,
                        (vec3.add as ((arg0: typeof var3, arg1: unknown, arg2: typeof var4) => unknown[]) & typeof vec3.add)(
                            var3,
                            var7[arg0].getControlPoint(1, var4),
                            var4
                        )
                    );
                    if (arg0 > 0) {
                        var7[arg0 - 1].setControlPoint(3, arg2);
                        var7[arg0 - 1].setControlPoint(
                            2,
                            (vec3.add as ((arg0: typeof var3, arg1: unknown, arg2: typeof var4) => unknown[]) & typeof vec3.add)(
                                var3,
                                var7[arg0 - 1].getControlPoint(2, var4),
                                var4
                            )
                        );
                    }
                }
            } else if (arg0 === var7.length) {
                var7[arg0 - 1].setControlPoint(2, arg2);
            } else {
                (vec3.method_23 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_23)(
                    arg2,
                    var7[arg0].getControlPoint(1, var3),
                    var3
                );
                var7[arg0].setControlPoint(1, arg2);
                if (arg0 > 0) {
                    var7[arg0 - 1].setControlPoint(
                        2,
                        (vec3 as typeof vec3 & { sub: (arg0: unknown, arg1: Float32Array<ArrayBufferLike>) => unknown }).sub(
                            var7[arg0 - 1].getControlPoint(2, var4),
                            var3
                        )
                    );
                }
            }
        },

        // 854 obf: bootstrap.wq._mwr
        method_2272(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('1508 ');
            }
            var8[arg0] = arg1;
        },

        // 854 obf: bootstrap.wq.getControlPoint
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

        // 854 obf: bootstrap.wq._mws
        method_2273(arg0: number): number {
            return var8[arg0];
        },

        // 854 obf: bootstrap.wq._mwu
        method_2274(): number {
            return var7.length;
        },

        // 854 obf: bootstrap.wq._mww
        method_2268(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].method_2268();
            }
            return var1;
        },

        method_2275(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('1509 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].method_2268();
            }
            return var1;
        },

        // 854 obf: bootstrap.wq.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 854 obf: bootstrap.wq._mxa
        method_2276(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].method_2268();
                if (arg0 < var2) {
                    return var3 + var7[var3].method_2270(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 854 obf: bootstrap.wq._mxc
        method_2277(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].method_2269(arg0 - var1);
            return var2;
        },

        // 854 obf: bootstrap.wq._mxd
        method_2278(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 854 obf: bootstrap.wq._mxf
        method_2279(arg0: number): number {
            return var2(var1(arg0));
        },

        // 854 obf: bootstrap.wq._mxg
        method_2280(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 854 obf: bootstrap.wq._mxi
        method_2267(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_2267(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_2267(1);
        },

        // 854 obf: bootstrap.wq._mxk
        method_2281(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('1510 ');
            }
            if (arg0 === arg1) {
                throw new Error('1511 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_2712: unknown; field_2715: number; field_2716: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_2712: var7[arg0].method_2266(),
                field_2715: var8[arg0],
                field_2716: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_2271(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_2271;

    const var11 = var9.method_2268;

    const var12 = var9.method_2275;

    var1 = var9.method_2276;

    var2 = var9.method_2280;

    if (arg0 !== undefined) {
        if (arg0.field_2712 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_2713 !== undefined ? arg0.field_2713 : 0;
            var8[1] = arg0.field_2714 !== undefined ? arg0.field_2714 : 0;
        } else if (arg0.field_1519 !== undefined) {
            const var13 = arg0.field_1519;
            const var14 = var13.method_167();
            var13.method_174(var3);
            var13.method_174(var4);
            var8[0] = var13.method_20();
            var13.method_174(var5);
            var13.method_174(var6);
            (vec3.method_23 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_23)(
                var5,
                var6,
                var6
            );
            (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
            var8[1] = var13.method_20();
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_2712: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_2712: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.method_174(var5);
                var13.method_174(var6);
                (vec3.method_23 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_23)(
                    var5,
                    var6,
                    var6
                );
                (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
                var10(var5, var6, var13.method_20());
            }
        } else {
            throw new Error('1512 ');
        }
    } else {
        throw new Error('1513 ');
    }
    return var9;
};

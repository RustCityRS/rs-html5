import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 780 obf: bootstrap.bxc
export interface BSplineCubic {
    // 780 obf: bootstrap.bxc._mij
    method_2291: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 780 obf: bootstrap.bxc.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: number[]) => void;

    // 780 obf: bootstrap.bxc._mil
    method_2292: (arg0: number, arg1: number) => void;

    // 780 obf: bootstrap.bxc.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 780 obf: bootstrap.bxc._mio
    method_2293: (arg0: number) => number;

    // 780 obf: bootstrap.bxc._miq
    method_2294: () => number;

    // 780 obf: bootstrap.bxc._mir
    method_2288: () => number;

    // 780 obf: bootstrap.bxc._mis
    method_2295: (arg0: number) => number;

    // 780 obf: bootstrap.bxc.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 780 obf: bootstrap.bxc._mit
    method_2296: (arg0: number) => number;

    // 780 obf: bootstrap.bxc._miv
    method_2297: (arg0: number) => number;

    // 780 obf: bootstrap.bxc._mix
    method_2298: (arg0: number, arg1: unknown) => undefined;

    // 780 obf: bootstrap.bxc._miy
    method_2299: (arg0: number) => number;

    // 780 obf: bootstrap.bxc._miz
    method_2300: (arg0: number) => number;

    // 780 obf: bootstrap.bxc._mja
    method_2287: (arg0: number, arg1: unknown) => undefined;

    // 780 obf: bootstrap.bxc._mjb
    method_2301: (arg0: number, arg1?: number) => { method_2291: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 780 obf: bootstrap.bxc.a
// 780 obf: bootstrap.bxc
export const BSplineCubic = (arg0?: {
    // 780 obf: bootstrap._lxd
    field_2880?: unknown;
    // 780 obf: bootstrap._lxf
    field_2881: number;
    // 780 obf: bootstrap._lxg
    field_2882: number;
    // 780 obf: bootstrap._ju
    field_49: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 780 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => unknown;

        // 780 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 780 obf: bootstrap._mir
        method_2288: () => number;

        // 780 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 780 obf: bootstrap._nvy
        method_2290: (arg0: number) => number;

        // 780 obf: bootstrap._nvw
        method_2289: (arg0: number) => number;

        // 780 obf: bootstrap._mja
        method_2287: (arg0: number, arg1?: unknown) => void;

        // 780 obf: bootstrap._nvu
        method_2286: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 780 obf: bootstrap.bxc._mij
        method_2291(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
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
                BSplineCubicSegment as ((arg0: { field_2880: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_2880: [var3, var4, arg1, arg0] });
            var8[var8.length] = arg2;
        },

        // 780 obf: bootstrap.bxc.setControlPoint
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

        // 780 obf: bootstrap.bxc._mil
        method_2292(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('1122 ');
            }
            var8[arg0] = arg1;
        },

        // 780 obf: bootstrap.bxc.getControlPoint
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

        // 780 obf: bootstrap.bxc._mio
        method_2293(arg0: number): number {
            return var8[arg0];
        },

        // 780 obf: bootstrap.bxc._miq
        method_2294(): number {
            return var7.length;
        },

        // 780 obf: bootstrap.bxc._mir
        method_2288(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].method_2288();
            }
            return var1;
        },

        method_2295(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('1123 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].method_2288();
            }
            return var1;
        },

        // 780 obf: bootstrap.bxc.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 780 obf: bootstrap.bxc._mit
        method_2296(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].method_2288();
                if (arg0 < var2) {
                    return var3 + var7[var3].method_2290(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 780 obf: bootstrap.bxc._miv
        method_2297(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].method_2289(arg0 - var1);
            return var2;
        },

        // 780 obf: bootstrap.bxc._mix
        method_2298(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 780 obf: bootstrap.bxc._miy
        method_2299(arg0: number): number {
            return var2(var1(arg0));
        },

        // 780 obf: bootstrap.bxc._miz
        method_2300(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 780 obf: bootstrap.bxc._mja
        method_2287(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_2287(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_2287(1);
        },

        // 780 obf: bootstrap.bxc._mjb
        method_2301(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('1124 ');
            }
            if (arg0 === arg1) {
                throw new Error('1125 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_2880: unknown; field_2883: number; field_2884: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_2880: var7[arg0].method_2286(),
                field_2883: var8[arg0],
                field_2884: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_2291(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_2291;

    const var11 = var9.method_2288;

    const var12 = var9.method_2295;

    var1 = var9.method_2296;

    var2 = var9.method_2300;

    if (arg0 !== undefined) {
        if (arg0.field_2880 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_2881 !== undefined ? arg0.field_2881 : 0;
            var8[1] = arg0.field_2882 !== undefined ? arg0.field_2882 : 0;
        } else if (arg0.field_49 !== undefined) {
            const var13 = arg0.field_49;
            const var14 = var13.method_306();
            var13.method_314(var3);
            var13.method_314(var4);
            var8[0] = var13.method_20();
            var13.method_314(var5);
            var13.method_314(var6);
            (vec3.method_23 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_23)(
                var5,
                var6,
                var6
            );
            (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
            var8[1] = var13.method_20();
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_2880: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_2880: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.method_314(var5);
                var13.method_314(var6);
                (vec3.method_23 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_23)(
                    var5,
                    var6,
                    var6
                );
                (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
                var10(var5, var6, var13.method_20());
            }
        } else {
            throw new Error('1126 ');
        }
    } else {
        throw new Error('1127 ');
    }
    return var9;
};

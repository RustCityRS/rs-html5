import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 822 obf: bootstrap.fk
export interface BSplineCubic {
    // 822 obf: bootstrap.fk._mrq
    method_2551: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 822 obf: bootstrap.fk.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: number[]) => void;

    // 822 obf: bootstrap.fk._mrs
    method_2552: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.fk.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 822 obf: bootstrap.fk._mrt
    method_2553: (arg0: number) => number;

    // 822 obf: bootstrap.fk._mru
    method_2554: () => number;

    // 822 obf: bootstrap.fk._mrw
    method_2548: () => number;

    // 822 obf: bootstrap.fk._mrx
    method_2555: (arg0: number) => number;

    // 822 obf: bootstrap.fk.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 822 obf: bootstrap.fk._mry
    method_2556: (arg0: number) => number;

    // 822 obf: bootstrap.fk._mrz
    method_2557: (arg0: number) => number;

    // 822 obf: bootstrap.fk._msa
    method_2558: (arg0: number, arg1: unknown) => undefined;

    // 822 obf: bootstrap.fk._msc
    method_2559: (arg0: number) => number;

    // 822 obf: bootstrap.fk._mse
    method_2560: (arg0: number) => number;

    // 822 obf: bootstrap.fk._msf
    method_2547: (arg0: number, arg1: unknown) => undefined;

    // 822 obf: bootstrap.fk._msh
    method_2561: (arg0: number, arg1?: number) => { method_2551: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 822 obf: bootstrap.fk.a
// 822 obf: bootstrap.fk
export const BSplineCubic = (arg0?: {
    // 822 obf: bootstrap._mhf
    field_3050?: unknown;
    // 822 obf: bootstrap._mhh
    field_3051: number;
    // 822 obf: bootstrap._mhi
    field_3052: number;
    // 822 obf: bootstrap._kl
    field_1521: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 822 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => unknown;

        // 822 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 822 obf: bootstrap._mrw
        method_2548: () => number;

        // 822 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 822 obf: bootstrap._okp
        method_2550: (arg0: number) => number;

        // 822 obf: bootstrap._okn
        method_2549: (arg0: number) => number;

        // 822 obf: bootstrap._msf
        method_2547: (arg0: number, arg1?: unknown) => void;

        // 822 obf: bootstrap._okl
        method_2546: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 822 obf: bootstrap.fk._mrq
        method_2551(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
            const var1 = var7[var7.length - 1];
            var1.getControlPoint(3, var3);
            var1.getControlPoint(2, var4);
            (vec3.method_226 as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => number[]) & typeof vec3.method_226)(
                var3,
                var4,
                var4
            );
            (vec3.add as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => unknown[]) & typeof vec3.add)(var3, var4, var4);
            (var7[var7.length] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3050: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3050: [var3, var4, arg1, arg0] });
            var8[var8.length] = arg2;
        },

        // 822 obf: bootstrap.fk.setControlPoint
        setControlPoint(arg0: number, arg1: unknown, arg2: number[]): void {
            if (arg1) {
                if (arg0 === var7.length) {
                    (vec3.method_226 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_226)(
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
                    (vec3.method_226 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_226)(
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
                (vec3.method_226 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_226)(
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

        // 822 obf: bootstrap.fk._mrs
        method_2552(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('1244 ');
            }
            var8[arg0] = arg1;
        },

        // 822 obf: bootstrap.fk.getControlPoint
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

        // 822 obf: bootstrap.fk._mrt
        method_2553(arg0: number): number {
            return var8[arg0];
        },

        // 822 obf: bootstrap.fk._mru
        method_2554(): number {
            return var7.length;
        },

        // 822 obf: bootstrap.fk._mrw
        method_2548(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].method_2548();
            }
            return var1;
        },

        method_2555(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('1245 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].method_2548();
            }
            return var1;
        },

        // 822 obf: bootstrap.fk.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 822 obf: bootstrap.fk._mry
        method_2556(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].method_2548();
                if (arg0 < var2) {
                    return var3 + var7[var3].method_2550(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 822 obf: bootstrap.fk._mrz
        method_2557(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].method_2549(arg0 - var1);
            return var2;
        },

        // 822 obf: bootstrap.fk._msa
        method_2558(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 822 obf: bootstrap.fk._msc
        method_2559(arg0: number): number {
            return var2(var1(arg0));
        },

        // 822 obf: bootstrap.fk._mse
        method_2560(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 822 obf: bootstrap.fk._msf
        method_2547(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_2547(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_2547(1);
        },

        // 822 obf: bootstrap.fk._msh
        method_2561(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('1246 ');
            }
            if (arg0 === arg1) {
                throw new Error('1247 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_3050: unknown; field_3053: number; field_3054: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3050: var7[arg0].method_2546(),
                field_3053: var8[arg0],
                field_3054: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_2551(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_2551;

    const var11 = var9.method_2548;

    const var12 = var9.method_2555;

    var1 = var9.method_2556;

    var2 = var9.method_2560;

    if (arg0 !== undefined) {
        if (arg0.field_3050 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_3051 !== undefined ? arg0.field_3051 : 0;
            var8[1] = arg0.field_3052 !== undefined ? arg0.field_3052 : 0;
        } else if (arg0.field_1521 !== undefined) {
            const var13 = arg0.field_1521;
            const var14 = var13.method_833();
            var13.method_840(var3);
            var13.method_840(var4);
            var8[0] = var13.method_130();
            var13.method_840(var5);
            var13.method_840(var6);
            (vec3.method_226 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_226)(
                var5,
                var6,
                var6
            );
            (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
            var8[1] = var13.method_130();
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3050: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3050: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.method_840(var5);
                var13.method_840(var6);
                (vec3.method_226 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_226)(
                    var5,
                    var6,
                    var6
                );
                (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
                var10(var5, var6, var13.method_130());
            }
        } else {
            throw new Error('1248 ');
        }
    } else {
        throw new Error('1249 ');
    }
    return var9;
};

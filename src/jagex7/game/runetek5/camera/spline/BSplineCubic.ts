import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 783 obf: bootstrap.bcg
export interface BSplineCubic {
    // 783 obf: bootstrap.bcg._mhu
    method_3407: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 783 obf: bootstrap.bcg.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: number[]) => void;

    // 783 obf: bootstrap.bcg._mhv
    method_3408: (arg0: number, arg1: number) => void;

    // 783 obf: bootstrap.bcg.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 783 obf: bootstrap.bcg._mhx
    method_3409: (arg0: number) => number;

    // 783 obf: bootstrap.bcg._mhy
    method_3410: () => number;

    // 783 obf: bootstrap.bcg._mia
    method_3404: () => number;

    // 783 obf: bootstrap.bcg._mic
    method_3411: (arg0: number) => number;

    // 783 obf: bootstrap.bcg.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 783 obf: bootstrap.bcg._mid
    method_3412: (arg0: number) => number;

    // 783 obf: bootstrap.bcg._mie
    method_3413: (arg0: number) => number;

    // 783 obf: bootstrap.bcg._mif
    method_3414: (arg0: number, arg1: unknown) => undefined;

    // 783 obf: bootstrap.bcg._mig
    method_3415: (arg0: number) => number;

    // 783 obf: bootstrap.bcg._mii
    method_3416: (arg0: number) => number;

    // 783 obf: bootstrap.bcg._mik
    method_3403: (arg0: number, arg1: unknown) => undefined;

    // 783 obf: bootstrap.bcg._mil
    method_1689: (arg0: number, arg1?: number) => { method_3407: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 783 obf: bootstrap.bcg.a
// 783 obf: bootstrap.bcg
export const BSplineCubic = (arg0?: {
    // 783 obf: bootstrap._lwm
    field_3664?: unknown;
    // 783 obf: bootstrap._lwn
    field_3665: number;
    // 783 obf: bootstrap._lwo
    field_3666: number;
    // 783 obf: bootstrap._jz
    field_1518: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 783 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => unknown;

        // 783 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 783 obf: bootstrap._mia
        method_3404: () => number;

        // 783 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 783 obf: bootstrap._nvq
        method_3406: (arg0: number) => number;

        // 783 obf: bootstrap._nvp
        method_3405: (arg0: number) => number;

        // 783 obf: bootstrap._mik
        method_3403: (arg0: number, arg1?: unknown) => void;

        // 783 obf: bootstrap._nvo
        method_3402: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 783 obf: bootstrap.bcg._mhu
        method_3407(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
            const var1 = var7[var7.length - 1];
            var1.getControlPoint(3, var3);
            var1.getControlPoint(2, var4);
            (vec3.method_597 as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => number[]) & typeof vec3.method_597)(
                var3,
                var4,
                var4
            );
            (vec3.add as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => unknown[]) & typeof vec3.add)(var3, var4, var4);
            (var7[var7.length] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3664: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3664: [var3, var4, arg1, arg0] });
            var8[var8.length] = arg2;
        },

        // 783 obf: bootstrap.bcg.setControlPoint
        setControlPoint(arg0: number, arg1: unknown, arg2: number[]): void {
            if (arg1) {
                if (arg0 === var7.length) {
                    (vec3.method_597 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_597)(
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
                    (vec3.method_597 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_597)(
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
                (vec3.method_597 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_597)(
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

        // 783 obf: bootstrap.bcg._mhv
        method_3408(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('1399 ');
            }
            var8[arg0] = arg1;
        },

        // 783 obf: bootstrap.bcg.getControlPoint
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

        // 783 obf: bootstrap.bcg._mhx
        method_3409(arg0: number): number {
            return var8[arg0];
        },

        // 783 obf: bootstrap.bcg._mhy
        method_3410(): number {
            return var7.length;
        },

        // 783 obf: bootstrap.bcg._mia
        method_3404(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].method_3404();
            }
            return var1;
        },

        method_3411(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('1400 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].method_3404();
            }
            return var1;
        },

        // 783 obf: bootstrap.bcg.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 783 obf: bootstrap.bcg._mid
        method_3412(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].method_3404();
                if (arg0 < var2) {
                    return var3 + var7[var3].method_3406(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 783 obf: bootstrap.bcg._mie
        method_3413(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].method_3405(arg0 - var1);
            return var2;
        },

        // 783 obf: bootstrap.bcg._mif
        method_3414(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 783 obf: bootstrap.bcg._mig
        method_3415(arg0: number): number {
            return var2(var1(arg0));
        },

        // 783 obf: bootstrap.bcg._mii
        method_3416(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 783 obf: bootstrap.bcg._mik
        method_3403(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_3403(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_3403(1);
        },

        // 783 obf: bootstrap.bcg._mil
        method_1689(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('1401 ');
            }
            if (arg0 === arg1) {
                throw new Error('1402 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_3664: unknown; field_3667: number; field_3668: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3664: var7[arg0].method_3402(),
                field_3667: var8[arg0],
                field_3668: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_3407(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_3407;

    const var11 = var9.method_3404;

    const var12 = var9.method_3411;

    var1 = var9.method_3412;

    var2 = var9.method_3416;

    if (arg0 !== undefined) {
        if (arg0.field_3664 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_3665 !== undefined ? arg0.field_3665 : 0;
            var8[1] = arg0.field_3666 !== undefined ? arg0.field_3666 : 0;
        } else if (arg0.field_1518 !== undefined) {
            const var13 = arg0.field_1518;
            const var14 = var13.method_473();
            var13.method_482(var3);
            var13.method_482(var4);
            var8[0] = var13.method_481();
            var13.method_482(var5);
            var13.method_482(var6);
            (vec3.method_597 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_597)(
                var5,
                var6,
                var6
            );
            (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
            var8[1] = var13.method_481();
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3664: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3664: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.method_482(var5);
                var13.method_482(var6);
                (vec3.method_597 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_597)(
                    var5,
                    var6,
                    var6
                );
                (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
                var10(var5, var6, var13.method_481());
            }
        } else {
            throw new Error('1403 ');
        }
    } else {
        throw new Error('1404 ');
    }
    return var9;
};

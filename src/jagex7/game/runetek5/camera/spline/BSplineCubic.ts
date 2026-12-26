import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 831 obf: bootstrap.bwy
export interface BSplineCubic {
    // 831 obf: bootstrap.bwy._myc
    method_2762: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 831 obf: bootstrap.bwy.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: number[]) => void;

    // 831 obf: bootstrap.bwy._myd
    method_2763: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.bwy.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 831 obf: bootstrap.bwy._myf
    method_2764: (arg0: number) => number;

    // 831 obf: bootstrap.bwy._myg
    method_2765: () => number;

    // 831 obf: bootstrap.bwy._myi
    method_2759: () => number;

    // 831 obf: bootstrap.bwy._myk
    method_2766: (arg0: number) => number;

    // 831 obf: bootstrap.bwy.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 831 obf: bootstrap.bwy._mym
    method_2767: (arg0: number) => number;

    // 831 obf: bootstrap.bwy._myn
    method_2768: (arg0: number) => number;

    // 831 obf: bootstrap.bwy._myp
    method_2769: (arg0: number, arg1: unknown) => undefined;

    // 831 obf: bootstrap.bwy._myr
    method_2770: (arg0: number) => number;

    // 831 obf: bootstrap.bwy._myt
    method_2771: (arg0: number) => number;

    // 831 obf: bootstrap.bwy._myv
    method_2758: (arg0: number, arg1: unknown) => undefined;

    // 831 obf: bootstrap.bwy._myx
    method_2772: (arg0: number, arg1?: number) => { method_2762: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 831 obf: bootstrap.bwy.a
// 831 obf: bootstrap.bwy
export const BSplineCubic = (arg0?: {
    // 831 obf: bootstrap._mnc
    field_3319?: unknown;
    // 831 obf: bootstrap._mne
    field_3320: number;
    // 831 obf: bootstrap._mnf
    field_3321: number;
    // 831 obf: bootstrap._kl
    field_1991: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 831 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => unknown;

        // 831 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 831 obf: bootstrap._myi
        method_2759: () => number;

        // 831 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 831 obf: bootstrap._ord
        method_2761: (arg0: number) => number;

        // 831 obf: bootstrap._orc
        method_2760: (arg0: number) => number;

        // 831 obf: bootstrap._myv
        method_2758: (arg0: number, arg1?: unknown) => void;

        // 831 obf: bootstrap._orb
        method_2757: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 831 obf: bootstrap.bwy._myc
        method_2762(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
            const var1 = var7[var7.length - 1];
            var1.getControlPoint(3, var3);
            var1.getControlPoint(2, var4);
            (vec3.method_184 as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => number[]) & typeof vec3.method_184)(
                var3,
                var4,
                var4
            );
            (vec3.add as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => unknown[]) & typeof vec3.add)(var3, var4, var4);
            (var7[var7.length] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3319: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3319: [var3, var4, arg1, arg0] });
            var8[var8.length] = arg2;
        },

        // 831 obf: bootstrap.bwy.setControlPoint
        setControlPoint(arg0: number, arg1: unknown, arg2: number[]): void {
            if (arg1) {
                if (arg0 === var7.length) {
                    (vec3.method_184 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_184)(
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
                    (vec3.method_184 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_184)(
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
                (vec3.method_184 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_184)(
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

        // 831 obf: bootstrap.bwy._myd
        method_2763(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('507 ');
            }
            var8[arg0] = arg1;
        },

        // 831 obf: bootstrap.bwy.getControlPoint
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

        // 831 obf: bootstrap.bwy._myf
        method_2764(arg0: number): number {
            return var8[arg0];
        },

        // 831 obf: bootstrap.bwy._myg
        method_2765(): number {
            return var7.length;
        },

        // 831 obf: bootstrap.bwy._myi
        method_2759(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].method_2759();
            }
            return var1;
        },

        method_2766(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('508 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].method_2759();
            }
            return var1;
        },

        // 831 obf: bootstrap.bwy.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 831 obf: bootstrap.bwy._mym
        method_2767(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].method_2759();
                if (arg0 < var2) {
                    return var3 + var7[var3].method_2761(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 831 obf: bootstrap.bwy._myn
        method_2768(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].method_2760(arg0 - var1);
            return var2;
        },

        // 831 obf: bootstrap.bwy._myp
        method_2769(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 831 obf: bootstrap.bwy._myr
        method_2770(arg0: number): number {
            return var2(var1(arg0));
        },

        // 831 obf: bootstrap.bwy._myt
        method_2771(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 831 obf: bootstrap.bwy._myv
        method_2758(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_2758(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_2758(1);
        },

        // 831 obf: bootstrap.bwy._myx
        method_2772(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('509 ');
            }
            if (arg0 === arg1) {
                throw new Error('510 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_3319: unknown; field_3322: number; field_3323: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3319: var7[arg0].method_2757(),
                field_3322: var8[arg0],
                field_3323: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_2762(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_2762;

    const var11 = var9.method_2759;

    const var12 = var9.method_2766;

    var1 = var9.method_2767;

    var2 = var9.method_2771;

    if (arg0 !== undefined) {
        if (arg0.field_3319 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_3320 !== undefined ? arg0.field_3320 : 0;
            var8[1] = arg0.field_3321 !== undefined ? arg0.field_3321 : 0;
        } else if (arg0.field_1991 !== undefined) {
            const var13 = arg0.field_1991;
            const var14 = var13.method_232();
            var13.method_240(var3);
            var13.method_240(var4);
            var8[0] = var13.method_182();
            var13.method_240(var5);
            var13.method_240(var6);
            (vec3.method_184 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_184)(
                var5,
                var6,
                var6
            );
            (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
            var8[1] = var13.method_182();
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3319: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3319: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.method_240(var5);
                var13.method_240(var6);
                (vec3.method_184 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_184)(
                    var5,
                    var6,
                    var6
                );
                (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
                var10(var5, var6, var13.method_182());
            }
        } else {
            throw new Error('511 ');
        }
    } else {
        throw new Error('512 ');
    }
    return var9;
};

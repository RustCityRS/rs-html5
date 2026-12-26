import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 855 obf: bootstrap.oh
export interface BSplineCubic {
    // 855 obf: bootstrap.oh._mws
    method_2033: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 855 obf: bootstrap.oh.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: number[]) => void;

    // 855 obf: bootstrap.oh._mwt
    method_2034: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.oh.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 855 obf: bootstrap.oh._mwv
    method_2035: (arg0: number) => number;

    // 855 obf: bootstrap.oh._mww
    method_2036: () => number;

    // 855 obf: bootstrap.oh._mwy
    method_2023: () => number;

    // 855 obf: bootstrap.oh._mxa
    method_2037: (arg0: number) => number;

    // 855 obf: bootstrap.oh.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 855 obf: bootstrap.oh._mxb
    method_2038: (arg0: number) => number;

    // 855 obf: bootstrap.oh._mxd
    method_2039: (arg0: number) => number;

    // 855 obf: bootstrap.oh._mxe
    method_2040: (arg0: number, arg1: unknown) => undefined;

    // 855 obf: bootstrap.oh._mxf
    method_2041: (arg0: number) => number;

    // 855 obf: bootstrap.oh._mxh
    method_2042: (arg0: number) => number;

    // 855 obf: bootstrap.oh._mxj
    method_2022: (arg0: number, arg1: unknown) => undefined;

    // 855 obf: bootstrap.oh._mxk
    method_2043: (arg0: number, arg1?: number) => { method_2033: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 855 obf: bootstrap.oh.a
// 855 obf: bootstrap.oh
export const BSplineCubic = (arg0?: {
    // 855 obf: bootstrap._mmh
    field_2322?: unknown;
    // 855 obf: bootstrap._mmi
    field_2330: number;
    // 855 obf: bootstrap._mmk
    field_2331: number;
    // 855 obf: bootstrap._kj
    field_2063: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 855 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => unknown;

        // 855 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 855 obf: bootstrap._mwy
        method_2023: () => number;

        // 855 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 855 obf: bootstrap._ork
        method_2025: (arg0: number) => number;

        // 855 obf: bootstrap._ori
        method_2024: (arg0: number) => number;

        // 855 obf: bootstrap._mxj
        method_2022: (arg0: number, arg1?: unknown) => void;

        // 855 obf: bootstrap._orh
        method_2021: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 855 obf: bootstrap.oh._mws
        method_2033(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
            const var1 = var7[var7.length - 1];
            var1.getControlPoint(3, var3);
            var1.getControlPoint(2, var4);
            (vec3.method_325 as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => number[]) & typeof vec3.method_325)(
                var3,
                var4,
                var4
            );
            (vec3.add as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => unknown[]) & typeof vec3.add)(var3, var4, var4);
            (var7[var7.length] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_2322: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_2322: [var3, var4, arg1, arg0] });
            var8[var8.length] = arg2;
        },

        // 855 obf: bootstrap.oh.setControlPoint
        setControlPoint(arg0: number, arg1: unknown, arg2: number[]): void {
            if (arg1) {
                if (arg0 === var7.length) {
                    (vec3.method_325 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_325)(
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
                    (vec3.method_325 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_325)(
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
                (vec3.method_325 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_325)(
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

        // 855 obf: bootstrap.oh._mwt
        method_2034(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('1299 ');
            }
            var8[arg0] = arg1;
        },

        // 855 obf: bootstrap.oh.getControlPoint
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

        // 855 obf: bootstrap.oh._mwv
        method_2035(arg0: number): number {
            return var8[arg0];
        },

        // 855 obf: bootstrap.oh._mww
        method_2036(): number {
            return var7.length;
        },

        // 855 obf: bootstrap.oh._mwy
        method_2023(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].method_2023();
            }
            return var1;
        },

        method_2037(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('1300 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].method_2023();
            }
            return var1;
        },

        // 855 obf: bootstrap.oh.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 855 obf: bootstrap.oh._mxb
        method_2038(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].method_2023();
                if (arg0 < var2) {
                    return var3 + var7[var3].method_2025(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 855 obf: bootstrap.oh._mxd
        method_2039(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].method_2024(arg0 - var1);
            return var2;
        },

        // 855 obf: bootstrap.oh._mxe
        method_2040(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 855 obf: bootstrap.oh._mxf
        method_2041(arg0: number): number {
            return var2(var1(arg0));
        },

        // 855 obf: bootstrap.oh._mxh
        method_2042(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 855 obf: bootstrap.oh._mxj
        method_2022(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_2022(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_2022(1);
        },

        // 855 obf: bootstrap.oh._mxk
        method_2043(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('1301 ');
            }
            if (arg0 === arg1) {
                throw new Error('1302 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_2322: unknown; field_2332: number; field_2333: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_2322: var7[arg0].method_2021(),
                field_2332: var8[arg0],
                field_2333: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_2033(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_2033;

    const var11 = var9.method_2023;

    const var12 = var9.method_2037;

    var1 = var9.method_2038;

    var2 = var9.method_2042;

    if (arg0 !== undefined) {
        if (arg0.field_2322 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_2330 !== undefined ? arg0.field_2330 : 0;
            var8[1] = arg0.field_2331 !== undefined ? arg0.field_2331 : 0;
        } else if (arg0.field_2063 !== undefined) {
            const var13 = arg0.field_2063;
            const var14 = var13.method_652();
            var13.method_660(var3);
            var13.method_660(var4);
            var8[0] = var13.method_144();
            var13.method_660(var5);
            var13.method_660(var6);
            (vec3.method_325 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_325)(
                var5,
                var6,
                var6
            );
            (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
            var8[1] = var13.method_144();
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_2322: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_2322: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.method_660(var5);
                var13.method_660(var6);
                (vec3.method_325 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_325)(
                    var5,
                    var6,
                    var6
                );
                (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
                var10(var5, var6, var13.method_144());
            }
        } else {
            throw new Error('1303 ');
        }
    } else {
        throw new Error('1304 ');
    }
    return var9;
};

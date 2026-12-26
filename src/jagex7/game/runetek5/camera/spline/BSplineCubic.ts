import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';

// 789 obf: bootstrap.mz
export interface BSplineCubic {
    // 789 obf: bootstrap.mz._mmu
    method_2934: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void;

    // 789 obf: bootstrap.mz.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown, arg2: number[]) => void;

    // 789 obf: bootstrap.mz._mmw
    method_2935: (arg0: number, arg1: number) => void;

    // 789 obf: bootstrap.mz.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown, arg2: unknown) => void;

    // 789 obf: bootstrap.mz._mmy
    method_2936: (arg0: number) => number;

    // 789 obf: bootstrap.mz._mmz
    method_2937: () => number;

    // 789 obf: bootstrap.mz._mnb
    method_2931: () => number;

    // 789 obf: bootstrap.mz._mnd
    method_2938: (arg0: number) => number;

    // 789 obf: bootstrap.mz.getWorldPosition
    getWorldPosition: (arg0: number, arg1: unknown) => undefined;

    // 789 obf: bootstrap.mz._mne
    method_2939: (arg0: number) => number;

    // 789 obf: bootstrap.mz._mnf
    method_2940: (arg0: number) => number;

    // 789 obf: bootstrap.mz._mng
    method_2941: (arg0: number, arg1: unknown) => undefined;

    // 789 obf: bootstrap.mz._mnh
    method_2942: (arg0: number) => number;

    // 789 obf: bootstrap.mz._mnj
    method_2943: (arg0: number) => number;

    // 789 obf: bootstrap.mz._mnk
    method_2930: (arg0: number, arg1: unknown) => undefined;

    // 789 obf: bootstrap.mz._mnm
    method_2944: (arg0: number, arg1?: number) => { method_2934: (arg0: Float32Array, arg1: Float32Array, arg2: number) => void };
}

// 789 obf: bootstrap.mz.a
// 789 obf: bootstrap.mz
export const BSplineCubic = (arg0?: {
    // 789 obf: bootstrap._mbj
    field_3290?: unknown;
    // 789 obf: bootstrap._mbk
    field_3291: number;
    // 789 obf: bootstrap._mbl
    field_3292: number;
    // 789 obf: bootstrap._kg
    field_120: Packet;
}) => {
    let var1: (arg0: number) => number;
    let var2: (arg0: number) => number;

    const var3 = vec3.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = vec3.create();
    const var7 = new Array<{
        // 789 obf: bootstrap.getControlPoint
        getControlPoint: (arg0: number, arg1: unknown) => unknown;

        // 789 obf: bootstrap.setControlPoint
        setControlPoint: (arg0: number, arg1: unknown) => void;

        // 789 obf: bootstrap._mnb
        method_2931: () => number;

        // 789 obf: bootstrap.getWorldPosition
        getWorldPosition: (arg0: number, arg1: unknown) => void;

        // 789 obf: bootstrap._odd
        method_2933: (arg0: number) => number;

        // 789 obf: bootstrap._odb
        method_2932: (arg0: number) => number;

        // 789 obf: bootstrap._mnk
        method_2930: (arg0: number, arg1?: unknown) => void;

        // 789 obf: bootstrap._oda
        method_2929: () => unknown;
    }>();
    const var8 = new Array<number>();

    const var9 = {
        // 789 obf: bootstrap.mz._mmu
        method_2934(arg0: Float32Array, arg1: Float32Array, arg2: number): void {
            const var1 = var7[var7.length - 1];
            var1.getControlPoint(3, var3);
            var1.getControlPoint(2, var4);
            (vec3.method_370 as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => number[]) & typeof vec3.method_370)(
                var3,
                var4,
                var4
            );
            (vec3.add as ((arg0: typeof var3, arg1: typeof var4, arg2: typeof var4) => unknown[]) & typeof vec3.add)(var3, var4, var4);
            (var7[var7.length] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3290: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3290: [var3, var4, arg1, arg0] });
            var8[var8.length] = arg2;
        },

        // 789 obf: bootstrap.mz.setControlPoint
        setControlPoint(arg0: number, arg1: unknown, arg2: number[]): void {
            if (arg1) {
                if (arg0 === var7.length) {
                    (vec3.method_370 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_370)(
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
                    (vec3.method_370 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_370)(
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
                (vec3.method_370 as ((arg0: number[], arg1: unknown, arg2: typeof var3) => number[]) & typeof vec3.method_370)(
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

        // 789 obf: bootstrap.mz._mmw
        method_2935(arg0: number, arg1: number): void {
            if (arg0 > var7.length) {
                throw new Error('937 ');
            }
            var8[arg0] = arg1;
        },

        // 789 obf: bootstrap.mz.getControlPoint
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

        // 789 obf: bootstrap.mz._mmy
        method_2936(arg0: number): number {
            return var8[arg0];
        },

        // 789 obf: bootstrap.mz._mmz
        method_2937(): number {
            return var7.length;
        },

        // 789 obf: bootstrap.mz._mnb
        method_2931(): number {
            let var1 = 0;
            for (let var2 = 0; var2 < var7.length; var2++) {
                var1 += var7[var2].method_2931();
            }
            return var1;
        },

        method_2938(arg0: number): number {
            if (arg0 > var7.length) {
                throw new Error('938 ');
            }
            let var1 = 0;
            for (let var2 = 0; var2 < arg0; var2++) {
                var1 += var7[var2].method_2931();
            }
            return var1;
        },

        // 789 obf: bootstrap.mz.getWorldPosition
        getWorldPosition(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var1_2 < var7.length) {
                var7[var2].getWorldPosition(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 789 obf: bootstrap.mz._mne
        method_2939(arg0: number): number {
            let var1 = 0;
            let var2 = 0;
            for (let var3 = 0; var3 < var7.length; var3++) {
                var2 += var7[var3].method_2931();
                if (arg0 < var2) {
                    return var3 + var7[var3].method_2933(arg0 - var1);
                }
                var1 = var2;
            }
            return var7.length;
        },

        // 789 obf: bootstrap.mz._mnf
        method_2940(arg0: number): number {
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= var7.length) {
                return var11();
            }
            const var1 = Math.floor(arg0);
            let var2 = var12(var1);
            var2 += var7[var1].method_2932(arg0 - var1);
            return var2;
        },

        // 789 obf: bootstrap.mz._mng
        method_2941(arg0: number, arg1: unknown) {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                var7[var1].getWorldPosition(arg0 - var1, arg1);
                return;
            }
            var7[var7.length - 1].getWorldPosition(1, arg1);
        },

        // 789 obf: bootstrap.mz._mnh
        method_2942(arg0: number): number {
            return var2(var1(arg0));
        },

        // 789 obf: bootstrap.mz._mnj
        method_2943(arg0: number): number {
            const var1 = Math.floor(arg0);
            if (var1 < var7.length) {
                const var2 = var8[var1];
                const var3 = var8[var1 + 1];
                const var4 = arg0 - var1;
                return (1 - var4) * var2 + var4 * var3;
            }
            return var8[var7.length];
        },

        // 789 obf: bootstrap.mz._mnk
        method_2930(arg0: number, arg1: unknown) {
            const var1_2 = var1(arg0);
            const var2 = Math.floor(var1_2);
            if (var2 < var7.length) {
                var7[var2].method_2930(var1_2 - var2, arg1);
                return;
            }
            var7[var7.length - 1].method_2930(1);
        },

        // 789 obf: bootstrap.mz._mnm
        method_2944(arg0: number, arg1?: number) {
            if (arg1 === undefined) {
                arg1 = var7.length;
            }
            if (arg1 < arg0) {
                const var1 = arg1;
                arg1 = arg0;
                arg0 = var1;
            }
            if (arg0 === var7.length) {
                throw new Error('939 ');
            }
            if (arg0 === arg1) {
                throw new Error('940 ');
            }
            const var2 = (
                BSplineCubic as ((arg0: { field_3290: unknown; field_3293: number; field_3294: number }) => BSplineCubic) &
                    typeof BSplineCubic
            )({
                field_3290: var7[arg0].method_2929(),
                field_3293: var8[arg0],
                field_3294: var8[arg0 + 1]
            });
            for (let var3_2 = arg0 + 1; var3_2 < arg1; var3_2++) {
                var7[var3_2].getControlPoint(3, var3);
                var7[var3_2].getControlPoint(2, var4);
                var2.method_2934(var3, var4, var8[var3_2 + 1]);
            }
            return var2;
        }
    } as BSplineCubic;

    const var10 = var9.method_2934;

    const var11 = var9.method_2931;

    const var12 = var9.method_2938;

    var1 = var9.method_2939;

    var2 = var9.method_2943;

    if (arg0 !== undefined) {
        if (arg0.field_3290 !== undefined) {
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0_2: typeof arg0) => BSplineCubicSegment) & typeof BSplineCubicSegment
            )(arg0);
            var8[0] = arg0.field_3291 !== undefined ? arg0.field_3291 : 0;
            var8[1] = arg0.field_3292 !== undefined ? arg0.field_3292 : 0;
        } else if (arg0.field_120 !== undefined) {
            const var13 = arg0.field_120;
            const var14 = var13.method_296();
            var13.method_304(var3);
            var13.method_304(var4);
            var8[0] = var13.method_47();
            var13.method_304(var5);
            var13.method_304(var6);
            (vec3.method_370 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_370)(
                var5,
                var6,
                var6
            );
            (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
            var8[1] = var13.method_47();
            (var7[0] as BSplineCubicSegment) = (
                BSplineCubicSegment as ((arg0: { field_3290: Float32Array<ArrayBufferLike>[] }) => BSplineCubicSegment) &
                    typeof BSplineCubicSegment
            )({ field_3290: [var3, var4, var6, var5] });
            for (let var15 = 2; var15 < var14; var15++) {
                var13.method_304(var5);
                var13.method_304(var6);
                (vec3.method_370 as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => number[]) & typeof vec3.method_370)(
                    var5,
                    var6,
                    var6
                );
                (vec3.add as ((arg0: typeof var5, arg1: typeof var6, arg2: typeof var6) => unknown[]) & typeof vec3.add)(var5, var6, var6);
                var10(var5, var6, var13.method_47());
            }
        } else {
            throw new Error('941 ');
        }
    } else {
        throw new Error('942 ');
    }
    return var9;
};

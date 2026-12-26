import type { Rect } from '../../../math/primitives/Rect';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';

// 780 obf: bootstrap.bhg
export class HeightMap {
    // 780 obf: bootstrap.bhg._gyr
    readonly method_1521: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => number;

    // 780 obf: bootstrap.bhg._gyt
    readonly method_1439: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => number;

    // 780 obf: bootstrap.bhg._gyv
    readonly method_3395: (arg0: unknown, arg1: number, arg2: number) => number;

    // 780 obf: bootstrap.bhg._gyx
    readonly method_1438: (arg0: unknown, arg1: number, arg2: number) => unknown;

    // 780 obf: bootstrap.bhg._lqn
    readonly method_3372: (arg0: unknown, arg1: Rect, arg2: number[], arg3: unknown) => boolean;

    // 780 obf: bootstrap.bhg._dur
    readonly method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => undefined;

    // 780 obf: bootstrap.bhg._dut
    readonly method_3110: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => undefined;

    // 780 obf: bootstrap.bhg.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._kjo
        field_3927: unknown;
        // 780 obf: bootstrap._kjq
        field_3928: number;
        // 780 obf: bootstrap._kjr
        field_3929: number;
        // 780 obf: bootstrap._kjs
        field_3930: number;
        // 780 obf: bootstrap._kju
        field_3931: number;
    }) {
        if (arg0.field_3927 === undefined || arg0.field_3928 === undefined || arg0.field_3929 === undefined || arg0.field_3930 === undefined || arg0.field_3931 === undefined) {
            throw new Error('1084 ');
        }
        let var1: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => number;
        let var2: unknown;
        let var3: { squareX: number; squareZ: number; localFineX: number; localFineZ: number };
        let method_7697: (arg0: number, arg1: number, arg2: number, arg3: number) => boolean;
        let var5:
            | {
                  method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_3110: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1438: (arg0: unknown) => unknown;
              }[][]
            | null = null;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;

        var5 = arg0.field_3927 as
            | {
                  method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_3110: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1438: (arg0: unknown) => unknown;
              }[][]
            | null;
        var6 = arg0.field_3928;
        var7 = arg0.field_3929;
        var8 = arg0.field_3930;
        var9 = arg0.field_3931;

        this.method_1521 = (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => {
            return var1(arg0, arg1 * MapConstants.field_937, arg2 * MapConstants.field_937, arg3, arg4);
        };
        this.method_1439 = (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => {
            if (!method_7697(Math.floor(arg1 / MapConstants.field_949), Math.floor(arg2 / MapConstants.field_949), arg1 % MapConstants.field_949, arg2 % MapConstants.field_949)) {
                return -1;
            }
            let var1 = var5![var3.squareX - var6];
            if (var1 === undefined) {
                return -1;
            }
            (var1 as
                | {
                      method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_3110: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1438: (arg0: unknown) => unknown;
                  }[]
                | {
                      method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_3110: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1438: (arg0: unknown) => unknown;
                  }) = var1[var3.squareZ - var8];
            if (var1 === undefined) {
                return -1;
            }
            return (
                var1 as typeof var1 & { method_1439: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => number }
            ).method_1439(arg0, var3.localFineX, var3.localFineZ, arg3, arg4);
        };
        this.method_3395 = (arg0: unknown, arg1: number, arg2: number) => {
            if (!method_7697(Math.floor(arg1 / MapConstants.field_949), Math.floor(arg2 / MapConstants.field_949), arg1 % MapConstants.field_949, arg2 % MapConstants.field_949)) {
                return -1;
            }
            let var1 = var5![var3.squareX - var6];
            if (var1 === undefined) {
                return -1;
            }
            (var1 as
                | {
                      method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_3110: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1438: (arg0: unknown) => unknown;
                  }[]
                | {
                      method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_3110: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1438: (arg0: unknown) => unknown;
                  }) = var1[var3.squareZ - var8];
            if (var1 === undefined) {
                return -1;
            } else {
                return (var1 as typeof var1 & { method_3395: (arg0: unknown, arg1: number, arg2: number) => number }).method_3395(
                    arg0,
                    var3.localFineX,
                    var3.localFineZ
                );
            }
        };
        this.method_1438 = (arg0: unknown, arg1: number, arg2: number) => {
            const var1 = Math.floor((arg1 * MapConstants.field_937) / MapConstants.field_949);
            if (var1 < var6 || var1 > var7) {
                return null;
            }
            const var2 = Math.floor((arg2 * MapConstants.field_937) / MapConstants.field_949);
            if (var2 < var8 || var2 > var9) {
                return null;
            }
            const var3 = var5![var1 - var6][var2 - var8];
            if (var3 === undefined) {
                return null;
            } else {
                return var3.method_1438(arg0);
            }
        };
        this.method_3372 = (arg0: unknown, arg1: Rect, arg2: number[], arg3: unknown) => {
            const var1 = arg1.method_1020();
            const var2 = arg1.method_1019();
            vec3.set(var2, var14);
            if (!method_7698(var14, arg2, arg0, arg3)) {
                return false;
            }
            var15[0] = var2[0];
            var15[1] = var2[1];
            var15[2] = var1[2];
            if (!method_7698(var15, arg2, arg0, arg3)) {
                return false;
            }
            var13[0] = var1[0];
            var13[1] = var2[1];
            var13[2] = var2[2];
            if (!method_7698(var13, arg2, arg0, arg3)) {
                return false;
            }
            (vec3.method_23 as ((arg0: typeof var13, arg1: typeof var14, arg2: typeof var13) => number[]) & typeof vec3.method_23)(
                var13,
                var14,
                var13
            );
            (vec3.method_23 as ((arg0: typeof var15, arg1: typeof var14, arg2: typeof var15) => number[]) & typeof vec3.method_23)(
                var15,
                var14,
                var15
            );
            (vec3.method_26 as ((arg0: typeof var15, arg1: typeof var13, arg2: typeof var14) => number[]) & typeof vec3.method_26)(
                var15,
                var13,
                var14
            );
            (vec3.normalize as ((arg0: typeof var13) => number[]) & typeof vec3.normalize)(var13);
            (vec3.normalize as ((arg0: typeof var14) => number[]) & typeof vec3.normalize)(var14);
            (vec3.normalize as ((arg0: typeof var15) => number[]) & typeof vec3.normalize)(var15);
            arg2[0] = var13[0];
            arg2[1] = var13[1];
            arg2[2] = var13[2];
            arg2[3] = 0;
            arg2[4] = var14[0];
            arg2[5] = var14[1];
            arg2[6] = var14[2];
            arg2[7] = 0;
            arg2[8] = var15[0];
            arg2[9] = var15[1];
            arg2[10] = var15[2];
            arg2[11] = 0;
            return true;
        };
        this.method_3109 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => {
            const var1 = Math.floor((arg1 * MapConstants.field_937) / MapConstants.field_949);
            if (var1 < var6 || var1 > var7) {
                return;
            }
            const var2 = Math.floor((arg2 * MapConstants.field_937) / MapConstants.field_949);
            if (var2 < var8 || var2 > var9) {
                return;
            }
            const var3 = arg1 - var1 * MapConstants.field_948;
            const var4 = arg1 + arg3 - var1 * MapConstants.field_948;
            const var5_2 = arg2 - var2 * MapConstants.field_948;
            const var6_2 = arg2 + arg4 - var2 * MapConstants.field_948;
            const var7_2 = var5![var1 - var6][var2 - var8];
            if (var7_2 !== undefined) {
                var7_2.method_3109(arg0, var3, var5_2, arg3, arg4, arg5);
            }
            let var8_2 = false;
            if (var4 >= MapConstants.field_948 && var1 + 1 <= var7 && var5![var1 - var6 + 1][var2 - var8] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8].method_3109(
                    arg0,
                    0,
                    arg2 % MapConstants.field_948,
                    var4 - MapConstants.field_948,
                    arg4,
                    arg5
                );
                var8_2 = true;
            }
            let var9_2 = false;
            if (var6_2 >= MapConstants.field_948 && var2 + 1 <= var9 && var5![var1 - var6][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6][var2 - var8 + 1].method_3109(
                    arg0,
                    arg1 % MapConstants.field_948,
                    0,
                    arg3,
                    var6_2 - MapConstants.field_948,
                    arg5
                );
                var9_2 = true;
            }
            if (var8_2 && var9_2 && var5![var1 - var6 + 1][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8 + 1].method_3109(
                    arg0,
                    0,
                    0,
                    var4 - MapConstants.field_948,
                    var6_2 - MapConstants.field_948,
                    arg5
                );
            }
        };
        this.method_3110 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => {
            const var1 = Math.floor((arg1 * MapConstants.field_937) / MapConstants.field_949);
            if (var1 < var6 || var1 > var7) {
                return;
            }
            const var2 = Math.floor((arg2 * MapConstants.field_937) / MapConstants.field_949);
            if (var2 < var8 || var2 > var9) {
                return;
            }
            const var3 = arg1 - var1 * MapConstants.field_948;
            const var4 = arg1 + arg3 - var1 * MapConstants.field_948;
            const var5_2 = arg2 - var2 * MapConstants.field_948;
            const var6_2 = arg2 + arg4 - var2 * MapConstants.field_948;
            const var7_2 = var5![var1 - var6][var2 - var8];
            if (var7_2 !== undefined) {
                var7_2.method_3110(arg0, var3, var5_2, arg3, arg4, arg5);
            }
            let var8_2 = false;
            if (var4 >= MapConstants.field_948 && var1 + 1 <= var7 && var5![var1 - var6 + 1][var2 - var8] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8].method_3110(
                    arg0,
                    0,
                    arg2 % MapConstants.field_948,
                    var4 - MapConstants.field_948,
                    arg4,
                    arg5
                );
                var8_2 = true;
            }
            let var9_2 = false;
            if (var6_2 >= MapConstants.field_948 && var2 + 1 <= var9 && var5![var1 - var6][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6][var2 - var8 + 1].method_3110(
                    arg0,
                    arg1 % MapConstants.field_948,
                    0,
                    arg3,
                    var6_2 - MapConstants.field_948,
                    arg5
                );
                var9_2 = true;
            }
            if (var8_2 && var9_2 && var5![var1 - var6 + 1][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8 + 1].method_3110(
                    arg0,
                    0,
                    0,
                    var4 - MapConstants.field_948,
                    var6_2 - MapConstants.field_948,
                    arg5
                );
            }
        };
        const var11 = this.method_1521;
        var1 = this.method_1439;
        var2 = var2;
        const var12 = this.method_1438;
        var3 = {
            squareX: 0,
            squareZ: 0,
            localFineX: 0,
            localFineZ: 0
        };
        method_7697 = (arg0: number, arg1: number, arg2: number, arg3: number): boolean => {
            let var1:
                | {
                      method_3109: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_3110: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1438: (arg0: number) => unknown;
                  }[]
                | {
                      method_3109: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_3110: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1438: (arg0: number) => unknown;
                  };

            let var2 = false;
            if (arg0 > var7) {
                var2 = true;
                arg0--;
                arg2 = MapConstants.field_949;
            } else if (arg0 < var6) {
                var2 = true;
                arg0++;
                arg2 = -1;
            }

            if (arg1 > var9) {
                var2 = true;
                arg1--;
                arg3 = MapConstants.field_949;
            } else if (arg1 < var8) {
                var2 = true;
                arg1++;
                arg3 = -1;
            }

            if (!var2) {
                var1 = var5![arg0 - var6][arg1 - var8];
                if (var1 === undefined || (var1 as typeof var1 & { method_2606: () => unknown }).method_2606() === undefined || ((var1 as typeof var1 & { method_2606: () => unknown }).method_2606() !== null && (var1 as typeof var1 & { method_2606: () => { method_3685: () => boolean } }).method_2606().method_3685())) {
                    if (arg2 === 0) {
                        arg0--;
                        arg2 = MapConstants.field_949;
                    } else if (arg2 === MapConstants.field_949 - 1) {
                        arg0++;
                        arg2 = -1;
                    }

                    if (arg3 === 0) {
                        arg1--;
                        arg3 = MapConstants.field_949;
                    } else if (arg3 === MapConstants.field_949 - 1) {
                        arg1++;
                        arg3 = -1;
                    }
                }
            }
            var1 = var5![arg0 - var6];
            if (var1 === undefined) {
                return false;
            }
            var1 = var1[arg1 - var8];
            if (var1 === undefined) {
                return false;
            }
            var3.squareX = arg0;
            var3.squareZ = arg1;
            var3.localFineX = arg2;
            var3.localFineZ = arg3;
            return true;
        };
        const var13 = new Float32Array(3);
        const var14 = new Float32Array(3);
        const var15 = new Float32Array(3);
        const method_7698 = (arg0: Float32Array, arg1: number[], arg2: unknown, arg3: unknown): boolean => {
            mat4.method_38(arg1, arg0);
            arg0[1] = var1(arg2, arg0[0], arg0[2], arg3);
            if (arg0[1] === -1) {
                return false;
            }
            return true;
        };
    }
}

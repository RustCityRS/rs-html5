import type { Rect } from '../../../math/primitives/Rect';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';

// 783 obf: bootstrap.hn
export class HeightMap {
    // 783 obf: bootstrap.hn._gyh
    readonly method_3113: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => number;

    // 783 obf: bootstrap.hn._gyj
    readonly method_1672: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => number;

    // 783 obf: bootstrap.hn._gyk
    readonly method_2734: (arg0: unknown, arg1: number, arg2: number) => number;

    // 783 obf: bootstrap.hn._gym
    readonly method_1671: (arg0: unknown, arg1: number, arg2: number) => unknown;

    // 783 obf: bootstrap.hn._lpv
    readonly method_3641: (arg0: unknown, arg1: Rect, arg2: number[], arg3: unknown) => boolean;

    // 783 obf: bootstrap.hn._dtx
    readonly method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => undefined;

    // 783 obf: bootstrap.hn._dtz
    readonly method_1968: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => undefined;

    // 783 obf: bootstrap.hn.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._kjc
        field_3746: unknown;
        // 783 obf: bootstrap._kjd
        field_3747: number;
        // 783 obf: bootstrap._kje
        field_3748: number;
        // 783 obf: bootstrap._kjg
        field_3749: number;
        // 783 obf: bootstrap._kji
        field_3750: number;
    }) {
        if (arg0.field_3746 === undefined || arg0.field_3747 === undefined || arg0.field_3748 === undefined || arg0.field_3749 === undefined || arg0.field_3750 === undefined) {
            throw new Error('1361 ');
        }
        let var1: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => number;
        let var2: unknown;
        let var3: { squareX: number; squareZ: number; localFineX: number; localFineZ: number };
        let method_7682: (arg0: number, arg1: number, arg2: number, arg3: number) => boolean;
        let var5:
            | {
                  method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1968: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1671: (arg0: unknown) => unknown;
              }[][]
            | null = null;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;

        var5 = arg0.field_3746 as
            | {
                  method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1968: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1671: (arg0: unknown) => unknown;
              }[][]
            | null;
        var6 = arg0.field_3747;
        var7 = arg0.field_3748;
        var8 = arg0.field_3749;
        var9 = arg0.field_3750;

        this.method_3113 = (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => {
            return var1(arg0, arg1 * MapConstants.field_1586, arg2 * MapConstants.field_1586, arg3, arg4);
        };
        this.method_1672 = (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => {
            if (!method_7682(Math.floor(arg1 / MapConstants.field_1598), Math.floor(arg2 / MapConstants.field_1598), arg1 % MapConstants.field_1598, arg2 % MapConstants.field_1598)) {
                return -1;
            }
            let var1 = var5![var3.squareX - var6];
            if (var1 === undefined) {
                return -1;
            }
            (var1 as
                | {
                      method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1968: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1671: (arg0: unknown) => unknown;
                  }[]
                | {
                      method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1968: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1671: (arg0: unknown) => unknown;
                  }) = var1[var3.squareZ - var8];
            if (var1 === undefined) {
                return -1;
            }
            return (
                var1 as typeof var1 & { method_1672: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => number }
            ).method_1672(arg0, var3.localFineX, var3.localFineZ, arg3, arg4);
        };
        this.method_2734 = (arg0: unknown, arg1: number, arg2: number) => {
            if (!method_7682(Math.floor(arg1 / MapConstants.field_1598), Math.floor(arg2 / MapConstants.field_1598), arg1 % MapConstants.field_1598, arg2 % MapConstants.field_1598)) {
                return -1;
            }
            let var1 = var5![var3.squareX - var6];
            if (var1 === undefined) {
                return -1;
            }
            (var1 as
                | {
                      method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1968: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1671: (arg0: unknown) => unknown;
                  }[]
                | {
                      method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1968: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1671: (arg0: unknown) => unknown;
                  }) = var1[var3.squareZ - var8];
            if (var1 === undefined) {
                return -1;
            } else {
                return (var1 as typeof var1 & { method_2734: (arg0: unknown, arg1: number, arg2: number) => number }).method_2734(
                    arg0,
                    var3.localFineX,
                    var3.localFineZ
                );
            }
        };
        this.method_1671 = (arg0: unknown, arg1: number, arg2: number) => {
            const var1 = Math.floor((arg1 * MapConstants.field_1586) / MapConstants.field_1598);
            if (var1 < var6 || var1 > var7) {
                return null;
            }
            const var2 = Math.floor((arg2 * MapConstants.field_1586) / MapConstants.field_1598);
            if (var2 < var8 || var2 > var9) {
                return null;
            }
            const var3 = var5![var1 - var6][var2 - var8];
            if (var3 === undefined) {
                return null;
            } else {
                return var3.method_1671(arg0);
            }
        };
        this.method_3641 = (arg0: unknown, arg1: Rect, arg2: number[], arg3: unknown) => {
            const var1 = arg1.method_1243();
            const var2 = arg1.method_1242();
            vec3.set(var2, var14);
            if (!method_7683(var14, arg2, arg0, arg3)) {
                return false;
            }
            var15[0] = var2[0];
            var15[1] = var2[1];
            var15[2] = var1[2];
            if (!method_7683(var15, arg2, arg0, arg3)) {
                return false;
            }
            var13[0] = var1[0];
            var13[1] = var2[1];
            var13[2] = var2[2];
            if (!method_7683(var13, arg2, arg0, arg3)) {
                return false;
            }
            (vec3.method_597 as ((arg0: typeof var13, arg1: typeof var14, arg2: typeof var13) => number[]) & typeof vec3.method_597)(
                var13,
                var14,
                var13
            );
            (vec3.method_597 as ((arg0: typeof var15, arg1: typeof var14, arg2: typeof var15) => number[]) & typeof vec3.method_597)(
                var15,
                var14,
                var15
            );
            (vec3.method_600 as ((arg0: typeof var15, arg1: typeof var13, arg2: typeof var14) => number[]) & typeof vec3.method_600)(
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
        this.method_1967 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => {
            const var1 = Math.floor((arg1 * MapConstants.field_1586) / MapConstants.field_1598);
            if (var1 < var6 || var1 > var7) {
                return;
            }
            const var2 = Math.floor((arg2 * MapConstants.field_1586) / MapConstants.field_1598);
            if (var2 < var8 || var2 > var9) {
                return;
            }
            const var3 = arg1 - var1 * MapConstants.field_1597;
            const var4 = arg1 + arg3 - var1 * MapConstants.field_1597;
            const var5_2 = arg2 - var2 * MapConstants.field_1597;
            const var6_2 = arg2 + arg4 - var2 * MapConstants.field_1597;
            const var7_2 = var5![var1 - var6][var2 - var8];
            if (var7_2 !== undefined) {
                var7_2.method_1967(arg0, var3, var5_2, arg3, arg4, arg5);
            }
            let var8_2 = false;
            if (var4 >= MapConstants.field_1597 && var1 + 1 <= var7 && var5![var1 - var6 + 1][var2 - var8] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8].method_1967(
                    arg0,
                    0,
                    arg2 % MapConstants.field_1597,
                    var4 - MapConstants.field_1597,
                    arg4,
                    arg5
                );
                var8_2 = true;
            }
            let var9_2 = false;
            if (var6_2 >= MapConstants.field_1597 && var2 + 1 <= var9 && var5![var1 - var6][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6][var2 - var8 + 1].method_1967(
                    arg0,
                    arg1 % MapConstants.field_1597,
                    0,
                    arg3,
                    var6_2 - MapConstants.field_1597,
                    arg5
                );
                var9_2 = true;
            }
            if (var8_2 && var9_2 && var5![var1 - var6 + 1][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8 + 1].method_1967(
                    arg0,
                    0,
                    0,
                    var4 - MapConstants.field_1597,
                    var6_2 - MapConstants.field_1597,
                    arg5
                );
            }
        };
        this.method_1968 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => {
            const var1 = Math.floor((arg1 * MapConstants.field_1586) / MapConstants.field_1598);
            if (var1 < var6 || var1 > var7) {
                return;
            }
            const var2 = Math.floor((arg2 * MapConstants.field_1586) / MapConstants.field_1598);
            if (var2 < var8 || var2 > var9) {
                return;
            }
            const var3 = arg1 - var1 * MapConstants.field_1597;
            const var4 = arg1 + arg3 - var1 * MapConstants.field_1597;
            const var5_2 = arg2 - var2 * MapConstants.field_1597;
            const var6_2 = arg2 + arg4 - var2 * MapConstants.field_1597;
            const var7_2 = var5![var1 - var6][var2 - var8];
            if (var7_2 !== undefined) {
                var7_2.method_1968(arg0, var3, var5_2, arg3, arg4, arg5);
            }
            let var8_2 = false;
            if (var4 >= MapConstants.field_1597 && var1 + 1 <= var7 && var5![var1 - var6 + 1][var2 - var8] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8].method_1968(
                    arg0,
                    0,
                    arg2 % MapConstants.field_1597,
                    var4 - MapConstants.field_1597,
                    arg4,
                    arg5
                );
                var8_2 = true;
            }
            let var9_2 = false;
            if (var6_2 >= MapConstants.field_1597 && var2 + 1 <= var9 && var5![var1 - var6][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6][var2 - var8 + 1].method_1968(
                    arg0,
                    arg1 % MapConstants.field_1597,
                    0,
                    arg3,
                    var6_2 - MapConstants.field_1597,
                    arg5
                );
                var9_2 = true;
            }
            if (var8_2 && var9_2 && var5![var1 - var6 + 1][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8 + 1].method_1968(
                    arg0,
                    0,
                    0,
                    var4 - MapConstants.field_1597,
                    var6_2 - MapConstants.field_1597,
                    arg5
                );
            }
        };
        const var11 = this.method_3113;
        var1 = this.method_1672;
        var2 = var2;
        const var12 = this.method_1671;
        var3 = {
            squareX: 0,
            squareZ: 0,
            localFineX: 0,
            localFineZ: 0
        };
        method_7682 = (arg0: number, arg1: number, arg2: number, arg3: number): boolean => {
            let var1:
                | {
                      method_1967: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1968: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1671: (arg0: number) => unknown;
                  }[]
                | {
                      method_1967: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1968: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1671: (arg0: number) => unknown;
                  };

            let var2 = false;
            if (arg0 > var7) {
                var2 = true;
                arg0--;
                arg2 = MapConstants.field_1598;
            } else if (arg0 < var6) {
                var2 = true;
                arg0++;
                arg2 = -1;
            }

            if (arg1 > var9) {
                var2 = true;
                arg1--;
                arg3 = MapConstants.field_1598;
            } else if (arg1 < var8) {
                var2 = true;
                arg1++;
                arg3 = -1;
            }

            if (!var2) {
                var1 = var5![arg0 - var6][arg1 - var8];
                if (var1 === undefined || (var1 as typeof var1 & { method_3173: () => unknown }).method_3173() === undefined || ((var1 as typeof var1 & { method_3173: () => unknown }).method_3173() !== null && (var1 as typeof var1 & { method_3173: () => { method_3114: () => boolean } }).method_3173().method_3114())) {
                    if (arg2 === 0) {
                        arg0--;
                        arg2 = MapConstants.field_1598;
                    } else if (arg2 === MapConstants.field_1598 - 1) {
                        arg0++;
                        arg2 = -1;
                    }

                    if (arg3 === 0) {
                        arg1--;
                        arg3 = MapConstants.field_1598;
                    } else if (arg3 === MapConstants.field_1598 - 1) {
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
        const method_7683 = (arg0: Float32Array, arg1: number[], arg2: unknown, arg3: unknown): boolean => {
            mat4.method_594(arg1, arg0);
            arg0[1] = var1(arg2, arg0[0], arg0[2], arg3);
            if (arg0[1] === -1) {
                return false;
            }
            return true;
        };
    }
}

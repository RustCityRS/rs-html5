import type { Rect } from '../../../math/primitives/Rect';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';

// 858 obf: bootstrap.bpz
export class HeightMap {
    // 858 obf: bootstrap.bpz._hed
    readonly method_1380: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => number;

    // 858 obf: bootstrap.bpz._hee
    readonly method_1126: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => number;

    // 858 obf: bootstrap.bpz._heg
    readonly getFineWaterDepth: (arg0: unknown, arg1: number, arg2: number) => number;

    // 858 obf: bootstrap.bpz._hek
    readonly getHeightMap: (arg0: unknown, arg1: number, arg2: number) => unknown;

    // 858 obf: bootstrap.bpz._mfi
    readonly method_2030: (arg0: unknown, arg1: Rect, arg2: number[], arg3: unknown) => boolean;

    // 858 obf: bootstrap.bpz._duo
    readonly method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => undefined;

    // 858 obf: bootstrap.bpz._dur
    readonly method_1136: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => undefined;

    // 858 obf: bootstrap.bpz.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._kvr
        squares: unknown;
        // 858 obf: bootstrap._kvs
        squaresMinX: number;
        // 858 obf: bootstrap._kvt
        squaresMaxX: number;
        // 858 obf: bootstrap._kvu
        squaresMinZ: number;
        // 858 obf: bootstrap._kvw
        squaresMaxZ: number;
    }) {
        if (arg0.squares === undefined || arg0.squaresMinX === undefined || arg0.squaresMaxX === undefined || arg0.squaresMinZ === undefined || arg0.squaresMaxZ === undefined) {
            throw new Error('1335 ');
        }
        let var1: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => number;
        let var2: unknown;
        let var3: { squareX: number; squareZ: number; localFineX: number; localFineZ: number };
        let method_6587: (arg0: number, arg1: number, arg2: number, arg3: number) => boolean;
        let var5:
            | {
                  method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1136: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  getHeightMap: (arg0: unknown) => unknown;
              }[][]
            | null = null;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;

        var5 = arg0.squares as
            | {
                  method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  method_1136: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                  getHeightMap: (arg0: unknown) => unknown;
              }[][]
            | null;
        var6 = arg0.squaresMinX;
        var7 = arg0.squaresMaxX;
        var8 = arg0.squaresMinZ;
        var9 = arg0.squaresMaxZ;

        this.method_1380 = (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => {
            return var1(arg0, arg1 * MapConstants.FINE_PER_TILE, arg2 * MapConstants.FINE_PER_TILE, arg3, arg4);
        };
        this.method_1126 = (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4?: unknown) => {
            if (!method_6587(Math.floor(arg1 / MapConstants.FINE_PER_SQUARE), Math.floor(arg2 / MapConstants.FINE_PER_SQUARE), arg1 % MapConstants.FINE_PER_SQUARE, arg2 % MapConstants.FINE_PER_SQUARE)) {
                return -1;
            }
            let var1 = var5![var3.squareX - var6];
            if (var1 === undefined) {
                return -1;
            }
            (var1 as
                | {
                      method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1136: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      getHeightMap: (arg0: unknown) => unknown;
                  }[]
                | {
                      method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1136: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      getHeightMap: (arg0: unknown) => unknown;
                  }) = var1[var3.squareZ - var8];
            if (var1 === undefined) {
                return -1;
            }
            return (
                var1 as typeof var1 & { method_1126: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => number }
            ).method_1126(arg0, var3.localFineX, var3.localFineZ, arg3, arg4);
        };
        this.getFineWaterDepth = (arg0: unknown, arg1: number, arg2: number) => {
            if (!method_6587(Math.floor(arg1 / MapConstants.FINE_PER_SQUARE), Math.floor(arg2 / MapConstants.FINE_PER_SQUARE), arg1 % MapConstants.FINE_PER_SQUARE, arg2 % MapConstants.FINE_PER_SQUARE)) {
                return -1;
            }
            let var1 = var5![var3.squareX - var6];
            if (var1 === undefined) {
                return -1;
            }
            (var1 as
                | {
                      method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1136: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      getHeightMap: (arg0: unknown) => unknown;
                  }[]
                | {
                      method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1136: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      getHeightMap: (arg0: unknown) => unknown;
                  }) = var1[var3.squareZ - var8];
            if (var1 === undefined) {
                return -1;
            } else {
                return (
                    var1 as typeof var1 & { getFineWaterDepth: (arg0: unknown, arg1: number, arg2: number) => number }
                ).getFineWaterDepth(arg0, var3.localFineX, var3.localFineZ);
            }
        };
        this.getHeightMap = (arg0: unknown, arg1: number, arg2: number) => {
            const var1 = Math.floor((arg1 * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
            if (var1 < var6 || var1 > var7) {
                return null;
            }
            const var2 = Math.floor((arg2 * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
            if (var2 < var8 || var2 > var9) {
                return null;
            }
            const var3 = var5![var1 - var6][var2 - var8];
            if (var3 === undefined) {
                return null;
            } else {
                return var3.getHeightMap(arg0);
            }
        };
        this.method_2030 = (arg0: unknown, arg1: Rect, arg2: number[], arg3: unknown) => {
            const var1 = arg1.getMaxPoint();
            const var2 = arg1.getMinPoint();
            vec3.set(var2, var14);
            if (!method_6588(var14, arg2, arg0, arg3)) {
                return false;
            }
            var15[0] = var2[0];
            var15[1] = var2[1];
            var15[2] = var1[2];
            if (!method_6588(var15, arg2, arg0, arg3)) {
                return false;
            }
            var13[0] = var1[0];
            var13[1] = var2[1];
            var13[2] = var2[2];
            if (!method_6588(var13, arg2, arg0, arg3)) {
                return false;
            }
            vec3.subtract(var13, var14, var13);
            vec3.subtract(var15, var14, var15);
            vec3.cross(var15, var13, var14);
            vec3.normalize(var13);
            vec3.normalize(var14);
            vec3.normalize(var15);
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
        this.method_1135 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => {
            const var1 = Math.floor((arg1 * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
            if (var1 < var6 || var1 > var7) {
                return;
            }
            const var2 = Math.floor((arg2 * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
            if (var2 < var8 || var2 > var9) {
                return;
            }
            const var3 = arg1 - var1 * MapConstants.TILES_PER_SQUARE;
            const var4 = arg1 + arg3 - var1 * MapConstants.TILES_PER_SQUARE;
            const var5_2 = arg2 - var2 * MapConstants.TILES_PER_SQUARE;
            const var6_2 = arg2 + arg4 - var2 * MapConstants.TILES_PER_SQUARE;
            const var7_2 = var5![var1 - var6][var2 - var8];
            if (var7_2 !== undefined) {
                var7_2.method_1135(arg0, var3, var5_2, arg3, arg4, arg5);
            }
            let var8_2 = false;
            if (var4 >= MapConstants.TILES_PER_SQUARE && var1 + 1 <= var7 && var5![var1 - var6 + 1][var2 - var8] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8].method_1135(
                    arg0,
                    0,
                    arg2 % MapConstants.TILES_PER_SQUARE,
                    var4 - MapConstants.TILES_PER_SQUARE,
                    arg4,
                    arg5
                );
                var8_2 = true;
            }
            let var9_2 = false;
            if (var6_2 >= MapConstants.TILES_PER_SQUARE && var2 + 1 <= var9 && var5![var1 - var6][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6][var2 - var8 + 1].method_1135(
                    arg0,
                    arg1 % MapConstants.TILES_PER_SQUARE,
                    0,
                    arg3,
                    var6_2 - MapConstants.TILES_PER_SQUARE,
                    arg5
                );
                var9_2 = true;
            }
            if (var8_2 && var9_2 && var5![var1 - var6 + 1][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8 + 1].method_1135(
                    arg0,
                    0,
                    0,
                    var4 - MapConstants.TILES_PER_SQUARE,
                    var6_2 - MapConstants.TILES_PER_SQUARE,
                    arg5
                );
            }
        };
        this.method_1136 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => {
            const var1 = Math.floor((arg1 * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
            if (var1 < var6 || var1 > var7) {
                return;
            }
            const var2 = Math.floor((arg2 * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
            if (var2 < var8 || var2 > var9) {
                return;
            }
            const var3 = arg1 - var1 * MapConstants.TILES_PER_SQUARE;
            const var4 = arg1 + arg3 - var1 * MapConstants.TILES_PER_SQUARE;
            const var5_2 = arg2 - var2 * MapConstants.TILES_PER_SQUARE;
            const var6_2 = arg2 + arg4 - var2 * MapConstants.TILES_PER_SQUARE;
            const var7_2 = var5![var1 - var6][var2 - var8];
            if (var7_2 !== undefined) {
                var7_2.method_1136(arg0, var3, var5_2, arg3, arg4, arg5);
            }
            let var8_2 = false;
            if (var4 >= MapConstants.TILES_PER_SQUARE && var1 + 1 <= var7 && var5![var1 - var6 + 1][var2 - var8] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8].method_1136(
                    arg0,
                    0,
                    arg2 % MapConstants.TILES_PER_SQUARE,
                    var4 - MapConstants.TILES_PER_SQUARE,
                    arg4,
                    arg5
                );
                var8_2 = true;
            }
            let var9_2 = false;
            if (var6_2 >= MapConstants.TILES_PER_SQUARE && var2 + 1 <= var9 && var5![var1 - var6][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6][var2 - var8 + 1].method_1136(
                    arg0,
                    arg1 % MapConstants.TILES_PER_SQUARE,
                    0,
                    arg3,
                    var6_2 - MapConstants.TILES_PER_SQUARE,
                    arg5
                );
                var9_2 = true;
            }
            if (var8_2 && var9_2 && var5![var1 - var6 + 1][var2 - var8 + 1] !== undefined) {
                var5![var1 - var6 + 1][var2 - var8 + 1].method_1136(
                    arg0,
                    0,
                    0,
                    var4 - MapConstants.TILES_PER_SQUARE,
                    var6_2 - MapConstants.TILES_PER_SQUARE,
                    arg5
                );
            }
        };
        const var11 = this.method_1380;
        var1 = this.method_1126;
        var2 = var2;
        const var12 = this.getHeightMap;
        var3 = {
            squareX: 0,
            squareZ: 0,
            localFineX: 0,
            localFineZ: 0
        };
        method_6587 = (arg0: number, arg1: number, arg2: number, arg3: number): boolean => {
            let var1:
                | {
                      method_1135: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1136: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      getHeightMap: (arg0: number) => unknown;
                  }[]
                | {
                      method_1135: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      method_1136: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown) => void;
                      getHeightMap: (arg0: number) => unknown;
                  };

            let var2 = false;
            if (arg0 > var7) {
                var2 = true;
                arg0--;
                arg2 = MapConstants.FINE_PER_SQUARE;
            } else if (arg0 < var6) {
                var2 = true;
                arg0++;
                arg2 = -1;
            }

            if (arg1 > var9) {
                var2 = true;
                arg1--;
                arg3 = MapConstants.FINE_PER_SQUARE;
            } else if (arg1 < var8) {
                var2 = true;
                arg1++;
                arg3 = -1;
            }

            if (!var2) {
                var1 = var5![arg0 - var6][arg1 - var8];
                if (var1 === undefined || (var1 as typeof var1 & { getTerrain: () => unknown }).getTerrain() === undefined || ((var1 as typeof var1 & { getTerrain: () => unknown }).getTerrain() !== null && (var1 as typeof var1 & { getTerrain: () => { method_1381: () => boolean } }).getTerrain().method_1381())) {
                    if (arg2 === 0) {
                        arg0--;
                        arg2 = MapConstants.FINE_PER_SQUARE;
                    } else if (arg2 === MapConstants.FINE_PER_SQUARE - 1) {
                        arg0++;
                        arg2 = -1;
                    }

                    if (arg3 === 0) {
                        arg1--;
                        arg3 = MapConstants.FINE_PER_SQUARE;
                    } else if (arg3 === MapConstants.FINE_PER_SQUARE - 1) {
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
        const method_6588 = (arg0: Float32Array, arg1: number[], arg2: unknown, arg3: unknown): boolean => {
            mat4.multiplyVec3(arg1, arg0);
            arg0[1] = var1(arg2, arg0[0], arg0[2], arg3);
            if (arg0[1] === -1) {
                return false;
            }
            return true;
        };
    }
}

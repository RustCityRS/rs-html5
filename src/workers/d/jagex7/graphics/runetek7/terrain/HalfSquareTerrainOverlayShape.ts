import { TerrainConstants } from './TerrainConstants';

// 831 obf: d.ecz.c
const field_8029 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_8029.length; var1++) {
    field_8029[var1] = new Array<{ tileNormal: Float32Array }>(3);
    for (let var2 = 0; var2 < field_8029[var1].length; var2++) {
        field_8029[var1][var2] = { tileNormal: new Float32Array(3) };
    }
    (field_8029[var1] as { tileNormal: Float32Array }[] & { field_7557: boolean }).field_7557 = false;
}
// 831 obf: d.ecz.e
const field_8030 = {
    // 831 obf: d.ecz._bzo
    tileNormal: new Float32Array(3)
};
// 831 obf: d.ecz.g
const field_8031 = {
    // 831 obf: d.ecz._bzo
    tileNormal: new Float32Array(3)
};
// 831 obf: d.ecz.d
const field_8032 = new Array<{ tileNormal: Float32Array }[] | undefined>(4);

// 831 obf: d.ecz.h
// 831 obf: d.ecz
export const HalfSquareTerrainOverlayShape = (arg0: {
    // 831 obf: d.id
    id: number;
}) => {
    const var1: { id?: number } = {};

    if (arg0.id === undefined) {
        throw new Error('2187 ');
    }
    const var2 = (var1.id = arg0.id);
    const method_8032 = (
        arg0: {
            // 831 obf: d._fgg
            rotation: unknown;
            // 831 obf: d._noj
            field_7561: number;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 831 obf: d._bqn
            materialRgba: number;
            // 831 obf: d._cnp
            blended: unknown;
            // 831 obf: d._bzo
            tileNormal: Float32Array;
        },
        arg5: {
            // 831 obf: d._bqn
            materialRgba: number;
            // 831 obf: d._cnp
            blended: unknown;
            // 831 obf: d._bzo
            tileNormal: Float32Array;
        },
        arg6: {
            // 831 obf: d._cbx
            interpolateCentreVertex: (
                arg0: {
                    // 831 obf: d._fgg
                    rotation: unknown;
                    // 831 obf: d._noj
                    field_7561: number;
                },
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: unknown,
                arg5: { tileNormal: Float32Array },
                arg6: unknown
            ) => void;

            // 831 obf: d._cbw
            getSharedVertex: (
                arg0: { tileNormal: Float32Array },
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: unknown,
                arg5: {
                    // 831 obf: d._bqn
                    materialRgba: number;
                    // 831 obf: d._cnp
                    blended: unknown;
                    // 831 obf: d._bzo
                    tileNormal: Float32Array;
                }
            ) => void;
        }
    ): void => {
        const var1 = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_1, arg0.rotation as number);
        const var2 = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_3, arg0.rotation as number);
        arg6.interpolateCentreVertex(arg0, arg1, arg2, var1[0], var1[1], field_8030, arg3);
        arg6.interpolateCentreVertex(arg0, arg1, arg2, var2[0], var2[1], field_8031, arg3);
        if (arg4 !== null && (arg4.materialRgba & 255) !== 0) {
            const var3 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_5, arg0.rotation as number);
            const var4 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_4, arg0.rotation as number);
            let var5: { tileNormal: Float32Array }[] = (field_8032[0] = field_8029[0]);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8030, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_8030, var5[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 831 obf: d._bqn
                              materialRgba: number;
                              // 831 obf: d._cnp
                              blended: unknown;
                              // 831 obf: d._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg4.blended ? field_8030 : arg4, var5[0]);
            arg6.getSharedVertex(var5[1], (arg1 as number) + var3[0], (arg2 as number) + var3[1], arg1, arg2, arg4);
            arg6.getSharedVertex(var5[2], (arg1 as number) + var4[0], (arg2 as number) + var4[1], arg1, arg2, arg4);
            var5 = field_8032[1] = field_8029[1];
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8030, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_8030, var5[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 831 obf: d._bqn
                              materialRgba: number;
                              // 831 obf: d._cnp
                              blended: unknown;
                              // 831 obf: d._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg4.blended ? field_8030 : arg4, var5[0]);
            arg6.getSharedVertex(var5[1], (arg1 as number) + var4[0], (arg2 as number) + var4[1], arg1, arg2, arg4);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8031, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_8031, var5[2]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 831 obf: d._bqn
                              materialRgba: number;
                              // 831 obf: d._cnp
                              blended: unknown;
                              // 831 obf: d._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg4.blended ? field_8031 : arg4, var5[2]);
        } else {
            field_8032[0] = field_8032[1] = undefined;
        }
        if (arg5 !== null && (arg5.materialRgba & 255) !== 0) {
            const var6 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_6, arg0.rotation as number);
            const var7 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_7, arg0.rotation as number);
            (field_8029[2] as { tileNormal: Float32Array }[] & { field_7557: boolean }).field_7557 = (
                field_8029[3] as { tileNormal: Float32Array }[] & { field_7557: boolean }
            ).field_7557 = arg0.field_7561 === TerrainConstants.field_7560;
            let var8: { tileNormal: Float32Array }[] = (field_8032[2] = field_8029[2]);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8030, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_8030, var8[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 831 obf: d._bqn
                              materialRgba: number;
                              // 831 obf: d._cnp
                              blended: unknown;
                              // 831 obf: d._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5.blended ? field_8030 : arg5, var8[0]);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8031, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_8031, var8[1]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 831 obf: d._bqn
                              materialRgba: number;
                              // 831 obf: d._cnp
                              blended: unknown;
                              // 831 obf: d._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5.blended ? field_8031 : arg5, var8[1]);
            arg6.getSharedVertex(var8[2], (arg1 as number) + var7[0], (arg2 as number) + var7[1], arg1, arg2, arg5);
            var8 = field_8032[3] = field_8029[3];
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8030, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_8030, var8[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 831 obf: d._bqn
                              materialRgba: number;
                              // 831 obf: d._cnp
                              blended: unknown;
                              // 831 obf: d._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5.blended ? field_8030 : arg5, var8[0]);
            arg6.getSharedVertex(var8[1], (arg1 as number) + var7[0], (arg2 as number) + var7[1], arg1, arg2, arg5);
            arg6.getSharedVertex(var8[2], (arg1 as number) + var6[0], (arg2 as number) + var6[1], arg1, arg2, arg5);
        } else {
            field_8032[2] = field_8032[3] = undefined;
        }
    };

    (
        var1 as typeof var1 & {
            getTriangles: (
                arg0: {
                    // 831 obf: d._nok
                    tileUnderlay: {
                        underwaterColour: unknown;
                        underwaterHeight: unknown;
                        materialRgba: number;
                        blended: unknown;
                        tileNormal: Float32Array;
                    };
                    // 831 obf: d._nol
                    tileOverlay: {
                        underwaterColour: unknown;
                        underwaterHeight: unknown;
                        materialRgba: number;
                        blended: unknown;
                        tileNormal: Float32Array;
                    };
                    // 831 obf: d._cnb
                    underwaterColour: unknown;
                    // 831 obf: d._cbz
                    underwaterHeight: unknown;
                    // 831 obf: d._fgg
                    rotation: unknown;
                    // 831 obf: d._noj
                    field_7561: number;
                },
                arg1: unknown,
                arg2: unknown,
                arg3: {
                    // 831 obf: d._cbx
                    interpolateCentreVertex: (
                        arg0: {
                            // 831 obf: d._fgg
                            rotation: unknown;
                            // 831 obf: d._noj
                            field_7561: number;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: { tileNormal: Float32Array },
                        arg6: unknown
                    ) => void;

                    // 831 obf: d._cbw
                    getSharedVertex: (
                        arg0: { tileNormal: Float32Array },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: {
                            // 831 obf: d._bqn
                            materialRgba: number;
                            // 831 obf: d._cnp
                            blended: unknown;
                            // 831 obf: d._bzo
                            tileNormal: Float32Array;
                        }
                    ) => void;
                }
            ) => ({ tileNormal: Float32Array }[] | undefined)[];
        }
    ).getTriangles = (arg0, arg1: unknown, arg2: unknown, arg3) => {
        const var1 = arg0.tileUnderlay;
        const var2 = arg0.tileOverlay;
        if (var1 !== null) {
            var1.underwaterColour = arg0.underwaterColour;
            var1.underwaterHeight = arg0.underwaterHeight;
        }
        if (var2 !== null) {
            var2.underwaterColour = arg0.underwaterColour;
            var2.underwaterHeight = arg0.underwaterHeight;
        }
        const var3_2 = (
            TerrainConstants.getDominantSource as ((
                arg0: boolean,
                arg1: {
                    priority: number;
                    materialRgba: number;
                    textureID: number;
                    textureScale: number;
                    textureSlot: number;
                    textureSize: number;
                    underwaterColour: number;
                    underwaterHeight: number;
                },
                arg2: typeof var1,
                arg3: typeof var2
            ) => { priority: unknown }) &
                typeof TerrainConstants.getDominantSource
        )(false, TerrainConstants.EMPTY_SOURCE, var1, var2);
        method_8032(arg0, arg1, arg2, var3_2, var1, var2, arg3);
        return field_8032;
    };
    const var4 = (var1 as typeof var1 & { addTile: unknown }).addTile;
    (
        var1 as typeof var1 & {
            getDominantSource: (
                arg0: {
                    // 831 obf: d._fgg
                    rotation: number;
                    // 831 obf: d._nok
                    tileUnderlay: unknown;
                    // 831 obf: d._nol
                    tileOverlay: unknown;
                },
                arg1: unknown,
                arg2?: unknown
            ) => unknown;
        }
    ).getDominantSource = (arg0, arg1: unknown, arg2?: unknown) => {
        const selector = arg1;
        if (selector === TerrainConstants.CORNER_4) {
            if (arg0.rotation === 0 || arg0.rotation === 3) {
                return arg0.tileUnderlay;
            } else {
                return arg0.tileOverlay;
            }
        } else if (selector === TerrainConstants.CORNER_7) {
            if (arg0.rotation === 2 || arg0.rotation === 3) {
                return arg0.tileUnderlay;
            } else {
                return arg0.tileOverlay;
            }
        } else if (selector === TerrainConstants.CORNER_5) {
            if (arg0.rotation === 0 || arg0.rotation === 1) {
                return arg0.tileUnderlay;
            } else {
                return arg0.tileOverlay;
            }
        } else if (selector === TerrainConstants.CORNER_6) {
            if (arg0.rotation === 1 || arg0.rotation === 2) {
                return arg0.tileUnderlay;
            } else {
                return arg0.tileOverlay;
            }
        } else {
            throw new Error('2188 ' + arg1);
        }
    };
    const var5 = (var1 as typeof var1 & { getDominantSource: unknown }).getDominantSource;
    return var1;
};

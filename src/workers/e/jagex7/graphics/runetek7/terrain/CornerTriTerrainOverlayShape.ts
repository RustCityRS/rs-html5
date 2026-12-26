import type { TerrainPatch } from './TerrainPatch';
import { TerrainConstants } from './TerrainConstants';

// 789 obf: e.dtq.d
const field_7849 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_7849.length; var1++) {
    field_7849[var1] = new Array<{ tileNormal: Float32Array }>(3);
    for (let var2 = 0; var2 < field_7849[var1].length; var2++) {
        field_7849[var1][var2] = { tileNormal: new Float32Array(3) };
    }
}
// 789 obf: e.dtq.b
const field_7850 = {
    // 789 obf: e.dtq._bzo
    tileNormal: new Float32Array(3)
};
// 789 obf: e.dtq.g
const field_7851 = {
    // 789 obf: e.dtq._bzo
    tileNormal: new Float32Array(3)
};
// 789 obf: e.dtq.e
const field_7852 = new Array<{ tileNormal: Float32Array }[] | undefined>(4);

// 789 obf: e.dtq.h
// 789 obf: e.dtq
export const CornerTriTerrainOverlayShape = (arg0: {
    // 789 obf: e.id
    id: number;
    // 789 obf: e._ets
    field_7326: boolean;
}) => {
    const var1: { id?: number } = {};

    let var2: boolean;
    if (arg0.id === undefined || arg0.field_7326 === undefined) {
        throw new Error('1731 ');
    }
    const var3 = (var1.id = arg0.id);
    var2 = arg0.field_7326;
    const method_7927 = (
        arg0: {
            // 789 obf: e._fck
            rotation: number;
            // 789 obf: e._noj
            field_7296: number;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: {
            // 789 obf: e._bpl
            materialRgba: number;
            // 789 obf: e._cnp
            blended: unknown;
            // 789 obf: e._bzo
            tileNormal: Float32Array;
        },
        arg5: {
            // 789 obf: e._bpl
            materialRgba: number;
            // 789 obf: e._cnp
            blended: unknown;
            // 789 obf: e._bzo
            tileNormal: Float32Array;
        },
        arg6: {
            // 789 obf: e._cbx
            interpolateCentreVertex: (
                arg0: { rotation: unknown; field_7296: number },
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: { tileNormal: Float32Array },
                arg6: unknown
            ) => void;

            // 789 obf: e._cbw
            getSharedVertex: (
                arg0: { tileNormal: Float32Array },
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: {
                    // 789 obf: e._bpl
                    materialRgba: number;
                    // 789 obf: e._cnp
                    blended: unknown;
                    // 789 obf: e._bzo
                    tileNormal: Float32Array;
                }
            ) => void;
        }
    ): void => {
        const var1 = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_0, arg0.rotation);
        const var2_2 = TerrainConstants.getEdgeCentreOffset(TerrainConstants.CORNER_3, arg0.rotation);
        arg6.interpolateCentreVertex(arg0, arg1, arg2, var1[0], var1[1], field_7850, arg3);
        arg6.interpolateCentreVertex(arg0, arg1, arg2, var2_2[0], var2_2[1], field_7851, arg3);
        if (arg4 !== null && (arg4.materialRgba & 255) !== 0) {
            const var3 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_4, arg0.rotation);
            (field_7849[0] as { tileNormal: Float32Array }[] & { field_7292: boolean }).field_7292 =
                arg0.field_7296 === TerrainConstants.field_7295 && !var2;
            const var4: { tileNormal: Float32Array }[] = (field_7852[0] = field_7849[0]);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7850, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_7850, var4[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 789 obf: e._bpl
                              materialRgba: number;
                              // 789 obf: e._cnp
                              blended: unknown;
                              // 789 obf: e._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg4.blended ? field_7850 : arg4, var4[0]);
            arg6.getSharedVertex(var4[1], arg1 + var3[0], arg2 + var3[1], arg1, arg2, arg4);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7851, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_7851, var4[2]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 789 obf: e._bpl
                              materialRgba: number;
                              // 789 obf: e._cnp
                              blended: unknown;
                              // 789 obf: e._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg4.blended ? field_7851 : arg4, var4[2]);
        } else {
            field_7852[0] = undefined;
        }
        if (arg5 !== null && (arg5.materialRgba & 255) !== 0) {
            const var5 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_5, arg0.rotation);
            const var6 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_6, arg0.rotation);
            const var7 = TerrainConstants.getCornerCoord(TerrainConstants.CORNER_7, arg0.rotation);
            const var8 = arg0.field_7296 === TerrainConstants.field_7295 && var2;
            (field_7849[1] as { tileNormal: Float32Array }[] & { field_7292: boolean }).field_7292 =
                (field_7849[2] as { tileNormal: Float32Array }[] & { field_7292: boolean }).field_7292 =
                (field_7849[3] as { tileNormal: Float32Array }[] & { field_7292: boolean }).field_7292 =
                    var8;
            let var9: { tileNormal: Float32Array }[] = (field_7852[1] = field_7849[1]);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7850, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_7850, var9[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 789 obf: e._bpl
                              materialRgba: number;
                              // 789 obf: e._cnp
                              blended: unknown;
                              // 789 obf: e._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5.blended ? field_7850 : arg5, var9[0]);
            arg6.getSharedVertex(var9[1], arg1 + var6[0], arg2 + var6[1], arg1, arg2, arg5);
            arg6.getSharedVertex(var9[2], arg1 + var5[0], arg2 + var5[1], arg1, arg2, arg5);
            var9 = field_7852[2] = field_7849[2];
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7850, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_7850, var9[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 789 obf: e._bpl
                              materialRgba: number;
                              // 789 obf: e._cnp
                              blended: unknown;
                              // 789 obf: e._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5.blended ? field_7850 : arg5, var9[0]);
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7851, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_7851, var9[1]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 789 obf: e._bpl
                              materialRgba: number;
                              // 789 obf: e._cnp
                              blended: unknown;
                              // 789 obf: e._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5.blended ? field_7851 : arg5, var9[1]);
            arg6.getSharedVertex(var9[2], arg1 + var6[0], arg2 + var6[1], arg1, arg2, arg5);
            var9 = field_7852[3] = field_7849[3];
            (
                TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7851, arg1: { tileNormal: Float32Array }) => void) &
                    typeof TerrainConstants.copyVertexLocationAndNormal
            )(field_7851, var9[0]);
            (
                TerrainConstants.copyVertexSource as ((
                    arg0:
                        | {
                              // 789 obf: e._bpl
                              materialRgba: number;
                              // 789 obf: e._cnp
                              blended: unknown;
                              // 789 obf: e._bzo
                              tileNormal: Float32Array;
                          }
                        | { tileNormal: Float32Array<ArrayBuffer> },
                    arg1: { tileNormal: Float32Array }
                ) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5.blended ? field_7851 : arg5, var9[0]);
            arg6.getSharedVertex(var9[1], arg1 + var7[0], arg2 + var7[1], arg1, arg2, arg5);
            arg6.getSharedVertex(var9[2], arg1 + var6[0], arg2 + var6[1], arg1, arg2, arg5);
        } else {
            field_7852[1] = field_7852[2] = field_7852[3] = undefined;
        }
    };

    (
        var1 as typeof var1 & {
            getTriangles: (
                arg0: {
                    // 789 obf: e._nok
                    tileUnderlay: unknown;
                    // 789 obf: e._nol
                    tileOverlay: unknown;
                    // 789 obf: e._cnb
                    underwaterColour: unknown;
                    // 789 obf: e._cbz
                    underwaterHeight: unknown;
                    // 789 obf: e._fck
                    rotation: unknown;
                    // 789 obf: e._noj
                    field_7296: number;
                },
                arg1: unknown,
                arg2: unknown,
                arg3: TerrainPatch
            ) => ({ tileNormal: Float32Array }[] | undefined)[];
        }
    ).getTriangles = (arg0, arg1: unknown, arg2: unknown, arg3) => {
        const var1 = var2 ? arg0.tileUnderlay : arg0.tileOverlay;
        const var2_2 = var2 ? arg0.tileOverlay : arg0.tileUnderlay;
        if (var1 !== null) {
            (var1 as typeof var1 & { underwaterColour: unknown }).underwaterColour = arg0.underwaterColour;
            (var1 as typeof var1 & { underwaterHeight: unknown }).underwaterHeight = arg0.underwaterHeight;
        }
        if (var2_2 !== null) {
            (var2_2 as typeof var2_2 & { underwaterColour: unknown }).underwaterColour = arg0.underwaterColour;
            (var2_2 as typeof var2_2 & { underwaterHeight: unknown }).underwaterHeight = arg0.underwaterHeight;
        }
        const var3 = (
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
                arg2: unknown,
                arg3: unknown
            ) => { priority: unknown }) &
                typeof TerrainConstants.getDominantSource
        )(false, TerrainConstants.EMPTY_SOURCE, arg0.tileUnderlay, arg0.tileOverlay);
        (
            method_7927 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof var3,
                arg4: {
                    // 789 obf: e._bpl
                    materialRgba: number;
                    // 789 obf: e._cnp
                    blended: unknown;
                    // 789 obf: e._bzo
                    tileNormal: Float32Array;
                },
                arg5: typeof var2_2,
                arg6: typeof arg3
            ) => void) &
                typeof method_7927
        )(
            arg0,
            arg1,
            arg2,
            var3,
            var1 as {
                // 789 obf: e._bpl
                materialRgba: number;
                // 789 obf: e._cnp
                blended: unknown;
                // 789 obf: e._bzo
                tileNormal: Float32Array;
            },
            var2_2,
            arg3
        );
        return field_7852;
    };
    const var5 = (var1 as typeof var1 & { addTile: unknown }).addTile;
    (
        var1 as typeof var1 & {
            getDominantSource: (
                arg0: {
                    // 789 obf: e._nok
                    tileUnderlay: unknown;
                    // 789 obf: e._nol
                    tileOverlay: unknown;
                    // 789 obf: e._fck
                    rotation: number;
                },
                arg1: unknown,
                arg2?: unknown
            ) => unknown;
        }
    ).getDominantSource = (arg0, arg1: unknown, arg2?: unknown) => {
        const var1 = var2 ? arg0.tileUnderlay : arg0.tileOverlay;
        const var2_2 = var2 ? arg0.tileOverlay : arg0.tileUnderlay;
        const selector = arg1;
        if (selector === TerrainConstants.CORNER_4) {
            if (arg0.rotation === 0) {
                return var1;
            } else {
                return var2_2;
            }
        } else if (selector === TerrainConstants.CORNER_7) {
            if (arg0.rotation === 3) {
                return var1;
            } else {
                return var2_2;
            }
        } else if (selector === TerrainConstants.CORNER_5) {
            if (arg0.rotation === 1) {
                return var1;
            } else {
                return var2_2;
            }
        } else if (selector === TerrainConstants.CORNER_6) {
            if (arg0.rotation === 2) {
                return var1;
            } else {
                return var2_2;
            }
        } else {
            throw new Error('1732 ' + arg1);
        }
    };
    const var6 = (var1 as typeof var1 & { getDominantSource: unknown }).getDominantSource;
    return var1;
};

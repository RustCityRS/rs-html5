import { TerrainConstants } from './TerrainConstants';

// 855 obf: f.dop
export interface BasicTerrainOverlayShape {
    // 855 obf: f.dop.id
    id: number;

    // 855 obf: f.dop._etv
    getTriangles: (
        arg0: {
            // 855 obf: f._nok
            tileUnderlay: unknown;
            // 855 obf: f._nol
            tileOverlay: unknown;
            // 855 obf: f._noj
            field_7486: number;
            // 855 obf: f._fci
            rotation: number;
            // 855 obf: f._cnb
            underwaterColour: unknown;
            // 855 obf: f._cbz
            underwaterHeight: unknown;
        },
        arg1: number,
        arg2: number,
        arg3: {
            interpolateCentreVertex: (
                arg0: {
                    // 855 obf: f._nok
                    tileUnderlay: unknown;
                    // 855 obf: f._nol
                    tileOverlay: unknown;
                    // 855 obf: f._noj
                    field_7486: number;
                    // 855 obf: f._fci
                    rotation: number;
                    // 855 obf: f._cnb
                    underwaterColour: unknown;
                    // 855 obf: f._cbz
                    underwaterHeight: unknown;
                },
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: { tileNormal: Float32Array },
                arg6: unknown
            ) => void;
            getSharedVertex: (
                arg0: { tileNormal: unknown },
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: { blended: unknown }
            ) => void;
        }
    ) => ({ tileNormal: Float32Array }[] | undefined)[];

    // 855 obf: f.dop._cnu
    getDominantSource: (
        arg0: {
            // 855 obf: f._fci
            rotation: number;
            // 855 obf: f._nok
            tileUnderlay: unknown;
            // 855 obf: f._nol
            tileOverlay: unknown;
        },
        arg1: unknown,
        arg2?: unknown
    ) => unknown;
}

// 855 obf: f.dop.h
const field_8038 = 0;
// 855 obf: f.dop.m
const field_8039 = 1;
// 855 obf: f.dop.c
const field_8040 = 2;
// 855 obf: f.dop.b
const field_8041 = 3;
// 855 obf: f.dop.g
const field_8042 = {
    // 855 obf: f.dop._bzo
    tileNormal: new Float32Array(3)
};
// 855 obf: f.dop.i
const field_8043 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_8043.length; var1++) {
    field_8043[var1] = new Array<{ tileNormal: Float32Array }>(3);
    for (let var2 = 0; var2 < field_8043[var1].length; var2++) {
        field_8043[var1][var2] = { tileNormal: new Float32Array(3) };
    }
}
// 855 obf: f.dop.l
const field_8044 = new Array<{ tileNormal: Float32Array }[] | undefined>(4);
// 855 obf: f.dop.d
const field_8045 = new Array<{
    field_7482: boolean;
    underwaterColour: unknown;
    underwaterHeight: unknown;
    materialRgba: number;
    blended: unknown;
}>(4);

// 855 obf: f.dop.a
// 855 obf: f.dop
export const BasicTerrainOverlayShape = (arg0: {
    // 855 obf: f.id
    id: number;
    // 855 obf: f._iah
    field_7514: boolean;
    // 855 obf: f._iai
    field_7515: boolean;
    // 855 obf: f._iak
    field_7516: boolean;
    // 855 obf: f._ial
    field_7517: boolean;
    // 855 obf: f._iaz
    xAxisCenter: number;
    // 855 obf: f._ian
    yAxisCenter?: number;
}) => {
    const var2 = new Array<boolean>(4);
    let var3 = 0;
    let var4 = 0;
    if (arg0.id === undefined) {
        throw new Error('2185 ');
    }
    const var5 = arg0.id;
    var2[field_8040] = arg0.field_7514;
    var2[field_8038] = arg0.field_7515;
    var2[field_8039] = arg0.field_7516;
    var2[field_8041] = arg0.field_7517;
    if (arg0.xAxisCenter !== undefined) {
        var3 = arg0.xAxisCenter;
    }
    if (arg0.yAxisCenter !== undefined) {
        var4 = arg0.yAxisCenter;
    }

    const var1: BasicTerrainOverlayShape = {
        id: var5,

        getTriangles(
            arg0,
            arg1: number,
            arg2: number,
            arg3: {
                interpolateCentreVertex: (
                    arg0: {
                        tileUnderlay: unknown;
                        tileOverlay: unknown;
                        field_7486: number;
                        rotation: number;
                        underwaterColour: unknown;
                        underwaterHeight: unknown;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: { tileNormal: Float32Array },
                    arg6: unknown
                ) => void;
                getSharedVertex: (
                    arg0: { tileNormal: Float32Array },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: { blended: unknown }
                ) => void;
            }
        ) {
            for (let var1: number = field_8038; var1 <= field_8041; var1++) {
                (field_8045[var1] as
                    | { field_7482: boolean; underwaterColour: unknown; underwaterHeight: unknown; materialRgba: number; blended: unknown }
                    | {
                          materialRgba: unknown;
                          textureID: unknown;
                          textureScale: unknown;
                          priority: unknown;
                          blended: unknown;
                          field_7482: unknown;
                      }) = (
                    TerrainConstants.createTriangle as ((
                        arg0: boolean,
                        arg1: {
                            materialRgba: unknown;
                            textureID: unknown;
                            textureScale: unknown;
                            priority: unknown;
                            blended: unknown;
                            field_7482: unknown;
                        },
                        arg2: unknown
                    ) => {
                        materialRgba: unknown;
                        textureID: unknown;
                        textureScale: unknown;
                        priority: unknown;
                        blended: unknown;
                        field_7482: unknown;
                    }) &
                        typeof TerrainConstants.createTriangle
                )(
                    var2[var1],
                    arg0.tileUnderlay as {
                        materialRgba: unknown;
                        textureID: unknown;
                        textureScale: unknown;
                        priority: unknown;
                        blended: unknown;
                        field_7482: unknown;
                    },
                    arg0.tileOverlay
                );
                if (field_8045[var1] === undefined) {
                    continue;
                }
                field_8045[var1].field_7482 = arg0.field_7486 === TerrainConstants.field_7485 && !var2[var1];
            }
            let var2_2 = var3;
            let var3_2 = var4;
            if (arg0.rotation === 1) {
                const var4_2: {
                    // 855 obf: f._cnq
                    field_7482: boolean;
                    // 855 obf: f._cnb
                    underwaterColour: unknown;
                    // 855 obf: f._cbz
                    underwaterHeight: unknown;
                    // 855 obf: f._bpn
                    materialRgba: number;
                    // 855 obf: f._cnp
                    blended: unknown;
                } = field_8045[field_8038];
                field_8045[field_8038] = field_8045[field_8039];
                field_8045[field_8039] = field_8045[field_8040];
                field_8045[field_8040] = field_8045[field_8041];
                field_8045[field_8041] = var4_2;
                const var5 = var3_2;
                var3_2 = -var2_2;
                var2_2 = var5;
            } else if (arg0.rotation === 2) {
                let var6: {
                    // 855 obf: f._cnq
                    field_7482: boolean;
                    // 855 obf: f._cnb
                    underwaterColour: unknown;
                    // 855 obf: f._cbz
                    underwaterHeight: unknown;
                    // 855 obf: f._bpn
                    materialRgba: number;
                    // 855 obf: f._cnp
                    blended: unknown;
                } = field_8045[field_8038];
                field_8045[field_8038] = field_8045[field_8040];
                field_8045[field_8040] = var6;
                var6 = field_8045[field_8041];
                field_8045[field_8041] = field_8045[field_8039];
                field_8045[field_8039] = var6;
                var3_2 = -var3_2;
                var2_2 = -var2_2;
            } else if (arg0.rotation === 3) {
                const var7: {
                    // 855 obf: f._cnq
                    field_7482: boolean;
                    // 855 obf: f._cnb
                    underwaterColour: unknown;
                    // 855 obf: f._cbz
                    underwaterHeight: unknown;
                    // 855 obf: f._bpn
                    materialRgba: number;
                    // 855 obf: f._cnp
                    blended: unknown;
                } = field_8045[field_8038];
                field_8045[field_8038] = field_8045[field_8041];
                field_8045[field_8041] = field_8045[field_8040];
                field_8045[field_8040] = field_8045[field_8039];
                field_8045[field_8039] = var7;
                const var8 = var3_2;
                var3_2 = var2_2;
                var2_2 = -var8;
            }

            for (let var9: number = field_8038; var9 <= field_8041; var9++) {
                if (field_8045[var9] === undefined) {
                    continue;
                }
                field_8045[var9].underwaterColour = arg0.underwaterColour;
                field_8045[var9].underwaterHeight = arg0.underwaterHeight;
            }
            const var10 = (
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
            arg3.interpolateCentreVertex(arg0, arg1, arg2, var2_2, var3_2, field_8042, var10);
            for (let var11: number = field_8038; var11 <= field_8041; var11++) {
                if (field_8045[var11] === undefined || (field_8045[var11].materialRgba & 255) === 0) {
                    field_8044[var11] = undefined;
                    continue;
                }
                const var12 = field_8045[var11];
                (field_8043[var11] as { tileNormal: Float32Array }[] & { field_7482: boolean }).field_7482 = field_8045[var11].field_7482;
                const var13 = (field_8044[var11] = field_8043[var11]);
                const var14 = var13[0];
                (
                    TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8042, arg1: typeof var14) => void) &
                        typeof TerrainConstants.copyVertexLocationAndNormal
                )(field_8042, var14);
                (
                    TerrainConstants.copyVertexSource as ((
                        arg0:
                            | { tileNormal: Float32Array<ArrayBuffer> }
                            | {
                                  field_7482: boolean;
                                  underwaterColour: unknown;
                                  underwaterHeight: unknown;
                                  materialRgba: number;
                                  blended: unknown;
                              },
                        arg1: typeof var14
                    ) => void) &
                        typeof TerrainConstants.copyVertexSource
                )(var12.blended ? field_8042 : var12, var14);
                if (var11 == field_8038) {
                    arg3.getSharedVertex(var13[1], arg1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2, arg1, arg2, var12);
                } else if (var11 == field_8039) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_8040) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_8041) {
                    arg3.getSharedVertex(var13[1], arg1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2, arg1, arg2, var12);
                }
            }
            return field_8044;
        },

        getDominantSource(arg0, arg1: unknown, arg2?: unknown) {
            let var1: unknown;
            let var2: unknown;
            const selector = arg1;
            if (selector === TerrainConstants.CORNER_4) {
                var1 = method_8094(arg0, field_8038);
                var2 = method_8094(arg0, field_8041);
            } else if (selector === TerrainConstants.CORNER_7) {
                var1 = method_8094(arg0, field_8038);
                var2 = method_8094(arg0, field_8039);
            } else if (selector === TerrainConstants.CORNER_5) {
                var1 = method_8094(arg0, field_8040);
                var2 = method_8094(arg0, field_8041);
            } else if (selector === TerrainConstants.CORNER_6) {
                var1 = method_8094(arg0, field_8040);
                var2 = method_8094(arg0, field_8039);
            } else {
                throw new Error('2186 ' + arg1);
            }
            return (
                TerrainConstants.getDominantSource as ((arg0: boolean, arg1: typeof var1, arg2: typeof var2) => { priority: unknown }) &
                    typeof TerrainConstants.getDominantSource
            )(false, var1, var2);
        }
    };

    const var6 = var1.getTriangles;
    const method_8093 = (arg0: number, arg1: number): boolean => var2[(arg0 + arg1) & 3];

    const method_8094 = (
        arg0: {
            // 855 obf: f._fci
            rotation: number;
            // 855 obf: f._nok
            tileUnderlay: unknown;
            // 855 obf: f._nol
            tileOverlay: unknown;
        },
        arg1: number
    ) => {
        if (method_8093(arg1, arg0.rotation)) {
            return arg0.tileUnderlay;
        } else {
            return arg0.tileOverlay;
        }
    };

    const var9 = var1.getDominantSource;
    return var1;
};

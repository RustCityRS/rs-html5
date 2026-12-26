import { TerrainConstants } from './TerrainConstants';

// 831 obf: d.dop
export interface BasicTerrainOverlayShape {
    // 831 obf: d.dop.id
    id: number;

    // 831 obf: d.dop._etv
    getTriangles: (
        arg0: {
            // 831 obf: d._nok
            tileUnderlay: unknown;
            // 831 obf: d._nol
            tileOverlay: unknown;
            // 831 obf: d._noj
            field_7561: number;
            // 831 obf: d._fgg
            rotation: number;
            // 831 obf: d._cnb
            underwaterColour: unknown;
            // 831 obf: d._cbz
            underwaterHeight: unknown;
        },
        arg1: number,
        arg2: number,
        arg3: {
            interpolateCentreVertex: (
                arg0: {
                    // 831 obf: d._nok
                    tileUnderlay: unknown;
                    // 831 obf: d._nol
                    tileOverlay: unknown;
                    // 831 obf: d._noj
                    field_7561: number;
                    // 831 obf: d._fgg
                    rotation: number;
                    // 831 obf: d._cnb
                    underwaterColour: unknown;
                    // 831 obf: d._cbz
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

    // 831 obf: d.dop._cnu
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

// 831 obf: d.dop.h
const field_8110 = 0;
// 831 obf: d.dop.m
const field_8111 = 1;
// 831 obf: d.dop.c
const field_8112 = 2;
// 831 obf: d.dop.b
const field_8113 = 3;
// 831 obf: d.dop.g
const field_8114 = {
    // 831 obf: d.dop._bzo
    tileNormal: new Float32Array(3)
};
// 831 obf: d.dop.i
const field_8115 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_8115.length; var1++) {
    field_8115[var1] = new Array<{ tileNormal: Float32Array }>(3);
    for (let var2 = 0; var2 < field_8115[var1].length; var2++) {
        field_8115[var1][var2] = { tileNormal: new Float32Array(3) };
    }
}
// 831 obf: d.dop.l
const field_8116 = new Array<{ tileNormal: Float32Array }[] | undefined>(4);
// 831 obf: d.dop.d
const field_8117 = new Array<{
    field_7557: boolean;
    underwaterColour: unknown;
    underwaterHeight: unknown;
    materialRgba: number;
    blended: unknown;
}>(4);

// 831 obf: d.dop.a
// 831 obf: d.dop
export const BasicTerrainOverlayShape = (arg0: {
    // 831 obf: d.id
    id: number;
    // 831 obf: d._iah
    field_7589: boolean;
    // 831 obf: d._iai
    field_7590: boolean;
    // 831 obf: d._iak
    field_7591: boolean;
    // 831 obf: d._ial
    field_7592: boolean;
    // 831 obf: d._iaz
    xAxisCenter: number;
    // 831 obf: d._ian
    yAxisCenter?: number;
}) => {
    const var2 = new Array<boolean>(4);
    let var3 = 0;
    let var4 = 0;
    if (arg0.id === undefined) {
        throw new Error('2185 ');
    }
    const var5 = arg0.id;
    var2[field_8112] = arg0.field_7589;
    var2[field_8110] = arg0.field_7590;
    var2[field_8111] = arg0.field_7591;
    var2[field_8113] = arg0.field_7592;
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
                        field_7561: number;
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
            for (let var1: number = field_8110; var1 <= field_8113; var1++) {
                (field_8117[var1] as
                    | { field_7557: boolean; underwaterColour: unknown; underwaterHeight: unknown; materialRgba: number; blended: unknown }
                    | {
                          materialRgba: unknown;
                          textureID: unknown;
                          textureScale: unknown;
                          priority: unknown;
                          blended: unknown;
                          field_7557: unknown;
                      }) = (
                    TerrainConstants.createTriangle as ((
                        arg0: boolean,
                        arg1: {
                            materialRgba: unknown;
                            textureID: unknown;
                            textureScale: unknown;
                            priority: unknown;
                            blended: unknown;
                            field_7557: unknown;
                        },
                        arg2: unknown
                    ) => {
                        materialRgba: unknown;
                        textureID: unknown;
                        textureScale: unknown;
                        priority: unknown;
                        blended: unknown;
                        field_7557: unknown;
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
                        field_7557: unknown;
                    },
                    arg0.tileOverlay
                );
                if (field_8117[var1] === undefined) {
                    continue;
                }
                field_8117[var1].field_7557 = arg0.field_7561 === TerrainConstants.field_7560 && !var2[var1];
            }
            let var2_2 = var3;
            let var3_2 = var4;
            if (arg0.rotation === 1) {
                const var4_2: {
                    // 831 obf: d._cnq
                    field_7557: boolean;
                    // 831 obf: d._cnb
                    underwaterColour: unknown;
                    // 831 obf: d._cbz
                    underwaterHeight: unknown;
                    // 831 obf: d._bqn
                    materialRgba: number;
                    // 831 obf: d._cnp
                    blended: unknown;
                } = field_8117[field_8110];
                field_8117[field_8110] = field_8117[field_8111];
                field_8117[field_8111] = field_8117[field_8112];
                field_8117[field_8112] = field_8117[field_8113];
                field_8117[field_8113] = var4_2;
                const var5 = var3_2;
                var3_2 = -var2_2;
                var2_2 = var5;
            } else if (arg0.rotation === 2) {
                let var6: {
                    // 831 obf: d._cnq
                    field_7557: boolean;
                    // 831 obf: d._cnb
                    underwaterColour: unknown;
                    // 831 obf: d._cbz
                    underwaterHeight: unknown;
                    // 831 obf: d._bqn
                    materialRgba: number;
                    // 831 obf: d._cnp
                    blended: unknown;
                } = field_8117[field_8110];
                field_8117[field_8110] = field_8117[field_8112];
                field_8117[field_8112] = var6;
                var6 = field_8117[field_8113];
                field_8117[field_8113] = field_8117[field_8111];
                field_8117[field_8111] = var6;
                var3_2 = -var3_2;
                var2_2 = -var2_2;
            } else if (arg0.rotation === 3) {
                const var7: {
                    // 831 obf: d._cnq
                    field_7557: boolean;
                    // 831 obf: d._cnb
                    underwaterColour: unknown;
                    // 831 obf: d._cbz
                    underwaterHeight: unknown;
                    // 831 obf: d._bqn
                    materialRgba: number;
                    // 831 obf: d._cnp
                    blended: unknown;
                } = field_8117[field_8110];
                field_8117[field_8110] = field_8117[field_8113];
                field_8117[field_8113] = field_8117[field_8112];
                field_8117[field_8112] = field_8117[field_8111];
                field_8117[field_8111] = var7;
                const var8 = var3_2;
                var3_2 = var2_2;
                var2_2 = -var8;
            }

            for (let var9: number = field_8110; var9 <= field_8113; var9++) {
                if (field_8117[var9] === undefined) {
                    continue;
                }
                field_8117[var9].underwaterColour = arg0.underwaterColour;
                field_8117[var9].underwaterHeight = arg0.underwaterHeight;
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
            arg3.interpolateCentreVertex(arg0, arg1, arg2, var2_2, var3_2, field_8114, var10);
            for (let var11: number = field_8110; var11 <= field_8113; var11++) {
                if (field_8117[var11] === undefined || (field_8117[var11].materialRgba & 255) === 0) {
                    field_8116[var11] = undefined;
                    continue;
                }
                const var12 = field_8117[var11];
                (field_8115[var11] as { tileNormal: Float32Array }[] & { field_7557: boolean }).field_7557 = field_8117[var11].field_7557;
                const var13 = (field_8116[var11] = field_8115[var11]);
                const var14 = var13[0];
                (
                    TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8114, arg1: typeof var14) => void) &
                        typeof TerrainConstants.copyVertexLocationAndNormal
                )(field_8114, var14);
                (
                    TerrainConstants.copyVertexSource as ((
                        arg0:
                            | { tileNormal: Float32Array<ArrayBuffer> }
                            | {
                                  field_7557: boolean;
                                  underwaterColour: unknown;
                                  underwaterHeight: unknown;
                                  materialRgba: number;
                                  blended: unknown;
                              },
                        arg1: typeof var14
                    ) => void) &
                        typeof TerrainConstants.copyVertexSource
                )(var12.blended ? field_8114 : var12, var14);
                if (var11 == field_8110) {
                    arg3.getSharedVertex(var13[1], arg1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2, arg1, arg2, var12);
                } else if (var11 == field_8111) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_8112) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_8113) {
                    arg3.getSharedVertex(var13[1], arg1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2, arg1, arg2, var12);
                }
            }
            return field_8116;
        },

        getDominantSource(arg0, arg1: unknown, arg2?: unknown) {
            let var1: unknown;
            let var2: unknown;
            const selector = arg1;
            if (selector === TerrainConstants.CORNER_4) {
                var1 = method_8079(arg0, field_8110);
                var2 = method_8079(arg0, field_8113);
            } else if (selector === TerrainConstants.CORNER_7) {
                var1 = method_8079(arg0, field_8110);
                var2 = method_8079(arg0, field_8111);
            } else if (selector === TerrainConstants.CORNER_5) {
                var1 = method_8079(arg0, field_8112);
                var2 = method_8079(arg0, field_8113);
            } else if (selector === TerrainConstants.CORNER_6) {
                var1 = method_8079(arg0, field_8112);
                var2 = method_8079(arg0, field_8111);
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
    const method_8078 = (arg0: number, arg1: number): boolean => var2[(arg0 + arg1) & 3];

    const method_8079 = (
        arg0: {
            // 831 obf: d._fgg
            rotation: number;
            // 831 obf: d._nok
            tileUnderlay: unknown;
            // 831 obf: d._nol
            tileOverlay: unknown;
        },
        arg1: number
    ) => {
        if (method_8078(arg1, arg0.rotation)) {
            return arg0.tileUnderlay;
        } else {
            return arg0.tileOverlay;
        }
    };

    const var9 = var1.getDominantSource;
    return var1;
};

import { TerrainConstants } from './TerrainConstants';

// 822 obf: e.dop
export interface BasicTerrainOverlayShape {
    // 822 obf: e.dop.id
    id: number;

    // 822 obf: e.dop._etv
    getTriangles: (
        arg0: {
            // 822 obf: e._nok
            tileUnderlay: unknown;
            // 822 obf: e._nol
            tileOverlay: unknown;
            // 822 obf: e._noj
            field_7515: number;
            // 822 obf: e._ffx
            rotation: number;
            // 822 obf: e._cnb
            underwaterColour: unknown;
            // 822 obf: e._cbz
            underwaterHeight: unknown;
        },
        arg1: number,
        arg2: number,
        arg3: {
            interpolateCentreVertex: (
                arg0: {
                    // 822 obf: e._nok
                    tileUnderlay: unknown;
                    // 822 obf: e._nol
                    tileOverlay: unknown;
                    // 822 obf: e._noj
                    field_7515: number;
                    // 822 obf: e._ffx
                    rotation: number;
                    // 822 obf: e._cnb
                    underwaterColour: unknown;
                    // 822 obf: e._cbz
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

    // 822 obf: e.dop._cnu
    getDominantSource: (
        arg0: {
            // 822 obf: e._ffx
            rotation: number;
            // 822 obf: e._nok
            tileUnderlay: unknown;
            // 822 obf: e._nol
            tileOverlay: unknown;
        },
        arg1: unknown,
        arg2?: unknown
    ) => unknown;
}

// 822 obf: e.dop.h
const field_8066 = 0;
// 822 obf: e.dop.m
const field_8067 = 1;
// 822 obf: e.dop.c
const field_8068 = 2;
// 822 obf: e.dop.b
const field_8069 = 3;
// 822 obf: e.dop.g
const field_8070 = {
    // 822 obf: e.dop._internal_bzo
    tileNormal: new Float32Array(3)
};
// 822 obf: e.dop.i
const field_8071 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_8071.length; var1++) {
    field_8071[var1] = new Array<{ tileNormal: Float32Array }>(3);
    for (let var2 = 0; var2 < field_8071[var1].length; var2++) {
        field_8071[var1][var2] = { tileNormal: new Float32Array(3) };
    }
}
// 822 obf: e.dop.l
const field_8072 = new Array<{ tileNormal: Float32Array }[] | undefined>(4);
// 822 obf: e.dop.d
const field_8073 = new Array<{
    field_7511: boolean;
    underwaterColour: unknown;
    underwaterHeight: unknown;
    materialRgba: number;
    blended: unknown;
}>(4);

// 822 obf: e.dop.a
// 822 obf: e.dop
export const BasicTerrainOverlayShape = (arg0: {
    // 822 obf: e.id
    id: number;
    // 822 obf: e._iah
    field_7542: boolean;
    // 822 obf: e._iai
    field_7543: boolean;
    // 822 obf: e._iak
    field_7544: boolean;
    // 822 obf: e._ial
    field_7545: boolean;
    // 822 obf: e._iaz
    xAxisCenter: number;
    // 822 obf: e._ian
    yAxisCenter?: number;
}) => {
    const var2 = new Array<boolean>(4);
    let var3 = 0;
    let var4 = 0;
    if (arg0.id === undefined) {
        throw new Error('2185 ');
    }
    const var5 = arg0.id;
    var2[field_8068] = arg0.field_7542;
    var2[field_8066] = arg0.field_7543;
    var2[field_8067] = arg0.field_7544;
    var2[field_8069] = arg0.field_7545;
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
                        field_7515: number;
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
            for (let var1: number = field_8066; var1 <= field_8069; var1++) {
                (field_8073[var1] as
                    | { field_7511: boolean; underwaterColour: unknown; underwaterHeight: unknown; materialRgba: number; blended: unknown }
                    | {
                          materialRgba: unknown;
                          textureID: unknown;
                          textureScale: unknown;
                          priority: unknown;
                          blended: unknown;
                          field_7511: unknown;
                      }) = (
                    TerrainConstants.createTriangle as ((
                        arg0: boolean,
                        arg1: {
                            materialRgba: unknown;
                            textureID: unknown;
                            textureScale: unknown;
                            priority: unknown;
                            blended: unknown;
                            field_7511: unknown;
                        },
                        arg2: unknown
                    ) => {
                        materialRgba: unknown;
                        textureID: unknown;
                        textureScale: unknown;
                        priority: unknown;
                        blended: unknown;
                        field_7511: unknown;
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
                        field_7511: unknown;
                    },
                    arg0.tileOverlay
                );
                if (field_8073[var1] === undefined) {
                    continue;
                }
                field_8073[var1].field_7511 = arg0.field_7515 === TerrainConstants.field_7514 && !var2[var1];
            }
            let var2_2 = var3;
            let var3_2 = var4;
            if (arg0.rotation === 1) {
                const var4_2: {
                    // 822 obf: e._cnq
                    field_7511: boolean;
                    // 822 obf: e._cnb
                    underwaterColour: unknown;
                    // 822 obf: e._cbz
                    underwaterHeight: unknown;
                    // 822 obf: e._bpl
                    materialRgba: number;
                    // 822 obf: e._cnp
                    blended: unknown;
                } = field_8073[field_8066];
                field_8073[field_8066] = field_8073[field_8067];
                field_8073[field_8067] = field_8073[field_8068];
                field_8073[field_8068] = field_8073[field_8069];
                field_8073[field_8069] = var4_2;
                const var5 = var3_2;
                var3_2 = -var2_2;
                var2_2 = var5;
            } else if (arg0.rotation === 2) {
                let var6: {
                    // 822 obf: e._cnq
                    field_7511: boolean;
                    // 822 obf: e._cnb
                    underwaterColour: unknown;
                    // 822 obf: e._cbz
                    underwaterHeight: unknown;
                    // 822 obf: e._bpl
                    materialRgba: number;
                    // 822 obf: e._cnp
                    blended: unknown;
                } = field_8073[field_8066];
                field_8073[field_8066] = field_8073[field_8068];
                field_8073[field_8068] = var6;
                var6 = field_8073[field_8069];
                field_8073[field_8069] = field_8073[field_8067];
                field_8073[field_8067] = var6;
                var3_2 = -var3_2;
                var2_2 = -var2_2;
            } else if (arg0.rotation === 3) {
                const var7: {
                    // 822 obf: e._cnq
                    field_7511: boolean;
                    // 822 obf: e._cnb
                    underwaterColour: unknown;
                    // 822 obf: e._cbz
                    underwaterHeight: unknown;
                    // 822 obf: e._bpl
                    materialRgba: number;
                    // 822 obf: e._cnp
                    blended: unknown;
                } = field_8073[field_8066];
                field_8073[field_8066] = field_8073[field_8069];
                field_8073[field_8069] = field_8073[field_8068];
                field_8073[field_8068] = field_8073[field_8067];
                field_8073[field_8067] = var7;
                const var8 = var3_2;
                var3_2 = var2_2;
                var2_2 = -var8;
            }

            for (let var9: number = field_8066; var9 <= field_8069; var9++) {
                if (field_8073[var9] === undefined) {
                    continue;
                }
                field_8073[var9].underwaterColour = arg0.underwaterColour;
                field_8073[var9].underwaterHeight = arg0.underwaterHeight;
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
            arg3.interpolateCentreVertex(arg0, arg1, arg2, var2_2, var3_2, field_8070, var10);
            for (let var11: number = field_8066; var11 <= field_8069; var11++) {
                if (field_8073[var11] === undefined || (field_8073[var11].materialRgba & 255) === 0) {
                    field_8072[var11] = undefined;
                    continue;
                }
                const var12 = field_8073[var11];
                (field_8071[var11] as { tileNormal: Float32Array }[] & { field_7511: boolean }).field_7511 = field_8073[var11].field_7511;
                const var13 = (field_8072[var11] = field_8071[var11]);
                const var14 = var13[0];
                (
                    TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_8070, arg1: typeof var14) => void) &
                        typeof TerrainConstants.copyVertexLocationAndNormal
                )(field_8070, var14);
                (
                    TerrainConstants.copyVertexSource as ((
                        arg0:
                            | { tileNormal: Float32Array<ArrayBuffer> }
                            | {
                                  field_7511: boolean;
                                  underwaterColour: unknown;
                                  underwaterHeight: unknown;
                                  materialRgba: number;
                                  blended: unknown;
                              },
                        arg1: typeof var14
                    ) => void) &
                        typeof TerrainConstants.copyVertexSource
                )(var12.blended ? field_8070 : var12, var14);
                if (var11 == field_8066) {
                    arg3.getSharedVertex(var13[1], arg1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2, arg1, arg2, var12);
                } else if (var11 == field_8067) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_8068) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_8069) {
                    arg3.getSharedVertex(var13[1], arg1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2, arg1, arg2, var12);
                }
            }
            return field_8072;
        },

        getDominantSource(arg0, arg1: unknown, arg2?: unknown) {
            let var1: unknown;
            let var2: unknown;
            const selector = arg1;
            if (selector === TerrainConstants.CORNER_4) {
                var1 = method_8103(arg0, field_8066);
                var2 = method_8103(arg0, field_8069);
            } else if (selector === TerrainConstants.CORNER_7) {
                var1 = method_8103(arg0, field_8066);
                var2 = method_8103(arg0, field_8067);
            } else if (selector === TerrainConstants.CORNER_5) {
                var1 = method_8103(arg0, field_8068);
                var2 = method_8103(arg0, field_8069);
            } else if (selector === TerrainConstants.CORNER_6) {
                var1 = method_8103(arg0, field_8068);
                var2 = method_8103(arg0, field_8067);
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
    const method_8102 = (arg0: number, arg1: number): boolean => var2[(arg0 + arg1) & 3];

    const method_8103 = (
        arg0: {
            // 822 obf: e._ffx
            rotation: number;
            // 822 obf: e._nok
            tileUnderlay: unknown;
            // 822 obf: e._nol
            tileOverlay: unknown;
        },
        arg1: number
    ) => {
        if (method_8102(arg1, arg0.rotation)) {
            return arg0.tileUnderlay;
        } else {
            return arg0.tileOverlay;
        }
    };

    const var9 = var1.getDominantSource;
    return var1;
};

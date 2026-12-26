import { TerrainConstants } from './TerrainConstants';

// 783 obf: e.dop
export interface BasicTerrainOverlayShape {
    // 783 obf: e.dop.id
    id: number;

    // 783 obf: e.dop._etv
    getTriangles: (
        arg0: {
            // 783 obf: e._nok
            tileUnderlay: unknown;
            // 783 obf: e._nol
            tileOverlay: unknown;
            // 783 obf: e._noj
            field_7181: number;
            // 783 obf: e._fah
            rotation: number;
            // 783 obf: e._cnb
            underwaterColour: unknown;
            // 783 obf: e._cbz
            underwaterHeight: unknown;
        },
        arg1: number,
        arg2: number,
        arg3: {
            interpolateCentreVertex: (
                arg0: {
                    // 783 obf: e._nok
                    tileUnderlay: unknown;
                    // 783 obf: e._nol
                    tileOverlay: unknown;
                    // 783 obf: e._noj
                    field_7181: number;
                    // 783 obf: e._fah
                    rotation: number;
                    // 783 obf: e._cnb
                    underwaterColour: unknown;
                    // 783 obf: e._cbz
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

    // 783 obf: e.dop._cnu
    getDominantSource: (
        arg0: {
            // 783 obf: e._fah
            rotation: number;
            // 783 obf: e._nok
            tileUnderlay: unknown;
            // 783 obf: e._nol
            tileOverlay: unknown;
        },
        arg1: unknown,
        arg2?: unknown
    ) => unknown;
}

// 783 obf: e.dop.h
const field_7730 = 0;
// 783 obf: e.dop.m
const field_7731 = 1;
// 783 obf: e.dop.c
const field_7732 = 2;
// 783 obf: e.dop.b
const field_7733 = 3;
// 783 obf: e.dop.g
const field_7734 = {
    // 783 obf: e.dop._bzo
    tileNormal: new Float32Array(3)
};
// 783 obf: e.dop.i
const field_7735 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_7735.length; var1++) {
    field_7735[var1] = new Array<{ tileNormal: Float32Array }>(3);
    for (let var2 = 0; var2 < field_7735[var1].length; var2++) {
        field_7735[var1][var2] = { tileNormal: new Float32Array(3) };
    }
}
// 783 obf: e.dop.l
const field_7736 = new Array<{ tileNormal: Float32Array }[] | undefined>(4);
// 783 obf: e.dop.d
const field_7737 = new Array<{
    field_7177: boolean;
    underwaterColour: unknown;
    underwaterHeight: unknown;
    materialRgba: number;
    blended: unknown;
}>(4);

// 783 obf: e.dop.a
// 783 obf: e.dop
export const BasicTerrainOverlayShape = (arg0: {
    // 783 obf: e.id
    id: number;
    // 783 obf: e._iah
    field_7209: boolean;
    // 783 obf: e._iai
    field_7210: boolean;
    // 783 obf: e._iak
    field_7211: boolean;
    // 783 obf: e._ial
    field_7212: boolean;
    // 783 obf: e._iaz
    xAxisCenter: number;
    // 783 obf: e._ian
    yAxisCenter?: number;
}) => {
    const var2 = new Array<boolean>(4);
    let var3 = 0;
    let var4 = 0;
    if (arg0.id === undefined) {
        throw new Error('2185 ');
    }
    const var5 = arg0.id;
    var2[field_7732] = arg0.field_7209;
    var2[field_7730] = arg0.field_7210;
    var2[field_7731] = arg0.field_7211;
    var2[field_7733] = arg0.field_7212;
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
                        field_7181: number;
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
            for (let var1: number = field_7730; var1 <= field_7733; var1++) {
                (field_7737[var1] as
                    | { field_7177: boolean; underwaterColour: unknown; underwaterHeight: unknown; materialRgba: number; blended: unknown }
                    | {
                          materialRgba: unknown;
                          textureID: unknown;
                          textureScale: unknown;
                          priority: unknown;
                          blended: unknown;
                          field_7177: unknown;
                      }) = (
                    TerrainConstants.createTriangle as ((
                        arg0: boolean,
                        arg1: {
                            materialRgba: unknown;
                            textureID: unknown;
                            textureScale: unknown;
                            priority: unknown;
                            blended: unknown;
                            field_7177: unknown;
                        },
                        arg2: unknown
                    ) => {
                        materialRgba: unknown;
                        textureID: unknown;
                        textureScale: unknown;
                        priority: unknown;
                        blended: unknown;
                        field_7177: unknown;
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
                        field_7177: unknown;
                    },
                    arg0.tileOverlay
                );
                if (field_7737[var1] === undefined) {
                    continue;
                }
                field_7737[var1].field_7177 = arg0.field_7181 === TerrainConstants.field_7180 && !var2[var1];
            }
            let var2_2 = var3;
            let var3_2 = var4;
            if (arg0.rotation === 1) {
                const var4_2: {
                    // 783 obf: e._cnq
                    field_7177: boolean;
                    // 783 obf: e._cnb
                    underwaterColour: unknown;
                    // 783 obf: e._cbz
                    underwaterHeight: unknown;
                    // 783 obf: e._bpf
                    materialRgba: number;
                    // 783 obf: e._cnp
                    blended: unknown;
                } = field_7737[field_7730];
                field_7737[field_7730] = field_7737[field_7731];
                field_7737[field_7731] = field_7737[field_7732];
                field_7737[field_7732] = field_7737[field_7733];
                field_7737[field_7733] = var4_2;
                const var5 = var3_2;
                var3_2 = -var2_2;
                var2_2 = var5;
            } else if (arg0.rotation === 2) {
                let var6: {
                    // 783 obf: e._cnq
                    field_7177: boolean;
                    // 783 obf: e._cnb
                    underwaterColour: unknown;
                    // 783 obf: e._cbz
                    underwaterHeight: unknown;
                    // 783 obf: e._bpf
                    materialRgba: number;
                    // 783 obf: e._cnp
                    blended: unknown;
                } = field_7737[field_7730];
                field_7737[field_7730] = field_7737[field_7732];
                field_7737[field_7732] = var6;
                var6 = field_7737[field_7733];
                field_7737[field_7733] = field_7737[field_7731];
                field_7737[field_7731] = var6;
                var3_2 = -var3_2;
                var2_2 = -var2_2;
            } else if (arg0.rotation === 3) {
                const var7: {
                    // 783 obf: e._cnq
                    field_7177: boolean;
                    // 783 obf: e._cnb
                    underwaterColour: unknown;
                    // 783 obf: e._cbz
                    underwaterHeight: unknown;
                    // 783 obf: e._bpf
                    materialRgba: number;
                    // 783 obf: e._cnp
                    blended: unknown;
                } = field_7737[field_7730];
                field_7737[field_7730] = field_7737[field_7733];
                field_7737[field_7733] = field_7737[field_7732];
                field_7737[field_7732] = field_7737[field_7731];
                field_7737[field_7731] = var7;
                const var8 = var3_2;
                var3_2 = var2_2;
                var2_2 = -var8;
            }

            for (let var9: number = field_7730; var9 <= field_7733; var9++) {
                if (field_7737[var9] === undefined) {
                    continue;
                }
                field_7737[var9].underwaterColour = arg0.underwaterColour;
                field_7737[var9].underwaterHeight = arg0.underwaterHeight;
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
            arg3.interpolateCentreVertex(arg0, arg1, arg2, var2_2, var3_2, field_7734, var10);
            for (let var11: number = field_7730; var11 <= field_7733; var11++) {
                if (field_7737[var11] === undefined || (field_7737[var11].materialRgba & 255) === 0) {
                    field_7736[var11] = undefined;
                    continue;
                }
                const var12 = field_7737[var11];
                (field_7735[var11] as { tileNormal: Float32Array }[] & { field_7177: boolean }).field_7177 = field_7737[var11].field_7177;
                const var13 = (field_7736[var11] = field_7735[var11]);
                const var14 = var13[0];
                (
                    TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7734, arg1: typeof var14) => void) &
                        typeof TerrainConstants.copyVertexLocationAndNormal
                )(field_7734, var14);
                (
                    TerrainConstants.copyVertexSource as ((
                        arg0:
                            | { tileNormal: Float32Array<ArrayBuffer> }
                            | {
                                  field_7177: boolean;
                                  underwaterColour: unknown;
                                  underwaterHeight: unknown;
                                  materialRgba: number;
                                  blended: unknown;
                              },
                        arg1: typeof var14
                    ) => void) &
                        typeof TerrainConstants.copyVertexSource
                )(var12.blended ? field_7734 : var12, var14);
                if (var11 == field_7730) {
                    arg3.getSharedVertex(var13[1], arg1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2, arg1, arg2, var12);
                } else if (var11 == field_7731) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_7732) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_7733) {
                    arg3.getSharedVertex(var13[1], arg1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2, arg1, arg2, var12);
                }
            }
            return field_7736;
        },

        getDominantSource(arg0, arg1: unknown, arg2?: unknown) {
            let var1: unknown;
            let var2: unknown;
            const selector = arg1;
            if (selector === TerrainConstants.CORNER_4) {
                var1 = method_7826(arg0, field_7730);
                var2 = method_7826(arg0, field_7733);
            } else if (selector === TerrainConstants.CORNER_7) {
                var1 = method_7826(arg0, field_7730);
                var2 = method_7826(arg0, field_7731);
            } else if (selector === TerrainConstants.CORNER_5) {
                var1 = method_7826(arg0, field_7732);
                var2 = method_7826(arg0, field_7733);
            } else if (selector === TerrainConstants.CORNER_6) {
                var1 = method_7826(arg0, field_7732);
                var2 = method_7826(arg0, field_7731);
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
    const method_7825 = (arg0: number, arg1: number): boolean => var2[(arg0 + arg1) & 3];

    const method_7826 = (
        arg0: {
            // 783 obf: e._fah
            rotation: number;
            // 783 obf: e._nok
            tileUnderlay: unknown;
            // 783 obf: e._nol
            tileOverlay: unknown;
        },
        arg1: number
    ) => {
        if (method_7825(arg1, arg0.rotation)) {
            return arg0.tileUnderlay;
        } else {
            return arg0.tileOverlay;
        }
    };

    const var9 = var1.getDominantSource;
    return var1;
};

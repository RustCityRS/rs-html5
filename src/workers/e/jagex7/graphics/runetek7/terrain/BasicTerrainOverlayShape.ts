import { TerrainConstants } from './TerrainConstants';

// 789 obf: e.dop
export interface BasicTerrainOverlayShape {
    // 789 obf: e.dop.id
    id: number;

    // 789 obf: e.dop._etv
    getTriangles: (
        arg0: {
            // 789 obf: e._nok
            tileUnderlay: unknown;
            // 789 obf: e._nol
            tileOverlay: unknown;
            // 789 obf: e._noj
            field_7296: number;
            // 789 obf: e._fck
            rotation: number;
            // 789 obf: e._cnb
            underwaterColour: unknown;
            // 789 obf: e._cbz
            underwaterHeight: unknown;
        },
        arg1: number,
        arg2: number,
        arg3: {
            interpolateCentreVertex: (
                arg0: {
                    // 789 obf: e._nok
                    tileUnderlay: unknown;
                    // 789 obf: e._nol
                    tileOverlay: unknown;
                    // 789 obf: e._noj
                    field_7296: number;
                    // 789 obf: e._fck
                    rotation: number;
                    // 789 obf: e._cnb
                    underwaterColour: unknown;
                    // 789 obf: e._cbz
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

    // 789 obf: e.dop._cnu
    getDominantSource: (
        arg0: {
            // 789 obf: e._fck
            rotation: number;
            // 789 obf: e._nok
            tileUnderlay: unknown;
            // 789 obf: e._nol
            tileOverlay: unknown;
        },
        arg1: unknown,
        arg2?: unknown
    ) => unknown;
}

// 789 obf: e.dop.h
const field_7839 = 0;
// 789 obf: e.dop.m
const field_7840 = 1;
// 789 obf: e.dop.c
const field_7841 = 2;
// 789 obf: e.dop.b
const field_7842 = 3;
// 789 obf: e.dop.g
const field_7843 = {
    // 789 obf: e.dop._bzo
    tileNormal: new Float32Array(3)
};
// 789 obf: e.dop.i
const field_7844 = new Array<{ tileNormal: Float32Array }[]>(4);
for (let var1 = 0; var1 < field_7844.length; var1++) {
    field_7844[var1] = new Array<{ tileNormal: Float32Array }>(3);
    for (let var2 = 0; var2 < field_7844[var1].length; var2++) {
        field_7844[var1][var2] = { tileNormal: new Float32Array(3) };
    }
}
// 789 obf: e.dop.l
const field_7845 = new Array<{ tileNormal: Float32Array }[] | undefined>(4);
// 789 obf: e.dop.d
const field_7846 = new Array<{
    field_7292: boolean;
    underwaterColour: unknown;
    underwaterHeight: unknown;
    materialRgba: number;
    blended: unknown;
}>(4);

// 789 obf: e.dop.a
// 789 obf: e.dop
export const BasicTerrainOverlayShape = (arg0: {
    // 789 obf: e.id
    id: number;
    // 789 obf: e._iah
    field_7322: boolean;
    // 789 obf: e._iai
    field_7323: boolean;
    // 789 obf: e._iak
    field_7324: boolean;
    // 789 obf: e._ial
    field_7325: boolean;
    // 789 obf: e._iaz
    xAxisCenter: number;
    // 789 obf: e._ian
    yAxisCenter?: number;
}) => {
    const var2 = new Array<boolean>(4);
    let var3 = 0;
    let var4 = 0;
    if (arg0.id === undefined) {
        throw new Error('2185 ');
    }
    const var5 = arg0.id;
    var2[field_7841] = arg0.field_7322;
    var2[field_7839] = arg0.field_7323;
    var2[field_7840] = arg0.field_7324;
    var2[field_7842] = arg0.field_7325;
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
                        field_7296: number;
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
            for (let var1: number = field_7839; var1 <= field_7842; var1++) {
                (field_7846[var1] as
                    | { field_7292: boolean; underwaterColour: unknown; underwaterHeight: unknown; materialRgba: number; blended: unknown }
                    | {
                          materialRgba: unknown;
                          textureID: unknown;
                          textureScale: unknown;
                          priority: unknown;
                          blended: unknown;
                          field_7292: unknown;
                      }) = (
                    TerrainConstants.createTriangle as ((
                        arg0: boolean,
                        arg1: {
                            materialRgba: unknown;
                            textureID: unknown;
                            textureScale: unknown;
                            priority: unknown;
                            blended: unknown;
                            field_7292: unknown;
                        },
                        arg2: unknown
                    ) => {
                        materialRgba: unknown;
                        textureID: unknown;
                        textureScale: unknown;
                        priority: unknown;
                        blended: unknown;
                        field_7292: unknown;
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
                        field_7292: unknown;
                    },
                    arg0.tileOverlay
                );
                if (field_7846[var1] === undefined) {
                    continue;
                }
                field_7846[var1].field_7292 = arg0.field_7296 === TerrainConstants.field_7295 && !var2[var1];
            }
            let var2_2 = var3;
            let var3_2 = var4;
            if (arg0.rotation === 1) {
                const var4_2: {
                    // 789 obf: e._cnq
                    field_7292: boolean;
                    // 789 obf: e._cnb
                    underwaterColour: unknown;
                    // 789 obf: e._cbz
                    underwaterHeight: unknown;
                    // 789 obf: e._bpl
                    materialRgba: number;
                    // 789 obf: e._cnp
                    blended: unknown;
                } = field_7846[field_7839];
                field_7846[field_7839] = field_7846[field_7840];
                field_7846[field_7840] = field_7846[field_7841];
                field_7846[field_7841] = field_7846[field_7842];
                field_7846[field_7842] = var4_2;
                const var5 = var3_2;
                var3_2 = -var2_2;
                var2_2 = var5;
            } else if (arg0.rotation === 2) {
                let var6: {
                    // 789 obf: e._cnq
                    field_7292: boolean;
                    // 789 obf: e._cnb
                    underwaterColour: unknown;
                    // 789 obf: e._cbz
                    underwaterHeight: unknown;
                    // 789 obf: e._bpl
                    materialRgba: number;
                    // 789 obf: e._cnp
                    blended: unknown;
                } = field_7846[field_7839];
                field_7846[field_7839] = field_7846[field_7841];
                field_7846[field_7841] = var6;
                var6 = field_7846[field_7842];
                field_7846[field_7842] = field_7846[field_7840];
                field_7846[field_7840] = var6;
                var3_2 = -var3_2;
                var2_2 = -var2_2;
            } else if (arg0.rotation === 3) {
                const var7: {
                    // 789 obf: e._cnq
                    field_7292: boolean;
                    // 789 obf: e._cnb
                    underwaterColour: unknown;
                    // 789 obf: e._cbz
                    underwaterHeight: unknown;
                    // 789 obf: e._bpl
                    materialRgba: number;
                    // 789 obf: e._cnp
                    blended: unknown;
                } = field_7846[field_7839];
                field_7846[field_7839] = field_7846[field_7842];
                field_7846[field_7842] = field_7846[field_7841];
                field_7846[field_7841] = field_7846[field_7840];
                field_7846[field_7840] = var7;
                const var8 = var3_2;
                var3_2 = var2_2;
                var2_2 = -var8;
            }

            for (let var9: number = field_7839; var9 <= field_7842; var9++) {
                if (field_7846[var9] === undefined) {
                    continue;
                }
                field_7846[var9].underwaterColour = arg0.underwaterColour;
                field_7846[var9].underwaterHeight = arg0.underwaterHeight;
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
            arg3.interpolateCentreVertex(arg0, arg1, arg2, var2_2, var3_2, field_7843, var10);
            for (let var11: number = field_7839; var11 <= field_7842; var11++) {
                if (field_7846[var11] === undefined || (field_7846[var11].materialRgba & 255) === 0) {
                    field_7845[var11] = undefined;
                    continue;
                }
                const var12 = field_7846[var11];
                (field_7844[var11] as { tileNormal: Float32Array }[] & { field_7292: boolean }).field_7292 = field_7846[var11].field_7292;
                const var13 = (field_7845[var11] = field_7844[var11]);
                const var14 = var13[0];
                (
                    TerrainConstants.copyVertexLocationAndNormal as ((arg0: typeof field_7843, arg1: typeof var14) => void) &
                        typeof TerrainConstants.copyVertexLocationAndNormal
                )(field_7843, var14);
                (
                    TerrainConstants.copyVertexSource as ((
                        arg0:
                            | { tileNormal: Float32Array<ArrayBuffer> }
                            | {
                                  field_7292: boolean;
                                  underwaterColour: unknown;
                                  underwaterHeight: unknown;
                                  materialRgba: number;
                                  blended: unknown;
                              },
                        arg1: typeof var14
                    ) => void) &
                        typeof TerrainConstants.copyVertexSource
                )(var12.blended ? field_7843 : var12, var14);
                if (var11 == field_7839) {
                    arg3.getSharedVertex(var13[1], arg1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2, arg1, arg2, var12);
                } else if (var11 == field_7840) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_7841) {
                    arg3.getSharedVertex(var13[1], arg1 + 1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2 + 1, arg1, arg2, var12);
                } else if (var11 == field_7842) {
                    arg3.getSharedVertex(var13[1], arg1, arg2 + 1, arg1, arg2, var12);
                    arg3.getSharedVertex(var13[2], arg1, arg2, arg1, arg2, var12);
                }
            }
            return field_7845;
        },

        getDominantSource(arg0, arg1: unknown, arg2?: unknown) {
            let var1: unknown;
            let var2: unknown;
            const selector = arg1;
            if (selector === TerrainConstants.CORNER_4) {
                var1 = method_7926(arg0, field_7839);
                var2 = method_7926(arg0, field_7842);
            } else if (selector === TerrainConstants.CORNER_7) {
                var1 = method_7926(arg0, field_7839);
                var2 = method_7926(arg0, field_7840);
            } else if (selector === TerrainConstants.CORNER_5) {
                var1 = method_7926(arg0, field_7841);
                var2 = method_7926(arg0, field_7842);
            } else if (selector === TerrainConstants.CORNER_6) {
                var1 = method_7926(arg0, field_7841);
                var2 = method_7926(arg0, field_7840);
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
    const method_7925 = (arg0: number, arg1: number): boolean => var2[(arg0 + arg1) & 3];

    const method_7926 = (
        arg0: {
            // 789 obf: e._fck
            rotation: number;
            // 789 obf: e._nok
            tileUnderlay: unknown;
            // 789 obf: e._nol
            tileOverlay: unknown;
        },
        arg1: number
    ) => {
        if (method_7925(arg1, arg0.rotation)) {
            return arg0.tileUnderlay;
        } else {
            return arg0.tileOverlay;
        }
    };

    const var9 = var1.getDominantSource;
    return var1;
};

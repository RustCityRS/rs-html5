import type { run } from '../../../../../../statement201';
import type { Material } from '../../../../../graphics/runetek7/materials/Material';
import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { MaterialManager } from '../../../../../graphics/runetek7/materials/MaterialManager';
import { TerrainConstants } from '../../../../../graphics/runetek7/terrain/TerrainConstants';
import { TerrainOverlayShape } from '../../../../../graphics/runetek7/terrain/TerrainOverlayShape';
import { TerrainPatch } from '../../../../../graphics/runetek7/terrain/TerrainPatch';
import { ColourUtils } from '../../../../../math/colour/ColourUtils';
import { Js5ConfigGroup } from '../../../config/Js5ConfigGroup';
import { LODLevel } from '../../../lod/LODLevel';
import { LinkMapConstants } from '../../../scene/LinkMapConstants';
import { RegionRotate } from '../../../scene/regions/RegionRotate';

// 855 obf: f.diq
export interface BuildTerrainWorker {
    // 855 obf: f.diq.name
    name: string;

    // 855 obf: f.diq._cwq
    receiveConfigList: (arg0: typeof run, arg1: number, arg2: { myID: number }[]) => void;

    // 855 obf: f.diq._cws
    method_5826: (arg0: unknown, arg1: number) => void;

    // 855 obf: f.diq._qf
    service: (
        arg0: {
            requestConfigList: (arg0: number, arg1: { myID: unknown }[], arg2: unknown, arg3: number) => void;
            method_5827: (arg0: { length: number }, arg1: unknown, arg2: number) => void;
        },
        arg1: unknown
    ) => {
        field_7604: {
            tileHeights: unknown[];
            tileUnderwaterHeights: unknown[];
            tileLinks: unknown[];
            terrainPatch: { arrayBufferData: unknown };
        }[];
        field_7605: unknown[];
    } | null;
}

// 855 obf: f.diq
export const BuildTerrainWorker = (arg0: {
    // 855 obf: f.request
    request: {
        terrainData: ArrayBuffer[];
        requestedLod: number;
        waterPatches: {
            patchOrigin: number[];
            rotation: Float32Array | number[];
            width: number;
            length: number;
            colourEndDistance: number;
            depth: number;
            colourStartDistance: number;
            waterColour: number;
        }[];
        squareZ: unknown;
        squareX: unknown;
        compositeMap: { clientCompositeZones: unknown[][][] };
        buildWorld: { level: number; waterPatches: undefined };
    };
}) => {
    let method_8126: () => void;
    let method_8129: () => void;

    const var3 = {} as BuildTerrainWorker;
    const var4 = 0;
    const var5 = 1;
    const var6 = 74;
    const var7 = false;

    let var10: Packet[];
    let var11: typeof arg0.request.compositeMap;
    let var12: number;
    let var13: number;
    let var14: {
        patchOrigin: number[];
        rotation: Float32Array | number[];
        width: number;
        length: number;
        colourEndDistance: number;
        depth: number;
        colourStartDistance: number;
        waterColour: number;
    }[];
    let var15: number;
    let var16: {
        // 855 obf: f.level
        level: number;
        // 855 obf: f._bnn
        waterPatches:
            | {
                  patchOrigin: number[];
                  rotation: unknown;
                  width: number;
                  length: number;
                  colourEndDistance: number;
                  depth: number;
                  colourStartDistance: number;
                  waterColour: number;
              }[]
            | undefined;
    };
    let var17:
        | {
              heightCode: number;
              hasUnderwater: boolean;
              linkFlags: unknown;
              underwaterHeightCode: number;
              underlayId: number;
              underwaterUnderlayId: number;
              overlayId: number;
              field_7486: number;
              underlayColour: number;
              overlayShape: unknown;
              overlayRotation: number;
          }[][][][]
        | null = null;
    let var18:
        | (
              | {
                    textureAtlasesInfo: unknown;
                    field_7606: boolean;
                    field_7607: { length: number };
                    tiles: unknown;
                    tileHeights: number[][];
                    tileUnderwaterHeights: number[][];
                    tileLinks: number[][];
                }
              | undefined
          )[]
        | null = null;
    const var19 = false;
    let var20 = false;
    let var21 = false;
    let var22 = new Array<{ myID: number }>(0);
    let var23 = false;
    let var24 = false;
    let var25 = new Array<{ myID: number }>(0);
    const var26 = vec3.create();
    const var27 = vec3.create();
    const var28 = quat4.create();
    const var29 = vec3.create();
    const var30 = vec3.create();
    const var31 = vec3.create();
    const var32 = vec3.create();
    if (arg0.request.terrainData !== undefined && arg0.request.requestedLod !== undefined && arg0.request.waterPatches !== undefined) {
        const var8: unknown = arg0.request.squareZ;
        const var9: unknown = arg0.request.squareX;
        var10 = new Array<Packet>(arg0.request.terrainData.length);
        for (let var33 = 0; var33 < var10.length; var33++) {
            var10[var33] = new Packet(undefined, arg0.request.terrainData[var33]);
        }
        var11 = arg0.request.compositeMap;
        var12 = arg0.request.requestedLod;
        var14 = arg0.request.waterPatches;
        var16 = arg0.request.buildWorld;
        {
            var3.name = '';
        }
    } else {
        throw new Error('1971 ');
    }
    const method_8122 = (arg0: typeof run, arg1: number, arg2: { myID: number }[]): void => {
        if (arg1 === 0) {
            if (arg2 !== null) {
                var22 = arg2;
                var20 = true;
            }
            var21 = false;
        } else if (arg1 === 1) {
            if (arg2 !== null) {
                var25 = arg2;
                var23 = true;
            }
            var24 = false;
        } else {
            throw new Error('1972 ' + arg0.method_5828() + '1972 ' + arg1);
        }
    };
    var3.receiveConfigList = method_8122;
    const method_8123 = (arg0: unknown, arg1: number): void => {
        var18![arg1]!.textureAtlasesInfo = arg0;
        var18![arg1]!.field_7606 = false;
    };
    var3.method_5826 = method_8123;
    const method_8124 = (arg0: number): number => {
        let var1: number;
        if (arg0 === 0) {
            var1 = 0;
        } else if (arg0 === 1) {
            var1 = 1;
        } else if (arg0 === var13) {
            var1 = MapConstants.TILES_PER_SQUARE;
        } else if (arg0 === var13 + 1) {
            var1 = MapConstants.TILES_PER_SQUARE + 1;
        } else {
            var1 = Math.ceil((arg0 - 1) * var15 + 1);
        }

        return var1;
    };

    const method_8125 = (
        arg0: {
            requestConfigList: (arg0: number, arg1: { myID: number }[], arg2: unknown, arg3: number) => void;
            method_5827: (arg0: { length: number }, arg1: unknown, arg2: number) => void;
        },
        arg1: unknown
    ) => {
        if (var17 === null) {
            var13 = LODLevel.TERRAIN_RESOLUTION[var12];
            var15 = (MapConstants.TILES_PER_SQUARE + 2) / (var13 + 2);
            method_8126();
            let var1_2 = 0;
            const var2_2: Record<number, boolean> = {};
            let var3 = 0;
            const var4: Record<number, boolean> = {};
            for (let var5 = 0; var5 < var17!.length; var5++) {
                for (let var6 = 0; var6 < MapConstants.LEVELS; var6++) {
                    if (var17![var5][var6] === undefined) {
                        continue;
                    }
                    const var7 = var17![var5][var6];
                    for (let var8 = 0; var8 < var13 + 2; var8++) {
                        const var9 = method_8124(var8);
                        for (let var10 = 0; var10 < var13 + 2; var10++) {
                            const var11 = method_8124(var10);
                            const var12_2 = var7[var9][var11];
                            if (var12_2 !== undefined) {
                                if (var12_2.underlayId !== undefined && var12_2.underlayId !== -1) {
                                    if (var2_2[var12_2.underlayId] === undefined) {
                                        var2_2[var12_2.underlayId] = true;
                                        (var22[var1_2++] as { myID: number } | number) = var12_2.underlayId;
                                    }
                                }
                                if (var12_2.underwaterUnderlayId !== undefined && var12_2.underwaterUnderlayId !== -1) {
                                    if (var2_2[var12_2.underwaterUnderlayId] === undefined) {
                                        var2_2[var12_2.underwaterUnderlayId] = true;
                                        (var22[var1_2++] as { myID: number } | number) = var12_2.underwaterUnderlayId;
                                    }
                                }
                                if (var12_2.overlayId !== undefined && var12_2.overlayId !== -1) {
                                    if (var4[var12_2.overlayId] === undefined) {
                                        var4[var12_2.overlayId] = true;
                                        (var25[var3++] as { myID: number } | number) = var12_2.overlayId;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        if (var18 === null) {
            let var13_2 = true;
            if (!var20) {
                if (!var21) {
                    arg0.requestConfigList(Js5ConfigGroup.FLUTYPE.groupId, var22, arg1, 0);
                    var21 = true;
                }
                var13_2 = false;
            }
            if (!var23) {
                if (!var24) {
                    arg0.requestConfigList(Js5ConfigGroup.FLOTYPE.groupId, var25, arg1, 1);
                    var24 = true;
                }
                var13_2 = false;
            }
            if (!var13_2) {
                return null;
            }
            method_8129();
        }
        if (var12 <= LODLevel.HIGH) {
            let var14_2 = true;
            for (let var15_2 = 0; var15_2 < MapConstants.LEVELS; var15_2++) {
                if (var18![var15_2] === undefined) {
                    continue;
                }
                if (var18![var15_2]!.textureAtlasesInfo === undefined && var18![var15_2]!.field_7607.length > 0) {
                    if (!var18![var15_2]!.field_7606) {
                        arg0.method_5827(var18![var15_2]!.field_7607, arg1, var15_2);
                        var18![var15_2]!.field_7606 = true;
                    }
                    var14_2 = false;
                }
            }
            if (!var14_2) {
                return null;
            }
        }
        const var16_2 = new Array<{
            tileHeights: number[][];
            tileUnderwaterHeights: number[][];
            tileLinks: number[][];
            terrainPatch: { arrayBufferData: unknown };
        }>(MapConstants.LEVELS);
        const var17_2: unknown[] = [];
        for (let var18_2 = 0; var18_2 < MapConstants.LEVELS; var18_2++) {
            if (var18![var18_2] === undefined) {
                continue;
            }
            var16_2[var18_2] = {} as {
                tileHeights: number[][];
                tileUnderwaterHeights: number[][];
                tileLinks: number[][];
                terrainPatch: { arrayBufferData: unknown };
            };
            if (var16 !== undefined) {
                var16.level = var18_2;
                if (var18_2 === 0) {
                    var16.waterPatches = var14;
                } else {
                    var16.waterPatches = undefined;
                }
            }
            const var19 = new TerrainPatch({
                tileResolution: var13,
                tileUnit: Math.floor(MapConstants.FINE_PER_TILE * (MapConstants.TILES_PER_SQUARE / var13)),
                tiles: var18![var18_2]!.tiles,
                textureAtlasesInfo: var18![var18_2]!.textureAtlasesInfo,
                buildWorld: var16
            });
            var16_2[var18_2].tileHeights = var18![var18_2]!.tileHeights;
            if (var18_2 === 0) {
                var16_2[var18_2].tileUnderwaterHeights = var18![var18_2]!.tileUnderwaterHeights;
            }
            var16_2[var18_2].tileLinks = var18![var18_2]!.tileLinks;
            var16_2[var18_2].terrainPatch = var19.serialize();
            var17_2.push(var16_2[var18_2].terrainPatch.arrayBufferData);
            for (let var20_2 = 0; var20_2 < var16_2[var18_2].tileHeights.length; var20_2++) {
                var17_2.push((var16_2[var18_2].tileHeights[var20_2] as number[] & { buffer: unknown }).buffer);
                if (var18_2 === 0) {
                    var17_2.push((var16_2[var18_2].tileUnderwaterHeights[var20_2] as number[] & { buffer: unknown }).buffer);
                }
                var17_2.push((var16_2[var18_2].tileLinks[var20_2] as number[] & { buffer: unknown }).buffer);
            }
            var19.destroy();
        }
        return {
            field_7604: var16_2,
            field_7605: var17_2
        };
    };
    var3.service = method_8125;
    method_8126 = (): void => {
        var17 = new Array<
            {
                heightCode: number;
                hasUnderwater: boolean;
                linkFlags: unknown;
                underwaterHeightCode: number;
                underlayId: number;
                underwaterUnderlayId: number;
                overlayId: number;
                field_7486: number;
                underlayColour: number;
                overlayShape: unknown;
                overlayRotation: number;
            }[][][]
        >(var10.length);
        for (let var1 = 0; var1 < var17.length; var1++) {
            var17[var1] = new Array<
                {
                    heightCode: number;
                    hasUnderwater: boolean;
                    linkFlags: unknown;
                    underwaterHeightCode: number;
                    underlayId: number;
                    underwaterUnderlayId: number;
                    overlayId: number;
                    field_7486: number;
                    underlayColour: number;
                    overlayShape: unknown;
                    overlayRotation: number;
                }[][]
            >(MapConstants.LEVELS);
            const var2 = var10[var1];
            while (var2.getPos() < var2.getSize()) {
                const var3 = var2.g1();
                const var4 = (var17[var1][var3] = new Array<
                    {
                        heightCode: number;
                        hasUnderwater: boolean;
                        linkFlags: unknown;
                        underwaterHeightCode: number;
                        underlayId: number;
                        underwaterUnderlayId: number;
                        overlayId: number;
                        field_7486: number;
                        underlayColour: number;
                        overlayShape: unknown;
                        overlayRotation: number;
                    }[]
                >(MapConstants.TILES_PER_SQUARE + 2));
                for (let var5 = 0; var5 < MapConstants.TILES_PER_SQUARE + 2; var5++) {
                    var4[var5] = new Array<unknown>(MapConstants.TILES_PER_SQUARE + 2) as {
                        heightCode: number;
                        hasUnderwater: boolean;
                        linkFlags: unknown;
                        underwaterHeightCode: number;
                        underlayId: number;
                        underwaterUnderlayId: number;
                        overlayId: number;
                        field_7486: number;
                        underlayColour: number;
                        overlayShape: unknown;
                        overlayRotation: number;
                    }[];
                    for (let var6 = 0; var6 < MapConstants.TILES_PER_SQUARE + 2; var6++) {
                        const var7 = (var4[var5][var6] = {} as {
                            heightCode: number;
                            hasUnderwater: boolean;
                            linkFlags: unknown;
                            underwaterHeightCode: number;
                            underlayId: number;
                            underwaterUnderlayId: number;
                            overlayId: number;
                            field_7486: number;
                            underlayColour: number;
                            overlayShape: unknown;
                            overlayRotation: number;
                        });
                        const var8 = var2.g1();
                        if (var8 !== 0) {
                            var7.linkFlags = (var8 >> 1) & 7;
                            var7.hasUnderwater = ((var8 >> 4) & 1) === 1;
                            var7.heightCode = var2.g1();
                            if (var7.hasUnderwater) {
                                var7.underwaterHeightCode = var2.g1();
                            } else if (var3 === 0) {
                                var7.underwaterHeightCode = 0;
                            }

                            var7.underlayId = var2.gSmart1or2() - 1;
                            if (var7.underlayId !== -1) {
                                var7.underlayColour = var2.g2();
                            }
                            var7.overlayId = var2.gSmart1or2() - 1;
                            if (var7.hasUnderwater) {
                                var2.gSmart1or2();
                            }
                            if (var7.overlayId !== -1) {
                                const var9 = var2.g1();
                                var7.overlayShape = TerrainOverlayShape.getByID(var9 >> 2);
                                var7.overlayRotation = var9 & 3;
                                if (var7.hasUnderwater) {
                                    var7.underwaterUnderlayId = var2.gSmart1or2() - 1;
                                }
                            }
                            if (var16 !== undefined && var7.hasUnderwater) {
                                if (var7.underwaterUnderlayId === -1 || var7.overlayId === -1) {
                                    var7.field_7486 = TerrainConstants.field_7484;
                                }
                            }
                        } else {
                            var7.heightCode = var2.g1();
                            var7.hasUnderwater = false;
                            var7.underwaterHeightCode = 0;
                        }
                    }
                }
            }
        }
    };

    const method_8127 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): number => {
        let var1 = 0;
        if (arg3 === 0) {
            if (arg4) {
                var1 = 0;
            } else {
                let var2 = arg0 - 1;
                var1 = 960;
                while (var2 >= 0) {
                    if (var18![var2] === undefined) {
                        var1 += 960;
                    } else {
                        if (var2 > 0) {
                            var1 += var18![var2]!.tileHeights[arg1][arg2];
                        } else {
                            var1 += var18![var2]!.tileUnderwaterHeights[arg1][arg2];
                        }
                        break;
                    }
                    var2--;
                }
            }
        } else if (arg4) {
            var1 = arg3 * 32;
        } else {
            if (arg3 === 1) {
                arg3 = 0;
            }
            let var3 = arg0 - 1;
            var1 = arg3 * 32;
            while (var3 >= 0) {
                if (var18![var3] === undefined) {
                    var1 += 960;
                } else {
                    if (var3 > 0) {
                        var1 += var18![var3]!.tileHeights[arg1][arg2];
                    } else {
                        var1 += var18![var3]!.tileUnderwaterHeights[arg1][arg2];
                    }
                    break;
                }
                var3--;
            }
        }

        return var1;
    };

    const method_8128 = (
        arg0: {
            // 855 obf: f._noh
            overlayShape: unknown;
            // 855 obf: f._nof
            underlayColour: number;
            // 855 obf: f._noi
            overlayRotation: number;
        },
        arg1:
            | {
                  // 855 obf: f._noh
                  overlayShape: unknown;
                  // 855 obf: f._nok
                  tileUnderlay: {} | null;
                  // 855 obf: f._nol
                  tileOverlay: {} | null;
                  // 855 obf: f._noj
                  field_7486: number;
                  // 855 obf: f._fci
                  rotation: number;
              }
            | undefined,
        arg2: number | null,
        arg3: number | null,
        arg4: number | null,
        arg5: boolean[],
        arg6: number[],
        arg7: number
    ): void => {
        arg1!.overlayShape = arg0.overlayShape;
        if (arg1!.overlayShape === TerrainOverlayShape.PLAIN_SHAPE) {
            (
                method_8133 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof arg5, arg3: typeof arg6) => boolean) &
                    typeof method_8133
            )(arg2, arg1, arg5, arg6);
        } else {
            arg1!.tileUnderlay = null;
            arg1!.tileOverlay = null;
            if (arg3 !== null && arg4 !== null) {
                arg1!.tileUnderlay = {};
                (
                    method_8132 as ((arg0: number, arg1: {}, arg2: typeof arg5, arg3: typeof arg6, arg4: number) => boolean) &
                        typeof method_8132
                )(arg4, arg1!.tileUnderlay, arg5, arg6, arg0.underlayColour);
                arg1!.tileOverlay = {};
                (
                    method_8132 as ((arg0: number, arg1: {}, arg2: typeof arg5, arg3: typeof arg6, arg4: number) => boolean) &
                        typeof method_8132
                )(arg3, arg1!.tileOverlay, arg5, arg6, arg0.underlayColour);
                if (var16 !== undefined) {
                    arg1!.field_7486 = TerrainConstants.field_7485;
                }
            } else {
                if (arg2 !== null) {
                    arg1!.tileUnderlay = {};
                    (method_8133 as ((arg0: number, arg1: {}, arg2: typeof arg5, arg3: typeof arg6) => boolean) & typeof method_8133)(
                        arg2,
                        arg1!.tileUnderlay,
                        arg5,
                        arg6
                    );
                }
                if (arg3 !== null) {
                    arg1!.tileOverlay = {};
                    (
                        method_8132 as ((arg0: number, arg1: {}, arg2: typeof arg5, arg3: typeof arg6, arg4: number) => boolean) &
                            typeof method_8132
                    )(arg3, arg1!.tileOverlay, arg5, arg6, arg0.underlayColour);
                }
            }
            arg1!.rotation = (arg0.overlayRotation + arg7) & 3;
        }
    };

    method_8129 = (): void => {
        let var1: number;
        let var2: unknown[] | undefined;
        let var3: number;

        var18 = new Array<
            | {
                  textureAtlasesInfo: unknown;
                  field_7606: boolean;
                  field_7607: { length: number };
                  tiles: unknown;
                  tileHeights: number[][];
                  tileUnderwaterHeights: number[][];
                  tileLinks: number[][];
              }
            | undefined
        >(MapConstants.LEVELS);
        for (let var4_2 = 0; var4_2 < MapConstants.LEVELS; var4_2++) {
            const var5_2 = (var18[var4_2] = {} as
                | {
                      textureAtlasesInfo: unknown;
                      field_7606: boolean;
                      field_7607: { length: number };
                      tiles: unknown;
                      tileHeights: number[][];
                      tileUnderwaterHeights: number[][];
                      tileLinks: number[][];
                  }
                | undefined);
            const var6 = ((var5_2 as typeof var5_2 & { tiles: unknown[][] }).tiles = new Array<unknown[]>(var13 + 2));
            ((var5_2 as typeof var5_2 & { tileHeights: Float32Array<ArrayBufferLike>[] }).tileHeights as
                (number[][] & Float32Array<ArrayBufferLike>[]) | Float32Array<ArrayBufferLike>[]) = new Array<Float32Array>(
                MapConstants.TILES_PER_SQUARE + 2
            );
            ((var5_2 as typeof var5_2 & { tileLinks: Float32Array<ArrayBufferLike>[] }).tileLinks as
                (number[][] & Float32Array<ArrayBufferLike>[]) | Float32Array<ArrayBufferLike>[]) = new Array<Float32Array>(
                MapConstants.TILES_PER_SQUARE + 2
            );
            if (var4_2 === 0) {
                ((var5_2 as typeof var5_2 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] }).tileUnderwaterHeights as
                    (number[][] & Float32Array<ArrayBufferLike>[]) | Float32Array<ArrayBufferLike>[]) = new Array<Float32Array>(
                    MapConstants.TILES_PER_SQUARE + 2
                );
            }
            const var7 = {};
            const var8 = ((var5_2 as typeof var5_2 & { field_7607: number[] }).field_7607 = new Array<number>(0));
            (var5_2 as typeof var5_2 & { textureAtlasesInfo: unknown }).textureAtlasesInfo = undefined;
            (var5_2 as typeof var5_2 & { field_7606: boolean }).field_7606 = false;
            let var9 = false;
            for (let var10 = 0; var10 < MapConstants.TILES_PER_SQUARE + 2; var10++) {
                if (var10 === MapConstants.TILES_PER_SQUARE + 1) {
                    var1 = var13 + 1;
                } else {
                    var1 = Math.floor(var10 / (MapConstants.TILES_PER_SQUARE / var13));
                }
                const var11_2 = method_8124(var1);

                if (var6[var1] === undefined) {
                    var2 = var6[var1] = new Array<unknown>(var13 + 2);
                }
                ((var5_2 as typeof var5_2 & { tileHeights: Float32Array<ArrayBuffer>[] }).tileHeights[var10] as
                    (number[] & Float32Array<ArrayBuffer>) | Float32Array<ArrayBuffer>) = new Float32Array(
                    MapConstants.TILES_PER_SQUARE + 2
                );
                ((var5_2 as typeof var5_2 & { tileLinks: Float32Array<ArrayBuffer>[] }).tileLinks[var10] as
                    (number[] & Float32Array<ArrayBuffer>) | Float32Array<ArrayBuffer>) = new Float32Array(
                    MapConstants.TILES_PER_SQUARE + 2
                );
                if (var4_2 === 0) {
                    ((var5_2 as typeof var5_2 & { tileUnderwaterHeights: Float32Array<ArrayBuffer>[] }).tileUnderwaterHeights[var10] as
                        (number[] & Float32Array<ArrayBuffer>) | Float32Array<ArrayBuffer>) = new Float32Array(
                        MapConstants.TILES_PER_SQUARE + 2
                    );
                }
                for (let var12 = 0; var12 < MapConstants.TILES_PER_SQUARE + 2; var12++) {
                    if (var12 === MapConstants.TILES_PER_SQUARE + 1) {
                        var3 = var13 + 1;
                    } else {
                        var3 = Math.floor(var12 / (MapConstants.TILES_PER_SQUARE / var13));
                    }
                    let var13_2 = var11_2;
                    let var14 = var10;
                    let var15 = method_8124(var3);
                    let var16 = var12;
                    let var17_2 = var4_2;
                    let var18_2:
                        | {
                              // 855 obf: f._bpn
                              materialRgba: number;
                              // 855 obf: f._hgs
                              textureID: number;
                              // 855 obf: f._hgt
                              textureScale: number;
                              // 855 obf: f.height
                              height: number;
                              // 855 obf: f._noh
                              overlayShape: unknown;
                              // 855 obf: f._fci
                              rotation: number;
                              // 855 obf: f._noj
                              field_7486: number;
                              // 855 obf: f._caw
                              roofRemovable: number;
                          }
                        | undefined = undefined;
                    if (var2 !== undefined && var2[var3] === undefined) {
                        var18_2 = (var2[var3] = {}) as
                            | {
                                  // 855 obf: f._bpn
                                  materialRgba: number;
                                  // 855 obf: f._hgs
                                  textureID: number;
                                  // 855 obf: f._hgt
                                  textureScale: number;
                                  // 855 obf: f.height
                                  height: number;
                                  // 855 obf: f._noh
                                  overlayShape: unknown;
                                  // 855 obf: f._fci
                                  rotation: number;
                                  // 855 obf: f._noj
                                  field_7486: number;
                                  // 855 obf: f._caw
                                  roofRemovable: number;
                              }
                            | undefined;
                        var18_2!.materialRgba = 0;
                        var18_2!.textureID = -1;
                        var18_2!.textureScale = -1;
                        var18_2!.height = 0;
                        var18_2!.overlayShape = TerrainOverlayShape.PLAIN_SHAPE;
                        var18_2!.rotation = 0;
                        var18_2!.field_7486 = TerrainConstants.field_7483;
                    }
                    (var5_2 as typeof var5_2 & { tileHeights: number[][] }).tileHeights[var10][var12] = 0;
                    (var5_2 as typeof var5_2 & { tileLinks: number[][] }).tileLinks[var10][var12] = 0;
                    if (var4_2 === 0) {
                        (var5_2 as typeof var5_2 & { tileUnderwaterHeights: number[][] }).tileUnderwaterHeights[var10][var12] = 0;
                    }
                    let var19 = var17![0];
                    let var20 = 0;
                    if (var11 !== undefined) {
                        let var21 = var13_2 - 1;
                        let var22 = var14 - 1;
                        if (var21 < 0) {
                            var21 = 0;
                        } else if (var21 >= MapConstants.TILES_PER_SQUARE) {
                            var21 = MapConstants.TILES_PER_SQUARE - 1;
                        }

                        if (var22 < 0) {
                            var22 = 0;
                        } else if (var22 >= MapConstants.TILES_PER_SQUARE) {
                            var22 = MapConstants.TILES_PER_SQUARE - 1;
                        }

                        let var23 = var15 - 1;
                        let var24 = var16 - 1;
                        if (var23 < 0) {
                            var23 = 0;
                        } else if (var23 >= MapConstants.TILES_PER_SQUARE) {
                            var23 = MapConstants.TILES_PER_SQUARE - 1;
                        }

                        if (var24 < 0) {
                            var24 = 0;
                        } else if (var24 >= MapConstants.TILES_PER_SQUARE) {
                            var24 = MapConstants.TILES_PER_SQUARE - 1;
                        }

                        const var25 = Math.floor(var21 / MapConstants.TILES_PER_ZONE);
                        const var26 = Math.floor(var23 / MapConstants.TILES_PER_ZONE);
                        const var27 = var11.clientCompositeZones[var17_2][var25][var26];
                        if (var27 === undefined) {
                            continue;
                        }
                        var19 = var17![(var27 as typeof var27 & { squareIndex: number }).squareIndex];
                        var17_2 = (var27 as typeof var27 & { level: number }).level;
                        const var28 = var21 % MapConstants.TILES_PER_ZONE;
                        const var29 = var22 % MapConstants.TILES_PER_ZONE;
                        const var30 = var23 % MapConstants.TILES_PER_ZONE;
                        const var31 = var24 % MapConstants.TILES_PER_ZONE;
                        let var32 = 0;
                        if ((var27 as typeof var27 & { zoneAngle: number }).zoneAngle === 1 || (var27 as typeof var27 & { zoneAngle: number }).zoneAngle === 3) {
                            var32 = 2;
                        }
                        let var33 = 0;
                        let var34 = 0;
                        if (var13_2 === 0) {
                            var33 = -1;
                        } else if (var13_2 === MapConstants.TILES_PER_SQUARE + 1) {
                            var33 = 1;
                        }

                        if (var14 === 0) {
                            var34 = -1;
                        } else if (var14 === MapConstants.TILES_PER_SQUARE + 1) {
                            var34 = 1;
                        }

                        const var35 = RegionRotate.regionRotateX(
                            var28,
                            var30,
                            (var27 as typeof var27 & { zoneAngle: number }).zoneAngle + var32
                        );
                        var13_2 =
                            ((var35 + (var27 as typeof var27 & { zoneX: number }).zoneX * MapConstants.TILES_PER_ZONE) %
                                MapConstants.TILES_PER_SQUARE) +
                            var33 +
                            1;
                        const var36_2 = RegionRotate.regionRotateX(
                            var29,
                            var31,
                            (var27 as typeof var27 & { zoneAngle: number }).zoneAngle + var32
                        );
                        var14 =
                            ((var36_2 + (var27 as typeof var27 & { zoneX: number }).zoneX * MapConstants.TILES_PER_ZONE) %
                                MapConstants.TILES_PER_SQUARE) +
                            var34 +
                            1;
                        let var37 = 0;
                        let var38_2 = 0;
                        if (var15 === 0) {
                            var37 = -1;
                        } else if (var15 === MapConstants.TILES_PER_SQUARE + 1) {
                            var37 = 1;
                        }

                        if (var16 === 0) {
                            var38_2 = -1;
                        } else if (var16 === MapConstants.TILES_PER_SQUARE + 1) {
                            var38_2 = 1;
                        }

                        const var39_2 = RegionRotate.regionRotateZ(
                            var28,
                            var30,
                            (var27 as typeof var27 & { zoneAngle: number }).zoneAngle + var32
                        );
                        var15 =
                            ((var39_2 + (var27 as typeof var27 & { zoneZ: number }).zoneZ * MapConstants.TILES_PER_ZONE) %
                                MapConstants.TILES_PER_SQUARE) +
                            var37 +
                            1;
                        const var40_2 = RegionRotate.regionRotateZ(
                            var29,
                            var31,
                            (var27 as typeof var27 & { zoneAngle: number }).zoneAngle + var32
                        );
                        var16 =
                            ((var40_2 + (var27 as typeof var27 & { zoneZ: number }).zoneZ * MapConstants.TILES_PER_ZONE) %
                                MapConstants.TILES_PER_SQUARE) +
                            var38_2 +
                            1;
                        var20 = (var27 as typeof var27 & { zoneAngle: number }).zoneAngle;
                    }
                    const var41_2 = var19[var17_2];
                    if (var41_2 === undefined) {
                        continue;
                    }
                    const var42_2 = var41_2[var14][var16];
                    (var5_2 as typeof var5_2 & { tileHeights: number[][] }).tileHeights[var10][var12] = method_8127(
                        var4_2,
                        var10,
                        var12,
                        var42_2.heightCode,
                        var42_2.hasUnderwater
                    );
                    (var5_2 as typeof var5_2 & { tileLinks: unknown[][] }).tileLinks[var10][var12] = var42_2.linkFlags as number;
                    if (var42_2.hasUnderwater) {
                        (var5_2 as typeof var5_2 & { tileUnderwaterHeights: number[][] }).tileUnderwaterHeights[var10][var12] = method_8127(
                            var4_2,
                            var10,
                            var12,
                            var42_2.underwaterHeightCode,
                            false
                        );
                        (var5_2 as typeof var5_2 & { tileHeights: number[][] }).tileHeights[var10][var12] =
                            (var5_2 as typeof var5_2 & { tileUnderwaterHeights: number[][] }).tileUnderwaterHeights[var10][var12] -
                            (var5_2 as typeof var5_2 & { tileHeights: number[][] }).tileHeights[var10][var12];
                    } else if (var4_2 === 0) {
                        (var5_2 as typeof var5_2 & { tileUnderwaterHeights: unknown[][] }).tileUnderwaterHeights[var10][var12] = (
                            var5_2 as typeof var5_2 & { tileHeights: unknown[][] }
                        ).tileHeights[var10][var12];
                    }

                    const var43 = var41_2[var13_2][var15];
                    if (var43 === undefined) {
                        continue;
                    }
                    var9 = true;
                    if (var18_2 === undefined) {
                        continue;
                    }
                    var18_2.roofRemovable = var4;
                    if (var4_2 > 0) {
                        for (let var44_2 = var4_2 - 1; var44_2 >= 0; var44_2--) {
                            const var45 = var18[var44_2];
                            if (var45 !== undefined && (var45.tileLinks[var10][var12] & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                                var18_2.roofRemovable = var5;
                            }
                        }
                    }
                    var18_2.height = method_8127(var4_2, var10, var12, var43.heightCode, var43.hasUnderwater);
                    if (var43.hasUnderwater) {
                        const var46_2 = method_8127(var4_2, var10, var12, var43.underwaterHeightCode, false);
                        var18_2.height = var46_2 - var18_2.height;
                    }
                    let var47_2: number | null = null;
                    let var48: number | null = null;
                    let var49: number | null = null;
                    if (var43.underlayId !== undefined && var43.underlayId !== -1 && var43.underlayId === var43.underlayId) {
                        (var47_2 as number | { myID: number } | null) = method_8130(var43.underlayId);
                    }
                    if (var43.underwaterUnderlayId !== undefined && var43.underwaterUnderlayId !== -1 && var43.underwaterUnderlayId === var43.underwaterUnderlayId) {
                        (var48 as number | { myID: number } | null) = method_8130(var43.underwaterUnderlayId);
                    }
                    if (var43.overlayId !== undefined && var43.overlayId !== -1 && var43.overlayId === var43.overlayId) {
                        (var49 as number | { myID: number } | null) = method_8131(var43.overlayId);
                    }
                    if (var47_2 === null && var49 === null) {
                        continue;
                    }
                    var18_2.field_7486 = var43.field_7486;
                    if (var49 === null) {
                        (
                            method_8132 as ((
                                arg0: typeof var47_2,
                                arg1: typeof var18_2,
                                arg2: typeof var7,
                                arg3: typeof var8,
                                arg4: number
                            ) => boolean) &
                                typeof method_8132
                        )(var47_2, var18_2, var7, var8, var43.underlayColour);
                    } else {
                        (
                            method_8128 as ((
                                arg0: typeof var43,
                                arg1: typeof var18_2,
                                arg2: number,
                                arg3: typeof var47_2,
                                arg4: typeof var48,
                                arg5: typeof var7,
                                arg6: typeof var8,
                                arg7: number
                            ) => void) &
                                typeof method_8128
                        )(var43, var18_2, var49, var47_2, var48, var7, var8, var20);
                    }
                    method_8134(var18_2, var10 - 1, var12 - 1);
                }
            }
            if (!var9) {
                var18[var4_2] = undefined;
            }
        }
        if (var11 !== undefined) {
            for (let var50 = 0; var50 < var11.clientCompositeZones.length; var50++) {
                if (var18[var50] === undefined) {
                    continue;
                }
                for (let var51 = 0; var51 < MapConstants.TILES_PER_ZONE; var51++) {
                    for (let var52 = 0; var52 < MapConstants.TILES_PER_ZONE; var52++) {
                        if (var11.clientCompositeZones[var50][var51][var52] === undefined) {
                            method_8136(var50, var51, var52);
                        }
                    }
                }
                method_8137(var50);
            }
        }
    };

    const method_8130 = (arg0: number) => {
        for (let var1 = 0; var1 < var22.length; var1++) {
            if (var22[var1].myID === arg0) {
                return var22[var1];
            }
        }
        return null;
    };

    const method_8131 = (arg0: number) => {
        for (let var1 = 0; var1 < var25.length; var1++) {
            if (var25[var1].myID === arg0) {
                return var25[var1];
            }
        }
        return null;
    };

    const method_8132 = (
        arg0: {
            // 855 obf: f._hgs
            textureID: number;
            // 855 obf: f._hgt
            textureScale: number;
        } | null,
        arg1: { materialRgba: number; textureID: number; textureScale: number; priority: number; blended: boolean } | null | undefined,
        arg2: boolean[],
        arg3: number[],
        arg4: number
    ): boolean => {
        let var1: Material | undefined;
        if (arg0!.textureID !== -1) {
            var1 = MaterialManager.getMaterial(arg0!.textureID);
            if (var1 === null) {
                var1 = undefined;
            }
            if (var16 !== undefined && var1 !== undefined && var1.method_5745()) {
                var1 = undefined;
            }
        }
        let var2 = -1;
        if (var1 !== undefined) {
            if (var1.method_5769()) {
                var2 = arg0!.textureID;
                if (arg2[var2] === undefined) {
                    arg2[var2] = true;
                    arg3[arg3.length] = var2;
                }
            }
        }
        let var3 = arg4;
        var3 = (((var3 & 127) * var6) / 127) | (var3 & -128);
        let var4 = (ColourUtils.method_5773(var3) << 8) | 255;
        if (var16 === undefined) {
            if (var2 != -1 && var1!.isLegacyMaterial()) {
                var4 = (ColourUtils.applyOffsetToColour(var4 >> 8, 127, var1!.getSaturation(), var1!.getLightness()) << 8) | (var4 & 255);
            }
        }
        arg1!.materialRgba = var4;
        arg1!.textureID = var2;
        arg1!.textureScale = arg0!.textureScale;
        arg1!.priority = 0;
        arg1!.blended = true;
        return var2 !== -1;
    };

    const method_8133 = (
        arg0: {
            // 855 obf: f._hgs
            textureID: number;
            // 855 obf: f._bpn
            materialRgba: number;
            // 855 obf: f._hgq
            secondaryColour: number;
            // 855 obf: f._hgt
            textureScale: unknown;
            // 855 obf: f.priority
            priority: unknown;
            // 855 obf: f._hgu
            smoothEdges: unknown;
        } | null,
        arg1: { materialRgba: number; textureID: number; textureScale: unknown; priority: unknown; blended: unknown } | null | undefined,
        arg2: boolean[],
        arg3: number[]
    ): boolean => {
        let var1: Material | undefined;
        if (arg0!.textureID !== -1) {
            var1 = MaterialManager.getMaterial(arg0!.textureID);
            if (var1 === null) {
                var1 = undefined;
            }
            if (var16 !== undefined && var1 !== undefined && var1.method_5745()) {
                var1 = undefined;
            }
        }
        let var2 = -1;
        if (var1 !== undefined) {
            if (var1.method_5769()) {
                var2 = arg0!.textureID;
                if (arg2[var2] === undefined) {
                    arg2[var2] = true;
                    arg3[arg3.length] = var2;
                }
            }
        }
        let var3 = arg0!.materialRgba;
        if (var16 === undefined) {
            if (var2 != -1 && var1!.isLegacyMaterial()) {
                var3 = (ColourUtils.applyOffsetToColour(var3 >> 8, 127, var1!.getSaturation(), var1!.getLightness()) << 8) | (var3 & 255);
            }
        } else if (arg0!.secondaryColour !== 0) {
            var3 = arg0!.secondaryColour;
        }

        arg1!.materialRgba = var3;
        arg1!.textureID = var2;
        arg1!.textureScale = arg0!.textureScale;
        arg1!.priority = arg0!.priority;
        arg1!.blended = arg0!.smoothEdges;
        return var2 !== -1;
    };

    const method_8134 = (
        arg0:
            | {
                  // 855 obf: f.height
                  height: number;
              }
            | undefined,
        arg1: number,
        arg2: number
    ) => {
        const var1 = arg1 * MapConstants.FINE_PER_TILE;
        const var2 = arg2 * MapConstants.FINE_PER_TILE;
        for (let var3 = 0; var3 < var14.length; var3++) {
            const var4 = var14[var3];
            const var5 = var1 - var4.patchOrigin[0];
            const var6 = var2 - var4.patchOrigin[2];
            var26[0] = 0;
            var26[1] = 1;
            var26[2] = 0;
            quat4.multiplyVec3(var4.rotation, var26);
            var27[0] = var5;
            var27[1] = arg0!.height - var4.patchOrigin[1];
            var27[2] = var6;
            if (vec3.dot(var26, var27) > 0) {
                continue;
            }
            var29[0] = -var4.width / 2;
            var29[1] = 0;
            var29[2] = -var4.length / 2;
            var30[0] = -var4.width / 2;
            var30[1] = 0;
            var30[2] = var4.length / 2;
            var31[0] = var4.width / 2;
            var31[1] = 0;
            var31[2] = var4.length / 2;
            var32[0] = var4.width / 2;
            var32[1] = 0;
            var32[2] = -var4.length / 2;
            quat4.multiplyVec3(var4.rotation, var29);
            quat4.multiplyVec3(var4.rotation, var30);
            quat4.multiplyVec3(var4.rotation, var31);
            quat4.multiplyVec3(var4.rotation, var32);
            var29[1] = var30[1] = var31[1] = var32[1] = 0;
            var29[0] -= var5;
            var29[2] -= var6;
            var30[0] -= var5;
            var30[2] -= var6;
            var31[0] -= var5;
            var31[2] -= var6;
            var32[0] -= var5;
            var32[2] -= var6;
            const var7 = vec3.length(var29);
            const var8 = vec3.length(var30);
            const var9 = vec3.length(var31);
            const var10 = vec3.length(var32);
            let var11 = Math.acos(vec3.dot(var29, var30) / (var7 * var8));
            var11 += Math.acos(vec3.dot(var30, var31) / (var8 * var9));
            var11 += Math.acos(vec3.dot(var31, var32) / (var9 * var10));
            var11 += Math.acos(vec3.dot(var32, var29) / (var10 * var7));
            if (var11 < 0.99 * Math.PI * 2) {
                continue;
            }
            var27[1] = 0;
            quat4.multiplyVec3(quat4.conjugate(var4.rotation, var28), var27);
            const var12 = -var27[1] + var4.patchOrigin[1];
            const var13 = var12 - arg0!.height;
            if (var13 < var4.colourEndDistance) {
                continue;
            }
            if (var13 > var4.depth) {
                continue;
            }
            let var14_2 = (var13 - var4.colourEndDistance) / (var4.colourStartDistance - var4.colourEndDistance);
            if (var14_2 > 1) {
                var14_2 = 1;
            }
            const var15 = (var4.waterColour << 8) | 255;
            (method_8135 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_8135)(arg0, var15, var14_2);
            return;
        }
        (method_8135 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_8135)(arg0, 0, 0);
    };

    const method_8135 = (
        arg0:
            | {
                  // 855 obf: f._cnb
                  underwaterColour: number;
                  // 855 obf: f._cbz
                  underwaterHeight: number;
              }
            | undefined,
        arg1: number,
        arg2: number
    ): void => {
        if (arg0 !== undefined) {
            arg0.underwaterColour = arg1;
            arg0.underwaterHeight = arg2;
        }
    };

    const method_8136 = (arg0: number, arg1: number, arg2: number): void => {
        const var1 = arg1 * MapConstants.TILES_PER_ZONE + 1;
        const var2 = arg2 * MapConstants.TILES_PER_ZONE + 1;
        const var3 = var18![arg0]!.tileHeights;
        let var4: number[][] | undefined;
        if (arg0 === 0) {
            var4 = var18![0]!.tileUnderwaterHeights;
        }
        if (arg1 > 0) {
            for (let var5 = var2 + 1; var5 < var2 + MapConstants.TILES_PER_ZONE; var5++) {
                var3[var1][var5] = var3[var1 - 1][var5];
                if (var4 !== undefined) {
                    var4[var1][var5] = var4[var1 - 1][var5];
                }
            }
        }
        if (arg2 > 0) {
            for (let var6 = var1 + 1; var6 < var1 + MapConstants.TILES_PER_ZONE; var6++) {
                var3[var6][var2] = var3[var6][var2 - 1];
                if (var4 !== undefined) {
                    var4[var6][var2] = var4[var6][var2 - 1];
                }
            }
        }
        if (arg1 >= 0 && arg2 >= 0) {
            if (arg0 === 0) {
                if (arg1 > 0 && var3[var1 - 1][var2] !== 0) {
                    var3[var1][var2] = var3[var1 - 1][var2];
                    var4![var1][var2] = var4![var1 - 1][var2];
                } else if (arg2 > 0 && var3[var1][var2 - 1] !== 0) {
                    var3[var1][var2] = var3[var1][var2 - 1];
                    var4![var1][var2] = var4![var1][var2 - 1];
                } else if (arg1 > 0 && arg2 > 0 && var3[var1 - 1][var2 - 1] !== 0) {
                    var3[var1][var2] = var3[var1 - 1][var2 - 1];
                    var4![var1][var2] = var4![var1 - 1][var2 - 1];
                }
            } else if (arg1 > 0 && (var18![arg0 - 1] === undefined || var3[var1 - 1][var2] !== var18![arg0 - 1]!.tileHeights[var1 - 1][var2])) {
                var3[var1][var2] = var3[var1 - 1][var2];
            } else if (arg2 > 0 && (var18![arg0 - 1] === undefined || var3[var1][var2 - 1] !== var18![arg0 - 1]!.tileHeights[var1][var2 - 1])) {
                var3[var1][var2] = var3[var1][var2 - 1];
            } else if (arg1 > 0 && arg2 > 0 && (var18![arg0 - 1] === undefined || var3[var1 - 1][var2 - 1] !== var18![arg0 - 1]!.tileHeights[var1 - 1][var2 - 1])) {
                var3[var1][var2] = var3[var1 - 1][var2 - 1];
            }
        }
    };

    const method_8137 = (arg0: number): void => {
        const var1 = var18![arg0]!.tileHeights;
        const var2 = var18![arg0]!.tiles;
        let var3: number[][] | undefined;
        if (arg0 === 0) {
            var3 = var18![0]!.tileUnderwaterHeights;
        }
        const var4 = false;
        for (let var5 = 1; var5 < MapConstants.TILES_PER_SQUARE + 1; var5++) {
            var1[var5][MapConstants.TILES_PER_SQUARE + 1] = var1[var5][MapConstants.TILES_PER_SQUARE];
            if (var3 !== undefined) {
                var3[var5][MapConstants.TILES_PER_SQUARE + 1] = var3[var5][MapConstants.TILES_PER_SQUARE];
            }
        }
        for (let var6 = 1; var6 < MapConstants.TILES_PER_SQUARE + 1; var6++) {
            var1[MapConstants.TILES_PER_SQUARE + 1][var6] = var1[MapConstants.TILES_PER_SQUARE][var6];
            if (var3 !== undefined) {
                var3[MapConstants.TILES_PER_SQUARE + 1][var6] = var3[MapConstants.TILES_PER_SQUARE][var6];
            }
        }
        if (arg0 === 0) {
            if (var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1] !== 0) {
                var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1];
                var3![MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var3![MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1];
            } else if (var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE] !== 0) {
                var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE];
                var3![MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var3![MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE];
            } else if (var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE] !== 0) {
                var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE];
                var3![MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var3![MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE];
            }
        } else {
            let var7: number[][] | undefined;
            let var8 = arg0 - 1;
            while (var8 >= 0) {
                if (var18![var8] !== undefined) {
                    var7 = var18![var8]!.tileHeights;
                    break;
                }
                var8--;
            }
            if (var7 === undefined) {
                throw new Error('1973 ');
            }
            if (var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1] !== var7[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1]) {
                var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1];
            } else if (var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE] !== var7[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE]) {
                var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE];
            } else if (var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE] !== var7[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE]) {
                var1[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    var1[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE];
            }
        }
    };
    return var3;
};

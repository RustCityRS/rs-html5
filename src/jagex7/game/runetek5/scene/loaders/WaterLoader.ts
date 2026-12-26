import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Packet } from '../../../../bytepacking/Packet';
import type { WaterType } from '../../config/watertype/WaterType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { WaterPatch } from '../../../../graphics/runetek7/water/WaterPatch';
import { Js5Archive } from '../../config/Js5Archive';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { MapFileType } from '../../map/MapFileType';
import { RegionRotate } from '../regions/RegionRotate';

// 858 obf: bootstrap.bko
// 858 obf: bootstrap.bko.a
export class WaterLoader {
    // 858 obf: bootstrap.bko._fcb
    readonly getWaterPatches: () =>
        | {
              waterTypeId: number;
              baseRgba: unknown;
              waveAmplitude: unknown;
              wavelength: unknown;
              edgeFadeDistance: unknown;
              opacityDepth: unknown;
              waveDepth: unknown;
              foamDepth: unknown;
              foamRgba: unknown;
              heightOffset: unknown;
              specularShininess: unknown;
              sunColour: unknown;
              specularFactor: unknown;
              colourEndDistance: unknown;
              colourStartDistance: unknown;
              waterColour: unknown;
              reflectionStrength: unknown;
              secondaryNormalStrength: unknown;
              normalStrength: unknown;
              fresnelBias: unknown;
              diffuseMaterialId: unknown;
              normalMaterialId: unknown;
              materialScale: unknown;
              secondaryDiffuseMaterialId: unknown;
              secondaryNormalMaterialId: unknown;
              secondaryMaterialScale: unknown;
              blendDuration: unknown;
              foamMaterialId: unknown;
              foamMaterialScale: unknown;
              blendMaskMaterialId: unknown;
              blendMaskScale: unknown;
              blendMaskSpeed: unknown;
          }[]
        | null;

    // 858 obf: bootstrap.bko._fce
    readonly method_699: () => boolean;

    // 858 obf: bootstrap.bko.load
    load: (
        arg0: {
            // 858 obf: bootstrap._ubj
            fileReady: (arg0: Js5ArchiveSettings, arg1: number, arg2: number) => boolean;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 858 obf: bootstrap._enn
            getConfigType: (arg0: number, arg1: number) => WaterType;
        }
    ) => boolean;

    // 858 obf: bootstrap.bko._iv
    destroy: () => void;

    // 858 obf: bootstrap.bko.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._cvc
        squareX: number | undefined;
        // 858 obf: bootstrap._cvd
        squareZ: number | undefined;
        // 858 obf: bootstrap._fcc
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1047 ');
        }
        let method_6557: (
            arg0: {
                // 858 obf: bootstrap._ubj
                fileReady: (arg0: Js5ArchiveSettings, arg1: number, arg2: number) => boolean;

                // 858 obf: bootstrap.getFile
                getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet;
            },
            arg1: number,
            arg2: number
        ) =>
            | {
                  patchOrigin: Float32Array;
                  width: number;
                  length: number;
                  rotation: Float32Array;
                  depth: number;
                  flowX: number;
                  flowZ: number;
                  gridSize: number;
                  flowRotation: Float32Array;
                  waterTypeId: number;
              }[]
            | null;
        const var2 = new Float32Array(3);
        const var3 = new Float32Array(3);
        const var4 = new Float32Array(4);
        const var5 = [0, 0, 1];
        let var6: number;
        let var7: number;
        let var8:
            | {
                  // 858 obf: bootstrap._hev
                  squareList: { squareX: number; squareZ: number }[];
                  // 858 obf: bootstrap._heu
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var9:
            | {
                  waterTypeId: number;
                  baseRgba: unknown;
                  waveAmplitude: unknown;
                  wavelength: unknown;
                  edgeFadeDistance: unknown;
                  opacityDepth: unknown;
                  waveDepth: unknown;
                  foamDepth: unknown;
                  foamRgba: unknown;
                  heightOffset: unknown;
                  specularShininess: unknown;
                  sunColour: unknown;
                  specularFactor: unknown;
                  colourEndDistance: unknown;
                  colourStartDistance: unknown;
                  waterColour: unknown;
                  reflectionStrength: unknown;
                  secondaryNormalStrength: unknown;
                  normalStrength: unknown;
                  fresnelBias: unknown;
                  diffuseMaterialId: unknown;
                  normalMaterialId: unknown;
                  materialScale: unknown;
                  secondaryDiffuseMaterialId: unknown;
                  secondaryNormalMaterialId: unknown;
                  secondaryMaterialScale: unknown;
                  blendDuration: unknown;
                  foamMaterialId: unknown;
                  foamMaterialScale: unknown;
                  blendMaskMaterialId: unknown;
                  blendMaskScale: unknown;
                  blendMaskSpeed: unknown;
              }[]
            | null = null;
        let var10: (
            | {
                  patchOrigin: Float32Array;
                  width: number;
                  length: number;
                  rotation: Float32Array;
                  depth: number;
                  flowX: number;
                  flowZ: number;
                  gridSize: number;
                  flowRotation: Float32Array;
                  waterTypeId: number;
              }[]
            | null
        )[];

        var6 = arg0.squareX;
        var7 = arg0.squareZ;
        var8 = arg0.compositeMap as
            | {
                  // 858 obf: bootstrap._hev
                  squareList: { squareX: number; squareZ: number }[];
                  // 858 obf: bootstrap._heu
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; zoneAngle: number }[][][];
              }
            | undefined;
        if (var8 !== undefined) {
            var10 = new Array<
                | {
                      patchOrigin: Float32Array;
                      width: number;
                      length: number;
                      rotation: Float32Array;
                      depth: number;
                      flowX: number;
                      flowZ: number;
                      gridSize: number;
                      flowRotation: Float32Array;
                      waterTypeId: number;
                  }[]
                | null
            >(var8.squareList.length);
        }

        this.getWaterPatches = () => {
            return var9;
        };
        this.method_699 = (): boolean => {
            return var9 !== null;
        };
        this.load = (
            arg0: {
                // 858 obf: bootstrap._ubj
                fileReady: (arg0: Js5ArchiveSettings, arg1: number, arg2: number) => boolean;

                // 858 obf: bootstrap.getFile
                getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet;
            },
            arg1: {
                // 858 obf: bootstrap._enn
                getConfigType: (arg0: number, arg1: number) => WaterType;
            }
        ): boolean => {
            let var1_2:
                | {
                      waterTypeId: number;
                      baseRgba: unknown;
                      waveAmplitude: unknown;
                      wavelength: unknown;
                      edgeFadeDistance: unknown;
                      opacityDepth: unknown;
                      waveDepth: unknown;
                      foamDepth: unknown;
                      foamRgba: unknown;
                      heightOffset: unknown;
                      specularShininess: unknown;
                      sunColour: unknown;
                      specularFactor: unknown;
                      colourEndDistance: unknown;
                      colourStartDistance: unknown;
                      waterColour: unknown;
                      reflectionStrength: unknown;
                      secondaryNormalStrength: unknown;
                      normalStrength: unknown;
                      fresnelBias: unknown;
                      diffuseMaterialId: unknown;
                      normalMaterialId: unknown;
                      materialScale: unknown;
                      secondaryDiffuseMaterialId: unknown;
                      secondaryNormalMaterialId: unknown;
                      secondaryMaterialScale: unknown;
                      blendDuration: unknown;
                      foamMaterialId: unknown;
                      foamMaterialScale: unknown;
                      blendMaskMaterialId: unknown;
                      blendMaskScale: unknown;
                      blendMaskSpeed: unknown;
                  }[]
                | null = null;
            if (var8 === undefined) {
                (var1_2 as
                    | typeof var1_2
                    | {
                          patchOrigin: Float32Array;
                          width: number;
                          length: number;
                          rotation: Float32Array;
                          depth: number;
                          flowX: number;
                          flowZ: number;
                          gridSize: number;
                          flowRotation: Float32Array;
                          waterTypeId: number;
                      }[]
                    | null) = method_6557(arg0, var6, var7);
            } else {
                let var2 = true;
                for (let var3 = 0; var3 < var8.squareList.length; var3++) {
                    if (var10[var3] === undefined) {
                        const var4 = method_6557(arg0, var8.squareList[var3].squareX, var8.squareList[var3].squareZ);
                        if (var4 === null) {
                            var2 = false;
                        } else {
                            var10[var3] = var4;
                        }
                    }
                }
                if (!var2) {
                    return false;
                }
                var1_2 = new Array<{
                    // 858 obf: bootstrap._fcl
                    waterTypeId: number;
                    // 858 obf: bootstrap._fcm
                    baseRgba: unknown;
                    // 858 obf: bootstrap._fco
                    waveAmplitude: unknown;
                    // 858 obf: bootstrap._fcp
                    wavelength: unknown;
                    // 858 obf: bootstrap._fcq
                    edgeFadeDistance: unknown;
                    // 858 obf: bootstrap._fcs
                    opacityDepth: unknown;
                    // 858 obf: bootstrap._fcu
                    waveDepth: unknown;
                    // 858 obf: bootstrap._fcw
                    foamDepth: unknown;
                    // 858 obf: bootstrap._fcx
                    foamRgba: unknown;
                    // 858 obf: bootstrap._fcy
                    heightOffset: unknown;
                    // 858 obf: bootstrap._fda
                    specularShininess: unknown;
                    // 858 obf: bootstrap._dbf
                    sunColour: unknown;
                    // 858 obf: bootstrap._fdb
                    specularFactor: unknown;
                    // 858 obf: bootstrap._fdd
                    colourEndDistance: unknown;
                    // 858 obf: bootstrap._fdf
                    colourStartDistance: unknown;
                    // 858 obf: bootstrap._fdg
                    waterColour: unknown;
                    // 858 obf: bootstrap._fdi
                    reflectionStrength: unknown;
                    // 858 obf: bootstrap._fdk
                    secondaryNormalStrength: unknown;
                    // 858 obf: bootstrap._fdm
                    normalStrength: unknown;
                    // 858 obf: bootstrap._fdo
                    fresnelBias: unknown;
                    // 858 obf: bootstrap._fdp
                    diffuseMaterialId: unknown;
                    // 858 obf: bootstrap._fds
                    normalMaterialId: unknown;
                    // 858 obf: bootstrap._fdt
                    materialScale: unknown;
                    // 858 obf: bootstrap._fdu
                    secondaryDiffuseMaterialId: unknown;
                    // 858 obf: bootstrap._fdv
                    secondaryNormalMaterialId: unknown;
                    // 858 obf: bootstrap._fdw
                    secondaryMaterialScale: unknown;
                    // 858 obf: bootstrap._fdx
                    blendDuration: unknown;
                    // 858 obf: bootstrap._fdz
                    foamMaterialId: unknown;
                    // 858 obf: bootstrap._feb
                    foamMaterialScale: unknown;
                    // 858 obf: bootstrap._fed
                    blendMaskMaterialId: unknown;
                    // 858 obf: bootstrap._fee
                    blendMaskScale: unknown;
                    // 858 obf: bootstrap._feg
                    blendMaskSpeed: unknown;
                }>(0);
                for (let var5 = 0; var5 < MapConstants.LEVELS; var5++) {
                    for (let var6_2 = 0; var6_2 < MapConstants.ZONES_PER_SQUARE; var6_2++) {
                        for (let var7_2 = 0; var7_2 < MapConstants.ZONES_PER_SQUARE; var7_2++) {
                            const var8_2 = var8.clientCompositeZones[var5][var6_2][var7_2];
                            if (var8_2 !== undefined) {
                                const var9_2 = (var8_2.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                                const var10_2 = var9_2 + (MapConstants.TILES_PER_ZONE - 1);
                                const var11 = (var8_2.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                                const var12 = var11 + (MapConstants.TILES_PER_ZONE - 1);
                                const var13 = var10[var8_2.squareIndex];
                                for (let var14 = 0; var14 < var13!.length; var14++) {
                                    const var15 = var13![var14];
                                    const var16 = Math.floor(var15.patchOrigin[0] / MapConstants.FINE_PER_TILE);
                                    const var17 = Math.floor(var15.patchOrigin[2] / MapConstants.FINE_PER_TILE);
                                    if (var16 >= var9_2 && var16 <= var10_2 && var17 >= var11 && var17 <= var12) {
                                        const var18 = var16 % MapConstants.TILES_PER_ZONE;
                                        const var19 = var17 % MapConstants.TILES_PER_ZONE;
                                        const var20 = RegionRotate.regionRotateLocationX(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var21 = RegionRotate.regionRotateLocationZ(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var22 = var6_2 * MapConstants.TILES_PER_ZONE + var20;
                                        const var23 = var7_2 * MapConstants.TILES_PER_ZONE + var21;
                                        const var24 = new WaterPatch() as WaterPatch & {
                                            waterTypeId: number;
                                        };
                                        var24.patchOrigin = new Float32Array([
                                            var22 * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2,
                                            var15.patchOrigin[1],
                                            var23 * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2
                                        ]);
                                        var24.width = var15.width;
                                        var24.length = var15.length;
                                        var24.rotation = var15.rotation;
                                        var24.depth = var15.depth;
                                        var24.flowX = var15.flowX;
                                        var24.flowZ = var15.flowZ;
                                        var24.gridSize = var15.gridSize;
                                        var24.flowRotation = var15.flowRotation;
                                        var24.waterTypeId = var15.waterTypeId;
                                        (var1_2.push as ((arg0: typeof var24) => number) & typeof var1_2.push)(var24);
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (var1_2 === null) {
                return false;
            }
            let var25 = true;
            for (let var26 = 0; var26 < var1_2.length; var26++) {
                const var27 = arg1.getConfigType(Js5ConfigGroup_.WATERTYPE.groupId, var1_2[var26].waterTypeId);
                if (var27 === null) {
                    var25 = false;
                } else {
                    var1_2[var26].baseRgba = var27.getBaseRgba();
                    var1_2[var26].waveAmplitude = var27.getWaveAmplitude();
                    var1_2[var26].wavelength = var27.getWavelength();
                    var1_2[var26].edgeFadeDistance = var27.getEdgeFadeDistance();
                    var1_2[var26].opacityDepth = var27.getOpacityDepth();
                    var1_2[var26].waveDepth = var27.getWaveDepth();
                    var1_2[var26].foamDepth = var27.getFoamDepth();
                    var1_2[var26].foamRgba = var27.getFoamRgba();
                    var1_2[var26].heightOffset = var27.getHeightOffset();
                    var1_2[var26].specularShininess = var27.getSpecularShininess();
                    var1_2[var26].sunColour = var27.method_113();
                    var1_2[var26].specularFactor = var27.getSpecularFactor();
                    var1_2[var26].colourEndDistance = var27.getColourEndDistance();
                    var1_2[var26].colourStartDistance = var27.getColourStartDistance();
                    var1_2[var26].waterColour = var27.getWaterColour();
                    var1_2[var26].reflectionStrength = var27.getReflectionStrength();
                    var1_2[var26].secondaryNormalStrength = var27.getSecondaryNormalStrength();
                    var1_2[var26].normalStrength = var27.getNormalStrength();
                    var1_2[var26].fresnelBias = var27.getFresnelBias();
                    var1_2[var26].diffuseMaterialId = var27.getDiffuseMaterialId();
                    var1_2[var26].normalMaterialId = var27.getNormalMaterialId();
                    var1_2[var26].materialScale = var27.getPrimaryMaterialScale();
                    var1_2[var26].secondaryDiffuseMaterialId = var27.getSecondaryDiffuseMaterialId();
                    var1_2[var26].secondaryNormalMaterialId = var27.getSecondaryNormalMaterialId();
                    var1_2[var26].secondaryMaterialScale = var27.getSecondaryMaterialScale();
                    var1_2[var26].blendDuration = var27.getBlendDuration();
                    var1_2[var26].foamMaterialId = var27.getFoamMaterialId();
                    var1_2[var26].foamMaterialScale = var27.getFoamMaterialScale();
                    var1_2[var26].blendMaskMaterialId = var27.getBlendMaskMaterialId();
                    var1_2[var26].blendMaskScale = var27.getBlendMaskScale();
                    var1_2[var26].blendMaskSpeed = var27.getBlendMaskSpeed();
                    delete (var1_2[var26] as Partial<NonNullable<typeof var1_2>[number]>).waterTypeId;
                }
            }
            if (!var25) {
                return false;
            }
            var9 = var1_2;
            return true;
        };
        this.destroy = (): void => {
            var9 = null;
            if (var10 !== undefined) {
                var10.length = 0;
            }
        };
        method_6557 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2_2 = arg0.fileReady(Js5Archive.JS5_MAPS, var1, MapFileType.WATER_PATCHES);
            if (var2_2 === undefined) {
                return new Array<{
                    patchOrigin: Float32Array;
                    width: number;
                    length: number;
                    rotation: Float32Array;
                    depth: number;
                    flowX: number;
                    flowZ: number;
                    gridSize: number;
                    flowRotation: Float32Array;
                    waterTypeId: number;
                }>(0);
            } else if (var2_2 === false) {
                return null;
            } else {
                const var3_2 = arg0.getFile(Js5Archive.JS5_MAPS, var1, MapFileType.WATER_PATCHES, Js5FetchPriority.COPY);
                const var4_2 = var3_2.g1();
                const var5_2 = new Array<{
                    patchOrigin: Float32Array;
                    width: number;
                    length: number;
                    rotation: Float32Array;
                    depth: number;
                    flowX: number;
                    flowZ: number;
                    gridSize: number;
                    flowRotation: Float32Array;
                    waterTypeId: number;
                }>(var4_2);
                for (let var6 = 0; var6 < var4_2; var6++) {
                    const var7 = var3_2.g1s();
                    const var8 = var3_2.g1s();
                    const var9 = var3_2.g1s();
                    const var10 = var3_2.g1s();
                    const var11 = var3_2.g2s();
                    const var12 = new Float32Array(4);
                    const var13 = mat3_.create();
                    var3_2.gFloatArray(var2);
                    quat4.fromAngleAxis(var2, var3_2.gFloat() * 2 * Math.PI, var12);
                    quat4.normalize(var12);
                    const var14 = var3_2.g2();
                    const var15 = var3_2.g1s() / 50;
                    const var16 = var3_2.g1s() / 50;
                    const var17 = var3_2.g2();
                    const var18 = ((var5_2[var6] as
                        | {
                              patchOrigin: Float32Array;
                              width: number;
                              length: number;
                              rotation: Float32Array;
                              depth: number;
                              flowX: number;
                              flowZ: number;
                              gridSize: number;
                              flowRotation: Float32Array;
                              waterTypeId: number;
                          }
                        | WaterPatch) = new WaterPatch());
                    var18.patchOrigin = new Float32Array([
                        var7 * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2,
                        var11,
                        var8 * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2
                    ]);
                    var18.width = var9 * MapConstants.FINE_PER_TILE;
                    var18.length = var10 * MapConstants.FINE_PER_TILE;
                    var18.rotation = var12;
                    var18.depth = var14;
                    var18.flowX = var15;
                    var18.flowZ = var16;
                    var18.gridSize = 150;
                    vec3.set(var5, var2);
                    vec3.set([var15, 0, var16], var3);
                    vec3.normalize(var3);
                    const var19 = -Math.acos(vec3.dot(var2, var3));
                    vec3.cross(var2, var3);
                    vec3.normalize(var2);
                    quat4.fromAngleAxis(var2, var19, var4);
                    quat4.method_142(var4, var13);
                    var18.flowRotation = var13;
                    (var18 as typeof var18 & { waterTypeId: number }).waterTypeId = var17;
                }
                return var5_2;
            }
        };
    }
}

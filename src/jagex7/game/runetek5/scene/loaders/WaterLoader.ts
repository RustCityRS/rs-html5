import type { class_65 } from '../../../../unidentified/class_65';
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

// 855 obf: bootstrap.blm
// 855 obf: bootstrap.blm.a
export class WaterLoader {
    // 855 obf: bootstrap.blm._fcd
    readonly method_2679: () =>
        | {
              field_2963: unknown;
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

    // 855 obf: bootstrap.blm._fcg
    readonly method_2680: () => boolean;

    // 855 obf: bootstrap.blm.load
    load: (
        arg0: {
            // 855 obf: bootstrap._ucu
            method_778: (arg0: class_65, arg1: number, arg2: number) => boolean;

            // 855 obf: bootstrap.getFile
            getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 855 obf: bootstrap._enb
            method_1317: (arg0: number, arg1: unknown) => WaterType;
        }
    ) => boolean;

    // 855 obf: bootstrap.blm._jd
    method_93: () => void;

    // 855 obf: bootstrap.blm.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._cui
        squareX: number | undefined;
        // 855 obf: bootstrap._cuj
        squareZ: number | undefined;
        // 855 obf: bootstrap._fce
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('974 ');
        }
        let method_7863: (
            arg0: {
                // 855 obf: bootstrap._ucu
                method_778: (arg0: class_65, arg1: number, arg2: number) => boolean;

                // 855 obf: bootstrap.getFile
                getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => Packet;
            },
            arg1: number,
            arg2: number
        ) =>
            | {
                  patchOrigin: Float32Array;
                  width: number;
                  length: number;
                  rotation: Float32Array;
                  depth: unknown;
                  flowX: number;
                  flowZ: number;
                  gridSize: number;
                  flowRotation: Float32Array;
                  field_2963: unknown;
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
                  // 855 obf: bootstrap._hfx
                  squareList: { squareX: number; squareZ: number }[];
                  // 855 obf: bootstrap._hfv
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var9:
            | {
                  field_2963: unknown;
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
                  depth: unknown;
                  flowX: number;
                  flowZ: number;
                  gridSize: number;
                  flowRotation: Float32Array;
                  field_2963: unknown;
              }[]
            | null
        )[];

        var6 = arg0.squareX;
        var7 = arg0.squareZ;
        var8 = arg0.compositeMap as
            | {
                  // 855 obf: bootstrap._hfx
                  squareList: { squareX: number; squareZ: number }[];
                  // 855 obf: bootstrap._hfv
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
                      depth: unknown;
                      flowX: number;
                      flowZ: number;
                      gridSize: number;
                      flowRotation: Float32Array;
                      field_2963: unknown;
                  }[]
                | null
            >(var8.squareList.length);
        }

        this.method_2679 = () => {
            return var9;
        };
        this.method_2680 = (): boolean => {
            return var9 !== null;
        };
        this.load = (
            arg0: {
                // 855 obf: bootstrap._ucu
                method_778: (arg0: class_65, arg1: number, arg2: number) => boolean;

                // 855 obf: bootstrap.getFile
                getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => Packet;
            },
            arg1: {
                // 855 obf: bootstrap._enb
                method_1317: (arg0: number, arg1: unknown) => WaterType;
            }
        ): boolean => {
            let var1_2:
                | {
                      field_2963: unknown;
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
                          depth: unknown;
                          flowX: number;
                          flowZ: number;
                          gridSize: number;
                          flowRotation: Float32Array;
                          field_2963: unknown;
                      }[]
                    | null) = method_7863(arg0, var6, var7);
            } else {
                let var2 = true;
                for (let var3 = 0; var3 < var8.squareList.length; var3++) {
                    if (var10[var3] === undefined) {
                        const var4 = method_7863(arg0, var8.squareList[var3].squareX, var8.squareList[var3].squareZ);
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
                    // 855 obf: bootstrap._fcq
                    field_2963: unknown;
                    // 855 obf: bootstrap._fcr
                    baseRgba: unknown;
                    // 855 obf: bootstrap._fct
                    waveAmplitude: unknown;
                    // 855 obf: bootstrap._fcv
                    wavelength: unknown;
                    // 855 obf: bootstrap._fcx
                    edgeFadeDistance: unknown;
                    // 855 obf: bootstrap._fcy
                    opacityDepth: unknown;
                    // 855 obf: bootstrap._fda
                    waveDepth: unknown;
                    // 855 obf: bootstrap._fdc
                    foamDepth: unknown;
                    // 855 obf: bootstrap._fde
                    foamRgba: unknown;
                    // 855 obf: bootstrap._fdf
                    heightOffset: unknown;
                    // 855 obf: bootstrap._fdg
                    specularShininess: unknown;
                    // 855 obf: bootstrap._dam
                    sunColour: unknown;
                    // 855 obf: bootstrap._fdi
                    specularFactor: unknown;
                    // 855 obf: bootstrap._fdj
                    colourEndDistance: unknown;
                    // 855 obf: bootstrap._fdl
                    colourStartDistance: unknown;
                    // 855 obf: bootstrap._fdm
                    waterColour: unknown;
                    // 855 obf: bootstrap._fdo
                    reflectionStrength: unknown;
                    // 855 obf: bootstrap._fdp
                    secondaryNormalStrength: unknown;
                    // 855 obf: bootstrap._fdq
                    normalStrength: unknown;
                    // 855 obf: bootstrap._fds
                    fresnelBias: unknown;
                    // 855 obf: bootstrap._fdu
                    diffuseMaterialId: unknown;
                    // 855 obf: bootstrap._fdw
                    normalMaterialId: unknown;
                    // 855 obf: bootstrap._fdx
                    materialScale: unknown;
                    // 855 obf: bootstrap._fdz
                    secondaryDiffuseMaterialId: unknown;
                    // 855 obf: bootstrap._feb
                    secondaryNormalMaterialId: unknown;
                    // 855 obf: bootstrap._fec
                    secondaryMaterialScale: unknown;
                    // 855 obf: bootstrap._fed
                    blendDuration: unknown;
                    // 855 obf: bootstrap._fef
                    foamMaterialId: unknown;
                    // 855 obf: bootstrap._feg
                    foamMaterialScale: unknown;
                    // 855 obf: bootstrap._fei
                    blendMaskMaterialId: unknown;
                    // 855 obf: bootstrap._fej
                    blendMaskScale: unknown;
                    // 855 obf: bootstrap._fel
                    blendMaskSpeed: unknown;
                }>(0);
                for (let var5 = 0; var5 < MapConstants.field_722; var5++) {
                    for (let var6_2 = 0; var6_2 < MapConstants.field_1416; var6_2++) {
                        for (let var7_2 = 0; var7_2 < MapConstants.field_1416; var7_2++) {
                            const var8_2 = var8.clientCompositeZones[var5][var6_2][var7_2];
                            if (var8_2 !== undefined) {
                                const var9_2 = (var8_2.zoneX % MapConstants.field_1416) * MapConstants.field_1417;
                                const var10_2 = var9_2 + (MapConstants.field_1417 - 1);
                                const var11 = (var8_2.zoneZ % MapConstants.field_1416) * MapConstants.field_1417;
                                const var12 = var11 + (MapConstants.field_1417 - 1);
                                const var13 = var10[var8_2.squareIndex];
                                for (let var14 = 0; var14 < var13!.length; var14++) {
                                    const var15 = var13![var14];
                                    const var16 = Math.floor(var15.patchOrigin[0] / MapConstants.field_1418);
                                    const var17 = Math.floor(var15.patchOrigin[2] / MapConstants.field_1418);
                                    if (var16 >= var9_2 && var16 <= var10_2 && var17 >= var11 && var17 <= var12) {
                                        const var18 = var16 % MapConstants.field_1417;
                                        const var19 = var17 % MapConstants.field_1417;
                                        const var20 = RegionRotate.method_2647(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var21 = RegionRotate.method_2648(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var22 = var6_2 * MapConstants.field_1417 + var20;
                                        const var23 = var7_2 * MapConstants.field_1417 + var21;
                                        const var24 = new WaterPatch() as WaterPatch & {
                                            field_2963: unknown;
                                        };
                                        var24.patchOrigin = new Float32Array([
                                            var22 * MapConstants.field_1418 + MapConstants.field_1418 / 2,
                                            var15.patchOrigin[1],
                                            var23 * MapConstants.field_1418 + MapConstants.field_1418 / 2
                                        ]);
                                        var24.width = var15.width;
                                        var24.length = var15.length;
                                        var24.rotation = var15.rotation;
                                        var24.depth = var15.depth as number;
                                        var24.flowX = var15.flowX;
                                        var24.flowZ = var15.flowZ;
                                        var24.gridSize = var15.gridSize;
                                        var24.flowRotation = var15.flowRotation;
                                        var24.field_2963 = var15.field_2963;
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
                const var27 = arg1.method_1317(Js5ConfigGroup_.field_384.field_330, var1_2[var26].field_2963);
                if (var27 === null) {
                    var25 = false;
                } else {
                    var1_2[var26].baseRgba = var27.method_2649();
                    var1_2[var26].waveAmplitude = var27.method_2650();
                    var1_2[var26].wavelength = var27.method_2651();
                    var1_2[var26].edgeFadeDistance = var27.method_2652();
                    var1_2[var26].opacityDepth = var27.method_2653();
                    var1_2[var26].waveDepth = var27.method_2654();
                    var1_2[var26].foamDepth = var27.method_2655();
                    var1_2[var26].foamRgba = var27.method_2656();
                    var1_2[var26].heightOffset = var27.method_2657();
                    var1_2[var26].specularShininess = var27.method_2658();
                    var1_2[var26].sunColour = var27.method_45();
                    var1_2[var26].specularFactor = var27.method_2659();
                    var1_2[var26].colourEndDistance = var27.method_2660();
                    var1_2[var26].colourStartDistance = var27.method_2661();
                    var1_2[var26].waterColour = var27.method_2662();
                    var1_2[var26].reflectionStrength = var27.method_2663();
                    var1_2[var26].secondaryNormalStrength = var27.method_2664();
                    var1_2[var26].normalStrength = var27.method_2665();
                    var1_2[var26].fresnelBias = var27.method_2666();
                    var1_2[var26].diffuseMaterialId = var27.method_2667();
                    var1_2[var26].normalMaterialId = var27.method_2668();
                    var1_2[var26].materialScale = var27.method_2669();
                    var1_2[var26].secondaryDiffuseMaterialId = var27.method_2670();
                    var1_2[var26].secondaryNormalMaterialId = var27.method_2671();
                    var1_2[var26].secondaryMaterialScale = var27.method_2672();
                    var1_2[var26].blendDuration = var27.method_2673();
                    var1_2[var26].foamMaterialId = var27.method_2674();
                    var1_2[var26].foamMaterialScale = var27.method_2675();
                    var1_2[var26].blendMaskMaterialId = var27.method_2676();
                    var1_2[var26].blendMaskScale = var27.method_2677();
                    var1_2[var26].blendMaskSpeed = var27.method_2678();
                    delete var1_2[var26].field_2963;
                }
            }
            if (!var25) {
                return false;
            }
            var9 = var1_2;
            return true;
        };
        this.method_93 = (): void => {
            var9 = null;
            if (var10 !== undefined) {
                var10.length = 0;
            }
        };
        method_7863 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2_2 = arg0.method_778(Js5Archive.field_393, var1, MapFileType.field_2792);
            if (var2_2 === undefined) {
                return new Array<{
                    patchOrigin: Float32Array;
                    width: number;
                    length: number;
                    rotation: Float32Array;
                    depth: unknown;
                    flowX: number;
                    flowZ: number;
                    gridSize: number;
                    flowRotation: Float32Array;
                    field_2963: unknown;
                }>(0);
            } else if (var2_2 === false) {
                return null;
            } else {
                const var3_2 = arg0.getFile(Js5Archive.field_393, var1, MapFileType.field_2792, Js5FetchPriority.COPY);
                const var4_2 = var3_2.g1();
                const var5_2 = new Array<{
                    patchOrigin: Float32Array;
                    width: number;
                    length: number;
                    rotation: Float32Array;
                    depth: unknown;
                    flowX: number;
                    flowZ: number;
                    gridSize: number;
                    flowRotation: Float32Array;
                    field_2963: unknown;
                }>(var4_2);
                for (let var6 = 0; var6 < var4_2; var6++) {
                    const var7 = var3_2.method_145();
                    const var8 = var3_2.method_145();
                    const var9 = var3_2.method_145();
                    const var10 = var3_2.method_145();
                    const var11 = var3_2.method_647();
                    const var12 = new Float32Array(4);
                    const var13 = mat3_.create();
                    var3_2.method_660(var2);
                    quat4.method_781(var2, var3_2.method_144() * 2 * Math.PI, var12);
                    quat4.normalize(var12);
                    const var14 = var3_2.method_142();
                    const var15 = var3_2.method_145() / 50;
                    const var16 = var3_2.method_145() / 50;
                    const var17 = var3_2.method_142();
                    const var18 = ((var5_2[var6] as
                        | {
                              patchOrigin: Float32Array;
                              width: number;
                              length: number;
                              rotation: Float32Array;
                              depth: unknown;
                              flowX: number;
                              flowZ: number;
                              gridSize: number;
                              flowRotation: Float32Array;
                              field_2963: unknown;
                          }
                        | WaterPatch) = new WaterPatch());
                    var18.patchOrigin = new Float32Array([
                        var7 * MapConstants.field_1418 + MapConstants.field_1418 / 2,
                        var11,
                        var8 * MapConstants.field_1418 + MapConstants.field_1418 / 2
                    ]);
                    var18.width = var9 * MapConstants.field_1418;
                    var18.length = var10 * MapConstants.field_1418;
                    var18.rotation = var12;
                    var18.depth = var14;
                    var18.flowX = var15;
                    var18.flowZ = var16;
                    var18.gridSize = 150;
                    vec3.set(var5, var2);
                    vec3.set([var15, 0, var16], var3);
                    (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                    const var19 = -Math.acos(
                        (vec3.method_330 as ((arg0: typeof var2, arg1: typeof var3) => number) & typeof vec3.method_330)(var2, var3)
                    );
                    (vec3.method_328 as ((arg0: typeof var2, arg1: typeof var3) => number[]) & typeof vec3.method_328)(var2, var3);
                    (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                    quat4.method_781(var2, var19, var4);
                    quat4.method_338(var4, var13);
                    var18.flowRotation = var13;
                    (var18 as typeof var18 & { field_2963: unknown }).field_2963 = var17;
                }
                return var5_2;
            }
        };
    }
}

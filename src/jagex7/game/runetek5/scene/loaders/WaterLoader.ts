import type { class_25 } from '../../../../unidentified/class_25';
import type { Packet } from '../../../../bytepacking/Packet';
import type { class_106 } from '../../../../unidentified/class_106';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_168 } from '../../../../unidentified/class_168';
import { Js5Archive } from '../../config/Js5Archive';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { MapFileType } from '../../map/MapFileType';
import { RegionRotate } from '../regions/RegionRotate';

// 789 obf: bootstrap.bxx
// 789 obf: bootstrap.bxx.a
export class WaterLoader {
    // 789 obf: bootstrap.bxx._fce
    readonly method_3128: () =>
        | {
              field_3390: unknown;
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
              materialScale: unknown;
              secondaryDiffuseMaterialId: unknown;
              secondaryMaterialScale: unknown;
              blendDuration: unknown;
              foamMaterialId: unknown;
              foamMaterialScale: unknown;
              blendMaskMaterialId: unknown;
              blendMaskScale: unknown;
              blendMaskSpeed: unknown;
          }[]
        | null;

    // 789 obf: bootstrap.bxx._fci
    readonly method_2051: () => boolean;

    // 789 obf: bootstrap.bxx.load
    load: (
        arg0: {
            // 789 obf: bootstrap._tck
            method_858: (arg0: class_25, arg1: number, arg2: number) => boolean;

            // 789 obf: bootstrap.getFile
            getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 789 obf: bootstrap._enp
            method_1493: (arg0: number, arg1: unknown) => class_106;
        }
    ) => boolean;

    // 789 obf: bootstrap.bxx._jc
    method_135: () => void;

    // 789 obf: bootstrap.bxx.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._ctn
        squareX: number | undefined;
        // 789 obf: bootstrap._ctp
        squareZ: number | undefined;
        // 789 obf: bootstrap._fcg
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('616 ');
        }
        let method_7758: (
            arg0: {
                // 789 obf: bootstrap._tck
                method_858: (arg0: class_25, arg1: number, arg2: number) => boolean;

                // 789 obf: bootstrap.getFile
                getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => Packet;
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
                  field_3390: unknown;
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
                  // 789 obf: bootstrap._hbl
                  squareList: { squareX: number; squareZ: number }[];
                  // 789 obf: bootstrap._hbj
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var9:
            | {
                  field_3390: unknown;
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
                  materialScale: unknown;
                  secondaryDiffuseMaterialId: unknown;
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
                  field_3390: unknown;
              }[]
            | null
        )[];

        var6 = arg0.squareX;
        var7 = arg0.squareZ;
        var8 = arg0.compositeMap as
            | {
                  // 789 obf: bootstrap._hbl
                  squareList: { squareX: number; squareZ: number }[];
                  // 789 obf: bootstrap._hbj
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
                      field_3390: unknown;
                  }[]
                | null
            >(var8.squareList.length);
        }

        this.method_3128 = () => {
            return var9;
        };
        this.method_2051 = (): boolean => {
            return var9 !== null;
        };
        this.load = (
            arg0: {
                // 789 obf: bootstrap._tck
                method_858: (arg0: class_25, arg1: number, arg2: number) => boolean;

                // 789 obf: bootstrap.getFile
                getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => Packet;
            },
            arg1: {
                // 789 obf: bootstrap._enp
                method_1493: (arg0: number, arg1: unknown) => class_106;
            }
        ): boolean => {
            let var1_2:
                | {
                      field_3390: unknown;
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
                      materialScale: unknown;
                      secondaryDiffuseMaterialId: unknown;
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
                          field_3390: unknown;
                      }[]
                    | null) = method_7758(arg0, var6, var7);
            } else {
                let var2 = true;
                for (let var3 = 0; var3 < var8.squareList.length; var3++) {
                    if (var10[var3] === undefined) {
                        const var4 = method_7758(arg0, var8.squareList[var3].squareX, var8.squareList[var3].squareZ);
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
                    // 789 obf: bootstrap._fcr
                    field_3390: unknown;
                    // 789 obf: bootstrap._fcs
                    baseRgba: unknown;
                    // 789 obf: bootstrap._fcu
                    waveAmplitude: unknown;
                    // 789 obf: bootstrap._fcw
                    wavelength: unknown;
                    // 789 obf: bootstrap._fcy
                    edgeFadeDistance: unknown;
                    // 789 obf: bootstrap._fcz
                    opacityDepth: unknown;
                    // 789 obf: bootstrap._fdb
                    waveDepth: unknown;
                    // 789 obf: bootstrap._fdd
                    foamDepth: unknown;
                    // 789 obf: bootstrap._fdf
                    foamRgba: unknown;
                    // 789 obf: bootstrap._fdg
                    heightOffset: unknown;
                    // 789 obf: bootstrap._fdi
                    specularShininess: unknown;
                    // 789 obf: bootstrap._dau
                    sunColour: unknown;
                    // 789 obf: bootstrap._fdk
                    specularFactor: unknown;
                    // 789 obf: bootstrap._fdl
                    colourEndDistance: unknown;
                    // 789 obf: bootstrap._fdn
                    colourStartDistance: unknown;
                    // 789 obf: bootstrap._fdp
                    waterColour: unknown;
                    // 789 obf: bootstrap._fdq
                    reflectionStrength: unknown;
                    // 789 obf: bootstrap._fdt
                    secondaryNormalStrength: unknown;
                    // 789 obf: bootstrap._fdu
                    normalStrength: unknown;
                    // 789 obf: bootstrap._fdv
                    fresnelBias: unknown;
                    // 789 obf: bootstrap._fdw
                    diffuseMaterialId: unknown;
                    // 789 obf: bootstrap._fdx
                    materialScale: unknown;
                    // 789 obf: bootstrap._fdy
                    secondaryDiffuseMaterialId: unknown;
                    // 789 obf: bootstrap._fea
                    secondaryMaterialScale: unknown;
                    // 789 obf: bootstrap._feb
                    blendDuration: unknown;
                    // 789 obf: bootstrap._fed
                    foamMaterialId: unknown;
                    // 789 obf: bootstrap._fef
                    foamMaterialScale: unknown;
                    // 789 obf: bootstrap._feg
                    blendMaskMaterialId: unknown;
                    // 789 obf: bootstrap._feh
                    blendMaskScale: unknown;
                    // 789 obf: bootstrap._fei
                    blendMaskSpeed: unknown;
                }>(0);
                for (let var5 = 0; var5 < MapConstants.field_98; var5++) {
                    for (let var6_2 = 0; var6_2 < MapConstants.field_99; var6_2++) {
                        for (let var7_2 = 0; var7_2 < MapConstants.field_99; var7_2++) {
                            const var8_2 = var8.clientCompositeZones[var5][var6_2][var7_2];
                            if (var8_2 !== undefined) {
                                const var9_2 = (var8_2.zoneX % MapConstants.field_99) * MapConstants.field_100;
                                const var10_2 = var9_2 + (MapConstants.field_100 - 1);
                                const var11 = (var8_2.zoneZ % MapConstants.field_99) * MapConstants.field_100;
                                const var12 = var11 + (MapConstants.field_100 - 1);
                                const var13 = var10[var8_2.squareIndex];
                                for (let var14 = 0; var14 < var13!.length; var14++) {
                                    const var15 = var13![var14];
                                    const var16 = Math.floor(var15.patchOrigin[0] / MapConstants.field_101);
                                    const var17 = Math.floor(var15.patchOrigin[2] / MapConstants.field_101);
                                    if (var16 >= var9_2 && var16 <= var10_2 && var17 >= var11 && var17 <= var12) {
                                        const var18 = var16 % MapConstants.field_100;
                                        const var19 = var17 % MapConstants.field_100;
                                        const var20 = RegionRotate.method_3126(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var21 = RegionRotate.method_3127(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var22 = var6_2 * MapConstants.field_100 + var20;
                                        const var23 = var7_2 * MapConstants.field_100 + var21;
                                        const var24 = new class_168() as class_168 & {
                                            field_3390: unknown;
                                        };
                                        var24.patchOrigin = new Float32Array([
                                            var22 * MapConstants.field_101 + MapConstants.field_101 / 2,
                                            var15.patchOrigin[1],
                                            var23 * MapConstants.field_101 + MapConstants.field_101 / 2
                                        ]);
                                        var24.width = var15.width;
                                        var24.length = var15.length;
                                        var24.rotation = var15.rotation;
                                        var24.depth = var15.depth as number;
                                        var24.flowX = var15.flowX;
                                        var24.flowZ = var15.flowZ;
                                        var24.gridSize = var15.gridSize;
                                        var24.flowRotation = var15.flowRotation;
                                        var24.field_3390 = var15.field_3390;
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
                const var27 = arg1.method_1493(Js5ConfigGroup_.field_534.field_480, var1_2[var26].field_3390);
                if (var27 === null) {
                    var25 = false;
                } else {
                    var1_2[var26].baseRgba = var27.method_2871();
                    var1_2[var26].waveAmplitude = var27.method_2866();
                    var1_2[var26].wavelength = var27.method_2867();
                    var1_2[var26].edgeFadeDistance = var27.method_2868();
                    var1_2[var26].opacityDepth = var27.method_2869();
                    var1_2[var26].waveDepth = var27.method_2870();
                    var1_2[var26].foamDepth = var27.method_2872();
                    var1_2[var26].foamRgba = var27.method_2873();
                    var1_2[var26].heightOffset = var27.method_2874();
                    var1_2[var26].specularShininess = var27.method_2875();
                    var1_2[var26].sunColour = var27.method_85();
                    var1_2[var26].specularFactor = var27.method_2876();
                    var1_2[var26].colourEndDistance = var27.method_2864();
                    var1_2[var26].colourStartDistance = var27.method_2865();
                    var1_2[var26].waterColour = var27.method_2863();
                    var1_2[var26].reflectionStrength = var27.method_2859();
                    var1_2[var26].secondaryNormalStrength = var27.method_2860();
                    var1_2[var26].normalStrength = var27.method_2861();
                    var1_2[var26].fresnelBias = var27.method_2862();
                    var1_2[var26].diffuseMaterialId = var27.method_2849();
                    var1_2[var26].materialScale = var27.method_2850();
                    var1_2[var26].secondaryDiffuseMaterialId = var27.method_2851();
                    var1_2[var26].secondaryMaterialScale = var27.method_2852();
                    var1_2[var26].blendDuration = var27.method_2853();
                    var1_2[var26].foamMaterialId = var27.method_2857();
                    var1_2[var26].foamMaterialScale = var27.method_2858();
                    var1_2[var26].blendMaskMaterialId = var27.method_2854();
                    var1_2[var26].blendMaskScale = var27.method_2855();
                    var1_2[var26].blendMaskSpeed = var27.method_2856();
                    delete var1_2[var26].field_3390;
                }
            }
            if (!var25) {
                return false;
            }
            var9 = var1_2;
            return true;
        };
        this.method_135 = (): void => {
            var9 = null;
            if (var10 !== undefined) {
                var10.length = 0;
            }
        };
        method_7758 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2_2 = arg0.method_858(Js5Archive.field_276, var1, MapFileType.field_3279);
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
                    field_3390: unknown;
                }>(0);
            } else if (var2_2 === false) {
                return null;
            } else {
                const var3_2 = arg0.getFile(Js5Archive.field_276, var1, MapFileType.field_3279, Js5FetchPriority.COPY);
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
                    field_3390: unknown;
                }>(var4_2);
                for (let var6 = 0; var6 < var4_2; var6++) {
                    const var7 = var3_2.method_48();
                    const var8 = var3_2.method_48();
                    const var9 = var3_2.method_48();
                    const var10 = var3_2.method_48();
                    const var11 = var3_2.method_292();
                    const var12 = new Float32Array(4);
                    const var13 = mat3_.create();
                    var3_2.method_304(var2);
                    quat4.method_567(var2, var3_2.method_47() * 2 * Math.PI, var12);
                    quat4.normalize(var12);
                    const var14 = var3_2.method_46();
                    const var15 = var3_2.method_48() / 50;
                    const var16 = var3_2.method_48() / 50;
                    const var17 = var3_2.method_46();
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
                              field_3390: unknown;
                          }
                        | class_168) = new class_168());
                    var18.patchOrigin = new Float32Array([
                        var7 * MapConstants.field_101 + MapConstants.field_101 / 2,
                        var11,
                        var8 * MapConstants.field_101 + MapConstants.field_101 / 2
                    ]);
                    var18.width = var9 * MapConstants.field_101;
                    var18.length = var10 * MapConstants.field_101;
                    var18.rotation = var12;
                    var18.depth = var14;
                    var18.flowX = var15;
                    var18.flowZ = var16;
                    var18.gridSize = 150;
                    vec3.set(var5, var2);
                    vec3.set([var15, 0, var16], var3);
                    (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                    const var19 = -Math.acos(
                        (vec3.method_375 as ((arg0: typeof var2, arg1: typeof var3) => number) & typeof vec3.method_375)(var2, var3)
                    );
                    (vec3.method_373 as ((arg0: typeof var2, arg1: typeof var3) => number[]) & typeof vec3.method_373)(var2, var3);
                    (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                    quat4.method_567(var2, var19, var4);
                    quat4.method_417(var4, var13);
                    var18.flowRotation = var13;
                    (var18 as typeof var18 & { field_3390: unknown }).field_3390 = var17;
                }
                return var5_2;
            }
        };
    }
}

import type { class_136 } from '../../../../unidentified/class_136';
import type { Packet } from '../../../../bytepacking/Packet';
import type { class_39 } from '../../../../unidentified/class_39';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_142 } from '../../../../unidentified/class_142';
import { Js5Archive } from '../../config/Js5Archive';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { MapFileType } from '../../map/MapFileType';
import { RegionRotate } from '../regions/RegionRotate';

// 783 obf: bootstrap.bur
// 783 obf: bootstrap.bur.a
export class WaterLoader {
    // 783 obf: bootstrap.bur._fab
    readonly method_2727: () =>
        | {
              field_3465: unknown;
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

    // 783 obf: bootstrap.bur._faf
    readonly method_3065: () => boolean;

    // 783 obf: bootstrap.bur.load
    load: (
        arg0: {
            // 783 obf: bootstrap._ssf
            method_582: (arg0: class_136, arg1: number, arg2: number) => boolean;

            // 783 obf: bootstrap.getFile
            getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 783 obf: bootstrap._elb
            method_2019: (arg0: number, arg1: unknown) => class_39;
        }
    ) => boolean;

    // 783 obf: bootstrap.bur._it
    method_68: () => void;

    // 783 obf: bootstrap.bur.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._cst
        squareX: number | undefined;
        // 783 obf: bootstrap._csu
        squareZ: number | undefined;
        // 783 obf: bootstrap._fad
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1078 ');
        }
        let method_7640: (
            arg0: {
                // 783 obf: bootstrap._ssf
                method_582: (arg0: class_136, arg1: number, arg2: number) => boolean;

                // 783 obf: bootstrap.getFile
                getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => Packet;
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
                  field_3465: unknown;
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
                  // 783 obf: bootstrap._gyx
                  squareList: { squareX: number; squareZ: number }[];
                  // 783 obf: bootstrap._gyw
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var9:
            | {
                  field_3465: unknown;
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
                  field_3465: unknown;
              }[]
            | null
        )[];

        var6 = arg0.squareX;
        var7 = arg0.squareZ;
        var8 = arg0.compositeMap as
            | {
                  // 783 obf: bootstrap._gyx
                  squareList: { squareX: number; squareZ: number }[];
                  // 783 obf: bootstrap._gyw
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
                      field_3465: unknown;
                  }[]
                | null
            >(var8.squareList.length);
        }

        this.method_2727 = () => {
            return var9;
        };
        this.method_3065 = (): boolean => {
            return var9 !== null;
        };
        this.load = (
            arg0: {
                // 783 obf: bootstrap._ssf
                method_582: (arg0: class_136, arg1: number, arg2: number) => boolean;

                // 783 obf: bootstrap.getFile
                getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => Packet;
            },
            arg1: {
                // 783 obf: bootstrap._elb
                method_2019: (arg0: number, arg1: unknown) => class_39;
            }
        ): boolean => {
            let var1_2:
                | {
                      field_3465: unknown;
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
                          field_3465: unknown;
                      }[]
                    | null) = method_7640(arg0, var6, var7);
            } else {
                let var2 = true;
                for (let var3 = 0; var3 < var8.squareList.length; var3++) {
                    if (var10[var3] === undefined) {
                        const var4 = method_7640(arg0, var8.squareList[var3].squareX, var8.squareList[var3].squareZ);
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
                    // 783 obf: bootstrap._fap
                    field_3465: unknown;
                    // 783 obf: bootstrap._faq
                    baseRgba: unknown;
                    // 783 obf: bootstrap._fas
                    waveAmplitude: unknown;
                    // 783 obf: bootstrap._fau
                    wavelength: unknown;
                    // 783 obf: bootstrap._faw
                    edgeFadeDistance: unknown;
                    // 783 obf: bootstrap._fax
                    opacityDepth: unknown;
                    // 783 obf: bootstrap._faz
                    waveDepth: unknown;
                    // 783 obf: bootstrap._fbb
                    foamDepth: unknown;
                    // 783 obf: bootstrap._fbd
                    foamRgba: unknown;
                    // 783 obf: bootstrap._fbe
                    heightOffset: unknown;
                    // 783 obf: bootstrap._fbg
                    specularShininess: unknown;
                    // 783 obf: bootstrap._czl
                    sunColour: unknown;
                    // 783 obf: bootstrap._fbh
                    specularFactor: unknown;
                    // 783 obf: bootstrap._fbi
                    colourEndDistance: unknown;
                    // 783 obf: bootstrap._fbj
                    colourStartDistance: unknown;
                    // 783 obf: bootstrap._fbl
                    waterColour: unknown;
                    // 783 obf: bootstrap._fbn
                    reflectionStrength: unknown;
                    // 783 obf: bootstrap._fbp
                    secondaryNormalStrength: unknown;
                    // 783 obf: bootstrap._fbr
                    normalStrength: unknown;
                    // 783 obf: bootstrap._fbs
                    fresnelBias: unknown;
                    // 783 obf: bootstrap._fbt
                    diffuseMaterialId: unknown;
                    // 783 obf: bootstrap._fbu
                    materialScale: unknown;
                    // 783 obf: bootstrap._fbw
                    secondaryDiffuseMaterialId: unknown;
                    // 783 obf: bootstrap._fbx
                    secondaryMaterialScale: unknown;
                    // 783 obf: bootstrap._fby
                    blendDuration: unknown;
                    // 783 obf: bootstrap._fca
                    foamMaterialId: unknown;
                    // 783 obf: bootstrap._fcc
                    foamMaterialScale: unknown;
                    // 783 obf: bootstrap._fce
                    blendMaskMaterialId: unknown;
                    // 783 obf: bootstrap._fcf
                    blendMaskScale: unknown;
                    // 783 obf: bootstrap._fch
                    blendMaskSpeed: unknown;
                }>(0);
                for (let var5 = 0; var5 < MapConstants.field_373; var5++) {
                    for (let var6_2 = 0; var6_2 < MapConstants.field_1584; var6_2++) {
                        for (let var7_2 = 0; var7_2 < MapConstants.field_1584; var7_2++) {
                            const var8_2 = var8.clientCompositeZones[var5][var6_2][var7_2];
                            if (var8_2 !== undefined) {
                                const var9_2 = (var8_2.zoneX % MapConstants.field_1584) * MapConstants.field_1585;
                                const var10_2 = var9_2 + (MapConstants.field_1585 - 1);
                                const var11 = (var8_2.zoneZ % MapConstants.field_1584) * MapConstants.field_1585;
                                const var12 = var11 + (MapConstants.field_1585 - 1);
                                const var13 = var10[var8_2.squareIndex];
                                for (let var14 = 0; var14 < var13!.length; var14++) {
                                    const var15 = var13![var14];
                                    const var16 = Math.floor(var15.patchOrigin[0] / MapConstants.field_1586);
                                    const var17 = Math.floor(var15.patchOrigin[2] / MapConstants.field_1586);
                                    if (var16 >= var9_2 && var16 <= var10_2 && var17 >= var11 && var17 <= var12) {
                                        const var18 = var16 % MapConstants.field_1585;
                                        const var19 = var17 % MapConstants.field_1585;
                                        const var20 = RegionRotate.method_3133(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var21 = RegionRotate.method_3134(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var22 = var6_2 * MapConstants.field_1585 + var20;
                                        const var23 = var7_2 * MapConstants.field_1585 + var21;
                                        const var24 = new class_142() as class_142 & {
                                            field_3465: unknown;
                                        };
                                        var24.patchOrigin = new Float32Array([
                                            var22 * MapConstants.field_1586 + MapConstants.field_1586 / 2,
                                            var15.patchOrigin[1],
                                            var23 * MapConstants.field_1586 + MapConstants.field_1586 / 2
                                        ]);
                                        var24.width = var15.width;
                                        var24.length = var15.length;
                                        var24.rotation = var15.rotation;
                                        var24.depth = var15.depth as number;
                                        var24.flowX = var15.flowX;
                                        var24.flowZ = var15.flowZ;
                                        var24.gridSize = var15.gridSize;
                                        var24.flowRotation = var15.flowRotation;
                                        var24.field_3465 = var15.field_3465;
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
                const var27 = arg1.method_2019(Js5ConfigGroup_.field_1170.field_634, var1_2[var26].field_3465);
                if (var27 === null) {
                    var25 = false;
                } else {
                    var1_2[var26].baseRgba = var27.method_3143();
                    var1_2[var26].waveAmplitude = var27.method_3144();
                    var1_2[var26].wavelength = var27.method_3145();
                    var1_2[var26].edgeFadeDistance = var27.method_3146();
                    var1_2[var26].opacityDepth = var27.method_3147();
                    var1_2[var26].waveDepth = var27.method_3148();
                    var1_2[var26].foamDepth = var27.method_3149();
                    var1_2[var26].foamRgba = var27.method_3150();
                    var1_2[var26].heightOffset = var27.method_3151();
                    var1_2[var26].specularShininess = var27.method_3152();
                    var1_2[var26].sunColour = var27.method_858();
                    var1_2[var26].specularFactor = var27.method_3153();
                    var1_2[var26].colourEndDistance = var27.method_3154();
                    var1_2[var26].colourStartDistance = var27.method_3155();
                    var1_2[var26].waterColour = var27.method_3156();
                    var1_2[var26].reflectionStrength = var27.method_3157();
                    var1_2[var26].secondaryNormalStrength = var27.method_3158();
                    var1_2[var26].normalStrength = var27.method_3159();
                    var1_2[var26].fresnelBias = var27.method_3160();
                    var1_2[var26].diffuseMaterialId = var27.method_3161();
                    var1_2[var26].materialScale = var27.method_3162();
                    var1_2[var26].secondaryDiffuseMaterialId = var27.method_3163();
                    var1_2[var26].secondaryMaterialScale = var27.method_3164();
                    var1_2[var26].blendDuration = var27.method_3165();
                    var1_2[var26].foamMaterialId = var27.method_3166();
                    var1_2[var26].foamMaterialScale = var27.method_3167();
                    var1_2[var26].blendMaskMaterialId = var27.method_3168();
                    var1_2[var26].blendMaskScale = var27.method_3169();
                    var1_2[var26].blendMaskSpeed = var27.method_3170();
                    delete var1_2[var26].field_3465;
                }
            }
            if (!var25) {
                return false;
            }
            var9 = var1_2;
            return true;
        };
        this.method_68 = (): void => {
            var9 = null;
            if (var10 !== undefined) {
                var10.length = 0;
            }
        };
        method_7640 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2_2 = arg0.method_582(Js5Archive.field_995, var1, MapFileType.field_3315);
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
                    field_3465: unknown;
                }>(0);
            } else if (var2_2 === false) {
                return null;
            } else {
                const var3_2 = arg0.getFile(Js5Archive.field_995, var1, MapFileType.field_3315, Js5FetchPriority.COPY);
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
                    field_3465: unknown;
                }>(var4_2);
                for (let var6 = 0; var6 < var4_2; var6++) {
                    const var7 = var3_2.method_189();
                    const var8 = var3_2.method_189();
                    const var9 = var3_2.method_189();
                    const var10 = var3_2.method_189();
                    const var11 = var3_2.method_188();
                    const var12 = new Float32Array(4);
                    const var13 = mat3_.create();
                    var3_2.method_482(var2);
                    quat4.method_626(var2, var3_2.method_481() * 2 * Math.PI, var12);
                    quat4.normalize(var12);
                    const var14 = var3_2.method_171();
                    const var15 = var3_2.method_189() / 50;
                    const var16 = var3_2.method_189() / 50;
                    const var17 = var3_2.method_171();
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
                              field_3465: unknown;
                          }
                        | class_142) = new class_142());
                    var18.patchOrigin = new Float32Array([
                        var7 * MapConstants.field_1586 + MapConstants.field_1586 / 2,
                        var11,
                        var8 * MapConstants.field_1586 + MapConstants.field_1586 / 2
                    ]);
                    var18.width = var9 * MapConstants.field_1586;
                    var18.length = var10 * MapConstants.field_1586;
                    var18.rotation = var12;
                    var18.depth = var14;
                    var18.flowX = var15;
                    var18.flowZ = var16;
                    var18.gridSize = 150;
                    vec3.set(var5, var2);
                    vec3.set([var15, 0, var16], var3);
                    (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                    const var19 = -Math.acos(
                        (vec3.method_602 as ((arg0: typeof var2, arg1: typeof var3) => number) & typeof vec3.method_602)(var2, var3)
                    );
                    (vec3.method_600 as ((arg0: typeof var2, arg1: typeof var3) => number[]) & typeof vec3.method_600)(var2, var3);
                    (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                    quat4.method_626(var2, var19, var4);
                    quat4.method_610(var4, var13);
                    var18.flowRotation = var13;
                    (var18 as typeof var18 & { field_3465: unknown }).field_3465 = var17;
                }
                return var5_2;
            }
        };
    }
}

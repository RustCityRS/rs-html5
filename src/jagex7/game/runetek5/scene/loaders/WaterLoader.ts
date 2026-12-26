import type { class_86 } from '../../../../unidentified/class_86';
import type { Packet } from '../../../../bytepacking/Packet';
import type { class_20 } from '../../../../unidentified/class_20';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_153 } from '../../../../unidentified/class_153';
import { Js5Archive } from '../../config/Js5Archive';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { MapFileType } from '../../map/MapFileType';
import { RegionRotate } from '../regions/RegionRotate';

// 822 obf: bootstrap.dc
// 822 obf: bootstrap.dc.a
export class WaterLoader {
    // 822 obf: bootstrap.dc._fft
    readonly method_3669: () =>
        | {
              field_3733: unknown;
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

    // 822 obf: bootstrap.dc._ffw
    readonly method_2250: () => boolean;

    // 822 obf: bootstrap.dc.load
    load: (
        arg0: {
            // 822 obf: bootstrap._tqo
            method_581: (arg0: class_86, arg1: number, arg2: number) => boolean;

            // 822 obf: bootstrap.getFile
            getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 822 obf: bootstrap._eqe
            method_1505: (arg0: number, arg1: unknown) => class_20;
        }
    ) => boolean;

    // 822 obf: bootstrap.dc._jk
    method_150: () => void;

    // 822 obf: bootstrap.dc.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._cuk
        squareX: number | undefined;
        // 822 obf: bootstrap._cul
        squareZ: number | undefined;
        // 822 obf: bootstrap._ffu
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('920 ');
        }
        let method_7934: (
            arg0: {
                // 822 obf: bootstrap._tqo
                method_581: (arg0: class_86, arg1: number, arg2: number) => boolean;

                // 822 obf: bootstrap.getFile
                getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => Packet;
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
                  field_3733: unknown;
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
                  // 822 obf: bootstrap._hfe
                  squareList: { squareX: number; squareZ: number }[];
                  // 822 obf: bootstrap._hfd
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var9:
            | {
                  field_3733: unknown;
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
                  field_3733: unknown;
              }[]
            | null
        )[];

        var6 = arg0.squareX;
        var7 = arg0.squareZ;
        var8 = arg0.compositeMap as
            | {
                  // 822 obf: bootstrap._hfe
                  squareList: { squareX: number; squareZ: number }[];
                  // 822 obf: bootstrap._hfd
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
                      field_3733: unknown;
                  }[]
                | null
            >(var8.squareList.length);
        }

        this.method_3669 = () => {
            return var9;
        };
        this.method_2250 = (): boolean => {
            return var9 !== null;
        };
        this.load = (
            arg0: {
                // 822 obf: bootstrap._tqo
                method_581: (arg0: class_86, arg1: number, arg2: number) => boolean;

                // 822 obf: bootstrap.getFile
                getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => Packet;
            },
            arg1: {
                // 822 obf: bootstrap._eqe
                method_1505: (arg0: number, arg1: unknown) => class_20;
            }
        ): boolean => {
            let var1_2:
                | {
                      field_3733: unknown;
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
                          field_3733: unknown;
                      }[]
                    | null) = method_7934(arg0, var6, var7);
            } else {
                let var2 = true;
                for (let var3 = 0; var3 < var8.squareList.length; var3++) {
                    if (var10[var3] === undefined) {
                        const var4 = method_7934(arg0, var8.squareList[var3].squareX, var8.squareList[var3].squareZ);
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
                    // 822 obf: bootstrap._fgd
                    field_3733: unknown;
                    // 822 obf: bootstrap._fge
                    baseRgba: unknown;
                    // 822 obf: bootstrap._fgf
                    waveAmplitude: unknown;
                    // 822 obf: bootstrap._fgg
                    wavelength: unknown;
                    // 822 obf: bootstrap._fgh
                    edgeFadeDistance: unknown;
                    // 822 obf: bootstrap._fgj
                    opacityDepth: unknown;
                    // 822 obf: bootstrap._fgk
                    waveDepth: unknown;
                    // 822 obf: bootstrap._fgl
                    foamDepth: unknown;
                    // 822 obf: bootstrap._fgm
                    foamRgba: unknown;
                    // 822 obf: bootstrap._fgo
                    heightOffset: unknown;
                    // 822 obf: bootstrap._fgq
                    specularShininess: unknown;
                    // 822 obf: bootstrap._dbm
                    sunColour: unknown;
                    // 822 obf: bootstrap._fgr
                    specularFactor: unknown;
                    // 822 obf: bootstrap._fgs
                    colourEndDistance: unknown;
                    // 822 obf: bootstrap._fgt
                    colourStartDistance: unknown;
                    // 822 obf: bootstrap._fgv
                    waterColour: unknown;
                    // 822 obf: bootstrap._fgx
                    reflectionStrength: unknown;
                    // 822 obf: bootstrap._fgy
                    secondaryNormalStrength: unknown;
                    // 822 obf: bootstrap._fha
                    normalStrength: unknown;
                    // 822 obf: bootstrap._fhb
                    fresnelBias: unknown;
                    // 822 obf: bootstrap._fhc
                    diffuseMaterialId: unknown;
                    // 822 obf: bootstrap._fhe
                    materialScale: unknown;
                    // 822 obf: bootstrap._fhg
                    secondaryDiffuseMaterialId: unknown;
                    // 822 obf: bootstrap._fhh
                    secondaryMaterialScale: unknown;
                    // 822 obf: bootstrap._fhi
                    blendDuration: unknown;
                    // 822 obf: bootstrap._fhk
                    foamMaterialId: unknown;
                    // 822 obf: bootstrap._fhl
                    foamMaterialScale: unknown;
                    // 822 obf: bootstrap._fhn
                    blendMaskMaterialId: unknown;
                    // 822 obf: bootstrap._fhp
                    blendMaskScale: unknown;
                    // 822 obf: bootstrap._fhq
                    blendMaskSpeed: unknown;
                }>(0);
                for (let var5 = 0; var5 < MapConstants.field_387; var5++) {
                    for (let var6_2 = 0; var6_2 < MapConstants.field_1131; var6_2++) {
                        for (let var7_2 = 0; var7_2 < MapConstants.field_1131; var7_2++) {
                            const var8_2 = var8.clientCompositeZones[var5][var6_2][var7_2];
                            if (var8_2 !== undefined) {
                                const var9_2 = (var8_2.zoneX % MapConstants.field_1131) * MapConstants.field_1132;
                                const var10_2 = var9_2 + (MapConstants.field_1132 - 1);
                                const var11 = (var8_2.zoneZ % MapConstants.field_1131) * MapConstants.field_1132;
                                const var12 = var11 + (MapConstants.field_1132 - 1);
                                const var13 = var10[var8_2.squareIndex];
                                for (let var14 = 0; var14 < var13!.length; var14++) {
                                    const var15 = var13![var14];
                                    const var16 = Math.floor(var15.patchOrigin[0] / MapConstants.field_1133);
                                    const var17 = Math.floor(var15.patchOrigin[2] / MapConstants.field_1133);
                                    if (var16 >= var9_2 && var16 <= var10_2 && var17 >= var11 && var17 <= var12) {
                                        const var18 = var16 % MapConstants.field_1132;
                                        const var19 = var17 % MapConstants.field_1132;
                                        const var20 = RegionRotate.method_3667(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var21 = RegionRotate.method_3668(var18, var19, var8_2.zoneAngle, 1, 1, 0);
                                        const var22 = var6_2 * MapConstants.field_1132 + var20;
                                        const var23 = var7_2 * MapConstants.field_1132 + var21;
                                        const var24 = new class_153() as class_153 & {
                                            field_3733: unknown;
                                        };
                                        var24.patchOrigin = new Float32Array([
                                            var22 * MapConstants.field_1133 + MapConstants.field_1133 / 2,
                                            var15.patchOrigin[1],
                                            var23 * MapConstants.field_1133 + MapConstants.field_1133 / 2
                                        ]);
                                        var24.width = var15.width;
                                        var24.length = var15.length;
                                        var24.rotation = var15.rotation;
                                        var24.depth = var15.depth as number;
                                        var24.flowX = var15.flowX;
                                        var24.flowZ = var15.flowZ;
                                        var24.gridSize = var15.gridSize;
                                        var24.flowRotation = var15.flowRotation;
                                        var24.field_3733 = var15.field_3733;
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
                const var27 = arg1.method_1505(Js5ConfigGroup_.field_668.field_614, var1_2[var26].field_3733);
                if (var27 === null) {
                    var25 = false;
                } else {
                    var1_2[var26].baseRgba = var27.method_3445();
                    var1_2[var26].waveAmplitude = var27.method_3440();
                    var1_2[var26].wavelength = var27.method_3441();
                    var1_2[var26].edgeFadeDistance = var27.method_3442();
                    var1_2[var26].opacityDepth = var27.method_3443();
                    var1_2[var26].waveDepth = var27.method_3444();
                    var1_2[var26].foamDepth = var27.method_3446();
                    var1_2[var26].foamRgba = var27.method_3447();
                    var1_2[var26].heightOffset = var27.method_3448();
                    var1_2[var26].specularShininess = var27.method_3449();
                    var1_2[var26].sunColour = var27.method_84();
                    var1_2[var26].specularFactor = var27.method_3450();
                    var1_2[var26].colourEndDistance = var27.method_3438();
                    var1_2[var26].colourStartDistance = var27.method_3439();
                    var1_2[var26].waterColour = var27.method_3437();
                    var1_2[var26].reflectionStrength = var27.method_3433();
                    var1_2[var26].secondaryNormalStrength = var27.method_3434();
                    var1_2[var26].normalStrength = var27.method_3435();
                    var1_2[var26].fresnelBias = var27.method_3436();
                    var1_2[var26].diffuseMaterialId = var27.method_3423();
                    var1_2[var26].materialScale = var27.method_3424();
                    var1_2[var26].secondaryDiffuseMaterialId = var27.method_3425();
                    var1_2[var26].secondaryMaterialScale = var27.method_3426();
                    var1_2[var26].blendDuration = var27.method_3427();
                    var1_2[var26].foamMaterialId = var27.method_3431();
                    var1_2[var26].foamMaterialScale = var27.method_3432();
                    var1_2[var26].blendMaskMaterialId = var27.method_3428();
                    var1_2[var26].blendMaskScale = var27.method_3429();
                    var1_2[var26].blendMaskSpeed = var27.method_3430();
                    delete var1_2[var26].field_3733;
                }
            }
            if (!var25) {
                return false;
            }
            var9 = var1_2;
            return true;
        };
        this.method_150 = (): void => {
            var9 = null;
            if (var10 !== undefined) {
                var10.length = 0;
            }
        };
        method_7934 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2_2 = arg0.method_581(Js5Archive.field_567, var1, MapFileType.field_2692);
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
                    field_3733: unknown;
                }>(0);
            } else if (var2_2 === false) {
                return null;
            } else {
                const var3_2 = arg0.getFile(Js5Archive.field_567, var1, MapFileType.field_2692, Js5FetchPriority.COPY);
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
                    field_3733: unknown;
                }>(var4_2);
                for (let var6 = 0; var6 < var4_2; var6++) {
                    const var7 = var3_2.method_131();
                    const var8 = var3_2.method_131();
                    const var9 = var3_2.method_131();
                    const var10 = var3_2.method_131();
                    const var11 = var3_2.method_572();
                    const var12 = new Float32Array(4);
                    const var13 = mat3_.create();
                    var3_2.method_840(var2);
                    quat4.method_546(var2, var3_2.method_130() * 2 * Math.PI, var12);
                    quat4.normalize(var12);
                    const var14 = var3_2.method_116();
                    const var15 = var3_2.method_131() / 50;
                    const var16 = var3_2.method_131() / 50;
                    const var17 = var3_2.method_116();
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
                              field_3733: unknown;
                          }
                        | class_153) = new class_153());
                    var18.patchOrigin = new Float32Array([
                        var7 * MapConstants.field_1133 + MapConstants.field_1133 / 2,
                        var11,
                        var8 * MapConstants.field_1133 + MapConstants.field_1133 / 2
                    ]);
                    var18.width = var9 * MapConstants.field_1133;
                    var18.length = var10 * MapConstants.field_1133;
                    var18.rotation = var12;
                    var18.depth = var14;
                    var18.flowX = var15;
                    var18.flowZ = var16;
                    var18.gridSize = 150;
                    vec3.set(var5, var2);
                    vec3.set([var15, 0, var16], var3);
                    (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                    const var19 = -Math.acos(
                        (vec3.method_231 as ((arg0: typeof var2, arg1: typeof var3) => number) & typeof vec3.method_231)(var2, var3)
                    );
                    (vec3.method_229 as ((arg0: typeof var2, arg1: typeof var3) => number[]) & typeof vec3.method_229)(var2, var3);
                    (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                    quat4.method_546(var2, var19, var4);
                    quat4.method_246(var4, var13);
                    var18.flowRotation = var13;
                    (var18 as typeof var18 & { field_3733: unknown }).field_3733 = var17;
                }
                return var5_2;
            }
        };
    }
}

import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';

import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { IntersectionTests } from '../../../math/IntersectionTests';
import { RenderResource } from '../RenderResource';
import { RenderResourceTracker } from '../RenderResourceTracker';
import { RenderPassType } from '../constants/RenderPassType';
import { EffectId } from '../effects/EffectId';
import { EffectList } from '../effects/EffectList';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { ShadowQuality } from '../effects/shadows/ShadowQuality';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { TextureManager } from '../materials/textures/TextureManager';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandPriority } from '../renderer/DrawCommandPriority';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { TerrainConstants } from './TerrainConstants';

// 783 obf: bootstrap.bzn.t
type TerrainPatchTInstance = TerrainPatchTInstanceImpl;

// Candidate method: _bph = addTile
// Candidate method: _bpm = getSharedVertex
// Candidate method: _bpo = interpolateCentreVertex
// Candidate method: _bps = addTriangle
// Candidate method: _bpu = addVertex
// Candidate method: _bpv = getVertexNormal
// Candidate method: _bpw = getCentreVertexNormal
// Candidate method: _bpy = uploadState
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.bzn.r
const field_5918 = new Float32Array(4);
// 783 obf: bootstrap.bzn.z
let field_5919 = 0;
// 783 obf: bootstrap.bzn.y
let field_5920 = 0;
// 783 obf: bootstrap.bzn.i
const field_5921 = undefined;
// 783 obf: bootstrap.bzn.a
const field_5922 = undefined;
// 783 obf: bootstrap.bzn.c
const field_5923 = undefined;
// 783 obf: bootstrap.bzn.b
const field_5924 = undefined;
// 783 obf: bootstrap.bzn.h
let field_5925:
    | {
          // 783 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 783 obf: bootstrap.bzn.g
const field_5926 = new EffectList();
// 783 obf: bootstrap.bzn.q
const field_5927 = {
    // 783 obf: bootstrap.bzn._bmt
    tileNormal: new Float32Array(3)
};
// 783 obf: bootstrap.bzn.o
const field_5928 = {
    // 783 obf: bootstrap.bzn._bmt
    tileNormal: new Float32Array(3)
};
// 783 obf: bootstrap.bzn.m
const field_5929 = {
    // 783 obf: bootstrap.bzn._bmt
    tileNormal: new Float32Array(3)
};
// 783 obf: bootstrap.bzn.d
const field_5930 = new Array<{ tileNormal: Float32Array }>(3);
field_5930[0] = field_5927;
field_5930[1] = field_5928;
field_5930[2] = field_5929;
// 783 obf: bootstrap.bzn.f
const field_5931 = new Float32Array(3);
// 783 obf: bootstrap.bzn.x
let field_5932 = new Float32Array(3);
// 783 obf: bootstrap.bzn.n
const field_5933 = {
    // 783 obf: bootstrap.bzn.x
    x: 0,
    // 783 obf: bootstrap.bzn.y
    y: 0,
    // 783 obf: bootstrap.bzn._bmu
    field_1784: 0
};
// 783 obf: bootstrap.bzn.k
const field_5934 = {};
// 783 obf: bootstrap.bzn.v
const field_5935 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 783 obf: bootstrap.bzn.j
let field_5936 = 0;
field_5936 += 12;
field_5936 += 6;
field_5936 += 2;
field_5936 += 48;
field_5936 += 4;
field_5936 += 3;
field_5936 += 1;
field_5936 += 4;
// 783 obf: bootstrap.bzn.u
let field_5937 = 0;
field_5937 += 12;
field_5937 += 4;
// 783 obf: bootstrap.bzn
export class TerrainPatch {
    // 783 obf: bootstrap.bzn._bmv
    field_3436: number;
    // 783 obf: bootstrap.bzn._bh
    field_159!: {
        method_925: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        method_956: () => unknown;
        method_1294: () => unknown;
        setBlendState: (arg0: boolean) => void;
        field_1178: unknown;
        method_1096: () => void;
        method_1097: (arg0: number) => void;
        method_713: () => void;
    };
    // 783 obf: bootstrap.bzn._bmx
    tileResolution: number | undefined;
    // 783 obf: bootstrap.bzn._bmz
    tileUnit: number | undefined;
    // 783 obf: bootstrap.bzn._bnb
    tiles:
        | {
              height: number;
              field_3437: {
                  method_3109: (
                      arg0: { field_3437: unknown; field_3438: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  method_3095: (arg0: { field_3437: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_3438: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 783 obf: bootstrap.bzn._bnc
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 783 obf: bootstrap.bzn._bne
    field_1402: undefined;
    // 783 obf: bootstrap.bzn._bng
    buildWorld:
        | {
              worldMap3DViewLightingX: unknown;
              worldMap3DViewLightingY: unknown;
              worldMap3DViewLightingZ: unknown;
              waterPatches: {
                  baseRgba: number;
                  width: number;
                  gridSize: number;
                  length: number;
                  rotation: Float32Array | number[];
                  patchOrigin: number[];
              }[];
              level: number;
              terrainLightingA: number;
              terrainLightingB: number;
          }
        | undefined;
    // 783 obf: bootstrap.bzn._bnh
    waterPatches:
        | {
              materialRgba: number;
              vertexA: unknown;
              vertexB: unknown;
              vertexC: unknown;
              vertexD: unknown;
              patchOrigin: { x: number; y: number };
          }[]
        | undefined;
    // 783 obf: bootstrap.bzn._bni
    field_1403: boolean;
    // 783 obf: bootstrap.bzn._bnk
    faceCount: number;
    // 783 obf: bootstrap.bzn._bnm
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 783 obf: bootstrap.bzn._bnn
    arrayBufferData: ArrayBuffer | undefined;
    // 783 obf: bootstrap.bzn._bno
    field_1221: number;
    // 783 obf: bootstrap.bzn._bnq
    arrayBufferId: WebGLBuffer | null | undefined;
    // 783 obf: bootstrap.bzn._bns
    field_1259!: Record<string, unknown>;
    // 783 obf: bootstrap.bzn._bny
    arrayBufferDataFloat: Float32Array | undefined;
    // 783 obf: bootstrap.bzn._boa
    field_3439: Uint16Array | undefined;
    // 783 obf: bootstrap.bzn._boc
    arrayBufferDataShort: Int16Array | undefined;
    // 783 obf: bootstrap.bzn._bod
    arrayBufferDataByte: Uint8Array | undefined;
    // 783 obf: bootstrap.bgw._esd
    method_50!: typeof RenderResource.prototype.method_50;
    // 783 obf: bootstrap.bgw._fqh
    method_53!: typeof RenderResource.prototype.method_53;
    // 783 obf: bootstrap.bgw._juq
    method_65!: typeof RenderResource.prototype.method_65;
    // 783 obf: bootstrap.bgw._jus
    method_66!: typeof RenderResource.prototype.method_66;
    // 783 obf: bootstrap.bgw._juu
    method_67!: typeof RenderResource.prototype.method_67;
    // 783 obf: bootstrap.bgw._ege
    method_52!: typeof RenderResource.prototype.method_52;
    // 783 obf: bootstrap.bgw._jum
    field_81: number | undefined;
    // 783 obf: bootstrap.bgw._juo
    field_82!: number;
    // 783 obf: bootstrap.bgw._fpn
    field_83!: number;
    // 783 obf: bootstrap.bgw._jup
    field_84!: boolean;

    // 783 obf: bootstrap.bzn.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bmx
        tileResolution?: number;
        // 783 obf: bootstrap._bmz
        tileUnit?: number;
        // 783 obf: bootstrap._bnb
        tiles?: unknown;
        // 783 obf: bootstrap._bng
        buildWorld: unknown;
        // 783 obf: bootstrap._bnm
        textureAtlasesInfo: unknown;
        // 783 obf: bootstrap._bh
        field_159?: unknown;
        // 783 obf: bootstrap._jnw
        serializedModel?: {
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
            terrainRanges: unknown;
            tileUnit: number;
            tileResolution: number;
            buildWorld: unknown;
        };
    }) {
        this.field_3436 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_1402 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_1403 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_1221 = 0;
        this.arrayBufferId = undefined;
        this.field_1259 = {};
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_59
        );
    }

    // 783 obf: bootstrap.bzn._bg
    method_1(arg0: {
        // 783 obf: bootstrap._bmx
        tileResolution?: number;
        // 783 obf: bootstrap._bmz
        tileUnit?: number;
        // 783 obf: bootstrap._bnb
        tiles?: unknown;
        // 783 obf: bootstrap._bng
        buildWorld: unknown;
        // 783 obf: bootstrap._bnm
        textureAtlasesInfo: unknown;
        // 783 obf: bootstrap._bh
        field_159?: unknown;
        // 783 obf: bootstrap._jnw
        serializedModel?: {
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
            terrainRanges: unknown;
            tileUnit: number;
            tileResolution: number;
            buildWorld: unknown;
        };
    }): void {
        if (arg0.tileResolution !== undefined && arg0.tileUnit !== undefined && arg0.tiles !== undefined) {
            this.tileResolution = arg0.tileResolution;
            this.tileUnit = arg0.tileUnit;
            this.tiles = arg0.tiles as
                | {
                      height: number;
                      field_3437: {
                          method_3109: (
                              arg0: { field_3437: unknown; field_3438: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          method_3095: (arg0: { field_3437: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_3438: number;
                      roofRemovable: number;
                  }[][]
                | undefined;
            this.buildWorld = arg0.buildWorld as
                | {
                      worldMap3DViewLightingX: unknown;
                      worldMap3DViewLightingY: unknown;
                      worldMap3DViewLightingZ: unknown;
                      waterPatches: {
                          baseRgba: number;
                          width: number;
                          gridSize: number;
                          length: number;
                          rotation: Float32Array | number[];
                          patchOrigin: number[];
                      }[];
                      level: number;
                      terrainLightingA: number;
                      terrainLightingB: number;
                  }
                | undefined;
            this.textureAtlasesInfo = arg0.textureAtlasesInfo as TextureAtlasesInfo | undefined;
            this.method_3096();
        } else if (arg0.field_159 !== undefined && arg0.serializedModel !== undefined) {
            this.field_159 = arg0.field_159 as {
                method_925: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                method_956: () => unknown;
                method_1294: () => unknown;
                setBlendState: (arg0: boolean) => void;
                field_1178: unknown;
                method_1096: () => void;
                method_1097: (arg0: number) => void;
                method_713: () => void;
            };
            this.faceCount = arg0.serializedModel.faceCount;
            this.arrayBufferData = arg0.serializedModel.arrayBufferData;
            if (arg0.serializedModel.textureAtlasesInfo !== undefined) {
                this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: {} | null) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                    arg0.serializedModel.textureAtlasesInfo
                );
            }
            this.terrainRanges = arg0.serializedModel.terrainRanges as
                { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
            this.tileUnit = arg0.serializedModel.tileUnit;
            this.tileResolution = arg0.serializedModel.tileResolution;
            this.buildWorld = arg0.serializedModel.buildWorld as
                | {
                      worldMap3DViewLightingX: unknown;
                      worldMap3DViewLightingY: unknown;
                      worldMap3DViewLightingZ: unknown;
                      waterPatches: {
                          baseRgba: number;
                          width: number;
                          gridSize: number;
                          length: number;
                          rotation: Float32Array | number[];
                          patchOrigin: number[];
                      }[];
                      level: number;
                      terrainLightingA: number;
                      terrainLightingB: number;
                  }
                | undefined;
            this.method_184();
        } else {
            throw new Error('937 ');
        }
    }

    // 783 obf: bootstrap.bzn._bnu
    method_51(): number {
        if (this.field_1403) {
            return this.field_1221;
        } else {
            return 0;
        }
    }

    // 783 obf: bootstrap.bzn._it
    method_68(): void {
        if (this.field_159 !== undefined) {
            const var1 = this.field_159.method_925();
            if (var1 !== undefined) {
                for (const var2 in this.field_1259) {
                    var1.deleteVertexArrayOES(this.field_1259[var2]);
                }
                this.field_1259 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_68();
        }
        if (this.field_1403) {
            this.field_159.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 783 obf: bootstrap.bzn._bnw
    method_3096(): void {
        field_5919 = 0;
        field_5920 = 0;
        const var1 = this.buildWorld !== undefined ? field_5937 : field_5936;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_3439 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_3436] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 783 obf: bootstrap._boh
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_3436;
                    }
                    if (this.terrainRanges[var5.roofRemovable] === undefined) {
                        this.terrainRanges[var5.roofRemovable] = {
                            firstVertex: 0,
                            faceOffset: 0,
                            triangleCount: 0
                        };
                    }
                    this.terrainRanges[var5.roofRemovable].faceOffset++;
                }
            }
        }
        if (this.buildWorld !== undefined) {
            field_5932[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_5932[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_5932[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            (field_5932 as Float32Array<ArrayBuffer> | number[]) = (
                vec3.normalize as ((arg0: typeof field_5932) => number[]) & typeof vec3.normalize
            )(field_5932);
            this.method_3098(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 783 obf: bootstrap._boh
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.method_3099(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_5920 * var1);
        if (this.faceCount > 0 && this.field_159 !== undefined) {
            this.method_184();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_3439 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 783 obf: bootstrap.bzn._boo
    method_3097(arg0?: {
        // 783 obf: bootstrap._hsc
        field_1296?: number;
        // 783 obf: bootstrap.texture
        texture?: unknown;
        // 783 obf: bootstrap._bop
        field_3426: number;
        // 783 obf: bootstrap._boq
        textureSize: number;
        // 783 obf: bootstrap._bos
        field_3430: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.field_1296 !== undefined && arg0.texture !== undefined) {
            arg0.field_3426 = this.method_3100(arg0.field_1296, arg0.texture);
            arg0.textureSize = this.method_814(arg0.field_1296, arg0.texture);
            arg0.field_3430 = this.method_3101(arg0.field_1296);
        }
    }

    // 783 obf: bootstrap.bzn._bou
    method_3098(
        arg0?: {
            baseRgba: number;
            width: number;
            gridSize: number;
            length: number;
            rotation: Float32Array | number[];
            patchOrigin: number[];
        }[]
    ): void {
        if (arg0 !== undefined) {
            this.waterPatches = new Array<{
                materialRgba: number;
                vertexA: unknown;
                vertexB: unknown;
                vertexC: unknown;
                vertexD: unknown;
                patchOrigin: { x: number; y: number };
            }>(0);
            for (let var1 = 0; var1 < arg0.length; var1++) {
                const var2 = arg0[var1];
                if (var2 === undefined) {
                    continue;
                }
                const var3 = var2.baseRgba | 255;
                const var4 = Math.floor(var2.width / var2.gridSize) + 2;
                const var5 = Math.floor(var2.length / var2.gridSize) + 2;
                let var6 = var2.width / 2;
                var6 = Math.floor(var6 / var2.gridSize) * var2.gridSize;
                let var7 = var2.length / 2;
                var7 = Math.floor(var7 / var2.gridSize) * var2.gridSize;
                field_5931[1] = 0;
                field_5931[0] = -var6;
                field_5931[2] = -var7;
                quat4.method_594(var2.rotation, field_5931);
                const var8 = {
                    x: field_5931[0] + var2.patchOrigin[0],
                    y: field_5931[2] + var2.patchOrigin[2]
                };
                field_5931[0] = -var6;
                field_5931[2] = var5 * var2.gridSize - var7;
                quat4.method_594(var2.rotation, field_5931);
                const var9 = {
                    x: field_5931[0] + var2.patchOrigin[0],
                    y: field_5931[2] + var2.patchOrigin[2]
                };
                field_5931[0] = var4 * var2.gridSize - var6;
                field_5931[2] = var5 * var2.gridSize - var7;
                quat4.method_594(var2.rotation, field_5931);
                const var10 = {
                    x: field_5931[0] + var2.patchOrigin[0],
                    y: field_5931[2] + var2.patchOrigin[2]
                };
                field_5931[0] = var4 * var2.gridSize - var6;
                field_5931[2] = -var7;
                quat4.method_594(var2.rotation, field_5931);
                const var11 = {
                    x: field_5931[0] + var2.patchOrigin[0],
                    y: field_5931[2] + var2.patchOrigin[2]
                };
                this.waterPatches.push({
                    vertexA: var9,
                    vertexB: var10,
                    vertexC: var11,
                    vertexD: var8,
                    patchOrigin: {
                        x: var2.patchOrigin[0],
                        y: var2.patchOrigin[2]
                    },
                    materialRgba: var3
                });
            }
        }
    }

    // 783 obf: bootstrap.bzn._bph
    method_3099(arg0: number, arg1: number): undefined;
    method_3099(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.field_3437.method_3109(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_3438 === TerrainConstants.field_3428;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.method_3097(
                        (
                            var2[var4] as Array<
                                | {
                                      // 783 obf: bootstrap._hsc
                                      field_1296?: number;
                                      // 783 obf: bootstrap.texture
                                      texture?: unknown;
                                      // 783 obf: bootstrap._bop
                                      field_3426: number;
                                      // 783 obf: bootstrap._boq
                                      textureSize: number;
                                      // 783 obf: bootstrap._bos
                                      field_3430: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_3416: boolean }).field_3416;
                this.method_3105(
                    var2[var4] as {
                        field_3426: number;
                        textureSize: number;
                        field_3430: number;
                        x: number;
                        textureScale: number;
                        field_1784: number;
                        y: number;
                        tileNormal: number[];
                        materialRgba: number;
                        field_3414: number;
                        underwaterHeight: number;
                    }[],
                    var1.roofRemovable,
                    var6
                );
            }
        }
    }

    // 783 obf: bootstrap.bzn._bpj
    method_3100(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 783 obf: bootstrap._jma
                  method_813: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_901(arg0);
            if (var2 !== undefined && var2.method_879() && TextureManager.method_173()) {
                var1 = this.textureAtlasesInfo.method_1064() as
                    | {
                          // 783 obf: bootstrap._jma
                          method_813: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_1063() as
                    | {
                          // 783 obf: bootstrap._jma
                          method_813: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_813(arg1);
        }
    }

    // 783 obf: bootstrap.bzn._bpk
    method_814(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 783 obf: bootstrap._bpk
                  method_814: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_901(arg0);
            if (var2 !== undefined && var2.method_879() && TextureManager.method_173()) {
                var1 = this.textureAtlasesInfo.method_1064() as
                    | {
                          // 783 obf: bootstrap._bpk
                          method_814: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_1063() as
                    | {
                          // 783 obf: bootstrap._bpk
                          method_814: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_814(arg1);
        }
    }

    // 783 obf: bootstrap.bzn._bpl
    method_3101(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.method_901(arg0);
            if (var1 !== undefined && var1.method_879() && TextureManager.method_173()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 783 obf: bootstrap.bzn._bpm
    method_3102(
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
            // 783 obf: bootstrap._bmt
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap._hsf
            field_3415: unknown;
        }
    ): { x: number; y: number; field_1784: number; tileNormal: Float32Array };
    method_3102(
        this: TerrainPatch,
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
            // 783 obf: bootstrap._bmt
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap._hsf
            field_3415: unknown;
        }
    ): { x: number; y: number; field_1784: number; tileNormal: Float32Array } {
        if (!arg5.field_3415) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.field_1784 = arg2 * this.tileUnit!;
            arg0.tileNormal = this.method_3107(arg0.tileNormal, arg1, arg2);
            (TerrainConstants.method_3091 as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) & typeof TerrainConstants.method_3091)(
                arg5,
                arg0
            );
            return arg0;
        }
        let var1 = true;
        let var2 = arg5;
        const var3 = this.tiles![arg1][arg2];
        if (var3 !== undefined) {
            (var2 as
                | {
                      // 783 obf: bootstrap._hsf
                      field_3415: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3095 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3095
            )(var1, var2, var3.field_3437.method_3095(var3, TerrainConstants.field_3421, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 783 obf: bootstrap._hsf
                      field_3415: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3095 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3095
            )(var1, var2, var4.field_3437.method_3095(var4, TerrainConstants.field_3423, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 783 obf: bootstrap._hsf
                      field_3415: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3095 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3095
            )(var1, var2, var5.field_3437.method_3095(var5, TerrainConstants.field_3422, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 783 obf: bootstrap._hsf
                      field_3415: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3095 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3095
            )(var1, var2, var6.field_3437.method_3095(var6, TerrainConstants.field_3424, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.field_1784 = arg2 * this.tileUnit!;
        arg0.tileNormal = this.method_3107(arg0.tileNormal, arg1, arg2);
        (TerrainConstants.method_3091 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof TerrainConstants.method_3091)(
            var2,
            arg0
        );
        return arg0;
    }

    // 783 obf: bootstrap.bzn._bpo
    method_3103(
        arg0: {
            // 783 obf: bootstrap.height
            height: number;
            // 783 obf: bootstrap._bpp
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
            // 783 obf: bootstrap._bmt
            tileNormal: Float32Array;
            // 783 obf: bootstrap._bpp
            underwaterHeight: number;
        },
        arg6: unknown
    ): void {
        const var1 = arg1 * this.tileUnit! + (this.tileUnit! * (1 + arg3)) / 2;
        const var2 = arg2 * this.tileUnit! + (this.tileUnit! * (1 + arg4)) / 2;
        let var3 = (1 - arg3) * (1 - arg4);
        let var4 = arg0.height * var3;
        let var5 = arg0.underwaterHeight * var3;
        let var6 = this.tiles![arg1 + 1][arg2];

        if (var6 !== undefined) {
            const var7 = (1 + arg3) * (1 - arg4);
            var4 += var6.height * var7;
            var5 += (var6 as typeof var6 & { underwaterHeight: number }).underwaterHeight * var7;
            var3 += var7;
        }
        var6 = this.tiles![arg1 + 1][arg2 + 1];
        if (var6 !== undefined) {
            const var8 = (1 + arg3) * (1 + arg4);
            var4 += var6.height * var8;
            var5 += (var6 as typeof var6 & { underwaterHeight: number }).underwaterHeight * var8;
            var3 += var8;
        }
        var6 = this.tiles![arg1][arg2 + 1];
        if (var6 !== undefined) {
            const var9 = (1 - arg3) * (1 + arg4);
            var4 += var6.height * var9;
            var5 += (var6 as typeof var6 & { underwaterHeight: number }).underwaterHeight * var9;
            var3 += var9;
        }
        var4 /= var3;
        var5 /= var3;
        arg5.x = var1;
        arg5.y = var4;
        arg5.field_1784 = var2;
        arg5.tileNormal = this.method_3108(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.method_3091 as ((
                arg0: {
                    materialRgba: unknown;
                    field_1296: unknown;
                    texture: unknown;
                    textureScale: unknown;
                    field_3414: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.method_3091
        )(
            arg6 as {
                materialRgba: unknown;
                field_1296: unknown;
                texture: unknown;
                textureScale: unknown;
                field_3414: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 783 obf: bootstrap.bzn._bpq
    method_3104(arg0: { x: number; field_1784: number }[]): number {
        field_5933.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_5933.y = (arg0[0].field_1784 + arg0[1].field_1784 + arg0[2].field_1784) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.isPointInTriangle as ((arg0: typeof field_5933, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_5933, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.isPointInTriangle as ((arg0: typeof field_5933, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_5933, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_5933.x) * (var4.patchOrigin.x - field_5933.x) +
                (var4.patchOrigin.y - field_5933.y) * (var4.patchOrigin.y - field_5933.y);
            if (var5 < var2) {
                var2 = var5;
                var1 = var3;
            }
        }
        if (var1 > -1) {
            return this.waterPatches![var1].materialRgba;
        }
        return 0xff00ffff;
    }

    // 783 obf: bootstrap.bzn._bps
    method_3105(
        arg0: {
            field_3426: number;
            textureSize: number;
            field_3430: number;
            x: number;
            textureScale: number;
            field_1784: number;
            y: number;
            tileNormal: number[];
            materialRgba: number;
            field_3414: number;
            underwaterHeight: number;
        }[],
        arg1: number,
        arg2: boolean
    ): void {
        const var1 = this.terrainRanges![arg1];
        if (this.buildWorld !== undefined) {
            const var2 = arg2 ? this.method_3104(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_5920++) {
                this.method_3106(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].field_3426, arg0[1].field_3426, arg0[2].field_3426];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].field_3430, arg0[1].field_3430, arg0[2].field_3430];
            for (let var7 = 0; var7 < 3; var7++, field_5920++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].field_1784 / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].field_1784 / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].field_1784 / this.tileUnit! / arg0[2].textureScale]
                ];
                this.method_2722(arg0[var7], var4, var5, field_5935[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 783 obf: bootstrap.bzn._bpt
    method_3106(
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
            // 783 obf: bootstrap._bmt
            tileNormal: number[];
            // 783 obf: bootstrap._bpf
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_5919 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_5919 += 4;
        this.arrayBufferDataFloat![field_5919 / 4] = Math.floor(arg2 ?? arg0.y);
        field_5919 += 4;
        this.arrayBufferDataFloat![field_5919 / 4] = Math.floor(arg0.field_1784 - this.tileUnit!);
        field_5919 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = (vec3.method_602 as ((arg0: typeof field_5932, arg1: number[]) => number) & typeof vec3.method_602)(
                field_5932,
                arg0.tileNormal
            );
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_5919++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5919++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5919++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5919++] = var3 & 255;
    }

    // 783 obf: bootstrap.bzn._bpu
    method_2722(
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
            // 783 obf: bootstrap._bmt
            tileNormal: ArrayLike<number>;
            // 783 obf: bootstrap._bpf
            materialRgba: number;
            // 783 obf: bootstrap._dru
            field_3414: number;
            // 783 obf: bootstrap._bpp
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_5919 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_5919 += 4;
        this.arrayBufferDataFloat![field_5919 / 4] = Math.floor(arg0.y);
        field_5919 += 4;
        this.arrayBufferDataFloat![field_5919 / 4] = Math.floor(arg0.field_1784 - this.tileUnit!);
        field_5919 += 4;
        this.arrayBufferDataShort![field_5919 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_5919 += 2;
        this.arrayBufferDataShort![field_5919 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_5919 += 2;
        this.arrayBufferDataShort![field_5919 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_5919 += 2;
        field_5919 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_5919 / 4] = var2;
            field_5919 += 4;
            this.arrayBufferDataFloat![field_5919 / 4] = var3;
            field_5919 += 4;
            this.arrayBufferDataFloat![field_5919 / 4] = var4;
            field_5919 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_5919 / 4] = var7;
            field_5919 += 4;
        }
        this.arrayBufferDataByte![field_5919++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_5919++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_5919++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_5919++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_5919++] = arg3[var8];
        }
        field_5919 += 1;
        this.arrayBufferDataByte![field_5919++] = (arg0.field_3414 >> 24) & 255;
        this.arrayBufferDataByte![field_5919++] = (arg0.field_3414 >> 16) & 255;
        this.arrayBufferDataByte![field_5919++] = (arg0.field_3414 >> 8) & 255;
        this.arrayBufferDataByte![field_5919++] = arg0.underwaterHeight * 255;
    }

    // 783 obf: bootstrap.bzn._bpv
    method_3107(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
        let var1: number | undefined;
        let var2: number | undefined;
        if (arg1 < this.tileResolution! + 1) {
            var1 = this.tiles![arg1 - 1][arg2].height - this.tiles![arg1 + 1][arg2].height;
        }
        if (arg2 < this.tileResolution! + 1) {
            var2 = this.tiles![arg1][arg2 - 1].height - this.tiles![arg1][arg2 + 1].height;
        }
        if (arg1 === 1 || arg1 === this.tileResolution! + 1) {
            var1 = 0;
        }
        if (arg2 === 1 || arg2 === this.tileResolution! + 1) {
            var2 = 0;
        }
        arg0[0] = var1!;
        arg0[1] = this.tileUnit! * 2;
        arg0[2] = var2!;
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        return arg0;
    }

    // 783 obf: bootstrap.bzn._bpw
    method_3108(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        let var1: Float32Array;

        const var2 = this.method_3107(arg0, arg1, arg2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, (1 - arg3) * (1 - arg4));
        var1 = this.method_3107(field_5931, arg1 + 1, arg2);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 - arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_3107(field_5931, arg1 + 1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_3107(field_5931, arg1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 - arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 4);
        return var2;
    }

    // 783 obf: bootstrap.bzn._bpy
    method_184(): void {
        this.field_1221 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_159.gl.createBuffer();
        this.field_159.gl.bindBuffer(this.field_159.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_159.gl.bufferData(this.field_159.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_159.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_3439 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_1403 = true;
    }

    // 783 obf: bootstrap.bzn._bcp
    serialize(): {
        faceCount: number;
        arrayBufferData: ArrayBuffer | undefined;
        textureAtlasesInfo: unknown;
        terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
        tileUnit: number | undefined;
        tileResolution: number | undefined;
        buildWorld:
            | {
                  worldMap3DViewLightingX: unknown;
                  worldMap3DViewLightingY: unknown;
                  worldMap3DViewLightingZ: unknown;
                  waterPatches: {
                      baseRgba: number;
                      width: number;
                      gridSize: number;
                      length: number;
                      rotation: unknown;
                      patchOrigin: number[];
                  }[];
                  level: number;
                  terrainLightingA: number;
                  terrainLightingB: number;
              }
            | undefined;
    } {
        return {
            faceCount: this.faceCount,
            arrayBufferData: this.arrayBufferData,
            textureAtlasesInfo:
                this.textureAtlasesInfo === undefined
                    ? undefined
                    : (this.textureAtlasesInfo.serialize as (() => unknown) & typeof this.textureAtlasesInfo.serialize)(),
            terrainRanges: this.terrainRanges,
            tileUnit: this.tileUnit,
            tileResolution: this.tileResolution,
            buildWorld: this.buildWorld
        };
    }

    // 783 obf: bootstrap.bzn._bqr
    method_1308(): void {
        field_5925 = ShaderType.field_883;
        field_5926.enable(EffectType.field_414);
        if (this.field_159.method_956()) {
            field_5926.enable(EffectType.field_415);
        }
    }

    // 783 obf: bootstrap.bzn._bqt
    method_1309(
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_1312(arg0, arg1, arg2, arg3);
        field_5926.enable(EffectType.field_369);
    }

    // 783 obf: bootstrap.bzn._bqu
    method_1310(): void {
        field_5925 = ShaderType.field_883;
        field_5926.enable(EffectType.field_414);
        if (this.field_159.method_956()) {
            field_5926.enable(EffectType.field_415);
        }
    }

    // 783 obf: bootstrap.bzn._bqw
    method_1311(): void {
        field_5925 = ShaderType.field_883;
        field_5926.enable(EffectType.field_414);
        field_5926.enable(EffectType.field_381);
        if (this.field_159.method_956()) {
            field_5926.enable(EffectType.field_415);
        }
    }

    // 783 obf: bootstrap.bzn._bqy
    method_1312(
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_5925 = arg0;
        const var1 = EffectManager.method_1055();
        if (arg1) {
            field_5926.enable(EffectType.field_413);
        } else {
            field_5926.enable(EffectType.field_413);
            field_5926.enable(EffectType.field_396);
            if (this.textureAtlasesInfo !== undefined) {
                field_5926.enable(EffectType.field_400);
                if (this.textureAtlasesInfo.method_1069()) {
                    field_5926.enable(EffectType.field_401);
                }
            }
            if (arg2) {
                field_5926.enable(EffectType.field_405);
            }
            if (var1!.method_1051(EffectId.field_370)) {
                field_5926.enable(EffectType.field_151);
                if (this.field_159.method_956()) {
                    field_5926.enable(EffectType.field_415);
                }
                const var2 = var1!.method_642(EffectId.field_370);
                ShadowQuality.method_977(field_5926, var2.method_989());
            }
            if (ReflectionManager.method_943()) {
                field_5926.enable(EffectType.field_411);
            }
            if (ReflectionManager.method_944()) {
                field_5926.enable(EffectType.field_412);
            }
            if (arg3 && var1!.method_1051(EffectId.field_378)) {
                field_5926.enable(EffectType.field_378);
            }
            const var3 = var1!.method_642(EffectId.field_368);
            if ((var3 as { method_1035: () => number }).method_1035() > 0) {
                field_5926.enable(EffectType.field_398);
            }
            if (var1!.method_1051(EffectId.field_382)) {
                field_5926.enable(EffectType.field_382);
            }
        }
    }

    // 783 obf: bootstrap.bzn._il
    method_1009(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._izl
            field_1357: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 783 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_1051(EffectId.field_370);
        const var4 = var2!.method_1051(EffectId.field_369);
        const var5 = var2!.method_707(EffectId.field_370);
        const var6 = var2!.method_707(EffectId.field_369);
        const var7 = var2!.method_707(EffectId.field_380);
        const var8 = var2!.method_707(EffectId.field_381);
        let var9 = false;
        if (var2!.method_1051(EffectId.field_371)) {
            const var10 = var2!.method_642(EffectId.field_371);
            if ((var10 as { method_1024: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_1024(arg3, this.tileUnit! * this.tileResolution!, arg2.field_1357)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_943());

        field_5925 = undefined;
        field_5926.method_388();
        if (var5) {
            this.method_1308();
        } else if (var6) {
            this.method_1309(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_1310();
        } else if (var8) {
            this.method_1311();
        } else {
            this.method_1312(arg8, var1, var9, arg6);
            if (this.field_159.method_1294()) {
                field_5926.enable(EffectType.field_369);
            }
        }

        let var12: unknown = ShaderManager.method_682(field_5925!.id, field_5926);
        if (arg0.isDrawGathering(arg0.field_1409)) {
            this.method_1313(arg0, arg0.field_1409, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1409 !== RenderPassType.field_381 && arg0.isDrawGathering(RenderPassType.field_381)) {
            field_5926.method_388();
            this.method_1311();
            var12 = ShaderManager.method_682(field_5925!.id, field_5926);
            this.method_1313(arg0, RenderPassType.field_381, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1409 !== RenderPassType.field_380 && arg0.isDrawGathering(RenderPassType.field_380)) {
            field_5926.method_388();
            this.method_1310();
            var12 = ShaderManager.method_682(field_5925!.id, field_5926);
            this.method_1313(arg0, RenderPassType.field_380, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1409 !== RenderPassType.field_369 && arg0.isDrawGathering(RenderPassType.field_369)) {
            field_5926.method_388();
            this.method_1309(arg8, var1, var9, arg6);
            var12 = ShaderManager.method_682(field_5925!.id, field_5926);
            this.method_1313(arg0, RenderPassType.field_369, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 783 obf: bootstrap.bzn._bra
    method_1313(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._izl
            field_1357: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: boolean,
        arg10: unknown,
        arg11: boolean
    ): void;
    method_1313(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._izl
            field_1357: unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: boolean,
        arg10: unknown,
        arg11: boolean
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_883, method_4682);
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_642(EffectId.field_368);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_1180;
        (var1 as { field_1244: unknown }).field_1244 = var3;
        (var1 as { field_3431: unknown }).field_3431 = arg2;
        (
            var1 as {
                field_842: {
                    // 783 obf: bootstrap._izl
                    field_1357: unknown;
                };
            }
        ).field_842 = arg3;
        (var1 as { field_1248: unknown }).field_1248 = arg4;
        (var1 as { field_1249: unknown }).field_1249 = arg5;
        (var1 as { field_1250: unknown }).field_1250 = arg6;
        (var1 as { field_3432: unknown }).field_3432 = arg7;
        (var1 as { field_3433: unknown }).field_3433 = arg8;
        (var1 as { field_3434: boolean }).field_3434 = arg9;
        (var1 as { field_1246: unknown }).field_1246 = arg10;
        (var1 as { field_3435: boolean }).field_3435 = arg11;
        arg0.method_1316(arg1, var1);
    }

    // 783 obf: bootstrap.bzn._bre
    method_1120(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 783 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_1051(EffectId.field_370);
        const var4 = var2!.method_1051(EffectId.field_369);
        const var5 = var2!.method_707(EffectId.field_370);
        const var6 = var2!.method_707(EffectId.field_369);
        const var7 = var2!.method_707(EffectId.field_380);
        const var8 = var2!.method_707(EffectId.field_381);
        let var9 = false;
        if (var2!.method_1051(EffectId.field_371)) {
            const var10 = var2!.method_642(EffectId.field_371);
            if ((var10 as { method_1024: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_1024(arg1, this.tileUnit! * this.tileResolution!, arg0.field_1357)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_943());
        field_5925 = undefined;
        field_5926.method_388();
        if (var5) {
            this.method_1308();
        } else if (var6) {
            this.method_1309(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_1310();
        } else if (var8) {
            this.method_1311();
        } else {
            this.method_1312(arg6, var1, var9, arg4);
            if (this.field_159.method_1294()) {
                field_5926.enable(EffectType.field_369);
            }
        }

        const var12 = ShaderManager.method_682(field_5925!.id, field_5926);
        (
            this.method_1101 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof arg3,
                arg4_2: typeof arg4,
                arg5: number,
                arg6: boolean,
                arg7: typeof var12,
                arg8: boolean
            ) => void) &
                typeof this.method_1101
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 783 obf: bootstrap.bzn._brf
    method_1101(
        arg0: {
            // 783 obf: bootstrap._izr
            method_1098: (arg0: {
                method_646: () => { isEnabled: (arg0: unknown) => unknown };
                method_660: (arg0: number) => unknown;
                method_664: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: boolean,
        arg7: GLProgram,
        arg8: boolean
    ): undefined {
        const var1 = this.field_159.gl;
        const var2 = EffectManager.method_1055();
        this.field_159.setBlendState(arg8);
        const var3 = arg7.method_646();
        let var4 = this.field_159.method_925();
        let var5 = this.field_1259[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.method_695(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_1259[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_348.id));
                if (!var3.isEnabled(EffectType.field_369) && var3.isEnabled(EffectType.field_413)) {
                    var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_350.id));
                }
                if (var3.isEnabled(EffectType.field_369) || var3.isEnabled(EffectType.field_395) || var3.isEnabled(EffectType.field_396)) {
                    var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_349.id));
                }
                if (!var3.isEnabled(EffectType.field_369) && var3.isEnabled(EffectType.field_400)) {
                    var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_355.id));
                    var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_357.id));
                    var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_359.id));
                    var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_353.id));
                }
                if (!var3.isEnabled(EffectType.field_369) && var3.isEnabled(EffectType.field_406)) {
                    var1.enableVertexAttribArray(arg7.method_660(ShaderElement.field_363.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_159.gl.vertexAttribPointer(arg7.method_660(ShaderElement.field_348.id), 3, var1.FLOAT, false, field_5937, 0);
                if (!var3.isEnabled(EffectType.field_369)) {
                    this.field_159.gl.vertexAttribPointer(
                        arg7.method_660(ShaderElement.field_350.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_5937,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_348.id), 3, var1.FLOAT, false, field_5936, 0);
                if (var3.isEnabled(EffectType.field_369) || var3.isEnabled(EffectType.field_395) || var3.isEnabled(EffectType.field_396)) {
                    var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_349.id), 3, var1.SHORT, true, field_5936, 12);
                }
                if (!var3.isEnabled(EffectType.field_369)) {
                    if (var3.isEnabled(EffectType.field_413)) {
                        var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_350.id), 4, var1.UNSIGNED_BYTE, true, field_5936, 68);
                    }
                    if (var3.isEnabled(EffectType.field_400)) {
                        var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_355.id), 4, var1.FLOAT, false, field_5936, 20);
                        var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_357.id), 4, var1.FLOAT, false, field_5936, 36);
                        var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_359.id), 4, var1.FLOAT, false, field_5936, 52);
                        var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_353.id), 3, var1.UNSIGNED_BYTE, false, field_5936, 72);
                    }
                    if (var3.isEnabled(EffectType.field_406)) {
                        var1.vertexAttribPointer(arg7.method_660(ShaderElement.field_363.id), 4, var1.UNSIGNED_BYTE, false, field_5936, 76);
                    }
                }
            }
        }
        arg0.method_1098(
            arg7 as {
                method_646: () => { isEnabled: (arg0: unknown) => unknown };
                method_660: (arg0: number) => unknown;
                method_664: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.method_664(ShaderElement.field_231, arg1);
        if (!var3.isEnabled(EffectType.field_369) && var3.isEnabled(EffectType.field_400)) {
            (
                TextureAtlasManager.method_1062 as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.method_1062
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_381) && !var3.isEnabled(EffectType.field_414) && (!var3.isEnabled(EffectType.field_369) || var3.isEnabled(EffectType.field_395) || var3.isEnabled(EffectType.field_396))) {
            arg7.method_664(ShaderElement.field_232, arg2);
            if (!var3.isEnabled(EffectType.field_369)) {
                var2!.method_1006(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_369)) {
            if (var3.isEnabled(EffectType.field_413)) {
                if (arg3 !== undefined) {
                    arg7.method_664(ShaderElement.field_316, arg3);
                } else {
                    arg7.method_664(ShaderElement.field_316, field_5918);
                }
            }
            if (var3.isEnabled(EffectType.field_151)) {
                const var6 = var2!.method_642(EffectId.field_370);
                arg7.method_664(ShaderElement.field_252, var6.method_995());
                var6.method_998(arg7);
            }
            if (var3.isEnabled(EffectType.field_382)) {
                var2!.method_1052(EffectId.field_382, arg7);
            }
            if (var3.isEnabled(EffectType.field_405)) {
                var2!.method_1052(EffectId.field_371, arg7);
            }
            if (var3.isEnabled(EffectType.field_398)) {
                var2!.method_1052(EffectId.field_368, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_378)) {
            var2!.method_1052(EffectId.field_378, arg7);
        }
        if (var3.isEnabled(EffectType.field_411)) {
            arg7.method_664(ShaderElement.field_299, ReflectionManager.method_929());
        }
        if (var3.isEnabled(EffectType.field_412)) {
            arg7.method_664(ShaderElement.field_300, ReflectionManager.method_929());
        }
        let var7 = 0;
        let var8 = this.faceCount * 3;
        if (arg5 !== undefined) {
            const var9 = this.terrainRanges![arg5];
            if (var9 === undefined) {
                return;
            }
            var7 = var9.firstVertex;
            var8 = var9.triangleCount * 3;
        }
        var1.drawArrays(this.field_159.field_1178 as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_159.method_1096();
        this.field_159.method_1097(this.faceCount);
        this.field_159.method_713();
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 783 obf: bootstrap.bzn.t
class TerrainPatchTInstanceImpl {
    // 783 obf: bootstrap.bzn.t._bpz
    shaderTypeID: number;
    // 783 obf: bootstrap.bzn.t._bqa
    terrainPatch:
        | {
              method_1101: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: undefined,
                  arg3: undefined,
                  arg4: undefined,
                  arg5: undefined,
                  arg6: undefined,
                  arg7: undefined,
                  arg8: undefined
              ) => void;
          }
        | undefined;
    // 783 obf: bootstrap.bzn.t._bqb
    field_1244: { method_1036: (arg0: undefined) => void } | undefined;
    // 783 obf: bootstrap.bzn.t._bqc
    field_3431: undefined;
    // 783 obf: bootstrap.bzn.t._bqd
    field_842: undefined;
    // 783 obf: bootstrap.bzn.t._bqf
    field_1248: undefined;
    // 783 obf: bootstrap.bzn.t._bqh
    field_1249: undefined;
    // 783 obf: bootstrap.bzn.t._bqj
    field_1250: undefined;
    // 783 obf: bootstrap.bzn.t._bqk
    field_3432: undefined;
    // 783 obf: bootstrap.bzn.t._bql
    field_3433: undefined;
    // 783 obf: bootstrap.bzn.t._bqm
    field_3434: undefined;
    // 783 obf: bootstrap.bzn.t._bqo
    field_1246: undefined;
    // 783 obf: bootstrap.bzn.t._bqq
    field_3435: undefined;
    // 783 obf: bootstrap.bzt._duc
    field_912: unknown;
    // 783 obf: bootstrap.bzt._brb
    drawEyeDepth!: number;
    // 783 obf: bootstrap.bzt._fwb
    field_1197!: boolean;
    // 783 obf: bootstrap.bzt._oex
    field_1198!: number;
    // 783 obf: bootstrap.bzt._fwc
    field_1199!: boolean;

    // 783 obf: bootstrap.bzn.t.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainPatchTInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_883.id;
        this.terrainPatch = undefined;
        this.field_1244 = undefined;
        this.field_3431 = undefined;
        this.field_842 = undefined;
        this.field_1248 = undefined;
        this.field_1249 = undefined;
        this.field_1250 = undefined;
        this.field_3432 = undefined;
        this.field_3433 = undefined;
        this.field_3434 = undefined;
        this.field_1246 = undefined;
        this.field_3435 = undefined;
    }

    // 783 obf: bootstrap.bzn.t._bbq
    execute(): void {
        this.field_1244!.method_1036(this.field_3431);
        this.terrainPatch!.method_1101(
            this.field_842,
            this.field_1248,
            this.field_1249,
            this.field_1250,
            this.field_3432,
            this.field_3433,
            this.field_3434,
            this.field_1246,
            this.field_3435
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 783 obf: bootstrap.bzn.e
const method_4682 = () => {
    return new TerrainPatchTInstanceImpl();
};

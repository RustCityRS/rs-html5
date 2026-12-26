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

// 789 obf: bootstrap.bxd.v
type TerrainPatchVInstance = TerrainPatchVInstanceImpl;

// Candidate method: _bpm = addTile
// Candidate method: _bps = getSharedVertex
// Candidate method: _bpt = interpolateCentreVertex
// Candidate method: _bpx = addTriangle
// Candidate method: _bqa = addVertex
// Candidate method: _bqc = getVertexNormal
// Candidate method: _bqe = getCentreVertexNormal
// Candidate method: _bqg = uploadState
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.bxd.t
const field_5424 = new Float32Array(4);
// 789 obf: bootstrap.bxd.d
let field_5425 = 0;
// 789 obf: bootstrap.bxd.c
let field_5426 = 0;
// 789 obf: bootstrap.bxd.i
const field_5427 = undefined;
// 789 obf: bootstrap.bxd.a
const field_5428 = undefined;
// 789 obf: bootstrap.bxd.h
const field_5429 = undefined;
// 789 obf: bootstrap.bxd.b
const field_5430 = undefined;
// 789 obf: bootstrap.bxd.m
let field_5431:
    | {
          // 789 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 789 obf: bootstrap.bxd.k
const field_5432 = new EffectList();
// 789 obf: bootstrap.bxd.r
const field_5433 = {
    // 789 obf: bootstrap.bxd._bmu
    tileNormal: new Float32Array(3)
};
// 789 obf: bootstrap.bxd.q
const field_5434 = {
    // 789 obf: bootstrap.bxd._bmu
    tileNormal: new Float32Array(3)
};
// 789 obf: bootstrap.bxd.n
const field_5435 = {
    // 789 obf: bootstrap.bxd._bmu
    tileNormal: new Float32Array(3)
};
// 789 obf: bootstrap.bxd.e
const field_5436 = new Array<{ tileNormal: Float32Array }>(3);
field_5436[0] = field_5433;
field_5436[1] = field_5434;
field_5436[2] = field_5435;
// 789 obf: bootstrap.bxd.g
const field_5437 = new Float32Array(3);
// 789 obf: bootstrap.bxd.z
let field_5438 = new Float32Array(3);
// 789 obf: bootstrap.bxd.o
const field_5439 = {
    // 789 obf: bootstrap.bxd.x
    x: 0,
    // 789 obf: bootstrap.bxd.y
    y: 0,
    // 789 obf: bootstrap.bxd._bmw
    field_118: 0
};
// 789 obf: bootstrap.bxd.j
const field_5440 = {};
// 789 obf: bootstrap.bxd.y
const field_5441 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 789 obf: bootstrap.bxd.s
let field_5442 = 0;
field_5442 += 12;
field_5442 += 6;
field_5442 += 2;
field_5442 += 48;
field_5442 += 4;
field_5442 += 3;
field_5442 += 1;
field_5442 += 4;
// 789 obf: bootstrap.bxd.x
let field_5443 = 0;
field_5443 += 12;
field_5443 += 4;
// 789 obf: bootstrap.bxd
export class TerrainPatch {
    // 789 obf: bootstrap.bxd._bmx
    field_2203: number;
    // 789 obf: bootstrap.bxd._bj
    field_259!: {
        method_787: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        method_592: () => unknown;
        method_1012: () => unknown;
        setBlendState: (arg0: boolean) => void;
        field_854: unknown;
        method_865: () => void;
        method_866: (arg0: number) => void;
        method_511: () => void;
    };
    // 789 obf: bootstrap.bxd._bmz
    tileResolution: number | undefined;
    // 789 obf: bootstrap.bxd._bna
    tileUnit: number | undefined;
    // 789 obf: bootstrap.bxd._bnb
    tiles:
        | {
              height: number;
              field_2204: {
                  method_2045: (
                      arg0: { field_2204: unknown; field_2205: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  method_2030: (arg0: { field_2204: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_2205: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 789 obf: bootstrap.bxd._bnd
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 789 obf: bootstrap.bxd._bne
    field_1086: undefined;
    // 789 obf: bootstrap.bxd._bng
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
    // 789 obf: bootstrap.bxd._bnh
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
    // 789 obf: bootstrap.bxd._bnj
    field_1087: boolean;
    // 789 obf: bootstrap.bxd._bnk
    faceCount: number;
    // 789 obf: bootstrap.bxd._bnm
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 789 obf: bootstrap.bxd._bno
    arrayBufferData: ArrayBuffer | undefined;
    // 789 obf: bootstrap.bxd._bnq
    field_883: number;
    // 789 obf: bootstrap.bxd._bnr
    arrayBufferId: WebGLBuffer | null | undefined;
    // 789 obf: bootstrap.bxd._bns
    field_895!: Record<string, unknown>;
    // 789 obf: bootstrap.bxd._bnx
    arrayBufferDataFloat: Float32Array | undefined;
    // 789 obf: bootstrap.bxd._bnz
    field_2206: Uint16Array | undefined;
    // 789 obf: bootstrap.bxd._bob
    arrayBufferDataShort: Int16Array | undefined;
    // 789 obf: bootstrap.bxd._bod
    arrayBufferDataByte: Uint8Array | undefined;
    // 789 obf: bootstrap.bim._eun
    method_162!: typeof RenderResource.prototype.method_162;
    // 789 obf: bootstrap.bim._fsu
    method_165!: typeof RenderResource.prototype.method_165;
    // 789 obf: bootstrap.bim._jxe
    method_166!: typeof RenderResource.prototype.method_166;
    // 789 obf: bootstrap.bim._jxf
    method_167!: typeof RenderResource.prototype.method_167;
    // 789 obf: bootstrap.bim._jxh
    method_168!: typeof RenderResource.prototype.method_168;
    // 789 obf: bootstrap.bim._eiq
    method_164!: typeof RenderResource.prototype.method_164;
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234!: number;
    // 789 obf: bootstrap.bim._frx
    field_235!: number;
    // 789 obf: bootstrap.bim._jxc
    field_236!: boolean;

    // 789 obf: bootstrap.bxd.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bmz
        tileResolution?: number;
        // 789 obf: bootstrap._bna
        tileUnit?: number;
        // 789 obf: bootstrap._bnb
        tiles?: unknown;
        // 789 obf: bootstrap._bng
        buildWorld: unknown;
        // 789 obf: bootstrap._bnm
        textureAtlasesInfo: unknown;
        // 789 obf: bootstrap._bj
        field_259?: unknown;
        // 789 obf: bootstrap._jqj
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
        this.field_2203 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_1086 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_1087 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_883 = 0;
        this.arrayBufferId = undefined;
        this.field_895 = {};
        this.method_27(arg0);
        (BrowserRuntime.method_36 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_220
        );
    }

    // 789 obf: bootstrap.bxd._bi
    method_27(arg0: {
        // 789 obf: bootstrap._bmz
        tileResolution?: number;
        // 789 obf: bootstrap._bna
        tileUnit?: number;
        // 789 obf: bootstrap._bnb
        tiles?: unknown;
        // 789 obf: bootstrap._bng
        buildWorld: unknown;
        // 789 obf: bootstrap._bnm
        textureAtlasesInfo: unknown;
        // 789 obf: bootstrap._bj
        field_259?: unknown;
        // 789 obf: bootstrap._jqj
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
                      field_2204: {
                          method_2045: (
                              arg0: { field_2204: unknown; field_2205: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          method_2030: (arg0: { field_2204: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_2205: number;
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
            this.method_2031();
        } else if (arg0.field_259 !== undefined && arg0.serializedModel !== undefined) {
            this.field_259 = arg0.field_259 as {
                method_787: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                method_592: () => unknown;
                method_1012: () => unknown;
                setBlendState: (arg0: boolean) => void;
                field_854: unknown;
                method_865: () => void;
                method_866: (arg0: number) => void;
                method_511: () => void;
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
            this.method_182();
        } else {
            throw new Error('475 ');
        }
    }

    // 789 obf: bootstrap.bxd._bnu
    method_163(): number {
        if (this.field_1087) {
            return this.field_883;
        } else {
            return 0;
        }
    }

    // 789 obf: bootstrap.bxd._jc
    method_135(): void {
        if (this.field_259 !== undefined) {
            const var1 = this.field_259.method_787();
            if (var1 !== undefined) {
                for (const var2 in this.field_895) {
                    var1.deleteVertexArrayOES(this.field_895[var2]);
                }
                this.field_895 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_135();
        }
        if (this.field_1087) {
            this.field_259.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 789 obf: bootstrap.bxd._bnw
    method_2031(): void {
        field_5425 = 0;
        field_5426 = 0;
        const var1 = this.buildWorld !== undefined ? field_5443 : field_5442;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_2206 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_2203] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 789 obf: bootstrap._bok
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_2203;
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
            field_5438[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_5438[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_5438[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            (field_5438 as Float32Array<ArrayBuffer> | number[]) = (
                vec3.normalize as ((arg0: typeof field_5438) => number[]) & typeof vec3.normalize
            )(field_5438);
            this.method_2033(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 789 obf: bootstrap._bok
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.method_2034(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_5426 * var1);
        if (this.faceCount > 0 && this.field_259 !== undefined) {
            this.method_182();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_2206 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 789 obf: bootstrap.bxd._bos
    method_2032(arg0?: {
        // 789 obf: bootstrap._hup
        field_915?: number;
        // 789 obf: bootstrap.texture
        texture?: unknown;
        // 789 obf: bootstrap._bou
        field_2193: number;
        // 789 obf: bootstrap._bov
        textureSize: number;
        // 789 obf: bootstrap._bow
        field_2197: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.field_915 !== undefined && arg0.texture !== undefined) {
            arg0.field_2193 = this.method_2035(arg0.field_915, arg0.texture);
            arg0.textureSize = this.method_201(arg0.field_915, arg0.texture);
            arg0.field_2197 = this.method_2036(arg0.field_915);
        }
    }

    // 789 obf: bootstrap.bxd._boy
    method_2033(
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
                field_5437[1] = 0;
                field_5437[0] = -var6;
                field_5437[2] = -var7;
                quat4.method_414(var2.rotation, field_5437);
                const var8 = {
                    x: field_5437[0] + var2.patchOrigin[0],
                    y: field_5437[2] + var2.patchOrigin[2]
                };
                field_5437[0] = -var6;
                field_5437[2] = var5 * var2.gridSize - var7;
                quat4.method_414(var2.rotation, field_5437);
                const var9 = {
                    x: field_5437[0] + var2.patchOrigin[0],
                    y: field_5437[2] + var2.patchOrigin[2]
                };
                field_5437[0] = var4 * var2.gridSize - var6;
                field_5437[2] = var5 * var2.gridSize - var7;
                quat4.method_414(var2.rotation, field_5437);
                const var10 = {
                    x: field_5437[0] + var2.patchOrigin[0],
                    y: field_5437[2] + var2.patchOrigin[2]
                };
                field_5437[0] = var4 * var2.gridSize - var6;
                field_5437[2] = -var7;
                quat4.method_414(var2.rotation, field_5437);
                const var11 = {
                    x: field_5437[0] + var2.patchOrigin[0],
                    y: field_5437[2] + var2.patchOrigin[2]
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

    // 789 obf: bootstrap.bxd._bpm
    method_2034(arg0: number, arg1: number): undefined;
    method_2034(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.field_2204.method_2045(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_2205 === TerrainConstants.field_2195;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.method_2032(
                        (
                            var2[var4] as Array<
                                | {
                                      // 789 obf: bootstrap._hup
                                      field_915?: number;
                                      // 789 obf: bootstrap.texture
                                      texture?: unknown;
                                      // 789 obf: bootstrap._bou
                                      field_2193: number;
                                      // 789 obf: bootstrap._bov
                                      textureSize: number;
                                      // 789 obf: bootstrap._bow
                                      field_2197: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_2183: boolean }).field_2183;
                this.method_2040(
                    var2[var4] as {
                        field_2193: number;
                        textureSize: number;
                        field_2197: number;
                        x: number;
                        textureScale: number;
                        field_118: number;
                        y: number;
                        tileNormal: number[];
                        materialRgba: number;
                        field_2181: number;
                        underwaterHeight: number;
                    }[],
                    var1.roofRemovable,
                    var6
                );
            }
        }
    }

    // 789 obf: bootstrap.bxd._bpo
    method_2035(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 789 obf: bootstrap._jol
                  method_200: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_141(arg0);
            if (var2 !== undefined && var2.method_120() && TextureManager.method_171()) {
                var1 = this.textureAtlasesInfo.method_554() as
                    | {
                          // 789 obf: bootstrap._jol
                          method_200: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_553() as
                    | {
                          // 789 obf: bootstrap._jol
                          method_200: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_200(arg1);
        }
    }

    // 789 obf: bootstrap.bxd._bpq
    method_201(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 789 obf: bootstrap._bpq
                  method_201: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_141(arg0);
            if (var2 !== undefined && var2.method_120() && TextureManager.method_171()) {
                var1 = this.textureAtlasesInfo.method_554() as
                    | {
                          // 789 obf: bootstrap._bpq
                          method_201: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_553() as
                    | {
                          // 789 obf: bootstrap._bpq
                          method_201: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_201(arg1);
        }
    }

    // 789 obf: bootstrap.bxd._bpr
    method_2036(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.method_141(arg0);
            if (var1 !== undefined && var1.method_120() && TextureManager.method_171()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 789 obf: bootstrap.bxd._bps
    method_2037(
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
            // 789 obf: bootstrap._bmu
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap._hur
            field_2182: unknown;
        }
    ): { x: number; y: number; field_118: number; tileNormal: Float32Array };
    method_2037(
        this: TerrainPatch,
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
            // 789 obf: bootstrap._bmu
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap._hur
            field_2182: unknown;
        }
    ): { x: number; y: number; field_118: number; tileNormal: Float32Array } {
        if (!arg5.field_2182) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.field_118 = arg2 * this.tileUnit!;
            arg0.tileNormal = this.method_2043(arg0.tileNormal, arg1, arg2);
            (TerrainConstants.method_2026 as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) & typeof TerrainConstants.method_2026)(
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
                      // 789 obf: bootstrap._hur
                      field_2182: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2030 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2030
            )(var1, var2, var3.field_2204.method_2030(var3, TerrainConstants.field_2188, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 789 obf: bootstrap._hur
                      field_2182: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2030 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2030
            )(var1, var2, var4.field_2204.method_2030(var4, TerrainConstants.field_2190, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 789 obf: bootstrap._hur
                      field_2182: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2030 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2030
            )(var1, var2, var5.field_2204.method_2030(var5, TerrainConstants.field_2189, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 789 obf: bootstrap._hur
                      field_2182: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2030 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2030
            )(var1, var2, var6.field_2204.method_2030(var6, TerrainConstants.field_2191, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.field_118 = arg2 * this.tileUnit!;
        arg0.tileNormal = this.method_2043(arg0.tileNormal, arg1, arg2);
        (TerrainConstants.method_2026 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof TerrainConstants.method_2026)(
            var2,
            arg0
        );
        return arg0;
    }

    // 789 obf: bootstrap.bxd._bpt
    method_2038(
        arg0: {
            // 789 obf: bootstrap.height
            height: number;
            // 789 obf: bootstrap._bpu
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
            // 789 obf: bootstrap._bmu
            tileNormal: Float32Array;
            // 789 obf: bootstrap._bpu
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
        arg5.field_118 = var2;
        arg5.tileNormal = this.method_2044(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.method_2026 as ((
                arg0: {
                    materialRgba: unknown;
                    field_915: unknown;
                    texture: unknown;
                    textureScale: unknown;
                    field_2181: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.method_2026
        )(
            arg6 as {
                materialRgba: unknown;
                field_915: unknown;
                texture: unknown;
                textureScale: unknown;
                field_2181: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 789 obf: bootstrap.bxd._bpw
    method_2039(arg0: { x: number; field_118: number }[]): number {
        field_5439.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_5439.y = (arg0[0].field_118 + arg0[1].field_118 + arg0[2].field_118) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.method_2023 as ((arg0: typeof field_5439, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_2023)(field_5439, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.method_2023 as ((arg0: typeof field_5439, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_2023)(field_5439, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_5439.x) * (var4.patchOrigin.x - field_5439.x) +
                (var4.patchOrigin.y - field_5439.y) * (var4.patchOrigin.y - field_5439.y);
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

    // 789 obf: bootstrap.bxd._bpx
    method_2040(
        arg0: {
            field_2193: number;
            textureSize: number;
            field_2197: number;
            x: number;
            textureScale: number;
            field_118: number;
            y: number;
            tileNormal: number[];
            materialRgba: number;
            field_2181: number;
            underwaterHeight: number;
        }[],
        arg1: number,
        arg2: boolean
    ): void {
        const var1 = this.terrainRanges![arg1];
        if (this.buildWorld !== undefined) {
            const var2 = arg2 ? this.method_2039(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_5426++) {
                this.method_2041(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].field_2193, arg0[1].field_2193, arg0[2].field_2193];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].field_2197, arg0[1].field_2197, arg0[2].field_2197];
            for (let var7 = 0; var7 < 3; var7++, field_5426++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].field_118 / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].field_118 / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].field_118 / this.tileUnit! / arg0[2].textureScale]
                ];
                this.method_2042(arg0[var7], var4, var5, field_5441[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 789 obf: bootstrap.bxd._bpy
    method_2041(
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
            // 789 obf: bootstrap._bmu
            tileNormal: number[];
            // 789 obf: bootstrap._bpl
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_5425 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_5425 += 4;
        this.arrayBufferDataFloat![field_5425 / 4] = Math.floor(arg2 ?? arg0.y);
        field_5425 += 4;
        this.arrayBufferDataFloat![field_5425 / 4] = Math.floor(arg0.field_118 - this.tileUnit!);
        field_5425 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = (vec3.method_375 as ((arg0: typeof field_5438, arg1: number[]) => number) & typeof vec3.method_375)(
                field_5438,
                arg0.tileNormal
            );
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_5425++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5425++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5425++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5425++] = var3 & 255;
    }

    // 789 obf: bootstrap.bxd._bqa
    method_2042(
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
            // 789 obf: bootstrap._bmu
            tileNormal: ArrayLike<number>;
            // 789 obf: bootstrap._bpl
            materialRgba: number;
            // 789 obf: bootstrap._dth
            field_2181: number;
            // 789 obf: bootstrap._bpu
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_5425 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_5425 += 4;
        this.arrayBufferDataFloat![field_5425 / 4] = Math.floor(arg0.y);
        field_5425 += 4;
        this.arrayBufferDataFloat![field_5425 / 4] = Math.floor(arg0.field_118 - this.tileUnit!);
        field_5425 += 4;
        this.arrayBufferDataShort![field_5425 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_5425 += 2;
        this.arrayBufferDataShort![field_5425 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_5425 += 2;
        this.arrayBufferDataShort![field_5425 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_5425 += 2;
        field_5425 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_5425 / 4] = var2;
            field_5425 += 4;
            this.arrayBufferDataFloat![field_5425 / 4] = var3;
            field_5425 += 4;
            this.arrayBufferDataFloat![field_5425 / 4] = var4;
            field_5425 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_5425 / 4] = var7;
            field_5425 += 4;
        }
        this.arrayBufferDataByte![field_5425++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_5425++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_5425++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_5425++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_5425++] = arg3[var8];
        }
        field_5425 += 1;
        this.arrayBufferDataByte![field_5425++] = (arg0.field_2181 >> 24) & 255;
        this.arrayBufferDataByte![field_5425++] = (arg0.field_2181 >> 16) & 255;
        this.arrayBufferDataByte![field_5425++] = (arg0.field_2181 >> 8) & 255;
        this.arrayBufferDataByte![field_5425++] = arg0.underwaterHeight * 255;
    }

    // 789 obf: bootstrap.bxd._bqc
    method_2043(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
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

    // 789 obf: bootstrap.bxd._bqe
    method_2044(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        let var1: Float32Array;

        const var2 = this.method_2043(arg0, arg1, arg2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, (1 - arg3) * (1 - arg4));
        var1 = this.method_2043(field_5437, arg1 + 1, arg2);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 - arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_2043(field_5437, arg1 + 1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_2043(field_5437, arg1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 - arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 4);
        return var2;
    }

    // 789 obf: bootstrap.bxd._bqg
    method_182(): void {
        this.field_883 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_259.gl.createBuffer();
        this.field_259.gl.bindBuffer(this.field_259.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_259.gl.bufferData(this.field_259.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_259.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_2206 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_1087 = true;
    }

    // 789 obf: bootstrap.bxd._bch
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

    // 789 obf: bootstrap.bxd._brb
    method_1026(): void {
        field_5431 = ShaderType.field_665;
        field_5432.enable(EffectType.field_611);
        if (this.field_259.method_592()) {
            field_5432.enable(EffectType.field_612);
        }
    }

    // 789 obf: bootstrap.bxd._brc
    method_1027(
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_1030(arg0, arg1, arg2, arg3);
        field_5432.enable(EffectType.field_541);
    }

    // 789 obf: bootstrap.bxd._bre
    method_1028(): void {
        field_5431 = ShaderType.field_665;
        field_5432.enable(EffectType.field_611);
        if (this.field_259.method_592()) {
            field_5432.enable(EffectType.field_612);
        }
    }

    // 789 obf: bootstrap.bxd._brf
    method_1029(): void {
        field_5431 = ShaderType.field_665;
        field_5432.enable(EffectType.field_611);
        field_5432.enable(EffectType.field_552);
        if (this.field_259.method_592()) {
            field_5432.enable(EffectType.field_612);
        }
    }

    // 789 obf: bootstrap.bxd._brg
    method_1030(
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_5431 = arg0;
        const var1 = EffectManager.method_715();
        if (arg1) {
            field_5432.enable(EffectType.field_610);
        } else {
            field_5432.enable(EffectType.field_610);
            field_5432.enable(EffectType.field_593);
            if (this.textureAtlasesInfo !== undefined) {
                field_5432.enable(EffectType.field_597);
                if (this.textureAtlasesInfo.method_559()) {
                    field_5432.enable(EffectType.field_598);
                }
            }
            if (arg2) {
                field_5432.enable(EffectType.field_602);
            }
            if (var1!.method_711(EffectId.field_542)) {
                field_5432.enable(EffectType.field_251);
                if (this.field_259.method_592()) {
                    field_5432.enable(EffectType.field_612);
                }
                const var2 = var1!.method_643(EffectId.field_542);
                ShadowQuality.method_590(field_5432, var2.method_604());
            }
            if (ReflectionManager.method_802()) {
                field_5432.enable(EffectType.field_608);
            }
            if (ReflectionManager.method_803()) {
                field_5432.enable(EffectType.field_609);
            }
            if (arg3 && var1!.method_711(EffectId.field_549)) {
                field_5432.enable(EffectType.field_549);
            }
            const var3 = var1!.method_643(EffectId.field_540);
            if ((var3 as { method_630: () => number }).method_630() > 0) {
                field_5432.enable(EffectType.field_595);
            }
            if (var1!.method_711(EffectId.field_553)) {
                field_5432.enable(EffectType.field_553);
            }
        }
    }

    // 789 obf: bootstrap.bxd._ir
    method_647(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._jbq
            field_943: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 789 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_711(EffectId.field_542);
        const var4 = var2!.method_711(EffectId.field_541);
        const var5 = var2!.method_459(EffectId.field_542);
        const var6 = var2!.method_459(EffectId.field_541);
        const var7 = var2!.method_459(EffectId.field_551);
        const var8 = var2!.method_459(EffectId.field_552);
        let var9 = false;
        if (var2!.method_711(EffectId.field_543)) {
            const var10 = var2!.method_643(EffectId.field_543);
            if ((var10 as { method_625: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_625(arg3, this.tileUnit! * this.tileResolution!, arg2.field_943)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_802());

        field_5431 = undefined;
        field_5432.method_444();
        if (var5) {
            this.method_1026();
        } else if (var6) {
            this.method_1027(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_1028();
        } else if (var8) {
            this.method_1029();
        } else {
            this.method_1030(arg8, var1, var9, arg6);
            if (this.field_259.method_1012()) {
                field_5432.enable(EffectType.field_541);
            }
        }

        let var12: unknown = ShaderManager.getShader(field_5431!.id, field_5432);
        if (arg0.isDrawGathering(arg0.field_1093)) {
            this.method_1031(arg0, arg0.field_1093, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1093 !== RenderPassType.field_552 && arg0.isDrawGathering(RenderPassType.field_552)) {
            field_5432.method_444();
            this.method_1029();
            var12 = ShaderManager.getShader(field_5431!.id, field_5432);
            this.method_1031(arg0, RenderPassType.field_552, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1093 !== RenderPassType.field_551 && arg0.isDrawGathering(RenderPassType.field_551)) {
            field_5432.method_444();
            this.method_1028();
            var12 = ShaderManager.getShader(field_5431!.id, field_5432);
            this.method_1031(arg0, RenderPassType.field_551, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1093 !== RenderPassType.field_541 && arg0.isDrawGathering(RenderPassType.field_541)) {
            field_5432.method_444();
            this.method_1027(arg8, var1, var9, arg6);
            var12 = ShaderManager.getShader(field_5431!.id, field_5432);
            this.method_1031(arg0, RenderPassType.field_541, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 789 obf: bootstrap.bxd._brh
    method_1031(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._jbq
            field_943: unknown;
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
    method_1031(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._jbq
            field_943: unknown;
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_665, method_4596);
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_643(EffectId.field_540);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_750;
        (var1 as { field_886: unknown }).field_886 = var3;
        (var1 as { field_2198: unknown }).field_2198 = arg2;
        (
            var1 as {
                field_699: {
                    // 789 obf: bootstrap._jbq
                    field_943: unknown;
                };
            }
        ).field_699 = arg3;
        (var1 as { field_888: unknown }).field_888 = arg4;
        (var1 as { field_1070: unknown }).field_1070 = arg5;
        (var1 as { field_889: unknown }).field_889 = arg6;
        (var1 as { field_2199: unknown }).field_2199 = arg7;
        (var1 as { field_2200: unknown }).field_2200 = arg8;
        (var1 as { field_2201: boolean }).field_2201 = arg9;
        (var1 as { field_1068: unknown }).field_1068 = arg10;
        (var1 as { field_2202: boolean }).field_2202 = arg11;
        arg0.method_1034(arg1, var1);
    }

    // 789 obf: bootstrap.bxd._brn
    method_870(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 789 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_711(EffectId.field_542);
        const var4 = var2!.method_711(EffectId.field_541);
        const var5 = var2!.method_459(EffectId.field_542);
        const var6 = var2!.method_459(EffectId.field_541);
        const var7 = var2!.method_459(EffectId.field_551);
        const var8 = var2!.method_459(EffectId.field_552);
        let var9 = false;
        if (var2!.method_711(EffectId.field_543)) {
            const var10 = var2!.method_643(EffectId.field_543);
            if ((var10 as { method_625: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_625(arg1, this.tileUnit! * this.tileResolution!, arg0.field_943)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_802());
        field_5431 = undefined;
        field_5432.method_444();
        if (var5) {
            this.method_1026();
        } else if (var6) {
            this.method_1027(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_1028();
        } else if (var8) {
            this.method_1029();
        } else {
            this.method_1030(arg6, var1, var9, arg4);
            if (this.field_259.method_1012()) {
                field_5432.enable(EffectType.field_541);
            }
        }

        const var12 = ShaderManager.getShader(field_5431!.id, field_5432);
        (
            this.method_979 as ((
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
                typeof this.method_979
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 789 obf: bootstrap.bxd._brp
    method_979(
        arg0: {
            // 789 obf: bootstrap._jbw
            method_887: (arg0: {
                method_476: () => { isEnabled: (arg0: unknown) => unknown };
                method_490: (arg0: number) => unknown;
                method_494: (arg0: unknown, arg1: unknown) => void;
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
        const var1 = this.field_259.gl;
        const var2 = EffectManager.method_715();
        this.field_259.setBlendState(arg8);
        const var3 = arg7.method_476();
        let var4 = this.field_259.method_787();
        let var5 = this.field_895[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.method_507(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_895[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_459.id));
                if (!var3.isEnabled(EffectType.field_541) && var3.isEnabled(EffectType.field_610)) {
                    var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_461.id));
                }
                if (var3.isEnabled(EffectType.field_541) || var3.isEnabled(EffectType.field_592) || var3.isEnabled(EffectType.field_593)) {
                    var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_460.id));
                }
                if (!var3.isEnabled(EffectType.field_541) && var3.isEnabled(EffectType.field_597)) {
                    var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_466.id));
                    var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_468.id));
                    var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_470.id));
                    var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_464.id));
                }
                if (!var3.isEnabled(EffectType.field_541) && var3.isEnabled(EffectType.field_603)) {
                    var1.enableVertexAttribArray(arg7.method_490(ShaderElement.field_474.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_259.gl.vertexAttribPointer(arg7.method_490(ShaderElement.field_459.id), 3, var1.FLOAT, false, field_5443, 0);
                if (!var3.isEnabled(EffectType.field_541)) {
                    this.field_259.gl.vertexAttribPointer(
                        arg7.method_490(ShaderElement.field_461.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_5443,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_459.id), 3, var1.FLOAT, false, field_5442, 0);
                if (var3.isEnabled(EffectType.field_541) || var3.isEnabled(EffectType.field_592) || var3.isEnabled(EffectType.field_593)) {
                    var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_460.id), 3, var1.SHORT, true, field_5442, 12);
                }
                if (!var3.isEnabled(EffectType.field_541)) {
                    if (var3.isEnabled(EffectType.field_610)) {
                        var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_461.id), 4, var1.UNSIGNED_BYTE, true, field_5442, 68);
                    }
                    if (var3.isEnabled(EffectType.field_597)) {
                        var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_466.id), 4, var1.FLOAT, false, field_5442, 20);
                        var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_468.id), 4, var1.FLOAT, false, field_5442, 36);
                        var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_470.id), 4, var1.FLOAT, false, field_5442, 52);
                        var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_464.id), 3, var1.UNSIGNED_BYTE, false, field_5442, 72);
                    }
                    if (var3.isEnabled(EffectType.field_603)) {
                        var1.vertexAttribPointer(arg7.method_490(ShaderElement.field_474.id), 4, var1.UNSIGNED_BYTE, false, field_5442, 76);
                    }
                }
            }
        }
        arg0.method_887(
            arg7 as {
                method_476: () => { isEnabled: (arg0: unknown) => unknown };
                method_490: (arg0: number) => unknown;
                method_494: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.method_494(ShaderElement.field_342, arg1);
        if (!var3.isEnabled(EffectType.field_541) && var3.isEnabled(EffectType.field_597)) {
            (
                TextureAtlasManager.method_552 as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.method_552
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_552) && !var3.isEnabled(EffectType.field_611) && (!var3.isEnabled(EffectType.field_541) || var3.isEnabled(EffectType.field_592) || var3.isEnabled(EffectType.field_593))) {
            arg7.method_494(ShaderElement.field_343, arg2);
            if (!var3.isEnabled(EffectType.field_541)) {
                var2!.method_644(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_541)) {
            if (var3.isEnabled(EffectType.field_610)) {
                if (arg3 !== undefined) {
                    arg7.method_494(ShaderElement.field_427, arg3);
                } else {
                    arg7.method_494(ShaderElement.field_427, field_5424);
                }
            }
            if (var3.isEnabled(EffectType.field_251)) {
                const var6 = var2!.method_643(EffectId.field_542);
                arg7.method_494(ShaderElement.field_363, var6.method_611());
                var6.method_614(arg7);
            }
            if (var3.isEnabled(EffectType.field_553)) {
                var2!.method_712(EffectId.field_553, arg7);
            }
            if (var3.isEnabled(EffectType.field_602)) {
                var2!.method_712(EffectId.field_543, arg7);
            }
            if (var3.isEnabled(EffectType.field_595)) {
                var2!.method_712(EffectId.field_540, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_549)) {
            var2!.method_712(EffectId.field_549, arg7);
        }
        if (var3.isEnabled(EffectType.field_608)) {
            arg7.method_494(ShaderElement.field_410, ReflectionManager.method_791());
        }
        if (var3.isEnabled(EffectType.field_609)) {
            arg7.method_494(ShaderElement.field_411, ReflectionManager.method_791());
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
        var1.drawArrays(this.field_259.field_854 as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_259.method_865();
        this.field_259.method_866(this.faceCount);
        this.field_259.method_511();
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 789 obf: bootstrap.bxd.v
class TerrainPatchVInstanceImpl {
    // 789 obf: bootstrap.bxd.v._bqh
    shaderTypeID: number;
    // 789 obf: bootstrap.bxd.v._bqj
    terrainPatch:
        | {
              method_979: (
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
    // 789 obf: bootstrap.bxd.v._bql
    field_886: { method_631: (arg0: undefined) => void } | undefined;
    // 789 obf: bootstrap.bxd.v._bqm
    field_2198: undefined;
    // 789 obf: bootstrap.bxd.v._bqo
    field_699: undefined;
    // 789 obf: bootstrap.bxd.v._bqp
    field_888: undefined;
    // 789 obf: bootstrap.bxd.v._bqq
    field_1070: undefined;
    // 789 obf: bootstrap.bxd.v._bqr
    field_889: undefined;
    // 789 obf: bootstrap.bxd.v._bqt
    field_2199: undefined;
    // 789 obf: bootstrap.bxd.v._bqu
    field_2200: undefined;
    // 789 obf: bootstrap.bxd.v._bqw
    field_2201: undefined;
    // 789 obf: bootstrap.bxd.v._bqy
    field_1068: undefined;
    // 789 obf: bootstrap.bxd.v._bqz
    field_2202: undefined;
    // 789 obf: bootstrap.bqf._dvk
    field_703: unknown;
    // 789 obf: bootstrap.bqf._brj
    drawEyeDepth!: number;
    // 789 obf: bootstrap.bqf._fzd
    field_737!: boolean;
    // 789 obf: bootstrap.bqf._olo
    field_738!: number;
    // 789 obf: bootstrap.bqf._fzf
    field_739!: boolean;

    // 789 obf: bootstrap.bxd.v.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: TerrainPatchVInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_665.id;
        this.terrainPatch = undefined;
        this.field_886 = undefined;
        this.field_2198 = undefined;
        this.field_699 = undefined;
        this.field_888 = undefined;
        this.field_1070 = undefined;
        this.field_889 = undefined;
        this.field_2199 = undefined;
        this.field_2200 = undefined;
        this.field_2201 = undefined;
        this.field_1068 = undefined;
        this.field_2202 = undefined;
    }

    // 789 obf: bootstrap.bxd.v._bbn
    execute(): void {
        this.field_886!.method_631(this.field_2198);
        this.terrainPatch!.method_979(
            this.field_699,
            this.field_888,
            this.field_1070,
            this.field_889,
            this.field_2199,
            this.field_2200,
            this.field_2201,
            this.field_1068,
            this.field_2202
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: bootstrap.bxd.f
const method_4596 = () => {
    return new TerrainPatchVInstanceImpl();
};

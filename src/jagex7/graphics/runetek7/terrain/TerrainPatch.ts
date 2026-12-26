import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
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

// 854 obf: bootstrap.bxr.m
type TerrainPatchMInstance = TerrainPatchMInstanceImpl;

// Candidate method: _bpb = expandSource
// Candidate method: _bpu = addTile
// Candidate method: _bqc = getSharedVertex
// Candidate method: _bqe = interpolateCentreVertex
// Candidate method: _bqi = addTriangle
// Candidate method: _bql = addVertex
// Candidate method: _bqm = getVertexNormal
// Candidate method: _bqn = getCentreVertexNormal
// Candidate method: _bqo = uploadState
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bxr.j
const field_4826 = new Float32Array(4);
// 854 obf: bootstrap.bxr.o
let field_4827 = 0;
// 854 obf: bootstrap.bxr.n
let field_4828 = 0;
// 854 obf: bootstrap.bxr.A
const field_4829 = undefined;
// 854 obf: bootstrap.bxr.t
const field_4830 = undefined;
// 854 obf: bootstrap.bxr.x
const field_4831 = undefined;
// 854 obf: bootstrap.bxr.u
const field_4832 = undefined;
// 854 obf: bootstrap.bxr.v
let field_4833:
    | {
          // 854 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 854 obf: bootstrap.bxr.s
const field_4834 = new EffectList();
// 854 obf: bootstrap.bxr.i
const field_4835 = {
    // 854 obf: bootstrap.bxr._bnh
    tileNormal: new Float32Array(3)
};
// 854 obf: bootstrap.bxr.h
const field_4836 = {
    // 854 obf: bootstrap.bxr._bnh
    tileNormal: new Float32Array(3)
};
// 854 obf: bootstrap.bxr.e
const field_4837 = {
    // 854 obf: bootstrap.bxr._bnh
    tileNormal: new Float32Array(3)
};
// 854 obf: bootstrap.bxr.a
const field_4838 = new Array<{ tileNormal: Float32Array }>(3);
field_4838[0] = field_4835;
field_4838[1] = field_4836;
field_4838[2] = field_4837;
// 854 obf: bootstrap.bxr.c
const field_4839 = new Float32Array(3);
// 854 obf: bootstrap.bxr.z
let field_4840 = new Float32Array(3);
// 854 obf: bootstrap.bxr.g
const field_4841 = {
    // 854 obf: bootstrap.bxr.x
    x: 0,
    // 854 obf: bootstrap.bxr.y
    y: 0,
    // 854 obf: bootstrap.bxr._bni
    field_948: 0
};
// 854 obf: bootstrap.bxr.d
const field_4842 = {};
// 854 obf: bootstrap.bxr.y
const field_4843 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 854 obf: bootstrap.bxr.q
let field_4844 = 0;
field_4844 += 12;
field_4844 += 6;
field_4844 += 2;
field_4844 += 48;
field_4844 += 4;
field_4844 += 3;
field_4844 += 1;
field_4844 += 4;
// 854 obf: bootstrap.bxr.r
let field_4845 = 0;
field_4845 += 12;
field_4845 += 4;
// 854 obf: bootstrap.bxr
export class TerrainPatch {
    // 854 obf: bootstrap.bxr._bnk
    field_968: number;
    // 854 obf: bootstrap.bxr._bi
    field_261!: {
        method_321: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        method_624: () => unknown;
        method_914: () => unknown;
        setBlendState: (arg0: boolean) => void;
        field_443: unknown;
        method_731: () => void;
        method_732: (arg0: number) => void;
        method_326: () => void;
    };
    // 854 obf: bootstrap.bxr._bnm
    tileResolution: number | undefined;
    // 854 obf: bootstrap.bxr._bnn
    tileUnit: number | undefined;
    // 854 obf: bootstrap.bxr._bnp
    tiles:
        | {
              height: number;
              field_969: {
                  method_970: (
                      arg0: { field_969: unknown; field_970: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  method_955: (arg0: { field_969: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_970: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 854 obf: bootstrap.bxr._bnq
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 854 obf: bootstrap.bxr._bns
    field_924: undefined;
    // 854 obf: bootstrap.bxr._bnt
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
    // 854 obf: bootstrap.bxr._bnv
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
    // 854 obf: bootstrap.bxr._bnx
    field_925: boolean;
    // 854 obf: bootstrap.bxr._bny
    faceCount: number;
    // 854 obf: bootstrap.bxr._boa
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 854 obf: bootstrap.bxr._boc
    arrayBufferData: ArrayBuffer | undefined;
    // 854 obf: bootstrap.bxr._boe
    field_745: number;
    // 854 obf: bootstrap.bxr._bof
    arrayBufferId: WebGLBuffer | null | undefined;
    // 854 obf: bootstrap.bxr._bog
    field_780!: Record<string, unknown>;
    // 854 obf: bootstrap.bxr._bok
    arrayBufferDataFloat: Float32Array | undefined;
    // 854 obf: bootstrap.bxr._bom
    field_971: Uint16Array | undefined;
    // 854 obf: bootstrap.bxr._bon
    arrayBufferDataShort: Int16Array | undefined;
    // 854 obf: bootstrap.bxr._boo
    arrayBufferDataByte: Uint8Array | undefined;
    // 854 obf: bootstrap.fw._evd
    method_297!: typeof RenderResource.prototype.method_297;
    // 854 obf: bootstrap.fw._fui
    method_300!: typeof RenderResource.prototype.method_300;
    // 854 obf: bootstrap.fw._kfe
    method_129!: typeof RenderResource.prototype.method_129;
    // 854 obf: bootstrap.fw._kfg
    method_128!: typeof RenderResource.prototype.method_128;
    // 854 obf: bootstrap.fw._kfh
    method_301!: typeof RenderResource.prototype.method_301;
    // 854 obf: bootstrap.fw._eiz
    method_299!: typeof RenderResource.prototype.method_299;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434!: number;
    // 854 obf: bootstrap.fw._ftn
    field_435!: number;
    // 854 obf: bootstrap.fw._kfd
    field_436!: boolean;

    // 854 obf: bootstrap.bxr.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bnm
        tileResolution?: number;
        // 854 obf: bootstrap._bnn
        tileUnit?: number;
        // 854 obf: bootstrap._bnp
        tiles?: unknown;
        // 854 obf: bootstrap._bnt
        buildWorld: unknown;
        // 854 obf: bootstrap._boa
        textureAtlasesInfo: unknown;
        // 854 obf: bootstrap._bi
        field_261?: unknown;
        // 854 obf: bootstrap._jyf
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
        this.field_968 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_924 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_925 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_745 = 0;
        this.arrayBufferId = undefined;
        this.field_780 = {};
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_420
        );
    }

    // 854 obf: bootstrap.bxr._bg
    method_1(arg0: {
        // 854 obf: bootstrap._bnm
        tileResolution?: number;
        // 854 obf: bootstrap._bnn
        tileUnit?: number;
        // 854 obf: bootstrap._bnp
        tiles?: unknown;
        // 854 obf: bootstrap._bnt
        buildWorld: unknown;
        // 854 obf: bootstrap._boa
        textureAtlasesInfo: unknown;
        // 854 obf: bootstrap._bi
        field_261?: unknown;
        // 854 obf: bootstrap._jyf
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
                      field_969: {
                          method_970: (
                              arg0: { field_969: unknown; field_970: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          method_955: (arg0: { field_969: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_970: number;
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
            this.method_956();
        } else if (arg0.field_261 !== undefined && arg0.serializedModel !== undefined) {
            this.field_261 = arg0.field_261 as {
                method_321: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                method_624: () => unknown;
                method_914: () => unknown;
                setBlendState: (arg0: boolean) => void;
                field_443: unknown;
                method_731: () => void;
                method_732: (arg0: number) => void;
                method_326: () => void;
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
            this.method_315();
        } else {
            throw new Error('1028 ');
        }
    }

    // 854 obf: bootstrap.bxr._boi
    method_298(): number {
        if (this.field_925) {
            return this.field_745;
        } else {
            return 0;
        }
    }

    // 854 obf: bootstrap.bxr._jl
    method_302(): void {
        if (this.field_261 !== undefined) {
            const var1 = this.field_261.method_321();
            if (var1 !== undefined) {
                for (const var2 in this.field_780) {
                    var1.deleteVertexArrayOES(this.field_780[var2]);
                }
                this.field_780 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_302();
        }
        if (this.field_925) {
            this.field_261.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 854 obf: bootstrap.bxr._boj
    method_956(): void {
        field_4827 = 0;
        field_4828 = 0;
        const var1 = this.buildWorld !== undefined ? field_4845 : field_4844;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_971 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_968] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 854 obf: bootstrap._bou
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_968;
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
            field_4840[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_4840[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_4840[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            (field_4840 as Float32Array<ArrayBuffer> | number[]) = (
                vec3.normalize as ((arg0: typeof field_4840) => number[]) & typeof vec3.normalize
            )(field_4840);
            this.method_958(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 854 obf: bootstrap._bou
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.method_959(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_4828 * var1);
        if (this.faceCount > 0 && this.field_261 !== undefined) {
            this.method_315();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_971 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 854 obf: bootstrap.bxr._bpb
    method_957(arg0?: {
        // 854 obf: bootstrap._hgg
        textureID?: number;
        // 854 obf: bootstrap._bpd
        textureSlot: number;
        // 854 obf: bootstrap._bpf
        textureSize: number;
        // 854 obf: bootstrap._bpg
        textured: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.textureID !== undefined) {
            arg0.textureSlot = this.method_960(arg0.textureID);
            arg0.textureSize = this.method_439(arg0.textureID);
            arg0.textured = this.method_961(arg0.textureID);
        }
    }

    // 854 obf: bootstrap.bxr._bpi
    method_958(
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
                field_4839[1] = 0;
                field_4839[0] = -var6;
                field_4839[2] = -var7;
                quat4.method_40(var2.rotation, field_4839);
                const var8 = {
                    x: field_4839[0] + var2.patchOrigin[0],
                    y: field_4839[2] + var2.patchOrigin[2]
                };
                field_4839[0] = -var6;
                field_4839[2] = var5 * var2.gridSize - var7;
                quat4.method_40(var2.rotation, field_4839);
                const var9 = {
                    x: field_4839[0] + var2.patchOrigin[0],
                    y: field_4839[2] + var2.patchOrigin[2]
                };
                field_4839[0] = var4 * var2.gridSize - var6;
                field_4839[2] = var5 * var2.gridSize - var7;
                quat4.method_40(var2.rotation, field_4839);
                const var10 = {
                    x: field_4839[0] + var2.patchOrigin[0],
                    y: field_4839[2] + var2.patchOrigin[2]
                };
                field_4839[0] = var4 * var2.gridSize - var6;
                field_4839[2] = -var7;
                quat4.method_40(var2.rotation, field_4839);
                const var11 = {
                    x: field_4839[0] + var2.patchOrigin[0],
                    y: field_4839[2] + var2.patchOrigin[2]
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

    // 854 obf: bootstrap.bxr._bpu
    method_959(arg0: number, arg1: number): undefined;
    method_959(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.field_969.method_970(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_970 === TerrainConstants.field_961;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.method_957(
                        (
                            var2[var4] as Array<
                                | {
                                      // 854 obf: bootstrap._hgg
                                      textureID?: number;
                                      // 854 obf: bootstrap._bpd
                                      textureSlot: number;
                                      // 854 obf: bootstrap._bpf
                                      textureSize: number;
                                      // 854 obf: bootstrap._bpg
                                      textured: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_950: boolean }).field_950;
                this.method_965(
                    var2[var4] as {
                        textureSlot: number;
                        textureSize: number;
                        textured: number;
                        x: number;
                        textureScale: number;
                        field_948: number;
                        y: number;
                        tileNormal: number[];
                        materialRgba: number;
                        underwaterColour: number;
                        underwaterHeight: number;
                    }[],
                    var1.roofRemovable,
                    var6
                );
            }
        }
    }

    // 854 obf: bootstrap.bxr._bpw
    method_960(arg0: number): number {
        let var1: TextureAtlas | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_449(arg0);
            if (var2 !== undefined && var2.method_416() && TextureManager.method_305()) {
                var1 = this.textureAtlasesInfo.method_459() as TextureAtlas | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_458() as TextureAtlas | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_438(arg0);
        }
    }

    // 854 obf: bootstrap.bxr._bpy
    method_439(arg0: number): number {
        let var1:
            | {
                  // 854 obf: bootstrap._bpy
                  method_439: (arg0: number) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_449(arg0);
            if (var2 !== undefined && var2.method_416() && TextureManager.method_305()) {
                var1 = this.textureAtlasesInfo.method_459() as
                    | {
                          // 854 obf: bootstrap._bpy
                          method_439: (arg0: number) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_458() as
                    | {
                          // 854 obf: bootstrap._bpy
                          method_439: (arg0: number) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_439(arg0);
        }
    }

    // 854 obf: bootstrap.bxr._bqa
    method_961(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.method_449(arg0);
            if (var1 !== undefined && var1.method_416() && TextureManager.method_305()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 854 obf: bootstrap.bxr._bqc
    method_962(
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap._bni
            field_948: number;
            // 854 obf: bootstrap._bnh
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap._icq
            field_949: unknown;
        }
    ): { x: number; y: number; field_948: number; tileNormal: Float32Array };
    method_962(
        this: TerrainPatch,
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap._bni
            field_948: number;
            // 854 obf: bootstrap._bnh
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap._icq
            field_949: unknown;
        }
    ): { x: number; y: number; field_948: number; tileNormal: Float32Array } {
        if (!arg5.field_949) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.field_948 = arg2 * this.tileUnit!;
            arg0.tileNormal = this.method_968(arg0.tileNormal, arg1, arg2);
            (TerrainConstants.method_951 as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) & typeof TerrainConstants.method_951)(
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
                      // 854 obf: bootstrap._icq
                      field_949: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_955 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_955
            )(var1, var2, var3.field_969.method_955(var3, TerrainConstants.field_955, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 854 obf: bootstrap._icq
                      field_949: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_955 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_955
            )(var1, var2, var4.field_969.method_955(var4, TerrainConstants.field_957, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 854 obf: bootstrap._icq
                      field_949: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_955 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_955
            )(var1, var2, var5.field_969.method_955(var5, TerrainConstants.field_956, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 854 obf: bootstrap._icq
                      field_949: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_955 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_955
            )(var1, var2, var6.field_969.method_955(var6, TerrainConstants.field_958, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.field_948 = arg2 * this.tileUnit!;
        arg0.tileNormal = this.method_968(arg0.tileNormal, arg1, arg2);
        (TerrainConstants.method_951 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof TerrainConstants.method_951)(
            var2,
            arg0
        );
        return arg0;
    }

    // 854 obf: bootstrap.bxr._bqe
    method_963(
        arg0: {
            // 854 obf: bootstrap.height
            height: number;
            // 854 obf: bootstrap._bqg
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap._bni
            field_948: number;
            // 854 obf: bootstrap._bnh
            tileNormal: Float32Array;
            // 854 obf: bootstrap._bqg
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
        arg5.field_948 = var2;
        arg5.tileNormal = this.method_969(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.method_951 as ((
                arg0: {
                    materialRgba: unknown;
                    field_545: unknown;
                    textureID: unknown;
                    textureScale: unknown;
                    underwaterColour: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.method_951
        )(
            arg6 as {
                materialRgba: unknown;
                field_545: unknown;
                textureID: unknown;
                textureScale: unknown;
                underwaterColour: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 854 obf: bootstrap.bxr._bqh
    method_964(arg0: { x: number; field_948: number }[]): number {
        field_4841.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_4841.y = (arg0[0].field_948 + arg0[1].field_948 + arg0[2].field_948) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.method_948 as ((arg0: typeof field_4841, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_948)(field_4841, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.method_948 as ((arg0: typeof field_4841, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_948)(field_4841, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_4841.x) * (var4.patchOrigin.x - field_4841.x) +
                (var4.patchOrigin.y - field_4841.y) * (var4.patchOrigin.y - field_4841.y);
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

    // 854 obf: bootstrap.bxr._bqi
    method_965(
        arg0: {
            textureSlot: number;
            textureSize: number;
            textured: number;
            x: number;
            textureScale: number;
            field_948: number;
            y: number;
            tileNormal: number[];
            materialRgba: number;
            underwaterColour: number;
            underwaterHeight: number;
        }[],
        arg1: number,
        arg2: boolean
    ): void {
        const var1 = this.terrainRanges![arg1];
        if (this.buildWorld !== undefined) {
            const var2 = arg2 ? this.method_964(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_4828++) {
                this.method_966(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].textureSlot, arg0[1].textureSlot, arg0[2].textureSlot];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].textured, arg0[1].textured, arg0[2].textured];
            for (let var7 = 0; var7 < 3; var7++, field_4828++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].field_948 / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].field_948 / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].field_948 / this.tileUnit! / arg0[2].textureScale]
                ];
                this.method_967(arg0[var7], var4, var5, field_4843[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 854 obf: bootstrap.bxr._bqj
    method_966(
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap._bni
            field_948: number;
            // 854 obf: bootstrap._bnh
            tileNormal: number[];
            // 854 obf: bootstrap._bpt
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_4827 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_4827 += 4;
        this.arrayBufferDataFloat![field_4827 / 4] = Math.floor(arg2 ?? arg0.y);
        field_4827 += 4;
        this.arrayBufferDataFloat![field_4827 / 4] = Math.floor(arg0.field_948 - this.tileUnit!);
        field_4827 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = (vec3.method_28 as ((arg0: typeof field_4840, arg1: number[]) => number) & typeof vec3.method_28)(
                field_4840,
                arg0.tileNormal
            );
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_4827++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_4827++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_4827++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_4827++] = var3 & 255;
    }

    // 854 obf: bootstrap.bxr._bql
    method_967(
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap._bni
            field_948: number;
            // 854 obf: bootstrap._bnh
            tileNormal: ArrayLike<number>;
            // 854 obf: bootstrap._bpt
            materialRgba: number;
            // 854 obf: bootstrap._dsn
            underwaterColour: number;
            // 854 obf: bootstrap._bqg
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_4827 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_4827 += 4;
        this.arrayBufferDataFloat![field_4827 / 4] = Math.floor(arg0.y);
        field_4827 += 4;
        this.arrayBufferDataFloat![field_4827 / 4] = Math.floor(arg0.field_948 - this.tileUnit!);
        field_4827 += 4;
        this.arrayBufferDataShort![field_4827 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_4827 += 2;
        this.arrayBufferDataShort![field_4827 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_4827 += 2;
        this.arrayBufferDataShort![field_4827 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_4827 += 2;
        field_4827 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_4827 / 4] = var2;
            field_4827 += 4;
            this.arrayBufferDataFloat![field_4827 / 4] = var3;
            field_4827 += 4;
            this.arrayBufferDataFloat![field_4827 / 4] = var4;
            field_4827 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_4827 / 4] = var7;
            field_4827 += 4;
        }
        this.arrayBufferDataByte![field_4827++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_4827++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_4827++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_4827++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_4827++] = arg3[var8];
        }
        field_4827 += 1;
        this.arrayBufferDataByte![field_4827++] = (arg0.underwaterColour >> 24) & 255;
        this.arrayBufferDataByte![field_4827++] = (arg0.underwaterColour >> 16) & 255;
        this.arrayBufferDataByte![field_4827++] = (arg0.underwaterColour >> 8) & 255;
        this.arrayBufferDataByte![field_4827++] = arg0.underwaterHeight * 255;
    }

    // 854 obf: bootstrap.bxr._bqm
    method_968(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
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

    // 854 obf: bootstrap.bxr._bqn
    method_969(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        let var1: Float32Array;

        const var2 = this.method_968(arg0, arg1, arg2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, (1 - arg3) * (1 - arg4));
        var1 = this.method_968(field_4839, arg1 + 1, arg2);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 - arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_968(field_4839, arg1 + 1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_968(field_4839, arg1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 - arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 4);
        return var2;
    }

    // 854 obf: bootstrap.bxr._bqo
    method_315(): void {
        this.field_745 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_261.gl.createBuffer();
        this.field_261.gl.bindBuffer(this.field_261.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_261.gl.bufferData(this.field_261.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_261.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_971 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_925 = true;
    }

    // 854 obf: bootstrap.bxr._bcw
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

    // 854 obf: bootstrap.bxr._brl
    method_928(): void {
        field_4833 = ShaderType.field_377;
        field_4834.enable(EffectType.field_323);
        if (this.field_261.method_624()) {
            field_4834.enable(EffectType.field_324);
        }
    }

    // 854 obf: bootstrap.bxr._brn
    method_929(
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_932(arg0, arg1, arg2, arg3);
        field_4834.enable(EffectType.field_86);
    }

    // 854 obf: bootstrap.bxr._brp
    method_930(): void {
        field_4833 = ShaderType.field_377;
        field_4834.enable(EffectType.field_323);
        if (this.field_261.method_624()) {
            field_4834.enable(EffectType.field_324);
        }
    }

    // 854 obf: bootstrap.bxr._brr
    method_931(): void {
        field_4833 = ShaderType.field_377;
        field_4834.enable(EffectType.field_323);
        field_4834.enable(EffectType.field_99);
        if (this.field_261.method_624()) {
            field_4834.enable(EffectType.field_324);
        }
    }

    // 854 obf: bootstrap.bxr._brt
    method_932(
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_4833 = arg0;
        const var1 = EffectManager.method_703();
        if (arg1) {
            field_4834.enable(EffectType.field_322);
        } else {
            field_4834.enable(EffectType.field_322);
            field_4834.enable(EffectType.field_305);
            if (this.textureAtlasesInfo !== undefined) {
                field_4834.enable(EffectType.field_309);
                if (this.textureAtlasesInfo.method_464()) {
                    field_4834.enable(EffectType.field_310);
                }
            }
            if (arg2) {
                field_4834.enable(EffectType.field_314);
            }
            if (var1!.method_699(EffectId.field_87)) {
                field_4834.enable(EffectType.field_253);
                if (this.field_261.method_624()) {
                    field_4834.enable(EffectType.field_324);
                }
                const var2 = var1!.method_608(EffectId.field_87);
                ShadowQuality.method_620(field_4834, var2.method_654());
            }
            if (ReflectionManager.method_344()) {
                field_4834.enable(EffectType.field_320);
            }
            if (ReflectionManager.method_345()) {
                field_4834.enable(EffectType.field_321);
            }
            if (arg3 && var1!.method_699(EffectId.field_96)) {
                field_4834.enable(EffectType.field_96);
            }
            const var3 = var1!.method_608(EffectId.field_85);
            if ((var3 as { method_596: () => number }).method_596() > 0) {
                field_4834.enable(EffectType.field_307);
            }
            if (var1!.method_699(EffectId.field_100)) {
                field_4834.enable(EffectType.field_100);
            }
        }
    }

    // 854 obf: bootstrap.bxr._jf
    method_612(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._jkb
            viewMatrix: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 854 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_699(EffectId.field_87);
        const var4 = var2!.method_699(EffectId.field_86);
        const var5 = var2!.method_126(EffectId.field_87);
        const var6 = var2!.method_126(EffectId.field_86);
        const var7 = var2!.method_126(EffectId.field_98);
        const var8 = var2!.method_126(EffectId.field_99);
        let var9 = false;
        if (var2!.method_699(EffectId.field_88)) {
            const var10 = var2!.method_608(EffectId.field_88);
            if ((var10 as { method_675: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_675(arg3, this.tileUnit! * this.tileResolution!, arg2.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_344());

        field_4833 = undefined;
        field_4834.method_64();
        if (var5) {
            this.method_928();
        } else if (var6) {
            this.method_929(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_930();
        } else if (var8) {
            this.method_931();
        } else {
            this.method_932(arg8, var1, var9, arg6);
            if (this.field_261.method_914()) {
                field_4834.enable(EffectType.field_86);
            }
        }

        let var12: unknown = ShaderManager.method_259(field_4833!.id, field_4834);
        if (arg0.isDrawGathering(arg0.field_931)) {
            this.method_933(arg0, arg0.field_931, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_931 !== RenderPassType.field_99 && arg0.isDrawGathering(RenderPassType.field_99)) {
            field_4834.method_64();
            this.method_931();
            var12 = ShaderManager.method_259(field_4833!.id, field_4834);
            this.method_933(arg0, RenderPassType.field_99, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_931 !== RenderPassType.field_98 && arg0.isDrawGathering(RenderPassType.field_98)) {
            field_4834.method_64();
            this.method_930();
            var12 = ShaderManager.method_259(field_4833!.id, field_4834);
            this.method_933(arg0, RenderPassType.field_98, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_931 !== RenderPassType.field_86 && arg0.isDrawGathering(RenderPassType.field_86)) {
            field_4834.method_64();
            this.method_929(arg8, var1, var9, arg6);
            var12 = ShaderManager.method_259(field_4833!.id, field_4834);
            this.method_933(arg0, RenderPassType.field_86, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 854 obf: bootstrap.bxr._bru
    method_933(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._jkb
            viewMatrix: unknown;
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
    method_933(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._jkb
            viewMatrix: unknown;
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_377, method_4329);
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_608(EffectId.field_85);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_721;
        (var1 as { field_765: unknown }).field_765 = var3;
        (var1 as { field_963: unknown }).field_963 = arg2;
        (
            var1 as {
                field_413: {
                    // 854 obf: bootstrap._jkb
                    viewMatrix: unknown;
                };
            }
        ).field_413 = arg3;
        (var1 as { field_769: unknown }).field_769 = arg4;
        (var1 as { field_770: unknown }).field_770 = arg5;
        (var1 as { field_771: unknown }).field_771 = arg6;
        (var1 as { field_964: unknown }).field_964 = arg7;
        (var1 as { field_965: unknown }).field_965 = arg8;
        (var1 as { field_966: boolean }).field_966 = arg9;
        (var1 as { field_767: unknown }).field_767 = arg10;
        (var1 as { field_967: boolean }).field_967 = arg11;
        arg0.method_936(arg1, var1);
    }

    // 854 obf: bootstrap.bxr._bry
    method_755(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 854 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_699(EffectId.field_87);
        const var4 = var2!.method_699(EffectId.field_86);
        const var5 = var2!.method_126(EffectId.field_87);
        const var6 = var2!.method_126(EffectId.field_86);
        const var7 = var2!.method_126(EffectId.field_98);
        const var8 = var2!.method_126(EffectId.field_99);
        let var9 = false;
        if (var2!.method_699(EffectId.field_88)) {
            const var10 = var2!.method_608(EffectId.field_88);
            if ((var10 as { method_675: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_675(arg1, this.tileUnit! * this.tileResolution!, arg0.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_344());
        field_4833 = undefined;
        field_4834.method_64();
        if (var5) {
            this.method_928();
        } else if (var6) {
            this.method_929(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_930();
        } else if (var8) {
            this.method_931();
        } else {
            this.method_932(arg6, var1, var9, arg4);
            if (this.field_261.method_914()) {
                field_4834.enable(EffectType.field_86);
            }
        }

        const var12 = ShaderManager.method_259(field_4833!.id, field_4834);
        (
            this.method_736 as ((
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
                typeof this.method_736
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 854 obf: bootstrap.bxr._brz
    method_736(
        arg0: {
            // 854 obf: bootstrap._jkg
            method_733: (arg0: {
                method_262: () => { isEnabled: (arg0: unknown) => unknown };
                method_276: (arg0: number) => unknown;
                method_133: (arg0: unknown, arg1: unknown) => void;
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
        const var1 = this.field_261.gl;
        const var2 = EffectManager.method_703();
        this.field_261.setBlendState(arg8);
        const var3 = arg7.method_262();
        let var4 = this.field_261.method_321();
        let var5 = this.field_780[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.method_288(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_780[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_220.id));
                if (!var3.isEnabled(EffectType.field_86) && var3.isEnabled(EffectType.field_322)) {
                    var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_222.id));
                }
                if (var3.isEnabled(EffectType.field_86) || var3.isEnabled(EffectType.field_304) || var3.isEnabled(EffectType.field_305)) {
                    var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_221.id));
                }
                if (!var3.isEnabled(EffectType.field_86) && var3.isEnabled(EffectType.field_309)) {
                    var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_227.id));
                    var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_229.id));
                    var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_231.id));
                    var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_225.id));
                }
                if (!var3.isEnabled(EffectType.field_86) && var3.isEnabled(EffectType.field_315)) {
                    var1.enableVertexAttribArray(arg7.method_276(ShaderElement.field_235.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_261.gl.vertexAttribPointer(arg7.method_276(ShaderElement.field_220.id), 3, var1.FLOAT, false, field_4845, 0);
                if (!var3.isEnabled(EffectType.field_86)) {
                    this.field_261.gl.vertexAttribPointer(
                        arg7.method_276(ShaderElement.field_222.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_4845,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_220.id), 3, var1.FLOAT, false, field_4844, 0);
                if (var3.isEnabled(EffectType.field_86) || var3.isEnabled(EffectType.field_304) || var3.isEnabled(EffectType.field_305)) {
                    var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_221.id), 3, var1.SHORT, true, field_4844, 12);
                }
                if (!var3.isEnabled(EffectType.field_86)) {
                    if (var3.isEnabled(EffectType.field_322)) {
                        var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_222.id), 4, var1.UNSIGNED_BYTE, true, field_4844, 68);
                    }
                    if (var3.isEnabled(EffectType.field_309)) {
                        var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_227.id), 4, var1.FLOAT, false, field_4844, 20);
                        var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_229.id), 4, var1.FLOAT, false, field_4844, 36);
                        var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_231.id), 4, var1.FLOAT, false, field_4844, 52);
                        var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_225.id), 3, var1.UNSIGNED_BYTE, false, field_4844, 72);
                    }
                    if (var3.isEnabled(EffectType.field_315)) {
                        var1.vertexAttribPointer(arg7.method_276(ShaderElement.field_235.id), 4, var1.UNSIGNED_BYTE, false, field_4844, 76);
                    }
                }
            }
        }
        arg0.method_733(
            arg7 as {
                method_262: () => { isEnabled: (arg0: unknown) => unknown };
                method_276: (arg0: number) => unknown;
                method_133: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.method_133(ShaderElement.field_103, arg1);
        if (!var3.isEnabled(EffectType.field_86) && var3.isEnabled(EffectType.field_309)) {
            (
                TextureAtlasManager.method_457 as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.method_457
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_99) && !var3.isEnabled(EffectType.field_323) && (!var3.isEnabled(EffectType.field_86) || var3.isEnabled(EffectType.field_304) || var3.isEnabled(EffectType.field_305))) {
            arg7.method_133(ShaderElement.field_104, arg2);
            if (!var3.isEnabled(EffectType.field_86)) {
                var2!.method_609(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_86)) {
            if (var3.isEnabled(EffectType.field_322)) {
                if (arg3 !== undefined) {
                    arg7.method_133(ShaderElement.field_188, arg3);
                } else {
                    arg7.method_133(ShaderElement.field_188, field_4826);
                }
            }
            if (var3.isEnabled(EffectType.field_253)) {
                const var6 = var2!.method_608(EffectId.field_87);
                arg7.method_133(ShaderElement.field_124, var6.method_660());
                var6.method_663(arg7);
            }
            if (var3.isEnabled(EffectType.field_100)) {
                var2!.method_700(EffectId.field_100, arg7);
            }
            if (var3.isEnabled(EffectType.field_314)) {
                var2!.method_700(EffectId.field_88, arg7);
            }
            if (var3.isEnabled(EffectType.field_307)) {
                var2!.method_700(EffectId.field_85, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_96)) {
            var2!.method_700(EffectId.field_96, arg7);
        }
        if (var3.isEnabled(EffectType.field_320)) {
            arg7.method_133(ShaderElement.field_171, ReflectionManager.method_330());
        }
        if (var3.isEnabled(EffectType.field_321)) {
            arg7.method_133(ShaderElement.field_172, ReflectionManager.method_330());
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
        var1.drawArrays(this.field_261.field_443 as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_261.method_731();
        this.field_261.method_732(this.faceCount);
        this.field_261.method_326();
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
// 854 obf: bootstrap.bxr.m
class TerrainPatchMInstanceImpl {
    // 854 obf: bootstrap.bxr.m._bqp
    shaderTypeID: number;
    // 854 obf: bootstrap.bxr.m._bqr
    terrainPatch:
        | {
              method_736: (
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
    // 854 obf: bootstrap.bxr.m._bqt
    field_765: { method_597: (arg0: undefined) => void } | undefined;
    // 854 obf: bootstrap.bxr.m._bqv
    field_963: undefined;
    // 854 obf: bootstrap.bxr.m._bqw
    field_413: undefined;
    // 854 obf: bootstrap.bxr.m._bqy
    field_769: undefined;
    // 854 obf: bootstrap.bxr.m._bra
    field_770: undefined;
    // 854 obf: bootstrap.bxr.m._brb
    field_771: undefined;
    // 854 obf: bootstrap.bxr.m._brd
    field_964: undefined;
    // 854 obf: bootstrap.bxr.m._bre
    field_965: undefined;
    // 854 obf: bootstrap.bxr.m._brf
    field_966: undefined;
    // 854 obf: bootstrap.bxr.m._brh
    field_767: undefined;
    // 854 obf: bootstrap.bxr.m._brj
    field_967: undefined;
    // 854 obf: bootstrap.yl._duv
    field_399: unknown;
    // 854 obf: bootstrap.yl._brv
    drawEyeDepth!: number;
    // 854 obf: bootstrap.yl._gaj
    field_711!: boolean;
    // 854 obf: bootstrap.yl._ozw
    field_712!: number;
    // 854 obf: bootstrap.yl._gak
    field_713!: boolean;

    // 854 obf: bootstrap.bxr.m.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainPatchMInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_377.id;
        this.terrainPatch = undefined;
        this.field_765 = undefined;
        this.field_963 = undefined;
        this.field_413 = undefined;
        this.field_769 = undefined;
        this.field_770 = undefined;
        this.field_771 = undefined;
        this.field_964 = undefined;
        this.field_965 = undefined;
        this.field_966 = undefined;
        this.field_767 = undefined;
        this.field_967 = undefined;
    }

    // 854 obf: bootstrap.bxr.m._bcb
    execute(): void {
        this.field_765!.method_597(this.field_963);
        this.terrainPatch!.method_736(
            this.field_413,
            this.field_769,
            this.field_770,
            this.field_771,
            this.field_964,
            this.field_965,
            this.field_966,
            this.field_767,
            this.field_967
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

// 854 obf: bootstrap.bxr.b
const method_4329 = () => {
    return new TerrainPatchMInstanceImpl();
};

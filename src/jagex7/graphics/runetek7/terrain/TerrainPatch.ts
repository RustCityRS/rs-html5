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

// 855 obf: bootstrap.bhk.s
type TerrainPatchSInstance = TerrainPatchSInstanceImpl;

// Candidate method: _bov = expandSource
// Candidate method: _bpo = addTile
// Candidate method: _bpv = getSharedVertex
// Candidate method: _bpx = interpolateCentreVertex
// Candidate method: _bqa = addTriangle
// Candidate method: _bqd = addVertex
// Candidate method: _bqe = getVertexNormal
// Candidate method: _bqf = getCentreVertexNormal
// Candidate method: _bqg = uploadState
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.bhk.q
const field_5859 = new Float32Array(4);
// 855 obf: bootstrap.bhk.u
let field_5860 = 0;
// 855 obf: bootstrap.bhk.t
let field_5861 = 0;
// 855 obf: bootstrap.bhk.b
const field_5862 = undefined;
// 855 obf: bootstrap.bhk.z
const field_5863 = undefined;
// 855 obf: bootstrap.bhk.a
const field_5864 = undefined;
// 855 obf: bootstrap.bhk.A
const field_5865 = undefined;
// 855 obf: bootstrap.bhk.i
let field_5866:
    | {
          // 855 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 855 obf: bootstrap.bhk.h
const field_5867 = new EffectList();
// 855 obf: bootstrap.bhk.o
const field_5868 = {
    // 855 obf: bootstrap.bhk._bmx
    tileNormal: new Float32Array(3)
};
// 855 obf: bootstrap.bhk.n
const field_5869 = {
    // 855 obf: bootstrap.bhk._bmx
    tileNormal: new Float32Array(3)
};
// 855 obf: bootstrap.bhk.k
const field_5870 = {
    // 855 obf: bootstrap.bhk._bmx
    tileNormal: new Float32Array(3)
};
// 855 obf: bootstrap.bhk.d
const field_5871 = new Array<{ tileNormal: Float32Array }>(3);
field_5871[0] = field_5868;
field_5871[1] = field_5869;
field_5871[2] = field_5870;
// 855 obf: bootstrap.bhk.g
const field_5872 = new Float32Array(3);
// 855 obf: bootstrap.bhk.y
let field_5873 = new Float32Array(3);
// 855 obf: bootstrap.bhk.m
const field_5874 = {
    // 855 obf: bootstrap.bhk.x
    x: 0,
    // 855 obf: bootstrap.bhk.y
    y: 0,
    // 855 obf: bootstrap.bhk._bmz
    field_1636: 0
};
// 855 obf: bootstrap.bhk.j
const field_5875 = {};
// 855 obf: bootstrap.bhk.x
const field_5876 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 855 obf: bootstrap.bhk.c
let field_5877 = 0;
field_5877 += 12;
field_5877 += 6;
field_5877 += 2;
field_5877 += 48;
field_5877 += 4;
field_5877 += 3;
field_5877 += 1;
field_5877 += 4;
// 855 obf: bootstrap.bhk.v
let field_5878 = 0;
field_5878 += 12;
field_5878 += 4;
// 855 obf: bootstrap.bhk
export class TerrainPatch {
    // 855 obf: bootstrap.bhk._bna
    field_2870: number;
    // 855 obf: bootstrap.bhk._bi
    field_129!: {
        method_788: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        method_513: () => unknown;
        method_983: () => unknown;
        setBlendState: (arg0: boolean) => void;
        field_887: unknown;
        method_789: () => void;
        method_790: (arg0: number) => void;
        method_431: () => void;
    };
    // 855 obf: bootstrap.bhk._bnc
    tileResolution: number | undefined;
    // 855 obf: bootstrap.bhk._bne
    tileUnit: number | undefined;
    // 855 obf: bootstrap.bhk._bng
    tiles:
        | {
              height: number;
              field_2871: {
                  method_2575: (
                      arg0: { field_2871: unknown; field_2872: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  method_2558: (arg0: { field_2871: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_2872: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 855 obf: bootstrap.bhk._bni
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 855 obf: bootstrap.bhk._bnk
    field_1042: undefined;
    // 855 obf: bootstrap.bhk._bnm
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
    // 855 obf: bootstrap.bhk._bnn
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
    // 855 obf: bootstrap.bhk._bno
    field_1043: boolean;
    // 855 obf: bootstrap.bhk._bnq
    faceCount: number;
    // 855 obf: bootstrap.bhk._bns
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 855 obf: bootstrap.bhk._bnu
    arrayBufferData: ArrayBuffer | undefined;
    // 855 obf: bootstrap.bhk._bnv
    field_885: number;
    // 855 obf: bootstrap.bhk._bnx
    arrayBufferId: WebGLBuffer | null | undefined;
    // 855 obf: bootstrap.bhk._bnz
    field_898!: Record<string, unknown>;
    // 855 obf: bootstrap.bhk._boc
    arrayBufferDataFloat: Float32Array | undefined;
    // 855 obf: bootstrap.bhk._bod
    field_2873: Uint16Array | undefined;
    // 855 obf: bootstrap.bhk._bof
    arrayBufferDataShort: Int16Array | undefined;
    // 855 obf: bootstrap.bhk._boh
    arrayBufferDataByte: Uint8Array | undefined;
    // 855 obf: bootstrap.bhq._etz
    method_86!: typeof RenderResource.prototype.method_86;
    // 855 obf: bootstrap.bhq._fuk
    method_89!: typeof RenderResource.prototype.method_89;
    // 855 obf: bootstrap.bhq._kfo
    method_90!: typeof RenderResource.prototype.method_90;
    // 855 obf: bootstrap.bhq._kfp
    method_91!: typeof RenderResource.prototype.method_91;
    // 855 obf: bootstrap.bhq._kfr
    method_92!: typeof RenderResource.prototype.method_92;
    // 855 obf: bootstrap.bhq._eib
    method_88!: typeof RenderResource.prototype.method_88;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126!: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127!: number;
    // 855 obf: bootstrap.bhq._kfn
    field_128!: boolean;

    // 855 obf: bootstrap.bhk.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bnc
        tileResolution?: number;
        // 855 obf: bootstrap._bne
        tileUnit?: number;
        // 855 obf: bootstrap._bng
        tiles?: unknown;
        // 855 obf: bootstrap._bnm
        buildWorld: unknown;
        // 855 obf: bootstrap._bns
        textureAtlasesInfo: unknown;
        // 855 obf: bootstrap._bi
        field_129?: unknown;
        // 855 obf: bootstrap._jys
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
        this.field_2870 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_1042 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_1043 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_885 = 0;
        this.arrayBufferId = undefined;
        this.field_898 = {};
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_112
        );
    }

    // 855 obf: bootstrap.bhk._bg
    method_1(arg0: {
        // 855 obf: bootstrap._bnc
        tileResolution?: number;
        // 855 obf: bootstrap._bne
        tileUnit?: number;
        // 855 obf: bootstrap._bng
        tiles?: unknown;
        // 855 obf: bootstrap._bnm
        buildWorld: unknown;
        // 855 obf: bootstrap._bns
        textureAtlasesInfo: unknown;
        // 855 obf: bootstrap._bi
        field_129?: unknown;
        // 855 obf: bootstrap._jys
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
                      field_2871: {
                          method_2575: (
                              arg0: { field_2871: unknown; field_2872: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          method_2558: (arg0: { field_2871: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_2872: number;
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
            this.method_2562();
        } else if (arg0.field_129 !== undefined && arg0.serializedModel !== undefined) {
            this.field_129 = arg0.field_129 as {
                method_788: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                method_513: () => unknown;
                method_983: () => unknown;
                setBlendState: (arg0: boolean) => void;
                field_887: unknown;
                method_789: () => void;
                method_790: (arg0: number) => void;
                method_431: () => void;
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
            this.method_105();
        } else {
            throw new Error('819 ');
        }
    }

    // 855 obf: bootstrap.bhk._boa
    method_87(): number {
        if (this.field_1043) {
            return this.field_885;
        } else {
            return 0;
        }
    }

    // 855 obf: bootstrap.bhk._jd
    method_93(): void {
        if (this.field_129 !== undefined) {
            const var1 = this.field_129.method_788();
            if (var1 !== undefined) {
                for (const var2 in this.field_898) {
                    var1.deleteVertexArrayOES(this.field_898[var2]);
                }
                this.field_898 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_93();
        }
        if (this.field_1043) {
            this.field_129.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 855 obf: bootstrap.bhk._bob
    method_2562(): void {
        field_5860 = 0;
        field_5861 = 0;
        const var1 = this.buildWorld !== undefined ? field_5878 : field_5877;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_2873 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_2870] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 855 obf: bootstrap._boo
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_2870;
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
            field_5873[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_5873[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_5873[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            (field_5873 as Float32Array<ArrayBuffer> | number[]) = (
                vec3.normalize as ((arg0: typeof field_5873) => number[]) & typeof vec3.normalize
            )(field_5873);
            this.method_2564(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 855 obf: bootstrap._boo
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.method_2565(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_5861 * var1);
        if (this.faceCount > 0 && this.field_129 !== undefined) {
            this.method_105();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_2873 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 855 obf: bootstrap.bhk._bov
    method_2563(arg0?: {
        // 855 obf: bootstrap._hgs
        textureID?: number;
        // 855 obf: bootstrap._bow
        textureSlot: number;
        // 855 obf: bootstrap._boy
        textureSize: number;
        // 855 obf: bootstrap._boz
        textured: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.textureID !== undefined) {
            arg0.textureSlot = this.method_2566(arg0.textureID);
            arg0.textureSize = this.method_193(arg0.textureID);
            arg0.textured = this.method_2567(arg0.textureID);
        }
    }

    // 855 obf: bootstrap.bhk._bpa
    method_2564(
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
                field_5872[1] = 0;
                field_5872[0] = -var6;
                field_5872[2] = -var7;
                quat4.method_322(var2.rotation, field_5872);
                const var8 = {
                    x: field_5872[0] + var2.patchOrigin[0],
                    y: field_5872[2] + var2.patchOrigin[2]
                };
                field_5872[0] = -var6;
                field_5872[2] = var5 * var2.gridSize - var7;
                quat4.method_322(var2.rotation, field_5872);
                const var9 = {
                    x: field_5872[0] + var2.patchOrigin[0],
                    y: field_5872[2] + var2.patchOrigin[2]
                };
                field_5872[0] = var4 * var2.gridSize - var6;
                field_5872[2] = var5 * var2.gridSize - var7;
                quat4.method_322(var2.rotation, field_5872);
                const var10 = {
                    x: field_5872[0] + var2.patchOrigin[0],
                    y: field_5872[2] + var2.patchOrigin[2]
                };
                field_5872[0] = var4 * var2.gridSize - var6;
                field_5872[2] = -var7;
                quat4.method_322(var2.rotation, field_5872);
                const var11 = {
                    x: field_5872[0] + var2.patchOrigin[0],
                    y: field_5872[2] + var2.patchOrigin[2]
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

    // 855 obf: bootstrap.bhk._bpo
    method_2565(arg0: number, arg1: number): undefined;
    method_2565(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.field_2871.method_2575(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_2872 === TerrainConstants.field_2861;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.method_2563(
                        (
                            var2[var4] as Array<
                                | {
                                      // 855 obf: bootstrap._hgs
                                      textureID?: number;
                                      // 855 obf: bootstrap._bow
                                      textureSlot: number;
                                      // 855 obf: bootstrap._boy
                                      textureSize: number;
                                      // 855 obf: bootstrap._boz
                                      textured: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_2850: boolean }).field_2850;
                this.method_2571(
                    var2[var4] as {
                        textureSlot: number;
                        textureSize: number;
                        textured: number;
                        x: number;
                        textureScale: number;
                        field_1636: number;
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

    // 855 obf: bootstrap.bhk._bpp
    method_2566(arg0: number): number {
        let var1: TextureAtlas | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_177(arg0);
            if (var2 !== undefined && var2.method_66() && TextureManager.method_94()) {
                var1 = this.textureAtlasesInfo.method_769() as TextureAtlas | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_768() as TextureAtlas | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_192(arg0);
        }
    }

    // 855 obf: bootstrap.bhk._bpr
    method_193(arg0: number): number {
        let var1:
            | {
                  // 855 obf: bootstrap._bpr
                  method_193: (arg0: number) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_177(arg0);
            if (var2 !== undefined && var2.method_66() && TextureManager.method_94()) {
                var1 = this.textureAtlasesInfo.method_769() as
                    | {
                          // 855 obf: bootstrap._bpr
                          method_193: (arg0: number) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_768() as
                    | {
                          // 855 obf: bootstrap._bpr
                          method_193: (arg0: number) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_193(arg0);
        }
    }

    // 855 obf: bootstrap.bhk._bpt
    method_2567(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.method_177(arg0);
            if (var1 !== undefined && var1.method_66() && TextureManager.method_94()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 855 obf: bootstrap.bhk._bpv
    method_2568(
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
            // 855 obf: bootstrap._bmx
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap._icx
            field_2849: unknown;
        }
    ): { x: number; y: number; field_1636: number; tileNormal: Float32Array };
    method_2568(
        this: TerrainPatch,
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
            // 855 obf: bootstrap._bmx
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap._icx
            field_2849: unknown;
        }
    ): { x: number; y: number; field_1636: number; tileNormal: Float32Array } {
        if (!arg5.field_2849) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.field_1636 = arg2 * this.tileUnit!;
            arg0.tileNormal = this.method_2573(arg0.tileNormal, arg1, arg2);
            (TerrainConstants.method_2554 as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) & typeof TerrainConstants.method_2554)(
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
                      // 855 obf: bootstrap._icx
                      field_2849: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2558 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2558
            )(var1, var2, var3.field_2871.method_2558(var3, TerrainConstants.field_2855, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 855 obf: bootstrap._icx
                      field_2849: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2558 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2558
            )(var1, var2, var4.field_2871.method_2558(var4, TerrainConstants.field_2857, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 855 obf: bootstrap._icx
                      field_2849: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2558 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2558
            )(var1, var2, var5.field_2871.method_2558(var5, TerrainConstants.field_2856, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 855 obf: bootstrap._icx
                      field_2849: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2558 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2558
            )(var1, var2, var6.field_2871.method_2558(var6, TerrainConstants.field_2858, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.field_1636 = arg2 * this.tileUnit!;
        arg0.tileNormal = this.method_2573(arg0.tileNormal, arg1, arg2);
        (TerrainConstants.method_2554 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof TerrainConstants.method_2554)(
            var2,
            arg0
        );
        return arg0;
    }

    // 855 obf: bootstrap.bhk._bpx
    method_2569(
        arg0: {
            // 855 obf: bootstrap.height
            height: number;
            // 855 obf: bootstrap._bpy
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
            // 855 obf: bootstrap._bmx
            tileNormal: Float32Array;
            // 855 obf: bootstrap._bpy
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
        arg5.field_1636 = var2;
        arg5.tileNormal = this.method_2574(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.method_2554 as ((
                arg0: {
                    materialRgba: unknown;
                    field_920: unknown;
                    textureID: unknown;
                    textureScale: unknown;
                    underwaterColour: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.method_2554
        )(
            arg6 as {
                materialRgba: unknown;
                field_920: unknown;
                textureID: unknown;
                textureScale: unknown;
                underwaterColour: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 855 obf: bootstrap.bhk._bpz
    method_2570(arg0: { x: number; field_1636: number }[]): number {
        field_5874.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_5874.y = (arg0[0].field_1636 + arg0[1].field_1636 + arg0[2].field_1636) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.method_2561 as ((arg0: typeof field_5874, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_2561)(field_5874, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.method_2561 as ((arg0: typeof field_5874, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_2561)(field_5874, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_5874.x) * (var4.patchOrigin.x - field_5874.x) +
                (var4.patchOrigin.y - field_5874.y) * (var4.patchOrigin.y - field_5874.y);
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

    // 855 obf: bootstrap.bhk._bqa
    method_2571(
        arg0: {
            textureSlot: number;
            textureSize: number;
            textured: number;
            x: number;
            textureScale: number;
            field_1636: number;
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
            const var2 = arg2 ? this.method_2570(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_5861++) {
                this.method_2572(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].textureSlot, arg0[1].textureSlot, arg0[2].textureSlot];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].textured, arg0[1].textured, arg0[2].textured];
            for (let var7 = 0; var7 < 3; var7++, field_5861++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].field_1636 / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].field_1636 / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].field_1636 / this.tileUnit! / arg0[2].textureScale]
                ];
                this.method_2528(arg0[var7], var4, var5, field_5876[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 855 obf: bootstrap.bhk._bqc
    method_2572(
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
            // 855 obf: bootstrap._bmx
            tileNormal: number[];
            // 855 obf: bootstrap._bpn
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_5860 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_5860 += 4;
        this.arrayBufferDataFloat![field_5860 / 4] = Math.floor(arg2 ?? arg0.y);
        field_5860 += 4;
        this.arrayBufferDataFloat![field_5860 / 4] = Math.floor(arg0.field_1636 - this.tileUnit!);
        field_5860 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = (vec3.method_330 as ((arg0: typeof field_5873, arg1: number[]) => number) & typeof vec3.method_330)(
                field_5873,
                arg0.tileNormal
            );
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_5860++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5860++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5860++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_5860++] = var3 & 255;
    }

    // 855 obf: bootstrap.bhk._bqd
    method_2528(
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
            // 855 obf: bootstrap._bmx
            tileNormal: ArrayLike<number>;
            // 855 obf: bootstrap._bpn
            materialRgba: number;
            // 855 obf: bootstrap._dsa
            underwaterColour: number;
            // 855 obf: bootstrap._bpy
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_5860 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_5860 += 4;
        this.arrayBufferDataFloat![field_5860 / 4] = Math.floor(arg0.y);
        field_5860 += 4;
        this.arrayBufferDataFloat![field_5860 / 4] = Math.floor(arg0.field_1636 - this.tileUnit!);
        field_5860 += 4;
        this.arrayBufferDataShort![field_5860 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_5860 += 2;
        this.arrayBufferDataShort![field_5860 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_5860 += 2;
        this.arrayBufferDataShort![field_5860 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_5860 += 2;
        field_5860 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_5860 / 4] = var2;
            field_5860 += 4;
            this.arrayBufferDataFloat![field_5860 / 4] = var3;
            field_5860 += 4;
            this.arrayBufferDataFloat![field_5860 / 4] = var4;
            field_5860 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_5860 / 4] = var7;
            field_5860 += 4;
        }
        this.arrayBufferDataByte![field_5860++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_5860++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_5860++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_5860++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_5860++] = arg3[var8];
        }
        field_5860 += 1;
        this.arrayBufferDataByte![field_5860++] = (arg0.underwaterColour >> 24) & 255;
        this.arrayBufferDataByte![field_5860++] = (arg0.underwaterColour >> 16) & 255;
        this.arrayBufferDataByte![field_5860++] = (arg0.underwaterColour >> 8) & 255;
        this.arrayBufferDataByte![field_5860++] = arg0.underwaterHeight * 255;
    }

    // 855 obf: bootstrap.bhk._bqe
    method_2573(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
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

    // 855 obf: bootstrap.bhk._bqf
    method_2574(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        let var1: Float32Array;

        const var2 = this.method_2573(arg0, arg1, arg2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, (1 - arg3) * (1 - arg4));
        var1 = this.method_2573(field_5872, arg1 + 1, arg2);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 - arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_2573(field_5872, arg1 + 1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_2573(field_5872, arg1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 - arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 4);
        return var2;
    }

    // 855 obf: bootstrap.bhk._bqg
    method_105(): void {
        this.field_885 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_129.gl.createBuffer();
        this.field_129.gl.bindBuffer(this.field_129.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_129.gl.bufferData(this.field_129.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_129.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_2873 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_1043 = true;
    }

    // 855 obf: bootstrap.bhk._bcq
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

    // 855 obf: bootstrap.bhk._bre
    method_997(): void {
        field_5866 = ShaderType.field_700;
        field_5867.enable(EffectType.field_642);
        if (this.field_129.method_513()) {
            field_5867.enable(EffectType.field_643);
        }
    }

    // 855 obf: bootstrap.bhk._brf
    method_998(
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_1001(arg0, arg1, arg2, arg3);
        field_5867.enable(EffectType.field_628);
    }

    // 855 obf: bootstrap.bhk._brg
    method_999(): void {
        field_5866 = ShaderType.field_700;
        field_5867.enable(EffectType.field_642);
        if (this.field_129.method_513()) {
            field_5867.enable(EffectType.field_643);
        }
    }

    // 855 obf: bootstrap.bhk._brh
    method_1000(): void {
        field_5866 = ShaderType.field_700;
        field_5867.enable(EffectType.field_642);
        field_5867.enable(EffectType.field_649);
        if (this.field_129.method_513()) {
            field_5867.enable(EffectType.field_643);
        }
    }

    // 855 obf: bootstrap.bhk._brj
    method_1001(
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_5866 = arg0;
        const var1 = EffectManager.method_753();
        if (arg1) {
            field_5867.enable(EffectType.field_641);
        } else {
            field_5867.enable(EffectType.field_641);
            field_5867.enable(EffectType.field_622);
            if (this.textureAtlasesInfo !== undefined) {
                field_5867.enable(EffectType.field_626);
                if (this.textureAtlasesInfo.method_774()) {
                    field_5867.enable(EffectType.field_627);
                }
            }
            if (arg2) {
                field_5867.enable(EffectType.field_632);
            }
            if (var1!.method_618(EffectId.field_742)) {
                field_5867.enable(EffectType.field_103);
                if (this.field_129.method_513()) {
                    field_5867.enable(EffectType.field_643);
                }
                const var2 = var1!.method_557(EffectId.field_742);
                ShadowQuality.method_511(field_5867, var2.method_525());
            }
            if (ReflectionManager.method_910()) {
                field_5867.enable(EffectType.field_639);
            }
            if (ReflectionManager.method_911()) {
                field_5867.enable(EffectType.field_640);
            }
            if (arg3 && var1!.method_618(EffectId.field_634)) {
                field_5867.enable(EffectType.field_634);
            }
            const var3 = var1!.method_557(EffectId.field_741);
            if ((var3 as { method_599: () => number }).method_599() > 0) {
                field_5867.enable(EffectType.field_624);
            }
            if (var1!.method_618(EffectId.field_650)) {
                field_5867.enable(EffectType.field_650);
            }
        }
    }

    // 855 obf: bootstrap.bhk._it
    method_561(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._jkd
            viewMatrix: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 855 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_618(EffectId.field_742);
        const var4 = var2!.method_618(EffectId.field_628);
        const var5 = var2!.method_379(EffectId.field_742);
        const var6 = var2!.method_379(EffectId.field_628);
        const var7 = var2!.method_379(EffectId.field_724);
        const var8 = var2!.method_379(EffectId.field_649);
        let var9 = false;
        if (var2!.method_618(EffectId.field_743)) {
            const var10 = var2!.method_557(EffectId.field_743);
            if ((var10 as { method_573: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_573(arg3, this.tileUnit! * this.tileResolution!, arg2.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_910());

        field_5866 = undefined;
        field_5867.method_380();
        if (var5) {
            this.method_997();
        } else if (var6) {
            this.method_998(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_999();
        } else if (var8) {
            this.method_1000();
        } else {
            this.method_1001(arg8, var1, var9, arg6);
            if (this.field_129.method_983()) {
                field_5867.enable(EffectType.field_628);
            }
        }

        let var12: unknown = ShaderManager.method_391(field_5866!.id, field_5867);
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_1002(arg0, arg0.drawRenderPassType, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_649 && arg0.isDrawGathering(RenderPassType.field_649)) {
            field_5867.method_380();
            this.method_1000();
            var12 = ShaderManager.method_391(field_5866!.id, field_5867);
            this.method_1002(arg0, RenderPassType.field_649, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_724 && arg0.isDrawGathering(RenderPassType.field_724)) {
            field_5867.method_380();
            this.method_999();
            var12 = ShaderManager.method_391(field_5866!.id, field_5867);
            this.method_1002(arg0, RenderPassType.field_724, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_628 && arg0.isDrawGathering(RenderPassType.field_628)) {
            field_5867.method_380();
            this.method_998(arg8, var1, var9, arg6);
            var12 = ShaderManager.method_391(field_5866!.id, field_5867);
            this.method_1002(arg0, RenderPassType.field_628, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 855 obf: bootstrap.bhk._brk
    method_1002(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._jkd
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
    method_1002(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._jkd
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_700, method_4765);
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_557(EffectId.field_741);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_831;
        (var1 as { field_889: unknown }).field_889 = var3;
        (var1 as { field_2865: unknown }).field_2865 = arg2;
        (
            var1 as {
                field_738: {
                    // 855 obf: bootstrap._jkd
                    viewMatrix: unknown;
                };
            }
        ).field_738 = arg3;
        (var1 as { field_891: unknown }).field_891 = arg4;
        (var1 as { field_1026: unknown }).field_1026 = arg5;
        (var1 as { field_892: unknown }).field_892 = arg6;
        (var1 as { field_2866: unknown }).field_2866 = arg7;
        (var1 as { field_2867: unknown }).field_2867 = arg8;
        (var1 as { field_2868: boolean }).field_2868 = arg9;
        (var1 as { field_1024: unknown }).field_1024 = arg10;
        (var1 as { field_2869: boolean }).field_2869 = arg11;
        arg0.append2(arg1, var1);
    }

    // 855 obf: bootstrap.bhk._bro
    method_485(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 855 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_618(EffectId.field_742);
        const var4 = var2!.method_618(EffectId.field_628);
        const var5 = var2!.method_379(EffectId.field_742);
        const var6 = var2!.method_379(EffectId.field_628);
        const var7 = var2!.method_379(EffectId.field_724);
        const var8 = var2!.method_379(EffectId.field_649);
        let var9 = false;
        if (var2!.method_618(EffectId.field_743)) {
            const var10 = var2!.method_557(EffectId.field_743);
            if ((var10 as { method_573: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_573(arg1, this.tileUnit! * this.tileResolution!, arg0.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_910());
        field_5866 = undefined;
        field_5867.method_380();
        if (var5) {
            this.method_997();
        } else if (var6) {
            this.method_998(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_999();
        } else if (var8) {
            this.method_1000();
        } else {
            this.method_1001(arg6, var1, var9, arg4);
            if (this.field_129.method_983()) {
                field_5867.enable(EffectType.field_628);
            }
        }

        const var12 = ShaderManager.method_391(field_5866!.id, field_5867);
        (
            this.method_950 as ((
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
                typeof this.method_950
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 855 obf: bootstrap.bhk._brp
    method_950(
        arg0: {
            // 855 obf: bootstrap._jkk
            method_810: (arg0: {
                method_395: () => { isEnabled: (arg0: unknown) => unknown };
                method_409: (arg0: number) => unknown;
                method_413: (arg0: unknown, arg1: unknown) => void;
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
        const var1 = this.field_129.gl;
        const var2 = EffectManager.method_753();
        this.field_129.setBlendState(arg8);
        const var3 = arg7.method_395();
        let var4 = this.field_129.method_788();
        let var5 = this.field_898[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.method_425(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_898[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_290.id));
                if (!var3.isEnabled(EffectType.field_628) && var3.isEnabled(EffectType.field_641)) {
                    var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_292.id));
                }
                if (var3.isEnabled(EffectType.field_628) || var3.isEnabled(EffectType.field_621) || var3.isEnabled(EffectType.field_622)) {
                    var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_291.id));
                }
                if (!var3.isEnabled(EffectType.field_628) && var3.isEnabled(EffectType.field_626)) {
                    var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_297.id));
                    var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_299.id));
                    var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_301.id));
                    var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_295.id));
                }
                if (!var3.isEnabled(EffectType.field_628) && var3.isEnabled(EffectType.field_633)) {
                    var1.enableVertexAttribArray(arg7.method_409(ShaderElement.field_305.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_129.gl.vertexAttribPointer(arg7.method_409(ShaderElement.field_290.id), 3, var1.FLOAT, false, field_5878, 0);
                if (!var3.isEnabled(EffectType.field_628)) {
                    this.field_129.gl.vertexAttribPointer(
                        arg7.method_409(ShaderElement.field_292.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_5878,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_290.id), 3, var1.FLOAT, false, field_5877, 0);
                if (var3.isEnabled(EffectType.field_628) || var3.isEnabled(EffectType.field_621) || var3.isEnabled(EffectType.field_622)) {
                    var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_291.id), 3, var1.SHORT, true, field_5877, 12);
                }
                if (!var3.isEnabled(EffectType.field_628)) {
                    if (var3.isEnabled(EffectType.field_641)) {
                        var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_292.id), 4, var1.UNSIGNED_BYTE, true, field_5877, 68);
                    }
                    if (var3.isEnabled(EffectType.field_626)) {
                        var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_297.id), 4, var1.FLOAT, false, field_5877, 20);
                        var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_299.id), 4, var1.FLOAT, false, field_5877, 36);
                        var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_301.id), 4, var1.FLOAT, false, field_5877, 52);
                        var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_295.id), 3, var1.UNSIGNED_BYTE, false, field_5877, 72);
                    }
                    if (var3.isEnabled(EffectType.field_633)) {
                        var1.vertexAttribPointer(arg7.method_409(ShaderElement.field_305.id), 4, var1.UNSIGNED_BYTE, false, field_5877, 76);
                    }
                }
            }
        }
        arg0.method_810(
            arg7 as {
                method_395: () => { isEnabled: (arg0: unknown) => unknown };
                method_409: (arg0: number) => unknown;
                method_413: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.method_413(ShaderElement.field_173, arg1);
        if (!var3.isEnabled(EffectType.field_628) && var3.isEnabled(EffectType.field_626)) {
            (
                TextureAtlasManager.method_767 as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.method_767
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_649) && !var3.isEnabled(EffectType.field_642) && (!var3.isEnabled(EffectType.field_628) || var3.isEnabled(EffectType.field_621) || var3.isEnabled(EffectType.field_622))) {
            arg7.method_413(ShaderElement.field_174, arg2);
            if (!var3.isEnabled(EffectType.field_628)) {
                var2!.method_558(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_628)) {
            if (var3.isEnabled(EffectType.field_641)) {
                if (arg3 !== undefined) {
                    arg7.method_413(ShaderElement.field_258, arg3);
                } else {
                    arg7.method_413(ShaderElement.field_258, field_5859);
                }
            }
            if (var3.isEnabled(EffectType.field_103)) {
                const var6 = var2!.method_557(EffectId.field_742);
                arg7.method_413(ShaderElement.field_194, var6.method_531());
                var6.method_534(arg7);
            }
            if (var3.isEnabled(EffectType.field_650)) {
                var2!.method_619(EffectId.field_650, arg7);
            }
            if (var3.isEnabled(EffectType.field_632)) {
                var2!.method_619(EffectId.field_743, arg7);
            }
            if (var3.isEnabled(EffectType.field_624)) {
                var2!.method_619(EffectId.field_741, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_634)) {
            var2!.method_619(EffectId.field_634, arg7);
        }
        if (var3.isEnabled(EffectType.field_639)) {
            arg7.method_413(ShaderElement.field_241, ReflectionManager.method_899());
        }
        if (var3.isEnabled(EffectType.field_640)) {
            arg7.method_413(ShaderElement.field_242, ReflectionManager.method_899());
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
        var1.drawArrays(this.field_129.field_887 as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_129.method_789();
        this.field_129.method_790(this.faceCount);
        this.field_129.method_431();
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
// 855 obf: bootstrap.bhk.s
class TerrainPatchSInstanceImpl {
    // 855 obf: bootstrap.bhk.s._bqi
    shaderTypeID: number;
    // 855 obf: bootstrap.bhk.s._bqj
    terrainPatch:
        | {
              method_950: (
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
    // 855 obf: bootstrap.bhk.s._bql
    field_889: { method_600: (arg0: undefined) => void } | undefined;
    // 855 obf: bootstrap.bhk.s._bqm
    field_2865: undefined;
    // 855 obf: bootstrap.bhk.s._bqo
    field_738: undefined;
    // 855 obf: bootstrap.bhk.s._bqq
    field_891: undefined;
    // 855 obf: bootstrap.bhk.s._bqs
    field_1026: undefined;
    // 855 obf: bootstrap.bhk.s._bqu
    field_892: undefined;
    // 855 obf: bootstrap.bhk.s._bqw
    field_2866: undefined;
    // 855 obf: bootstrap.bhk.s._bqx
    field_2867: undefined;
    // 855 obf: bootstrap.bhk.s._bqz
    field_2868: undefined;
    // 855 obf: bootstrap.bhk.s._bra
    field_1024: undefined;
    // 855 obf: bootstrap.bhk.s._brc
    field_2869: undefined;
    // 855 obf: bootstrap.ij._dub
    field_749: unknown;
    // 855 obf: bootstrap.ij._brl
    drawEyeDepth!: number;
    // 855 obf: bootstrap.ij._gaj
    field_811!: boolean;
    // 855 obf: bootstrap.ij._paw
    field_812!: number;
    // 855 obf: bootstrap.ij._gak
    field_813!: boolean;

    // 855 obf: bootstrap.bhk.s.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainPatchSInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_700.id;
        this.terrainPatch = undefined;
        this.field_889 = undefined;
        this.field_2865 = undefined;
        this.field_738 = undefined;
        this.field_891 = undefined;
        this.field_1026 = undefined;
        this.field_892 = undefined;
        this.field_2866 = undefined;
        this.field_2867 = undefined;
        this.field_2868 = undefined;
        this.field_1024 = undefined;
        this.field_2869 = undefined;
    }

    // 855 obf: bootstrap.bhk.s._bbz
    execute(): void {
        this.field_889!.method_600(this.field_2865);
        this.terrainPatch!.method_950(
            this.field_738,
            this.field_891,
            this.field_1026,
            this.field_892,
            this.field_2866,
            this.field_2867,
            this.field_2868,
            this.field_1024,
            this.field_2869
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

// 855 obf: bootstrap.bhk.e
const method_4765 = () => {
    return new TerrainPatchSInstanceImpl();
};

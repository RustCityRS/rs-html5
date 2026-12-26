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

// 780 obf: bootstrap.bkn.n
type TerrainPatchNInstance = TerrainPatchNInstanceImpl;

// Candidate method: _bpl = addTile
// Candidate method: _bpp = getSharedVertex
// Candidate method: _bpq = interpolateCentreVertex
// Candidate method: _bpv = addTriangle
// Candidate method: _bpx = addVertex
// Candidate method: _bpy = getVertexNormal
// Candidate method: _bpz = getCentreVertexNormal
// Candidate method: _bqa = uploadState
// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.bkn.k
const field_6327 = new Float32Array(4);
// 780 obf: bootstrap.bkn.f
let field_6328 = 0;
// 780 obf: bootstrap.bkn.e
let field_6329 = 0;
// 780 obf: bootstrap.bkn.y
const field_6330 = undefined;
// 780 obf: bootstrap.bkn.s
const field_6331 = undefined;
// 780 obf: bootstrap.bkn.x
const field_6332 = undefined;
// 780 obf: bootstrap.bkn.v
const field_6333 = undefined;
// 780 obf: bootstrap.bkn.r
let field_6334:
    | {
          // 780 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 780 obf: bootstrap.bkn.p
const field_6335 = new EffectList();
// 780 obf: bootstrap.bkn.j
const field_6336 = {
    // 780 obf: bootstrap.bkn._bne
    tileNormal: new Float32Array(3)
};
// 780 obf: bootstrap.bkn.i
const field_6337 = {
    // 780 obf: bootstrap.bkn._bne
    tileNormal: new Float32Array(3)
};
// 780 obf: bootstrap.bkn.g
const field_6338 = {
    // 780 obf: bootstrap.bkn._bne
    tileNormal: new Float32Array(3)
};
// 780 obf: bootstrap.bkn.a
const field_6339 = new Array<{ tileNormal: Float32Array }>(3);
field_6339[0] = field_6336;
field_6339[1] = field_6337;
field_6339[2] = field_6338;
// 780 obf: bootstrap.bkn.c
const field_6340 = new Float32Array(3);
// 780 obf: bootstrap.bkn.u
let field_6341 = new Float32Array(3);
// 780 obf: bootstrap.bkn.h
const field_6342 = {
    // 780 obf: bootstrap.bkn.x
    x: 0,
    // 780 obf: bootstrap.bkn.y
    y: 0,
    // 780 obf: bootstrap.bkn._bnf
    field_954: 0
};
// 780 obf: bootstrap.bkn.d
const field_6343 = {};
// 780 obf: bootstrap.bkn.t
const field_6344 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 780 obf: bootstrap.bkn.o
let field_6345 = 0;
field_6345 += 12;
field_6345 += 6;
field_6345 += 2;
field_6345 += 48;
field_6345 += 4;
field_6345 += 3;
field_6345 += 1;
field_6345 += 4;
// 780 obf: bootstrap.bkn.q
let field_6346 = 0;
field_6346 += 12;
field_6346 += 4;
// 780 obf: bootstrap.bkn
export class TerrainPatch {
    // 780 obf: bootstrap.bkn._bnh
    field_3899: number;
    // 780 obf: bootstrap.bkn._bk
    field_266!: {
        method_934: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        method_628: () => unknown;
        method_1064: () => unknown;
        setBlendState: (arg0: boolean) => void;
        field_1068: unknown;
        method_986: () => void;
        method_987: (arg0: number) => void;
        method_571: () => void;
    };
    // 780 obf: bootstrap.bkn._bnj
    tileResolution: number | undefined;
    // 780 obf: bootstrap.bkn._bnk
    tileUnit: number | undefined;
    // 780 obf: bootstrap.bkn._bnm
    tiles:
        | {
              height: number;
              field_3900: {
                  method_3652: (
                      arg0: { field_3900: unknown; field_3901: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  method_3638: (arg0: { field_3900: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_3901: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 780 obf: bootstrap.bkn._bnn
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 780 obf: bootstrap.bkn._bnp
    field_1145: undefined;
    // 780 obf: bootstrap.bkn._bnr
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
    // 780 obf: bootstrap.bkn._bns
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
    // 780 obf: bootstrap.bkn._bnt
    field_1146: boolean;
    // 780 obf: bootstrap.bkn._bnv
    faceCount: number;
    // 780 obf: bootstrap.bkn._bnw
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 780 obf: bootstrap.bkn._bny
    arrayBufferData: ArrayBuffer | undefined;
    // 780 obf: bootstrap.bkn._boa
    field_1084: number;
    // 780 obf: bootstrap.bkn._bob
    arrayBufferId: WebGLBuffer | null | undefined;
    // 780 obf: bootstrap.bkn._bod
    field_1120!: Record<string, unknown>;
    // 780 obf: bootstrap.bkn._boh
    arrayBufferDataFloat: Float32Array | undefined;
    // 780 obf: bootstrap.bkn._boi
    field_3902: Uint16Array | undefined;
    // 780 obf: bootstrap.bkn._bok
    arrayBufferDataShort: Int16Array | undefined;
    // 780 obf: bootstrap.bkn._bom
    arrayBufferDataByte: Uint8Array | undefined;
    // 780 obf: bootstrap.bzj._ess
    method_601!: typeof RenderResource.prototype.method_601;
    // 780 obf: bootstrap.bzj._fql
    method_604!: typeof RenderResource.prototype.method_604;
    // 780 obf: bootstrap.bzj._juh
    method_574!: typeof RenderResource.prototype.method_574;
    // 780 obf: bootstrap.bzj._juj
    method_582!: typeof RenderResource.prototype.method_582;
    // 780 obf: bootstrap.bzj._juk
    method_606!: typeof RenderResource.prototype.method_606;
    // 780 obf: bootstrap.bzj._egq
    method_603!: typeof RenderResource.prototype.method_603;
    // 780 obf: bootstrap.bzj._jub
    field_853: number | undefined;
    // 780 obf: bootstrap.bzj._jud
    field_854!: number;
    // 780 obf: bootstrap.bzj._fpm
    field_855!: number;
    // 780 obf: bootstrap.bzj._juf
    field_856!: boolean;

    // 780 obf: bootstrap.bkn.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bnj
        tileResolution?: number;
        // 780 obf: bootstrap._bnk
        tileUnit?: number;
        // 780 obf: bootstrap._bnm
        tiles?: unknown;
        // 780 obf: bootstrap._bnr
        buildWorld: unknown;
        // 780 obf: bootstrap._bnw
        textureAtlasesInfo: unknown;
        // 780 obf: bootstrap._bk
        field_266?: unknown;
        // 780 obf: bootstrap._jnt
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
        this.field_3899 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_1145 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_1146 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_1084 = 0;
        this.arrayBufferId = undefined;
        this.field_1120 = {};
        this.method_7(arg0);
        (BrowserRuntime.method_16 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_833
        );
    }

    // 780 obf: bootstrap.bkn._bi
    method_7(arg0: {
        // 780 obf: bootstrap._bnj
        tileResolution?: number;
        // 780 obf: bootstrap._bnk
        tileUnit?: number;
        // 780 obf: bootstrap._bnm
        tiles?: unknown;
        // 780 obf: bootstrap._bnr
        buildWorld: unknown;
        // 780 obf: bootstrap._bnw
        textureAtlasesInfo: unknown;
        // 780 obf: bootstrap._bk
        field_266?: unknown;
        // 780 obf: bootstrap._jnt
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
                      field_3900: {
                          method_3652: (
                              arg0: { field_3900: unknown; field_3901: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          method_3638: (arg0: { field_3900: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_3901: number;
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
            this.method_3639();
        } else if (arg0.field_266 !== undefined && arg0.serializedModel !== undefined) {
            this.field_266 = arg0.field_266 as {
                method_934: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                method_628: () => unknown;
                method_1064: () => unknown;
                setBlendState: (arg0: boolean) => void;
                field_1068: unknown;
                method_986: () => void;
                method_987: (arg0: number) => void;
                method_571: () => void;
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
            this.method_617();
        } else {
            throw new Error('661 ');
        }
    }

    // 780 obf: bootstrap.bkn._bof
    method_602(): number {
        if (this.field_1146) {
            return this.field_1084;
        } else {
            return 0;
        }
    }

    // 780 obf: bootstrap.bkn._iq
    method_607(): void {
        if (this.field_266 !== undefined) {
            const var1 = this.field_266.method_934();
            if (var1 !== undefined) {
                for (const var2 in this.field_1120) {
                    var1.deleteVertexArrayOES(this.field_1120[var2]);
                }
                this.field_1120 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_607();
        }
        if (this.field_1146) {
            this.field_266.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 780 obf: bootstrap.bkn._bog
    method_3639(): void {
        field_6328 = 0;
        field_6329 = 0;
        const var1 = this.buildWorld !== undefined ? field_6346 : field_6345;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_3902 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_3899] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 780 obf: bootstrap._bor
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_3899;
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
            field_6341[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_6341[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_6341[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            (field_6341 as Float32Array<ArrayBuffer> | number[]) = (
                vec3.normalize as ((arg0: typeof field_6341) => number[]) & typeof vec3.normalize
            )(field_6341);
            this.method_3641(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 780 obf: bootstrap._bor
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.method_3642(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_6329 * var1);
        if (this.faceCount > 0 && this.field_266 !== undefined) {
            this.method_617();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_3902 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 780 obf: bootstrap.bkn._bow
    method_3640(arg0?: {
        // 780 obf: bootstrap._hsv
        field_983?: number;
        // 780 obf: bootstrap.texture
        texture?: unknown;
        // 780 obf: bootstrap._box
        field_3889: number;
        // 780 obf: bootstrap._boy
        textureSize: number;
        // 780 obf: bootstrap._bpa
        field_3893: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.field_983 !== undefined && arg0.texture !== undefined) {
            arg0.field_3889 = this.method_3643(arg0.field_983, arg0.texture);
            arg0.textureSize = this.method_755(arg0.field_983, arg0.texture);
            arg0.field_3893 = this.method_3644(arg0.field_983);
        }
    }

    // 780 obf: bootstrap.bkn._bpb
    method_3641(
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
                field_6340[1] = 0;
                field_6340[0] = -var6;
                field_6340[2] = -var7;
                quat4.method_38(var2.rotation, field_6340);
                const var8 = {
                    x: field_6340[0] + var2.patchOrigin[0],
                    y: field_6340[2] + var2.patchOrigin[2]
                };
                field_6340[0] = -var6;
                field_6340[2] = var5 * var2.gridSize - var7;
                quat4.method_38(var2.rotation, field_6340);
                const var9 = {
                    x: field_6340[0] + var2.patchOrigin[0],
                    y: field_6340[2] + var2.patchOrigin[2]
                };
                field_6340[0] = var4 * var2.gridSize - var6;
                field_6340[2] = var5 * var2.gridSize - var7;
                quat4.method_38(var2.rotation, field_6340);
                const var10 = {
                    x: field_6340[0] + var2.patchOrigin[0],
                    y: field_6340[2] + var2.patchOrigin[2]
                };
                field_6340[0] = var4 * var2.gridSize - var6;
                field_6340[2] = -var7;
                quat4.method_38(var2.rotation, field_6340);
                const var11 = {
                    x: field_6340[0] + var2.patchOrigin[0],
                    y: field_6340[2] + var2.patchOrigin[2]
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

    // 780 obf: bootstrap.bkn._bpl
    method_3642(arg0: number, arg1: number): undefined;
    method_3642(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.field_3900.method_3652(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_3901 === TerrainConstants.field_3891;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.method_3640(
                        (
                            var2[var4] as Array<
                                | {
                                      // 780 obf: bootstrap._hsv
                                      field_983?: number;
                                      // 780 obf: bootstrap.texture
                                      texture?: unknown;
                                      // 780 obf: bootstrap._box
                                      field_3889: number;
                                      // 780 obf: bootstrap._boy
                                      textureSize: number;
                                      // 780 obf: bootstrap._bpa
                                      field_3893: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_3879: boolean }).field_3879;
                this.method_3648(
                    var2[var4] as {
                        field_3889: number;
                        textureSize: number;
                        field_3893: number;
                        x: number;
                        textureScale: number;
                        field_954: number;
                        y: number;
                        tileNormal: number[];
                        materialRgba: number;
                        field_3877: number;
                        underwaterHeight: number;
                    }[],
                    var1.roofRemovable,
                    var6
                );
            }
        }
    }

    // 780 obf: bootstrap.bkn._bpm
    method_3643(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 780 obf: bootstrap._jlt
                  method_754: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_801(arg0);
            if (var2 !== undefined && var2.method_822() && TextureManager.method_608()) {
                var1 = this.textureAtlasesInfo.method_970() as
                    | {
                          // 780 obf: bootstrap._jlt
                          method_754: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_969() as
                    | {
                          // 780 obf: bootstrap._jlt
                          method_754: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_754(arg1);
        }
    }

    // 780 obf: bootstrap.bkn._bpn
    method_755(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 780 obf: bootstrap._bpn
                  method_755: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_801(arg0);
            if (var2 !== undefined && var2.method_822() && TextureManager.method_608()) {
                var1 = this.textureAtlasesInfo.method_970() as
                    | {
                          // 780 obf: bootstrap._bpn
                          method_755: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_969() as
                    | {
                          // 780 obf: bootstrap._bpn
                          method_755: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_755(arg1);
        }
    }

    // 780 obf: bootstrap.bkn._bpo
    method_3644(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.method_801(arg0);
            if (var1 !== undefined && var1.method_822() && TextureManager.method_608()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 780 obf: bootstrap.bkn._bpp
    method_3645(
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
            // 780 obf: bootstrap._bne
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap._hta
            field_3878: unknown;
        }
    ): { x: number; y: number; field_954: number; tileNormal: Float32Array };
    method_3645(
        this: TerrainPatch,
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
            // 780 obf: bootstrap._bne
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap._hta
            field_3878: unknown;
        }
    ): { x: number; y: number; field_954: number; tileNormal: Float32Array } {
        if (!arg5.field_3878) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.field_954 = arg2 * this.tileUnit!;
            arg0.tileNormal = this.method_3650(arg0.tileNormal, arg1, arg2);
            (TerrainConstants.method_3634 as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) & typeof TerrainConstants.method_3634)(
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
                      // 780 obf: bootstrap._hta
                      field_3878: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3638 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3638
            )(var1, var2, var3.field_3900.method_3638(var3, TerrainConstants.field_3884, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 780 obf: bootstrap._hta
                      field_3878: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3638 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3638
            )(var1, var2, var4.field_3900.method_3638(var4, TerrainConstants.field_3886, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 780 obf: bootstrap._hta
                      field_3878: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3638 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3638
            )(var1, var2, var5.field_3900.method_3638(var5, TerrainConstants.field_3885, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 780 obf: bootstrap._hta
                      field_3878: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3638 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3638
            )(var1, var2, var6.field_3900.method_3638(var6, TerrainConstants.field_3887, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.field_954 = arg2 * this.tileUnit!;
        arg0.tileNormal = this.method_3650(arg0.tileNormal, arg1, arg2);
        (TerrainConstants.method_3634 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof TerrainConstants.method_3634)(
            var2,
            arg0
        );
        return arg0;
    }

    // 780 obf: bootstrap.bkn._bpq
    method_3646(
        arg0: {
            // 780 obf: bootstrap.height
            height: number;
            // 780 obf: bootstrap._bps
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
            // 780 obf: bootstrap._bne
            tileNormal: Float32Array;
            // 780 obf: bootstrap._bps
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
        arg5.field_954 = var2;
        arg5.tileNormal = this.method_3651(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.method_3634 as ((
                arg0: {
                    materialRgba: unknown;
                    field_983: unknown;
                    texture: unknown;
                    textureScale: unknown;
                    field_3877: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.method_3634
        )(
            arg6 as {
                materialRgba: unknown;
                field_983: unknown;
                texture: unknown;
                textureScale: unknown;
                field_3877: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 780 obf: bootstrap.bkn._bpt
    method_3647(arg0: { x: number; field_954: number }[]): number {
        field_6342.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_6342.y = (arg0[0].field_954 + arg0[1].field_954 + arg0[2].field_954) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.method_3213 as ((arg0: typeof field_6342, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_3213)(field_6342, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.method_3213 as ((arg0: typeof field_6342, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.method_3213)(field_6342, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_6342.x) * (var4.patchOrigin.x - field_6342.x) +
                (var4.patchOrigin.y - field_6342.y) * (var4.patchOrigin.y - field_6342.y);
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

    // 780 obf: bootstrap.bkn._bpv
    method_3648(
        arg0: {
            field_3889: number;
            textureSize: number;
            field_3893: number;
            x: number;
            textureScale: number;
            field_954: number;
            y: number;
            tileNormal: number[];
            materialRgba: number;
            field_3877: number;
            underwaterHeight: number;
        }[],
        arg1: number,
        arg2: boolean
    ): void {
        const var1 = this.terrainRanges![arg1];
        if (this.buildWorld !== undefined) {
            const var2 = arg2 ? this.method_3647(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_6329++) {
                this.method_3649(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].field_3889, arg0[1].field_3889, arg0[2].field_3889];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].field_3893, arg0[1].field_3893, arg0[2].field_3893];
            for (let var7 = 0; var7 < 3; var7++, field_6329++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].field_954 / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].field_954 / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].field_954 / this.tileUnit! / arg0[2].textureScale]
                ];
                this.method_3382(arg0[var7], var4, var5, field_6344[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 780 obf: bootstrap.bkn._bpw
    method_3649(
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
            // 780 obf: bootstrap._bne
            tileNormal: number[];
            // 780 obf: bootstrap._bpj
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_6328 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_6328 += 4;
        this.arrayBufferDataFloat![field_6328 / 4] = Math.floor(arg2 ?? arg0.y);
        field_6328 += 4;
        this.arrayBufferDataFloat![field_6328 / 4] = Math.floor(arg0.field_954 - this.tileUnit!);
        field_6328 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = (vec3.method_28 as ((arg0: typeof field_6341, arg1: number[]) => number) & typeof vec3.method_28)(
                field_6341,
                arg0.tileNormal
            );
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_6328++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6328++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6328++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6328++] = var3 & 255;
    }

    // 780 obf: bootstrap.bkn._bpx
    method_3382(
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
            // 780 obf: bootstrap._bne
            tileNormal: ArrayLike<number>;
            // 780 obf: bootstrap._bpj
            materialRgba: number;
            // 780 obf: bootstrap._dsp
            field_3877: number;
            // 780 obf: bootstrap._bps
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_6328 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_6328 += 4;
        this.arrayBufferDataFloat![field_6328 / 4] = Math.floor(arg0.y);
        field_6328 += 4;
        this.arrayBufferDataFloat![field_6328 / 4] = Math.floor(arg0.field_954 - this.tileUnit!);
        field_6328 += 4;
        this.arrayBufferDataShort![field_6328 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_6328 += 2;
        this.arrayBufferDataShort![field_6328 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_6328 += 2;
        this.arrayBufferDataShort![field_6328 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_6328 += 2;
        field_6328 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_6328 / 4] = var2;
            field_6328 += 4;
            this.arrayBufferDataFloat![field_6328 / 4] = var3;
            field_6328 += 4;
            this.arrayBufferDataFloat![field_6328 / 4] = var4;
            field_6328 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_6328 / 4] = var7;
            field_6328 += 4;
        }
        this.arrayBufferDataByte![field_6328++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_6328++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_6328++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_6328++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_6328++] = arg3[var8];
        }
        field_6328 += 1;
        this.arrayBufferDataByte![field_6328++] = (arg0.field_3877 >> 24) & 255;
        this.arrayBufferDataByte![field_6328++] = (arg0.field_3877 >> 16) & 255;
        this.arrayBufferDataByte![field_6328++] = (arg0.field_3877 >> 8) & 255;
        this.arrayBufferDataByte![field_6328++] = arg0.underwaterHeight * 255;
    }

    // 780 obf: bootstrap.bkn._bpy
    method_3650(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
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

    // 780 obf: bootstrap.bkn._bpz
    method_3651(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        let var1: Float32Array;

        const var2 = this.method_3650(arg0, arg1, arg2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, (1 - arg3) * (1 - arg4));
        var1 = this.method_3650(field_6340, arg1 + 1, arg2);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 - arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_3650(field_6340, arg1 + 1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_3650(field_6340, arg1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 - arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 4);
        return var2;
    }

    // 780 obf: bootstrap.bkn._bqa
    method_617(): void {
        this.field_1084 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_266.gl.createBuffer();
        this.field_266.gl.bindBuffer(this.field_266.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_266.gl.bufferData(this.field_266.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_266.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_3902 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_1146 = true;
    }

    // 780 obf: bootstrap.bkn._bcy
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

    // 780 obf: bootstrap.bkn._bqx
    method_1078(): void {
        field_6334 = ShaderType.field_512;
        field_6335.enable(EffectType.field_305);
        if (this.field_266.method_628()) {
            field_6335.enable(EffectType.field_306);
        }
    }

    // 780 obf: bootstrap.bkn._bqz
    method_1079(
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_1082(arg0, arg1, arg2, arg3);
        field_6335.enable(EffectType.field_291);
    }

    // 780 obf: bootstrap.bkn._bra
    method_1080(): void {
        field_6334 = ShaderType.field_512;
        field_6335.enable(EffectType.field_305);
        if (this.field_266.method_628()) {
            field_6335.enable(EffectType.field_306);
        }
    }

    // 780 obf: bootstrap.bkn._brc
    method_1081(): void {
        field_6334 = ShaderType.field_512;
        field_6335.enable(EffectType.field_305);
        field_6335.enable(EffectType.field_312);
        if (this.field_266.method_628()) {
            field_6335.enable(EffectType.field_306);
        }
    }

    // 780 obf: bootstrap.bkn._bre
    method_1082(
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_6334 = arg0;
        const var1 = EffectManager.method_889();
        if (arg1) {
            field_6335.enable(EffectType.field_304);
        } else {
            field_6335.enable(EffectType.field_304);
            field_6335.enable(EffectType.field_284);
            if (this.textureAtlasesInfo !== undefined) {
                field_6335.enable(EffectType.field_288);
                if (this.textureAtlasesInfo.method_975()) {
                    field_6335.enable(EffectType.field_289);
                }
            }
            if (arg2) {
                field_6335.enable(EffectType.field_295);
            }
            if (var1!.method_735(EffectId.field_385)) {
                field_6335.enable(EffectType.field_290);
                if (this.field_266.method_628()) {
                    field_6335.enable(EffectType.field_306);
                }
                const var2 = var1!.method_703(EffectId.field_385);
                ShadowQuality.method_605(field_6335, var2.method_664());
            }
            if (ReflectionManager.method_949()) {
                field_6335.enable(EffectType.field_302);
            }
            if (ReflectionManager.method_950()) {
                field_6335.enable(EffectType.field_303);
            }
            if (arg3 && var1!.method_735(EffectId.field_297)) {
                field_6335.enable(EffectType.field_297);
            }
            const var3 = var1!.method_703(EffectId.field_384);
            if ((var3 as { method_649: () => number }).method_649() > 0) {
                field_6335.enable(EffectType.field_286);
            }
            if (var1!.method_735(EffectId.field_313)) {
                field_6335.enable(EffectType.field_313);
            }
        }
    }

    // 780 obf: bootstrap.bkn._ih
    method_707(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._izy
            field_1135: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 780 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_735(EffectId.field_385);
        const var4 = var2!.method_735(EffectId.field_291);
        const var5 = var2!.method_178(EffectId.field_385);
        const var6 = var2!.method_178(EffectId.field_291);
        const var7 = var2!.method_178(EffectId.field_395);
        const var8 = var2!.method_178(EffectId.field_312);
        let var9 = false;
        if (var2!.method_735(EffectId.field_386)) {
            const var10 = var2!.method_703(EffectId.field_386);
            if ((var10 as { method_579: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_579(arg3, this.tileUnit! * this.tileResolution!, arg2.field_1135)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_949());

        field_6334 = undefined;
        field_6335.method_179();
        if (var5) {
            this.method_1078();
        } else if (var6) {
            this.method_1079(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_1080();
        } else if (var8) {
            this.method_1081();
        } else {
            this.method_1082(arg8, var1, var9, arg6);
            if (this.field_266.method_1064()) {
                field_6335.enable(EffectType.field_291);
            }
        }

        let var12: unknown = ShaderManager.method_555(field_6334!.id, field_6335);
        if (arg0.isDrawGathering(arg0.field_1152)) {
            this.method_1083(arg0, arg0.field_1152, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1152 !== RenderPassType.field_312 && arg0.isDrawGathering(RenderPassType.field_312)) {
            field_6335.method_179();
            this.method_1081();
            var12 = ShaderManager.method_555(field_6334!.id, field_6335);
            this.method_1083(arg0, RenderPassType.field_312, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1152 !== RenderPassType.field_395 && arg0.isDrawGathering(RenderPassType.field_395)) {
            field_6335.method_179();
            this.method_1080();
            var12 = ShaderManager.method_555(field_6334!.id, field_6335);
            this.method_1083(arg0, RenderPassType.field_395, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1152 !== RenderPassType.field_291 && arg0.isDrawGathering(RenderPassType.field_291)) {
            field_6335.method_179();
            this.method_1079(arg8, var1, var9, arg6);
            var12 = ShaderManager.method_555(field_6334!.id, field_6335);
            this.method_1083(arg0, RenderPassType.field_291, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 780 obf: bootstrap.bkn._brg
    method_1083(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._izy
            field_1135: unknown;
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
    method_1083(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._izy
            field_1135: unknown;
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_512, method_4938);
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_703(EffectId.field_384);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_511;
        (var1 as { field_1105: unknown }).field_1105 = var3;
        (var1 as { field_3894: unknown }).field_3894 = arg2;
        (
            var1 as {
                field_280: {
                    // 780 obf: bootstrap._izy
                    field_1135: unknown;
                };
            }
        ).field_280 = arg3;
        (var1 as { field_1109: unknown }).field_1109 = arg4;
        (var1 as { field_1110: unknown }).field_1110 = arg5;
        (var1 as { field_1111: unknown }).field_1111 = arg6;
        (var1 as { field_3895: unknown }).field_3895 = arg7;
        (var1 as { field_3896: unknown }).field_3896 = arg8;
        (var1 as { field_3897: boolean }).field_3897 = arg9;
        (var1 as { field_1107: unknown }).field_1107 = arg10;
        (var1 as { field_3898: boolean }).field_3898 = arg11;
        arg0.method_1086(arg1, var1);
    }

    // 780 obf: bootstrap.bkn._brk
    method_768(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 780 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_735(EffectId.field_385);
        const var4 = var2!.method_735(EffectId.field_291);
        const var5 = var2!.method_178(EffectId.field_385);
        const var6 = var2!.method_178(EffectId.field_291);
        const var7 = var2!.method_178(EffectId.field_395);
        const var8 = var2!.method_178(EffectId.field_312);
        let var9 = false;
        if (var2!.method_735(EffectId.field_386)) {
            const var10 = var2!.method_703(EffectId.field_386);
            if ((var10 as { method_579: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_579(arg1, this.tileUnit! * this.tileResolution!, arg0.field_1135)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_949());
        field_6334 = undefined;
        field_6335.method_179();
        if (var5) {
            this.method_1078();
        } else if (var6) {
            this.method_1079(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_1080();
        } else if (var8) {
            this.method_1081();
        } else {
            this.method_1082(arg6, var1, var9, arg4);
            if (this.field_266.method_1064()) {
                field_6335.enable(EffectType.field_291);
            }
        }

        const var12 = ShaderManager.method_555(field_6334!.id, field_6335);
        (
            this.method_989 as ((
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
                typeof this.method_989
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 780 obf: bootstrap.bkn._brm
    method_989(
        arg0: {
            // 780 obf: bootstrap._jae
            method_988: (arg0: {
                method_137: () => { isEnabled: (arg0: unknown) => unknown };
                method_151: (arg0: number) => unknown;
                method_155: (arg0: unknown, arg1: unknown) => void;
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
        const var1 = this.field_266.gl;
        const var2 = EffectManager.method_889();
        this.field_266.setBlendState(arg8);
        const var3 = arg7.method_137();
        let var4 = this.field_266.method_934();
        let var5 = this.field_1120[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.method_564(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_1120[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_182.id));
                if (!var3.isEnabled(EffectType.field_291) && var3.isEnabled(EffectType.field_304)) {
                    var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_184.id));
                }
                if (var3.isEnabled(EffectType.field_291) || var3.isEnabled(EffectType.field_283) || var3.isEnabled(EffectType.field_284)) {
                    var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_183.id));
                }
                if (!var3.isEnabled(EffectType.field_291) && var3.isEnabled(EffectType.field_288)) {
                    var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_189.id));
                    var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_191.id));
                    var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_193.id));
                    var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_187.id));
                }
                if (!var3.isEnabled(EffectType.field_291) && var3.isEnabled(EffectType.field_296)) {
                    var1.enableVertexAttribArray(arg7.method_151(ShaderElement.field_197.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_266.gl.vertexAttribPointer(arg7.method_151(ShaderElement.field_182.id), 3, var1.FLOAT, false, field_6346, 0);
                if (!var3.isEnabled(EffectType.field_291)) {
                    this.field_266.gl.vertexAttribPointer(
                        arg7.method_151(ShaderElement.field_184.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_6346,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_182.id), 3, var1.FLOAT, false, field_6345, 0);
                if (var3.isEnabled(EffectType.field_291) || var3.isEnabled(EffectType.field_283) || var3.isEnabled(EffectType.field_284)) {
                    var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_183.id), 3, var1.SHORT, true, field_6345, 12);
                }
                if (!var3.isEnabled(EffectType.field_291)) {
                    if (var3.isEnabled(EffectType.field_304)) {
                        var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_184.id), 4, var1.UNSIGNED_BYTE, true, field_6345, 68);
                    }
                    if (var3.isEnabled(EffectType.field_288)) {
                        var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_189.id), 4, var1.FLOAT, false, field_6345, 20);
                        var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_191.id), 4, var1.FLOAT, false, field_6345, 36);
                        var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_193.id), 4, var1.FLOAT, false, field_6345, 52);
                        var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_187.id), 3, var1.UNSIGNED_BYTE, false, field_6345, 72);
                    }
                    if (var3.isEnabled(EffectType.field_296)) {
                        var1.vertexAttribPointer(arg7.method_151(ShaderElement.field_197.id), 4, var1.UNSIGNED_BYTE, false, field_6345, 76);
                    }
                }
            }
        }
        arg0.method_988(
            arg7 as {
                method_137: () => { isEnabled: (arg0: unknown) => unknown };
                method_151: (arg0: number) => unknown;
                method_155: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.method_155(ShaderElement.field_65, arg1);
        if (!var3.isEnabled(EffectType.field_291) && var3.isEnabled(EffectType.field_288)) {
            (
                TextureAtlasManager.method_968 as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.method_968
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_312) && !var3.isEnabled(EffectType.field_305) && (!var3.isEnabled(EffectType.field_291) || var3.isEnabled(EffectType.field_283) || var3.isEnabled(EffectType.field_284))) {
            arg7.method_155(ShaderElement.field_66, arg2);
            if (!var3.isEnabled(EffectType.field_291)) {
                var2!.method_704(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_291)) {
            if (var3.isEnabled(EffectType.field_304)) {
                if (arg3 !== undefined) {
                    arg7.method_155(ShaderElement.field_150, arg3);
                } else {
                    arg7.method_155(ShaderElement.field_150, field_6327);
                }
            }
            if (var3.isEnabled(EffectType.field_290)) {
                const var6 = var2!.method_703(EffectId.field_385);
                arg7.method_155(ShaderElement.field_86, var6.method_671());
                var6.method_674(arg7);
            }
            if (var3.isEnabled(EffectType.field_313)) {
                var2!.method_736(EffectId.field_313, arg7);
            }
            if (var3.isEnabled(EffectType.field_295)) {
                var2!.method_736(EffectId.field_386, arg7);
            }
            if (var3.isEnabled(EffectType.field_286)) {
                var2!.method_736(EffectId.field_384, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_297)) {
            var2!.method_736(EffectId.field_297, arg7);
        }
        if (var3.isEnabled(EffectType.field_302)) {
            arg7.method_155(ShaderElement.field_133, ReflectionManager.method_938());
        }
        if (var3.isEnabled(EffectType.field_303)) {
            arg7.method_155(ShaderElement.field_134, ReflectionManager.method_938());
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
        var1.drawArrays(this.field_266.field_1068 as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_266.method_986();
        this.field_266.method_987(this.faceCount);
        this.field_266.method_571();
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 780 obf: bootstrap.bkn.n
class TerrainPatchNInstanceImpl {
    // 780 obf: bootstrap.bkn.n._bqb
    shaderTypeID: number;
    // 780 obf: bootstrap.bkn.n._bqd
    terrainPatch:
        | {
              method_989: (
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
    // 780 obf: bootstrap.bkn.n._bqf
    field_1105: { method_650: (arg0: undefined) => void } | undefined;
    // 780 obf: bootstrap.bkn.n._bqg
    field_3894: undefined;
    // 780 obf: bootstrap.bkn.n._bqh
    field_280: undefined;
    // 780 obf: bootstrap.bkn.n._bqj
    field_1109: undefined;
    // 780 obf: bootstrap.bkn.n._bql
    field_1110: undefined;
    // 780 obf: bootstrap.bkn.n._bqm
    field_1111: undefined;
    // 780 obf: bootstrap.bkn.n._bqo
    field_3895: undefined;
    // 780 obf: bootstrap.bkn.n._bqq
    field_3896: undefined;
    // 780 obf: bootstrap.bkn.n._bqs
    field_3897: undefined;
    // 780 obf: bootstrap.bkn.n._bqt
    field_1107: undefined;
    // 780 obf: bootstrap.bkn.n._bqv
    field_3898: undefined;
    // 780 obf: bootstrap.gi._duw
    field_793: unknown;
    // 780 obf: bootstrap.gi._brh
    drawEyeDepth!: number;
    // 780 obf: bootstrap.gi._fwm
    field_909!: boolean;
    // 780 obf: bootstrap.gi._ofu
    field_910!: number;
    // 780 obf: bootstrap.gi._fwn
    field_911!: boolean;

    // 780 obf: bootstrap.bkn.n.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainPatchNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_512.id;
        this.terrainPatch = undefined;
        this.field_1105 = undefined;
        this.field_3894 = undefined;
        this.field_280 = undefined;
        this.field_1109 = undefined;
        this.field_1110 = undefined;
        this.field_1111 = undefined;
        this.field_3895 = undefined;
        this.field_3896 = undefined;
        this.field_3897 = undefined;
        this.field_1107 = undefined;
        this.field_3898 = undefined;
    }

    // 780 obf: bootstrap.bkn.n._bce
    execute(): void {
        this.field_1105!.method_650(this.field_3894);
        this.terrainPatch!.method_989(
            this.field_280,
            this.field_1109,
            this.field_1110,
            this.field_1111,
            this.field_3895,
            this.field_3896,
            this.field_3897,
            this.field_1107,
            this.field_3898
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: bootstrap.bkn.b
const method_4938 = () => {
    return new TerrainPatchNInstanceImpl();
};

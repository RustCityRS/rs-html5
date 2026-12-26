import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';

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

// 789 obf: e.dbw.s
type TerrainPatchSInstance = TerrainPatchSInstanceImpl;

// 789 obf: e.dbw.o
const field_8031 = new Float32Array(4);
// 789 obf: e.dbw.c
let field_8032 = 0;
// 789 obf: e.dbw.b
let field_8033 = 0;
// 789 obf: e.dbw.t
const field_8034 = undefined;
// 789 obf: e.dbw.n
const field_8035 = undefined;
// 789 obf: e.dbw.r
const field_8036 = undefined;
// 789 obf: e.dbw.p
const field_8037 = undefined;
// 789 obf: e.dbw.a
let field_8038:
    | {
          // 789 obf: e.id
          id: number;
      }
    | undefined;
// 789 obf: e.dbw.y
const field_8039 = new EffectList();
// 789 obf: e.dbw.m
const field_8040 = {
    // 789 obf: e.dbw._bzo
    tileNormal: new Float32Array(3)
};
// 789 obf: e.dbw.l
const field_8041 = {
    // 789 obf: e.dbw._bzo
    tileNormal: new Float32Array(3)
};
// 789 obf: e.dbw.j
const field_8042 = {
    // 789 obf: e.dbw._bzo
    tileNormal: new Float32Array(3)
};
// 789 obf: e.dbw.d
const field_8043 = new Array<{ tileNormal: Float32Array }>(3);
field_8043[0] = field_8040;
field_8043[1] = field_8041;
field_8043[2] = field_8042;
// 789 obf: e.dbw.g
const field_8044 = new Float32Array(3);
// 789 obf: e.dbw.x
let field_8045 = new Float32Array(3);
// 789 obf: e.dbw.k
const field_8046 = {
    // 789 obf: e.dbw.x
    x: 0,
    // 789 obf: e.dbw.y
    y: 0,
    // 789 obf: e.dbw._bzq
    z: 0
};
// 789 obf: e.dbw.h
const field_8047 = {};
// 789 obf: e.dbw.v
const field_8048 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 789 obf: e.dbw.i
let field_8049 = 0;
field_8049 += 12;
field_8049 += 6;
field_8049 += 2;
field_8049 += 48;
field_8049 += 4;
field_8049 += 3;
field_8049 += 1;
field_8049 += 4;
// 789 obf: e.dbw.u
let field_8050 = 0;
field_8050 += 12;
field_8050 += 4;
// 789 obf: e.dbw
export class TerrainPatch {
    // 789 obf: e.dbw._bzr
    field_7402: number;
    // 789 obf: e.dbw._bi
    field_7184!: {
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        isDepthTextureSupported: () => unknown;
        method_5677: () => unknown;
        setBlendState: (arg0: boolean) => void;
        polygonMode: unknown;
        incrementActiveBatchesCount: () => void;
        incrementTrianglesCount: (arg0: number) => void;
        method_5377: () => void;
    };
    // 789 obf: e.dbw._bmz
    tileResolution: number | undefined;
    // 789 obf: e.dbw._bna
    tileUnit: number | undefined;
    // 789 obf: e.dbw._bzv
    tiles:
        | {
              height: number;
              overlayShape: {
                  getTriangles: (
                      arg0: { overlayShape: unknown; field_7296: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  getDominantSource: (arg0: { overlayShape: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_7296: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 789 obf: e.dbw._bnd
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 789 obf: e.dbw._bzy
    field_7403: undefined;
    // 789 obf: e.dbw._bng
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
    // 789 obf: e.dbw._bnh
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
    // 789 obf: e.dbw._bzz
    field_7404: boolean;
    // 789 obf: e.dbw._cab
    faceCount: number;
    // 789 obf: e.dbw._bnm
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 789 obf: e.dbw._bno
    arrayBufferData: ArrayBuffer | undefined;
    // 789 obf: e.dbw._bnq
    field_7405: number;
    // 789 obf: e.dbw._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 789 obf: e.dbw._cai
    field_7406!: unknown[];
    // 789 obf: e.dbw._cam
    arrayBufferDataFloat: Float32Array | undefined;
    // 789 obf: e.dbw._can
    field_7407: Uint16Array | undefined;
    // 789 obf: e.dbw._cap
    arrayBufferDataShort: Int16Array | undefined;
    // 789 obf: e.dbw._car
    arrayBufferDataByte: Uint8Array | undefined;
    // 789 obf: e.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 789 obf: e.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 789 obf: e.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 789 obf: e.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 789 obf: e.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 789 obf: e.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 789 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 789 obf: e.eam._qcp
    referenceCount!: number;
    // 789 obf: e.eam._hqj
    entityType!: number;
    // 789 obf: e.eam._llj
    destroyed!: boolean;

    // 789 obf: e.dbw.<init>
    constructor(arg0: {
        // 789 obf: e._bmz
        tileResolution?: number;
        // 789 obf: e._bna
        tileUnit?: number;
        // 789 obf: e._bzv
        tiles?: unknown;
        // 789 obf: e._bng
        buildWorld: unknown;
        // 789 obf: e._bnm
        textureAtlasesInfo: unknown;
        // 789 obf: e._bi
        field_7184?: unknown;
        // 789 obf: e._jqj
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
        this.field_7402 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_7403 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_7404 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_7405 = 0;
        this.arrayBufferId = undefined;
        (this.field_7406 as unknown[] | Record<number, unknown>) = {};
        this.init(arg0);
        (BrowserRuntime.method_5311 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_6976
        );
    }

    // 789 obf: e.dbw._bg
    init(arg0: {
        // 789 obf: e._bmz
        tileResolution?: number;
        // 789 obf: e._bna
        tileUnit?: number;
        // 789 obf: e._bzv
        tiles?: unknown;
        // 789 obf: e._bng
        buildWorld: unknown;
        // 789 obf: e._bnm
        textureAtlasesInfo: unknown;
        // 789 obf: e._bi
        field_7184?: unknown;
        // 789 obf: e._jqj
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
                      overlayShape: {
                          getTriangles: (
                              arg0: { overlayShape: unknown; field_7296: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          getDominantSource: (arg0: { overlayShape: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_7296: number;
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
            this.method_5664();
        } else if (arg0.field_7184 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7184 = arg0.field_7184 as {
                getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                isDepthTextureSupported: () => unknown;
                method_5677: () => unknown;
                setBlendState: (arg0: boolean) => void;
                polygonMode: unknown;
                incrementActiveBatchesCount: () => void;
                incrementTrianglesCount: (arg0: number) => void;
                method_5377: () => void;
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
            this.uploadState();
        } else {
            throw new Error('1576 ');
        }
    }

    // 789 obf: e.dbw._cak
    getVboMemoryUsage(): number {
        if (this.field_7404) {
            return this.field_7405;
        } else {
            return 0;
        }
    }

    // 789 obf: e.dbw._kb
    destroy(): void {
        if (this.field_7184 !== undefined) {
            const var1 = this.field_7184.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7406) {
                    var1.deleteVertexArrayOES(this.field_7406[var2]);
                }
                (this.field_7406 as unknown[] | Record<number, unknown>) = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        if (this.field_7404) {
            this.field_7184.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 789 obf: e.dbw._cal
    method_5664(): void {
        field_8032 = 0;
        field_8033 = 0;
        const var1 = this.buildWorld !== undefined ? field_8050 : field_8049;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_7407 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_7402] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 789 obf: e._caw
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_7402;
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
            field_8045[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_8045[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_8045[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            field_8045 = vec3.normalize(field_8045);
            this.method_5665(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 789 obf: e._caw
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.addTile(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_8033 * var1);
        if (this.faceCount > 0 && this.field_7184 !== undefined) {
            this.uploadState();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_7407 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 789 obf: e.dbw._cbd
    expandSource(arg0?: {
        // 789 obf: e._hcg
        textureID?: number;
        // 789 obf: e._cbf
        textureSlot: number;
        // 789 obf: e._bov
        textureSize: number;
        // 789 obf: e._cbh
        textured: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.textureID !== undefined) {
            arg0.textureSlot = this.getMaterialTextureSlotID(arg0.textureID);
            arg0.textureSize = this.getTextureSize(arg0.textureID);
            arg0.textured = this.method_5666(arg0.textureID);
        }
    }

    // 789 obf: e.dbw._cbi
    method_5665(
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
                field_8044[1] = 0;
                field_8044[0] = -var6;
                field_8044[2] = -var7;
                quat4.multiplyVec3(var2.rotation, field_8044);
                const var8 = {
                    x: field_8044[0] + var2.patchOrigin[0],
                    y: field_8044[2] + var2.patchOrigin[2]
                };
                field_8044[0] = -var6;
                field_8044[2] = var5 * var2.gridSize - var7;
                quat4.multiplyVec3(var2.rotation, field_8044);
                const var9 = {
                    x: field_8044[0] + var2.patchOrigin[0],
                    y: field_8044[2] + var2.patchOrigin[2]
                };
                field_8044[0] = var4 * var2.gridSize - var6;
                field_8044[2] = var5 * var2.gridSize - var7;
                quat4.multiplyVec3(var2.rotation, field_8044);
                const var10 = {
                    x: field_8044[0] + var2.patchOrigin[0],
                    y: field_8044[2] + var2.patchOrigin[2]
                };
                field_8044[0] = var4 * var2.gridSize - var6;
                field_8044[2] = -var7;
                quat4.multiplyVec3(var2.rotation, field_8044);
                const var11 = {
                    x: field_8044[0] + var2.patchOrigin[0],
                    y: field_8044[2] + var2.patchOrigin[2]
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

    // 789 obf: e.dbw._cbq
    addTile(arg0: number, arg1: number): undefined;
    addTile(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.overlayShape.getTriangles(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_7296 === TerrainConstants.field_7294;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.expandSource(
                        (
                            var2[var4] as Array<
                                | {
                                      // 789 obf: e._hcg
                                      textureID?: number;
                                      // 789 obf: e._cbf
                                      textureSlot: number;
                                      // 789 obf: e._bov
                                      textureSize: number;
                                      // 789 obf: e._cbh
                                      textured: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_7292: boolean }).field_7292;
                this.addTriangle(
                    var2[var4] as {
                        textureSlot: number;
                        textureSize: number;
                        textured: number;
                        x: number;
                        textureScale: number;
                        z: number;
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

    // 789 obf: e.dbw._cbs
    getMaterialTextureSlotID(arg0: number): number {
        let var1: TextureAtlas | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.getMaterial(arg0);
            if (var2 !== undefined && var2.isHdr() && TextureManager.isTextureFloatSupported()) {
                var1 = this.textureAtlasesInfo.getSecondaryTextureAtlas() as TextureAtlas | undefined;
            } else {
                var1 = this.textureAtlasesInfo.getPrimaryTextureAtlas() as TextureAtlas | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.getTextureSlotID(arg0);
        }
    }

    // 789 obf: e.dbw._cbt
    getTextureSize(arg0: number): number {
        let var1:
            | {
                  // 789 obf: e._cbt
                  getTextureSize: (arg0: number) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.getMaterial(arg0);
            if (var2 !== undefined && var2.isHdr() && TextureManager.isTextureFloatSupported()) {
                var1 = this.textureAtlasesInfo.getSecondaryTextureAtlas() as
                    | {
                          // 789 obf: e._cbt
                          getTextureSize: (arg0: number) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.getPrimaryTextureAtlas() as
                    | {
                          // 789 obf: e._cbt
                          getTextureSize: (arg0: number) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.getTextureSize(arg0);
        }
    }

    // 789 obf: e.dbw._cbv
    method_5666(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.getMaterial(arg0);
            if (var1 !== undefined && var1.isHdr() && TextureManager.isTextureFloatSupported()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 789 obf: e.dbw._cbw
    getSharedVertex(
        arg0: {
            // 789 obf: e.x
            x: number;
            // 789 obf: e.y
            y: number;
            // 789 obf: e._bzq
            z: number;
            // 789 obf: e._bzo
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: e._cnp
            blended: unknown;
        }
    ): { x: number; y: number; z: number; tileNormal: Float32Array };
    getSharedVertex(
        this: TerrainPatch,
        arg0: {
            // 789 obf: e.x
            x: number;
            // 789 obf: e.y
            y: number;
            // 789 obf: e._bzq
            z: number;
            // 789 obf: e._bzo
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: e._cnp
            blended: unknown;
        }
    ): { x: number; y: number; z: number; tileNormal: Float32Array } {
        if (!arg5.blended) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.z = arg2 * this.tileUnit!;
            arg0.tileNormal = this.getVertexNormal(arg0.tileNormal, arg1, arg2);
            (
                TerrainConstants.copyVertexSource as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) &
                    typeof TerrainConstants.copyVertexSource
            )(arg5, arg0);
            return arg0;
        }
        let var1 = true;
        let var2 = arg5;
        const var3 = this.tiles![arg1][arg2];
        if (var3 !== undefined) {
            (var2 as
                | {
                      // 789 obf: e._cnp
                      blended: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.getDominantSource as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.getDominantSource
            )(var1, var2, var3.overlayShape.getDominantSource(var3, TerrainConstants.CORNER_4, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 789 obf: e._cnp
                      blended: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.getDominantSource as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.getDominantSource
            )(var1, var2, var4.overlayShape.getDominantSource(var4, TerrainConstants.CORNER_6, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 789 obf: e._cnp
                      blended: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.getDominantSource as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.getDominantSource
            )(var1, var2, var5.overlayShape.getDominantSource(var5, TerrainConstants.CORNER_5, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 789 obf: e._cnp
                      blended: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.getDominantSource as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.getDominantSource
            )(var1, var2, var6.overlayShape.getDominantSource(var6, TerrainConstants.CORNER_7, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.z = arg2 * this.tileUnit!;
        arg0.tileNormal = this.getVertexNormal(arg0.tileNormal, arg1, arg2);
        (
            TerrainConstants.copyVertexSource as ((arg0_2: typeof var2, arg1: typeof arg0) => void) &
                typeof TerrainConstants.copyVertexSource
        )(var2, arg0);
        return arg0;
    }

    // 789 obf: e.dbw._cbx
    interpolateCentreVertex(
        arg0: {
            // 789 obf: e.height
            height: number;
            // 789 obf: e._cbz
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 789 obf: e.x
            x: number;
            // 789 obf: e.y
            y: number;
            // 789 obf: e._bzq
            z: number;
            // 789 obf: e._bzo
            tileNormal: Float32Array;
            // 789 obf: e._cbz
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
        arg5.z = var2;
        arg5.tileNormal = this.getCentreVertexNormal(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.copyVertexSource as ((
                arg0: {
                    materialRgba: unknown;
                    field_7291: unknown;
                    textureID: unknown;
                    textureScale: unknown;
                    underwaterColour: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.copyVertexSource
        )(
            arg6 as {
                materialRgba: unknown;
                field_7291: unknown;
                textureID: unknown;
                textureScale: unknown;
                underwaterColour: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 789 obf: e.dbw._cca
    method_5667(arg0: { x: number; z: number }[]): number {
        field_8046.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_8046.y = (arg0[0].z + arg0[1].z + arg0[2].z) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.isPointInTriangle as ((arg0: typeof field_8046, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_8046, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.isPointInTriangle as ((arg0: typeof field_8046, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_8046, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_8046.x) * (var4.patchOrigin.x - field_8046.x) +
                (var4.patchOrigin.y - field_8046.y) * (var4.patchOrigin.y - field_8046.y);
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

    // 789 obf: e.dbw._ccc
    addTriangle(
        arg0: {
            textureSlot: number;
            textureSize: number;
            textured: number;
            x: number;
            textureScale: number;
            z: number;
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
            const var2 = arg2 ? this.method_5667(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_8033++) {
                this.method_5668(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].textureSlot, arg0[1].textureSlot, arg0[2].textureSlot];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].textured, arg0[1].textured, arg0[2].textured];
            for (let var7 = 0; var7 < 3; var7++, field_8033++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].z / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].z / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].z / this.tileUnit! / arg0[2].textureScale]
                ];
                this.addVertex(arg0[var7], var4, var5, field_8048[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 789 obf: e.dbw._cce
    method_5668(
        arg0: {
            // 789 obf: e.x
            x: number;
            // 789 obf: e.y
            y: number;
            // 789 obf: e._bzq
            z: number;
            // 789 obf: e._bzo
            tileNormal: number[];
            // 789 obf: e._bpl
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_8032 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_8032 += 4;
        this.arrayBufferDataFloat![field_8032 / 4] = Math.floor(arg2 ?? arg0.y);
        field_8032 += 4;
        this.arrayBufferDataFloat![field_8032 / 4] = Math.floor(arg0.z - this.tileUnit!);
        field_8032 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = vec3.dot(field_8045, arg0.tileNormal);
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_8032++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_8032++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_8032++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_8032++] = var3 & 255;
    }

    // 789 obf: e.dbw._ccf
    addVertex(
        arg0: {
            // 789 obf: e.x
            x: number;
            // 789 obf: e.y
            y: number;
            // 789 obf: e._bzq
            z: number;
            // 789 obf: e._bzo
            tileNormal: ArrayLike<number>;
            // 789 obf: e._bpl
            materialRgba: number;
            // 789 obf: e._cnb
            underwaterColour: number;
            // 789 obf: e._cbz
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_8032 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_8032 += 4;
        this.arrayBufferDataFloat![field_8032 / 4] = Math.floor(arg0.y);
        field_8032 += 4;
        this.arrayBufferDataFloat![field_8032 / 4] = Math.floor(arg0.z - this.tileUnit!);
        field_8032 += 4;
        this.arrayBufferDataShort![field_8032 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_8032 += 2;
        this.arrayBufferDataShort![field_8032 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_8032 += 2;
        this.arrayBufferDataShort![field_8032 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_8032 += 2;
        field_8032 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_8032 / 4] = var2;
            field_8032 += 4;
            this.arrayBufferDataFloat![field_8032 / 4] = var3;
            field_8032 += 4;
            this.arrayBufferDataFloat![field_8032 / 4] = var4;
            field_8032 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_8032 / 4] = var7;
            field_8032 += 4;
        }
        this.arrayBufferDataByte![field_8032++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_8032++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_8032++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_8032++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_8032++] = arg3[var8];
        }
        field_8032 += 1;
        this.arrayBufferDataByte![field_8032++] = (arg0.underwaterColour >> 24) & 255;
        this.arrayBufferDataByte![field_8032++] = (arg0.underwaterColour >> 16) & 255;
        this.arrayBufferDataByte![field_8032++] = (arg0.underwaterColour >> 8) & 255;
        this.arrayBufferDataByte![field_8032++] = arg0.underwaterHeight * 255;
    }

    // 789 obf: e.dbw._ccg
    getVertexNormal(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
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
        vec3.normalize(arg0);
        return arg0;
    }

    // 789 obf: e.dbw._cci
    getCentreVertexNormal(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        const var1 = this.getVertexNormal(arg0, arg1, arg2);
        vec3.scale(var1, (1 - arg3) * (1 - arg4));
        let var2: Float32Array = this.getVertexNormal(field_8044, arg1 + 1, arg2);
        vec3.scale(var2, (1 + arg3) * (1 - arg4));
        vec3.add(var1, var2);
        var2 = this.getVertexNormal(field_8044, arg1 + 1, arg2 + 1);
        vec3.scale(var2, (1 + arg3) * (1 + arg4));
        vec3.add(var1, var2);
        var2 = this.getVertexNormal(field_8044, arg1, arg2 + 1);
        vec3.scale(var2, (1 - arg3) * (1 + arg4));
        vec3.add(var1, var2);
        vec3.scale(var1, 1 / 4);
        return var1;
    }

    // 789 obf: e.dbw._ccj
    uploadState(): void {
        this.field_7405 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_7184.gl.createBuffer();
        this.field_7184.gl.bindBuffer(this.field_7184.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7184.gl.bufferData(this.field_7184.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_7184.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_7407 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_7404 = true;
    }

    // 789 obf: e.dbw._rv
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

    // 789 obf: e.dbw._cdh
    method_5669(): void {
        field_8038 = ShaderType.TERRAIN;
        field_8039.enable(EffectType.field_6998);
        if (this.field_7184.isDepthTextureSupported()) {
            field_8039.enable(EffectType.field_6999);
        }
    }

    // 789 obf: e.dbw._cdi
    method_5670(
        arg0: {
            // 789 obf: e.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_5673(arg0, arg1, arg2, arg3);
        field_8039.enable(EffectType.field_6989);
    }

    // 789 obf: e.dbw._cdj
    method_5671(): void {
        field_8038 = ShaderType.TERRAIN;
        field_8039.enable(EffectType.field_6998);
        if (this.field_7184.isDepthTextureSupported()) {
            field_8039.enable(EffectType.field_6999);
        }
    }

    // 789 obf: e.dbw._cdl
    method_5672(): void {
        field_8038 = ShaderType.TERRAIN;
        field_8039.enable(EffectType.field_6998);
        field_8039.enable(EffectType.field_7003);
        if (this.field_7184.isDepthTextureSupported()) {
            field_8039.enable(EffectType.field_6999);
        }
    }

    // 789 obf: e.dbw._cdn
    method_5673(
        arg0: {
            // 789 obf: e.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_8038 = arg0;
        const var1 = EffectManager.getEffectState();
        if (arg1) {
            field_8039.enable(EffectType.field_6997);
        } else {
            field_8039.enable(EffectType.field_6997);
            field_8039.enable(EffectType.field_6987);
            if (this.textureAtlasesInfo !== undefined) {
                field_8039.enable(EffectType.TEXTURE_ATLAS);
                if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                    field_8039.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
                }
            }
            if (arg2) {
                field_8039.enable(EffectType.DISTANCE_FOG);
            }
            if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                field_8039.enable(EffectType.SHADOW_MAP);
                if (this.field_7184.isDepthTextureSupported()) {
                    field_8039.enable(EffectType.field_6999);
                }
                const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_5465(field_8039, (var2 as { method_5499: () => number }).method_5499());
            }
            if (ReflectionManager.method_5574()) {
                field_8039.enable(EffectType.field_6995);
            }
            if (ReflectionManager.method_5575()) {
                field_8039.enable(EffectType.field_6996);
            }
            if (arg3 && (var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_6991)) {
                field_8039.enable(EffectType.field_6991);
            }
            const var3 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
            if ((var3 as { method_5513: () => number }).method_5513() > 0) {
                field_8039.enable(EffectType.POINT_LIGHTING);
            }
            if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
                field_8039.enable(EffectType.LIGHT_SCATTERING);
            }
        }
    }

    // 789 obf: e.dbw._cdp
    gatherDrawCommands(
        arg0: {
            // 789 obf: e._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 789 obf: e._gyr
            drawRenderPassType: number;
            // 789 obf: e._cdr
            drawEyeDepth: unknown;

            // 789 obf: e._gyy
            append2: (
                arg0: number,
                arg1: {
                    drawEyeDepth: unknown;
                    terrainPatch: TerrainPatch;
                    priority: number;
                    pointLightEffect: unknown;
                    field_7393: unknown;
                    field_7190: unknown;
                    field_7394: unknown;
                    field_7395: unknown;
                    field_7396: unknown;
                    field_7397: unknown;
                    field_7398: unknown;
                    field_7399: boolean;
                    field_7400: unknown;
                    field_7401: boolean;
                }
            ) => void;
        },
        arg1: unknown,
        arg2: {
            // 789 obf: e._npc
            viewMatrix: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 789 obf: e.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_6989);
        const var5 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.SUNLIGHT_SHADOWS);
        const var6 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.field_6989);
        const var7 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.field_7177);
        const var8 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.field_7003);
        let var9 = false;
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7200)) {
            const var10 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.field_7200);
            if ((var10 as { method_5464: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_5464(arg3, this.tileUnit! * this.tileResolution!, arg2.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_5574());

        field_8038 = undefined;
        field_8039.reset();
        if (var5) {
            this.method_5669();
        } else if (var6) {
            this.method_5670(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_5671();
        } else if (var8) {
            this.method_5672();
        } else {
            this.method_5673(arg8, var1, var9, arg6);
            if (this.field_7184.method_5677()) {
                field_8039.enable(EffectType.field_6989);
            }
        }

        let var12: unknown = ShaderManager.getShader(field_8038!.id, field_8039);
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_5674(arg0, arg0.drawRenderPassType, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7003 && arg0.isDrawGathering(RenderPassType.field_7003)) {
            field_8039.reset();
            this.method_5672();
            var12 = ShaderManager.getShader(field_8038!.id, field_8039);
            this.method_5674(arg0, RenderPassType.field_7003, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7177 && arg0.isDrawGathering(RenderPassType.field_7177)) {
            field_8039.reset();
            this.method_5671();
            var12 = ShaderManager.getShader(field_8038!.id, field_8039);
            this.method_5674(arg0, RenderPassType.field_7177, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_6989 && arg0.isDrawGathering(RenderPassType.field_6989)) {
            field_8039.reset();
            this.method_5670(arg8, var1, var9, arg6);
            var12 = ShaderManager.getShader(field_8038!.id, field_8039);
            this.method_5674(arg0, RenderPassType.field_6989, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 789 obf: e.dbw._cdq
    method_5674(
        arg0: {
            // 789 obf: e._cdr
            drawEyeDepth: unknown;

            // 789 obf: e._gyy
            append2: (
                arg0: number,
                arg1: {
                    drawEyeDepth: unknown;
                    terrainPatch: TerrainPatch;
                    priority: number;
                    pointLightEffect: unknown;
                    field_7393: unknown;
                    field_7190: unknown;
                    field_7394: unknown;
                    field_7395: unknown;
                    field_7396: unknown;
                    field_7397: unknown;
                    field_7398: unknown;
                    field_7399: boolean;
                    field_7400: unknown;
                    field_7401: boolean;
                }
            ) => void;
        },
        arg1: number,
        arg2: unknown,
        arg3: {
            // 789 obf: e._npc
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
    method_5674(
        this: TerrainPatch,
        arg0: {
            // 789 obf: e._cdr
            drawEyeDepth: unknown;

            // 789 obf: e._gyy
            append2: (
                arg0: number,
                arg1: {
                    drawEyeDepth: unknown;
                    terrainPatch: TerrainPatch;
                    priority: number;
                    pointLightEffect: unknown;
                    field_7393: unknown;
                    field_7190: unknown;
                    field_7394: unknown;
                    field_7395: unknown;
                    field_7396: unknown;
                    field_7397: unknown;
                    field_7398: unknown;
                    field_7399: boolean;
                    field_7400: unknown;
                    field_7401: boolean;
                }
            ) => void;
        },
        arg1: number,
        arg2: unknown,
        arg3: {
            // 789 obf: e._npc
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.TERRAIN, method_6188);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_7312;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7393: unknown }).field_7393 = arg2;
        (
            var1 as {
                field_7190: {
                    // 789 obf: e._npc
                    viewMatrix: unknown;
                };
            }
        ).field_7190 = arg3;
        (var1 as { field_7394: unknown }).field_7394 = arg4;
        (var1 as { field_7395: unknown }).field_7395 = arg5;
        (var1 as { field_7396: unknown }).field_7396 = arg6;
        (var1 as { field_7397: unknown }).field_7397 = arg7;
        (var1 as { field_7398: unknown }).field_7398 = arg8;
        (var1 as { field_7399: boolean }).field_7399 = arg9;
        (var1 as { field_7400: unknown }).field_7400 = arg10;
        (var1 as { field_7401: boolean }).field_7401 = arg11;
        arg0.append2(
            arg1,
            var1 as {
                drawEyeDepth: unknown;
                terrainPatch: TerrainPatch;
                priority: number;
                pointLightEffect: unknown;
                field_7393: unknown;
                field_7190: unknown;
                field_7394: unknown;
                field_7395: unknown;
                field_7396: unknown;
                field_7397: unknown;
                field_7398: unknown;
                field_7399: boolean;
                field_7400: unknown;
                field_7401: boolean;
            }
        );
    }

    // 789 obf: e.dbw._cdt
    method_5675(
        arg0: {
            // 789 obf: e._npc
            viewMatrix: unknown;

            // 789 obf: e._pes
            method_5663: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 789 obf: e.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_6989);
        const var5 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.SUNLIGHT_SHADOWS);
        const var6 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.field_6989);
        const var7 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.field_7177);
        const var8 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.field_7003);
        let var9 = false;
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7200)) {
            const var10 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.field_7200);
            if ((var10 as { method_5464: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_5464(arg1, this.tileUnit! * this.tileResolution!, arg0.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_5574());
        field_8038 = undefined;
        field_8039.reset();
        if (var5) {
            this.method_5669();
        } else if (var6) {
            this.method_5670(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_5671();
        } else if (var8) {
            this.method_5672();
        } else {
            this.method_5673(arg6, var1, var9, arg4);
            if (this.field_7184.method_5677()) {
                field_8039.enable(EffectType.field_6989);
            }
        }

        const var12 = ShaderManager.getShader(field_8038!.id, field_8039);
        (
            this.method_5676 as ((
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
                typeof this.method_5676
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 789 obf: e.dbw._cdu
    method_5676(
        arg0: {
            // 789 obf: e._pes
            method_5663: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => unknown;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: boolean,
        arg7: {
            // 789 obf: e._njk
            getEffectList: () => { isEnabled: (arg0: number) => unknown };

            // 789 obf: e._nkh
            getAttributeLocation: (arg0: number) => number;

            // 789 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg8: boolean
    ): undefined {
        const var1 = this.field_7184.gl;
        const var2 = EffectManager.getEffectState();
        this.field_7184.setBlendState(arg8);
        const var3 = arg7.getEffectList();
        let var4 = this.field_7184.getOESVaoExt();
        let var5 = this.field_7406[var3 as typeof var3 & number];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        (ShaderManager.bindShader as ((arg0: typeof arg7, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg7,
            var4 === undefined || var5 === undefined
        );
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_7406[var3 as typeof var3 & number] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (!var3.isEnabled(EffectType.field_6989) && var3.isEnabled(EffectType.field_6997)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7103.id));
                }
                if (var3.isEnabled(EffectType.field_6989) || var3.isEnabled(EffectType.field_6986) || var3.isEnabled(EffectType.field_6987)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7102.id));
                }
                if (!var3.isEnabled(EffectType.field_6989) && var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7109.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7111.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7106.id));
                }
                if (!var3.isEnabled(EffectType.field_6989) && var3.isEnabled(EffectType.field_6990)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7115.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_7184.gl.vertexAttribPointer(
                    arg7.getAttributeLocation(ShaderElement.aVertexPosition.id),
                    3,
                    var1.FLOAT,
                    false,
                    field_8050,
                    0
                );
                if (!var3.isEnabled(EffectType.field_6989)) {
                    this.field_7184.gl.vertexAttribPointer(
                        arg7.getAttributeLocation(ShaderElement.field_7103.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_8050,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_8049, 0);
                if (var3.isEnabled(EffectType.field_6989) || var3.isEnabled(EffectType.field_6986) || var3.isEnabled(EffectType.field_6987)) {
                    var1.vertexAttribPointer(arg7.getAttributeLocation(ShaderElement.field_7102.id), 3, var1.SHORT, true, field_8049, 12);
                }
                if (!var3.isEnabled(EffectType.field_6989)) {
                    if (var3.isEnabled(EffectType.field_6997)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7103.id),
                            4,
                            var1.UNSIGNED_BYTE,
                            true,
                            field_8049,
                            68
                        );
                    }
                    if (var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_8049,
                            20
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7109.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_8049,
                            36
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7111.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_8049,
                            52
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7106.id),
                            3,
                            var1.UNSIGNED_BYTE,
                            false,
                            field_8049,
                            72
                        );
                    }
                    if (var3.isEnabled(EffectType.field_6990)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7115.id),
                            4,
                            var1.UNSIGNED_BYTE,
                            false,
                            field_8049,
                            76
                        );
                    }
                }
            }
        }
        arg0.method_5663(
            arg7 as {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => unknown;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.setUniform(ShaderElement.uModelMatrix, arg1);
        if (!var3.isEnabled(EffectType.field_6989) && var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_7003) && !var3.isEnabled(EffectType.field_6998) && (!var3.isEnabled(EffectType.field_6989) || var3.isEnabled(EffectType.field_6986) || var3.isEnabled(EffectType.field_6987))) {
            arg7.setUniform(ShaderElement.field_7015, arg2);
            if (!var3.isEnabled(EffectType.field_6989)) {
                (
                    var2 as typeof var2 & {
                        method_5486: (arg0: {
                            // 789 obf: e._njk
                            getEffectList: () => { isEnabled: (arg0: number) => unknown };

                            // 789 obf: e._nkh
                            getAttributeLocation: (arg0: number) => number;

                            // 789 obf: e._nky
                            setUniform: (arg0: unknown, arg1: unknown) => void;
                        }) => void;
                    }
                ).method_5486(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_6989)) {
            if (var3.isEnabled(EffectType.field_6997)) {
                if (arg3 !== undefined) {
                    arg7.setUniform(ShaderElement.field_7072, arg3);
                } else {
                    arg7.setUniform(ShaderElement.field_7072, field_8031);
                }
            }
            if (var3.isEnabled(EffectType.SHADOW_MAP)) {
                const var6 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg7.setUniform(
                    ShaderElement.uSunlightViewMatrix,
                    (var6 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix()
                );
                (
                    var6 as {
                        method_5507: (arg0: {
                            // 789 obf: e._njk
                            getEffectList: () => { isEnabled: (arg0: number) => unknown };

                            // 789 obf: e._nkh
                            getAttributeLocation: (arg0: number) => number;

                            // 789 obf: e._nky
                            setUniform: (arg0: unknown, arg1: unknown) => void;
                        }) => void;
                    }
                ).method_5507(arg7);
            }
            if (var3.isEnabled(EffectType.LIGHT_SCATTERING)) {
                (
                    var2 as typeof var2 & {
                        method_5543: (
                            arg0: number,
                            arg1: {
                                // 789 obf: e._njk
                                getEffectList: () => { isEnabled: (arg0: number) => unknown };

                                // 789 obf: e._nkh
                                getAttributeLocation: (arg0: number) => number;

                                // 789 obf: e._nky
                                setUniform: (arg0: unknown, arg1: unknown) => void;
                            }
                        ) => void;
                    }
                ).method_5543(EffectId.LIGHT_SCATTERING, arg7);
            }
            if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
                (
                    var2 as typeof var2 & {
                        method_5543: (
                            arg0: number,
                            arg1: {
                                // 789 obf: e._njk
                                getEffectList: () => { isEnabled: (arg0: number) => unknown };

                                // 789 obf: e._nkh
                                getAttributeLocation: (arg0: number) => number;

                                // 789 obf: e._nky
                                setUniform: (arg0: unknown, arg1: unknown) => void;
                            }
                        ) => void;
                    }
                ).method_5543(EffectId.field_7200, arg7);
            }
            if (var3.isEnabled(EffectType.POINT_LIGHTING)) {
                (
                    var2 as typeof var2 & {
                        method_5543: (
                            arg0: number,
                            arg1: {
                                // 789 obf: e._njk
                                getEffectList: () => { isEnabled: (arg0: number) => unknown };

                                // 789 obf: e._nkh
                                getAttributeLocation: (arg0: number) => number;

                                // 789 obf: e._nky
                                setUniform: (arg0: unknown, arg1: unknown) => void;
                            }
                        ) => void;
                    }
                ).method_5543(EffectId.POINTLIGHT, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_6991)) {
            (
                var2 as typeof var2 & {
                    method_5543: (
                        arg0: number,
                        arg1: {
                            // 789 obf: e._njk
                            getEffectList: () => { isEnabled: (arg0: number) => unknown };

                            // 789 obf: e._nkh
                            getAttributeLocation: (arg0: number) => number;

                            // 789 obf: e._nky
                            setUniform: (arg0: unknown, arg1: unknown) => void;
                        }
                    ) => void;
                }
            ).method_5543(EffectId.field_6991, arg7);
        }
        if (var3.isEnabled(EffectType.field_6995)) {
            arg7.setUniform(ShaderElement.field_7058, ReflectionManager.method_5563());
        }
        if (var3.isEnabled(EffectType.field_6996)) {
            arg7.setUniform(ShaderElement.field_7059, ReflectionManager.method_5563());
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
        var1.drawArrays(this.field_7184.polygonMode as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_7184.incrementActiveBatchesCount();
        this.field_7184.incrementTrianglesCount(this.faceCount);
        this.field_7184.method_5377();
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6946', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 789 obf: e.dbw.s
class TerrainPatchSInstanceImpl {
    // 789 obf: e.dbw.s._ccl
    shaderTypeID: number;
    // 789 obf: e.dbw.s._bqj
    terrainPatch:
        | {
              method_5676: (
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
    // 789 obf: e.dbw.s._cco
    pointLightEffect: { method_5514: (arg0: undefined) => void } | undefined;
    // 789 obf: e.dbw.s._ccp
    field_7393: undefined;
    // 789 obf: e.dbw.s._ccr
    field_7190: undefined;
    // 789 obf: e.dbw.s._cct
    field_7394: undefined;
    // 789 obf: e.dbw.s._ccu
    field_7395: undefined;
    // 789 obf: e.dbw.s._ccw
    field_7396: undefined;
    // 789 obf: e.dbw.s._ccx
    field_7397: undefined;
    // 789 obf: e.dbw.s._ccy
    field_7398: undefined;
    // 789 obf: e.dbw.s._cda
    field_7399: undefined;
    // 789 obf: e.dbw.s._cdc
    field_7400: undefined;
    // 789 obf: e.dbw.s._cdd
    field_7401: undefined;
    // 789 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 789 obf: e.dfu._ewx
    field_7181: unknown;
    // 789 obf: e.dfu._fem
    field_7302!: boolean;
    // 789 obf: e.dfu._fen
    field_7303!: number;
    // 789 obf: e.dfu._fep
    field_7304!: boolean;

    // 789 obf: e.dbw.s.<init>
    constructor() {
        (BrowserRuntime.method_5311 as (arg0: TerrainPatchSInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.TERRAIN.id;
        this.terrainPatch = undefined;
        this.pointLightEffect = undefined;
        this.field_7393 = undefined;
        this.field_7190 = undefined;
        this.field_7394 = undefined;
        this.field_7395 = undefined;
        this.field_7396 = undefined;
        this.field_7397 = undefined;
        this.field_7398 = undefined;
        this.field_7399 = undefined;
        this.field_7400 = undefined;
        this.field_7401 = undefined;
    }

    // 789 obf: e.dbw.s._cdf
    execute(): void {
        this.pointLightEffect!.method_5514(this.field_7393);
        this.terrainPatch!.method_5676(
            this.field_7190,
            this.field_7394,
            this.field_7395,
            this.field_7396,
            this.field_7397,
            this.field_7398,
            this.field_7399,
            this.field_7400,
            this.field_7401
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6946', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: e.dbw.e
const method_6188 = () => {
    return new TerrainPatchSInstanceImpl();
};

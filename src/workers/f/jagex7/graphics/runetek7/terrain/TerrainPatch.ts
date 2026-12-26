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

// 855 obf: f.dbw.s
type TerrainPatchSInstance = TerrainPatchSInstanceImpl;

// 855 obf: f.dbw.o
const field_8230 = new Float32Array(4);
// 855 obf: f.dbw.c
let field_8231 = 0;
// 855 obf: f.dbw.b
let field_8232 = 0;
// 855 obf: f.dbw.t
const field_8233 = undefined;
// 855 obf: f.dbw.n
const field_8234 = undefined;
// 855 obf: f.dbw.r
const field_8235 = undefined;
// 855 obf: f.dbw.p
const field_8236 = undefined;
// 855 obf: f.dbw.a
let field_8237:
    | {
          // 855 obf: f.id
          id: number;
      }
    | undefined;
// 855 obf: f.dbw.y
const field_8238 = new EffectList();
// 855 obf: f.dbw.m
const field_8239 = {
    // 855 obf: f.dbw._bzo
    tileNormal: new Float32Array(3)
};
// 855 obf: f.dbw.l
const field_8240 = {
    // 855 obf: f.dbw._bzo
    tileNormal: new Float32Array(3)
};
// 855 obf: f.dbw.j
const field_8241 = {
    // 855 obf: f.dbw._bzo
    tileNormal: new Float32Array(3)
};
// 855 obf: f.dbw.d
const field_8242 = new Array<{ tileNormal: Float32Array }>(3);
field_8242[0] = field_8239;
field_8242[1] = field_8240;
field_8242[2] = field_8241;
// 855 obf: f.dbw.g
const field_8243 = new Float32Array(3);
// 855 obf: f.dbw.x
let field_8244 = new Float32Array(3);
// 855 obf: f.dbw.k
const field_8245 = {
    // 855 obf: f.dbw.x
    x: 0,
    // 855 obf: f.dbw.y
    y: 0,
    // 855 obf: f.dbw._bzq
    z: 0
};
// 855 obf: f.dbw.h
const field_8246 = {};
// 855 obf: f.dbw.v
const field_8247 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 855 obf: f.dbw.i
let field_8248 = 0;
field_8248 += 12;
field_8248 += 6;
field_8248 += 2;
field_8248 += 48;
field_8248 += 4;
field_8248 += 3;
field_8248 += 1;
field_8248 += 4;
// 855 obf: f.dbw.u
let field_8249 = 0;
field_8249 += 12;
field_8249 += 4;
// 855 obf: f.dbw
export class TerrainPatch {
    // 855 obf: f.dbw._bzr
    field_7598: number;
    // 855 obf: f.dbw._bi
    field_7374!: {
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        isDepthTextureSupported: () => unknown;
        method_5825: () => unknown;
        setBlendState: (arg0: boolean) => void;
        polygonMode: unknown;
        incrementActiveBatchesCount: () => void;
        incrementTrianglesCount: (arg0: number) => void;
        method_5525: () => void;
    };
    // 855 obf: f.dbw._bnc
    tileResolution: number | undefined;
    // 855 obf: f.dbw._bne
    tileUnit: number | undefined;
    // 855 obf: f.dbw._bzv
    tiles:
        | {
              height: number;
              overlayShape: {
                  getTriangles: (
                      arg0: { overlayShape: unknown; field_7486: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  getDominantSource: (arg0: { overlayShape: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_7486: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 855 obf: f.dbw._bni
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 855 obf: f.dbw._bzy
    field_7599: undefined;
    // 855 obf: f.dbw._bnm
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
    // 855 obf: f.dbw._bnn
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
    // 855 obf: f.dbw._bzz
    field_7600: boolean;
    // 855 obf: f.dbw._cab
    faceCount: number;
    // 855 obf: f.dbw._bns
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 855 obf: f.dbw._bnu
    arrayBufferData: ArrayBuffer | undefined;
    // 855 obf: f.dbw._bnv
    field_7601: number;
    // 855 obf: f.dbw._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 855 obf: f.dbw._cai
    field_7602!: unknown[];
    // 855 obf: f.dbw._cam
    arrayBufferDataFloat: Float32Array | undefined;
    // 855 obf: f.dbw._can
    field_7603: Uint16Array | undefined;
    // 855 obf: f.dbw._cap
    arrayBufferDataShort: Int16Array | undefined;
    // 855 obf: f.dbw._car
    arrayBufferDataByte: Uint8Array | undefined;
    // 855 obf: f.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 855 obf: f.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 855 obf: f.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 855 obf: f.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 855 obf: f.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 855 obf: f.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 855 obf: f.eam._qco
    trackerResourceID: number | undefined;
    // 855 obf: f.eam._qcp
    referenceCount!: number;
    // 855 obf: f.eam._hqj
    entityType!: number;
    // 855 obf: f.eam._llj
    destroyed!: boolean;

    // 855 obf: f.dbw.<init>
    constructor(arg0: {
        // 855 obf: f._bnc
        tileResolution?: number;
        // 855 obf: f._bne
        tileUnit?: number;
        // 855 obf: f._bzv
        tiles?: unknown;
        // 855 obf: f._bnm
        buildWorld: unknown;
        // 855 obf: f._bns
        textureAtlasesInfo: unknown;
        // 855 obf: f._bi
        field_7374?: unknown;
        // 855 obf: f._jys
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
        this.field_7598 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_7599 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_7600 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_7601 = 0;
        this.arrayBufferId = undefined;
        (this.field_7602 as unknown[] | Record<number, unknown>) = {};
        this.init(arg0);
        (BrowserRuntime.method_5459 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_7168
        );
    }

    // 855 obf: f.dbw._bg
    init(arg0: {
        // 855 obf: f._bnc
        tileResolution?: number;
        // 855 obf: f._bne
        tileUnit?: number;
        // 855 obf: f._bzv
        tiles?: unknown;
        // 855 obf: f._bnm
        buildWorld: unknown;
        // 855 obf: f._bns
        textureAtlasesInfo: unknown;
        // 855 obf: f._bi
        field_7374?: unknown;
        // 855 obf: f._jys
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
                              arg0: { overlayShape: unknown; field_7486: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          getDominantSource: (arg0: { overlayShape: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_7486: number;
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
            this.method_5812();
        } else if (arg0.field_7374 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7374 = arg0.field_7374 as {
                getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                isDepthTextureSupported: () => unknown;
                method_5825: () => unknown;
                setBlendState: (arg0: boolean) => void;
                polygonMode: unknown;
                incrementActiveBatchesCount: () => void;
                incrementTrianglesCount: (arg0: number) => void;
                method_5525: () => void;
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

    // 855 obf: f.dbw._cak
    getVboMemoryUsage(): number {
        if (this.field_7600) {
            return this.field_7601;
        } else {
            return 0;
        }
    }

    // 855 obf: f.dbw._kb
    destroy(): void {
        if (this.field_7374 !== undefined) {
            const var1 = this.field_7374.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7602) {
                    var1.deleteVertexArrayOES(this.field_7602[var2]);
                }
                (this.field_7602 as unknown[] | Record<number, unknown>) = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        if (this.field_7600) {
            this.field_7374.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 855 obf: f.dbw._cal
    method_5812(): void {
        field_8231 = 0;
        field_8232 = 0;
        const var1 = this.buildWorld !== undefined ? field_8249 : field_8248;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_7603 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_7598] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 855 obf: f._caw
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_7598;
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
            field_8244[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_8244[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_8244[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            field_8244 = vec3.normalize(field_8244);
            this.method_5813(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 855 obf: f._caw
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.addTile(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_8232 * var1);
        if (this.faceCount > 0 && this.field_7374 !== undefined) {
            this.uploadState();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_7603 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 855 obf: f.dbw._cbd
    expandSource(arg0?: {
        // 855 obf: f._hgs
        textureID?: number;
        // 855 obf: f._cbf
        textureSlot: number;
        // 855 obf: f._boy
        textureSize: number;
        // 855 obf: f._cbh
        textured: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.textureID !== undefined) {
            arg0.textureSlot = this.getMaterialTextureSlotID(arg0.textureID);
            arg0.textureSize = this.getTextureSize(arg0.textureID);
            arg0.textured = this.method_5814(arg0.textureID);
        }
    }

    // 855 obf: f.dbw._cbi
    method_5813(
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
                field_8243[1] = 0;
                field_8243[0] = -var6;
                field_8243[2] = -var7;
                quat4.multiplyVec3(var2.rotation, field_8243);
                const var8 = {
                    x: field_8243[0] + var2.patchOrigin[0],
                    y: field_8243[2] + var2.patchOrigin[2]
                };
                field_8243[0] = -var6;
                field_8243[2] = var5 * var2.gridSize - var7;
                quat4.multiplyVec3(var2.rotation, field_8243);
                const var9 = {
                    x: field_8243[0] + var2.patchOrigin[0],
                    y: field_8243[2] + var2.patchOrigin[2]
                };
                field_8243[0] = var4 * var2.gridSize - var6;
                field_8243[2] = var5 * var2.gridSize - var7;
                quat4.multiplyVec3(var2.rotation, field_8243);
                const var10 = {
                    x: field_8243[0] + var2.patchOrigin[0],
                    y: field_8243[2] + var2.patchOrigin[2]
                };
                field_8243[0] = var4 * var2.gridSize - var6;
                field_8243[2] = -var7;
                quat4.multiplyVec3(var2.rotation, field_8243);
                const var11 = {
                    x: field_8243[0] + var2.patchOrigin[0],
                    y: field_8243[2] + var2.patchOrigin[2]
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

    // 855 obf: f.dbw._cbq
    addTile(arg0: number, arg1: number): undefined;
    addTile(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.overlayShape.getTriangles(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_7486 === TerrainConstants.field_7484;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.expandSource(
                        (
                            var2[var4] as Array<
                                | {
                                      // 855 obf: f._hgs
                                      textureID?: number;
                                      // 855 obf: f._cbf
                                      textureSlot: number;
                                      // 855 obf: f._boy
                                      textureSize: number;
                                      // 855 obf: f._cbh
                                      textured: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_7482: boolean }).field_7482;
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

    // 855 obf: f.dbw._cbs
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

    // 855 obf: f.dbw._cbt
    getTextureSize(arg0: number): number {
        let var1:
            | {
                  // 855 obf: f._cbt
                  getTextureSize: (arg0: number) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.getMaterial(arg0);
            if (var2 !== undefined && var2.isHdr() && TextureManager.isTextureFloatSupported()) {
                var1 = this.textureAtlasesInfo.getSecondaryTextureAtlas() as
                    | {
                          // 855 obf: f._cbt
                          getTextureSize: (arg0: number) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.getPrimaryTextureAtlas() as
                    | {
                          // 855 obf: f._cbt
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

    // 855 obf: f.dbw._cbv
    method_5814(arg0: number): number {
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

    // 855 obf: f.dbw._cbw
    getSharedVertex(
        arg0: {
            // 855 obf: f.x
            x: number;
            // 855 obf: f.y
            y: number;
            // 855 obf: f._bzq
            z: number;
            // 855 obf: f._bzo
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: f._cnp
            blended: unknown;
        }
    ): { x: number; y: number; z: number; tileNormal: Float32Array };
    getSharedVertex(
        this: TerrainPatch,
        arg0: {
            // 855 obf: f.x
            x: number;
            // 855 obf: f.y
            y: number;
            // 855 obf: f._bzq
            z: number;
            // 855 obf: f._bzo
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: f._cnp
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
                      // 855 obf: f._cnp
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
                      // 855 obf: f._cnp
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
                      // 855 obf: f._cnp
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
                      // 855 obf: f._cnp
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

    // 855 obf: f.dbw._cbx
    interpolateCentreVertex(
        arg0: {
            // 855 obf: f.height
            height: number;
            // 855 obf: f._cbz
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 855 obf: f.x
            x: number;
            // 855 obf: f.y
            y: number;
            // 855 obf: f._bzq
            z: number;
            // 855 obf: f._bzo
            tileNormal: Float32Array;
            // 855 obf: f._cbz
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
                    field_7481: unknown;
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
                field_7481: unknown;
                textureID: unknown;
                textureScale: unknown;
                underwaterColour: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 855 obf: f.dbw._cca
    method_5815(arg0: { x: number; z: number }[]): number {
        field_8245.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_8245.y = (arg0[0].z + arg0[1].z + arg0[2].z) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.isPointInTriangle as ((arg0: typeof field_8245, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_8245, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.isPointInTriangle as ((arg0: typeof field_8245, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_8245, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_8245.x) * (var4.patchOrigin.x - field_8245.x) +
                (var4.patchOrigin.y - field_8245.y) * (var4.patchOrigin.y - field_8245.y);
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

    // 855 obf: f.dbw._ccc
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
            const var2 = arg2 ? this.method_5815(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_8232++) {
                this.method_5816(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].textureSlot, arg0[1].textureSlot, arg0[2].textureSlot];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].textured, arg0[1].textured, arg0[2].textured];
            for (let var7 = 0; var7 < 3; var7++, field_8232++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].z / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].z / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].z / this.tileUnit! / arg0[2].textureScale]
                ];
                this.addVertex(arg0[var7], var4, var5, field_8247[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 855 obf: f.dbw._cce
    method_5816(
        arg0: {
            // 855 obf: f.x
            x: number;
            // 855 obf: f.y
            y: number;
            // 855 obf: f._bzq
            z: number;
            // 855 obf: f._bzo
            tileNormal: number[];
            // 855 obf: f._bpn
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_8231 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_8231 += 4;
        this.arrayBufferDataFloat![field_8231 / 4] = Math.floor(arg2 ?? arg0.y);
        field_8231 += 4;
        this.arrayBufferDataFloat![field_8231 / 4] = Math.floor(arg0.z - this.tileUnit!);
        field_8231 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = vec3.dot(field_8244, arg0.tileNormal);
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_8231++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_8231++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_8231++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_8231++] = var3 & 255;
    }

    // 855 obf: f.dbw._ccf
    addVertex(
        arg0: {
            // 855 obf: f.x
            x: number;
            // 855 obf: f.y
            y: number;
            // 855 obf: f._bzq
            z: number;
            // 855 obf: f._bzo
            tileNormal: ArrayLike<number>;
            // 855 obf: f._bpn
            materialRgba: number;
            // 855 obf: f._cnb
            underwaterColour: number;
            // 855 obf: f._cbz
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_8231 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_8231 += 4;
        this.arrayBufferDataFloat![field_8231 / 4] = Math.floor(arg0.y);
        field_8231 += 4;
        this.arrayBufferDataFloat![field_8231 / 4] = Math.floor(arg0.z - this.tileUnit!);
        field_8231 += 4;
        this.arrayBufferDataShort![field_8231 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_8231 += 2;
        this.arrayBufferDataShort![field_8231 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_8231 += 2;
        this.arrayBufferDataShort![field_8231 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_8231 += 2;
        field_8231 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_8231 / 4] = var2;
            field_8231 += 4;
            this.arrayBufferDataFloat![field_8231 / 4] = var3;
            field_8231 += 4;
            this.arrayBufferDataFloat![field_8231 / 4] = var4;
            field_8231 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_8231 / 4] = var7;
            field_8231 += 4;
        }
        this.arrayBufferDataByte![field_8231++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_8231++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_8231++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_8231++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_8231++] = arg3[var8];
        }
        field_8231 += 1;
        this.arrayBufferDataByte![field_8231++] = (arg0.underwaterColour >> 24) & 255;
        this.arrayBufferDataByte![field_8231++] = (arg0.underwaterColour >> 16) & 255;
        this.arrayBufferDataByte![field_8231++] = (arg0.underwaterColour >> 8) & 255;
        this.arrayBufferDataByte![field_8231++] = arg0.underwaterHeight * 255;
    }

    // 855 obf: f.dbw._ccg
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

    // 855 obf: f.dbw._cci
    getCentreVertexNormal(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        const var1 = this.getVertexNormal(arg0, arg1, arg2);
        vec3.scale(var1, (1 - arg3) * (1 - arg4));
        let var2: Float32Array = this.getVertexNormal(field_8243, arg1 + 1, arg2);
        vec3.scale(var2, (1 + arg3) * (1 - arg4));
        vec3.add(var1, var2);
        var2 = this.getVertexNormal(field_8243, arg1 + 1, arg2 + 1);
        vec3.scale(var2, (1 + arg3) * (1 + arg4));
        vec3.add(var1, var2);
        var2 = this.getVertexNormal(field_8243, arg1, arg2 + 1);
        vec3.scale(var2, (1 - arg3) * (1 + arg4));
        vec3.add(var1, var2);
        vec3.scale(var1, 1 / 4);
        return var1;
    }

    // 855 obf: f.dbw._ccj
    uploadState(): void {
        this.field_7601 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_7374.gl.createBuffer();
        this.field_7374.gl.bindBuffer(this.field_7374.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7374.gl.bufferData(this.field_7374.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_7374.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_7603 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_7600 = true;
    }

    // 855 obf: f.dbw._rv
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

    // 855 obf: f.dbw._cdh
    method_5817(): void {
        field_8237 = ShaderType.TERRAIN;
        field_8238.enable(EffectType.field_7190);
        if (this.field_7374.isDepthTextureSupported()) {
            field_8238.enable(EffectType.field_7191);
        }
    }

    // 855 obf: f.dbw._cdi
    method_5818(
        arg0: {
            // 855 obf: f.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_5821(arg0, arg1, arg2, arg3);
        field_8238.enable(EffectType.field_7181);
    }

    // 855 obf: f.dbw._cdj
    method_5819(): void {
        field_8237 = ShaderType.TERRAIN;
        field_8238.enable(EffectType.field_7190);
        if (this.field_7374.isDepthTextureSupported()) {
            field_8238.enable(EffectType.field_7191);
        }
    }

    // 855 obf: f.dbw._cdl
    method_5820(): void {
        field_8237 = ShaderType.TERRAIN;
        field_8238.enable(EffectType.field_7190);
        field_8238.enable(EffectType._internal_od);
        if (this.field_7374.isDepthTextureSupported()) {
            field_8238.enable(EffectType.field_7191);
        }
    }

    // 855 obf: f.dbw._cdn
    method_5821(
        arg0: {
            // 855 obf: f.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_8237 = arg0;
        const var1 = EffectManager.getEffectState();
        if (arg1) {
            field_8238.enable(EffectType.field_7189);
        } else {
            field_8238.enable(EffectType.field_7189);
            field_8238.enable(EffectType.field_7179);
            if (this.textureAtlasesInfo !== undefined) {
                field_8238.enable(EffectType.TEXTURE_ATLAS);
                if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                    field_8238.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
                }
            }
            if (arg2) {
                field_8238.enable(EffectType.DISTANCE_FOG);
            }
            if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                field_8238.enable(EffectType.SHADOW_MAP);
                if (this.field_7374.isDepthTextureSupported()) {
                    field_8238.enable(EffectType.field_7191);
                }
                const var2 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_5613(field_8238, (var2 as { method_5645: () => number }).method_5645());
            }
            if (ReflectionManager.method_5720()) {
                field_8238.enable(EffectType.field_7187);
            }
            if (ReflectionManager.method_5721()) {
                field_8238.enable(EffectType.field_7188);
            }
            if (arg3 && (var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7183)) {
                field_8238.enable(EffectType.field_7183);
            }
            const var3 = (var1 as typeof var1 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
            if ((var3 as { method_5659: () => number }).method_5659() > 0) {
                field_8238.enable(EffectType.POINT_LIGHTING);
            }
            if ((var1 as typeof var1 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
                field_8238.enable(EffectType.LIGHT_SCATTERING);
            }
        }
    }

    // 855 obf: f.dbw._cdp
    gatherDrawCommands(
        arg0: {
            // 855 obf: f._bzd
            isDrawGathering: (arg0: number) => unknown;
            // 855 obf: f._gyr
            drawRenderPassType: number;
            // 855 obf: f._cdr
            drawEyeDepth: unknown;

            // 855 obf: f._gyy
            append2: (
                arg0: number,
                arg1: {
                    drawEyeDepth: unknown;
                    terrainPatch: TerrainPatch;
                    priority: number;
                    pointLightEffect: unknown;
                    field_7589: unknown;
                    field_7380: unknown;
                    field_7590: unknown;
                    field_7591: unknown;
                    field_7592: unknown;
                    field_7593: unknown;
                    field_7594: unknown;
                    field_7595: boolean;
                    field_7596: unknown;
                    field_7597: boolean;
                }
            ) => void;
        },
        arg1: unknown,
        arg2: {
            // 855 obf: f._npc
            viewMatrix: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 855 obf: f.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7181);
        const var5 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId.SUNLIGHT_SHADOWS);
        const var6 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId.field_7181);
        const var7 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId._internal_ob);
        const var8 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId._internal_od);
        let var9 = false;
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7390)) {
            const var10 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.field_7390);
            if ((var10 as { method_5612: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_5612(arg3, this.tileUnit! * this.tileResolution!, arg2.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_5720());

        field_8237 = undefined;
        field_8238.reset();
        if (var5) {
            this.method_5817();
        } else if (var6) {
            this.method_5818(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_5819();
        } else if (var8) {
            this.method_5820();
        } else {
            this.method_5821(arg8, var1, var9, arg6);
            if (this.field_7374.method_5825()) {
                field_8238.enable(EffectType.field_7181);
            }
        }

        let var12: unknown = ShaderManager.getShader(field_8237!.id, field_8238);
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_5822(arg0, arg0.drawRenderPassType, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType._internal_od && arg0.isDrawGathering(RenderPassType._internal_od)) {
            field_8238.reset();
            this.method_5820();
            var12 = ShaderManager.getShader(field_8237!.id, field_8238);
            this.method_5822(arg0, RenderPassType._internal_od, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType._internal_ob && arg0.isDrawGathering(RenderPassType._internal_ob)) {
            field_8238.reset();
            this.method_5819();
            var12 = ShaderManager.getShader(field_8237!.id, field_8238);
            this.method_5822(arg0, RenderPassType._internal_ob, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_7181 && arg0.isDrawGathering(RenderPassType.field_7181)) {
            field_8238.reset();
            this.method_5818(arg8, var1, var9, arg6);
            var12 = ShaderManager.getShader(field_8237!.id, field_8238);
            this.method_5822(arg0, RenderPassType.field_7181, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 855 obf: f.dbw._cdq
    method_5822(
        arg0: {
            // 855 obf: f._cdr
            drawEyeDepth: unknown;

            // 855 obf: f._gyy
            append2: (
                arg0: number,
                arg1: {
                    drawEyeDepth: unknown;
                    terrainPatch: TerrainPatch;
                    priority: number;
                    pointLightEffect: unknown;
                    field_7589: unknown;
                    field_7380: unknown;
                    field_7590: unknown;
                    field_7591: unknown;
                    field_7592: unknown;
                    field_7593: unknown;
                    field_7594: unknown;
                    field_7595: boolean;
                    field_7596: unknown;
                    field_7597: boolean;
                }
            ) => void;
        },
        arg1: number,
        arg2: unknown,
        arg3: {
            // 855 obf: f._npc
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
    method_5822(
        this: TerrainPatch,
        arg0: {
            // 855 obf: f._cdr
            drawEyeDepth: unknown;

            // 855 obf: f._gyy
            append2: (
                arg0: number,
                arg1: {
                    drawEyeDepth: unknown;
                    terrainPatch: TerrainPatch;
                    priority: number;
                    pointLightEffect: unknown;
                    field_7589: unknown;
                    field_7380: unknown;
                    field_7590: unknown;
                    field_7591: unknown;
                    field_7592: unknown;
                    field_7593: unknown;
                    field_7594: unknown;
                    field_7595: boolean;
                    field_7596: unknown;
                    field_7597: boolean;
                }
            ) => void;
        },
        arg1: number,
        arg2: unknown,
        arg3: {
            // 855 obf: f._npc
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.TERRAIN, method_6332);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_7502;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7589: unknown }).field_7589 = arg2;
        (
            var1 as {
                field_7380: {
                    // 855 obf: f._npc
                    viewMatrix: unknown;
                };
            }
        ).field_7380 = arg3;
        (var1 as { field_7590: unknown }).field_7590 = arg4;
        (var1 as { field_7591: unknown }).field_7591 = arg5;
        (var1 as { field_7592: unknown }).field_7592 = arg6;
        (var1 as { field_7593: unknown }).field_7593 = arg7;
        (var1 as { field_7594: unknown }).field_7594 = arg8;
        (var1 as { field_7595: boolean }).field_7595 = arg9;
        (var1 as { field_7596: unknown }).field_7596 = arg10;
        (var1 as { field_7597: boolean }).field_7597 = arg11;
        arg0.append2(
            arg1,
            var1 as {
                drawEyeDepth: unknown;
                terrainPatch: TerrainPatch;
                priority: number;
                pointLightEffect: unknown;
                field_7589: unknown;
                field_7380: unknown;
                field_7590: unknown;
                field_7591: unknown;
                field_7592: unknown;
                field_7593: unknown;
                field_7594: unknown;
                field_7595: boolean;
                field_7596: unknown;
                field_7597: boolean;
            }
        );
    }

    // 855 obf: f.dbw._cdt
    method_5823(
        arg0: {
            // 855 obf: f._npc
            viewMatrix: unknown;

            // 855 obf: f._pes
            method_5811: (arg0: {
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
            // 855 obf: f.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7181);
        const var5 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId.SUNLIGHT_SHADOWS);
        const var6 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId.field_7181);
        const var7 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId._internal_ob);
        const var8 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId._internal_od);
        let var9 = false;
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7390)) {
            const var10 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.field_7390);
            if ((var10 as { method_5612: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_5612(arg1, this.tileUnit! * this.tileResolution!, arg0.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_5720());
        field_8237 = undefined;
        field_8238.reset();
        if (var5) {
            this.method_5817();
        } else if (var6) {
            this.method_5818(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_5819();
        } else if (var8) {
            this.method_5820();
        } else {
            this.method_5821(arg6, var1, var9, arg4);
            if (this.field_7374.method_5825()) {
                field_8238.enable(EffectType.field_7181);
            }
        }

        const var12 = ShaderManager.getShader(field_8237!.id, field_8238);
        (
            this.method_5824 as ((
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
                typeof this.method_5824
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 855 obf: f.dbw._cdu
    method_5824(
        arg0: {
            // 855 obf: f._pes
            method_5811: (arg0: {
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
            // 855 obf: f._njk
            getEffectList: () => { isEnabled: (arg0: number) => unknown };

            // 855 obf: f._nkh
            getAttributeLocation: (arg0: number) => number;

            // 855 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg8: boolean
    ): undefined {
        const var1 = this.field_7374.gl;
        const var2 = EffectManager.getEffectState();
        this.field_7374.setBlendState(arg8);
        const var3 = arg7.getEffectList();
        let var4 = this.field_7374.getOESVaoExt();
        let var5 = this.field_7602[var3 as typeof var3 & number];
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
                var5 = this.field_7602[var3 as typeof var3 & number] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (!var3.isEnabled(EffectType.field_7181) && var3.isEnabled(EffectType.field_7189)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7294.id));
                }
                if (var3.isEnabled(EffectType.field_7181) || var3.isEnabled(EffectType.field_7178) || var3.isEnabled(EffectType.field_7179)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7293.id));
                }
                if (!var3.isEnabled(EffectType.field_7181) && var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7300.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7302.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7297.id));
                }
                if (!var3.isEnabled(EffectType.field_7181) && var3.isEnabled(EffectType.field_7182)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_7306.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_7374.gl.vertexAttribPointer(
                    arg7.getAttributeLocation(ShaderElement.aVertexPosition.id),
                    3,
                    var1.FLOAT,
                    false,
                    field_8249,
                    0
                );
                if (!var3.isEnabled(EffectType.field_7181)) {
                    this.field_7374.gl.vertexAttribPointer(
                        arg7.getAttributeLocation(ShaderElement.field_7294.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_8249,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_8248, 0);
                if (var3.isEnabled(EffectType.field_7181) || var3.isEnabled(EffectType.field_7178) || var3.isEnabled(EffectType.field_7179)) {
                    var1.vertexAttribPointer(arg7.getAttributeLocation(ShaderElement.field_7293.id), 3, var1.SHORT, true, field_8248, 12);
                }
                if (!var3.isEnabled(EffectType.field_7181)) {
                    if (var3.isEnabled(EffectType.field_7189)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7294.id),
                            4,
                            var1.UNSIGNED_BYTE,
                            true,
                            field_8248,
                            68
                        );
                    }
                    if (var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_8248,
                            20
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7300.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_8248,
                            36
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7302.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_8248,
                            52
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7297.id),
                            3,
                            var1.UNSIGNED_BYTE,
                            false,
                            field_8248,
                            72
                        );
                    }
                    if (var3.isEnabled(EffectType.field_7182)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_7306.id),
                            4,
                            var1.UNSIGNED_BYTE,
                            false,
                            field_8248,
                            76
                        );
                    }
                }
            }
        }
        arg0.method_5811(
            arg7 as {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => unknown;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.setUniform(ShaderElement.uModelMatrix, arg1);
        if (!var3.isEnabled(EffectType.field_7181) && var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType._internal_od) && !var3.isEnabled(EffectType.field_7190) && (!var3.isEnabled(EffectType.field_7181) || var3.isEnabled(EffectType.field_7178) || var3.isEnabled(EffectType.field_7179))) {
            arg7.setUniform(ShaderElement.field_7205, arg2);
            if (!var3.isEnabled(EffectType.field_7181)) {
                (
                    var2 as typeof var2 & {
                        method_5634: (arg0: {
                            // 855 obf: f._njk
                            getEffectList: () => { isEnabled: (arg0: number) => unknown };

                            // 855 obf: f._nkh
                            getAttributeLocation: (arg0: number) => number;

                            // 855 obf: f._nky
                            setUniform: (arg0: unknown, arg1: unknown) => void;
                        }) => void;
                    }
                ).method_5634(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_7181)) {
            if (var3.isEnabled(EffectType.field_7189)) {
                if (arg3 !== undefined) {
                    arg7.setUniform(ShaderElement.field_7263, arg3);
                } else {
                    arg7.setUniform(ShaderElement.field_7263, field_8230);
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
                        method_5653: (arg0: {
                            // 855 obf: f._njk
                            getEffectList: () => { isEnabled: (arg0: number) => unknown };

                            // 855 obf: f._nkh
                            getAttributeLocation: (arg0: number) => number;

                            // 855 obf: f._nky
                            setUniform: (arg0: unknown, arg1: unknown) => void;
                        }) => void;
                    }
                ).method_5653(arg7);
            }
            if (var3.isEnabled(EffectType.LIGHT_SCATTERING)) {
                (
                    var2 as typeof var2 & {
                        method_5689: (
                            arg0: number,
                            arg1: {
                                // 855 obf: f._njk
                                getEffectList: () => { isEnabled: (arg0: number) => unknown };

                                // 855 obf: f._nkh
                                getAttributeLocation: (arg0: number) => number;

                                // 855 obf: f._nky
                                setUniform: (arg0: unknown, arg1: unknown) => void;
                            }
                        ) => void;
                    }
                ).method_5689(EffectId.LIGHT_SCATTERING, arg7);
            }
            if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
                (
                    var2 as typeof var2 & {
                        method_5689: (
                            arg0: number,
                            arg1: {
                                // 855 obf: f._njk
                                getEffectList: () => { isEnabled: (arg0: number) => unknown };

                                // 855 obf: f._nkh
                                getAttributeLocation: (arg0: number) => number;

                                // 855 obf: f._nky
                                setUniform: (arg0: unknown, arg1: unknown) => void;
                            }
                        ) => void;
                    }
                ).method_5689(EffectId.field_7390, arg7);
            }
            if (var3.isEnabled(EffectType.POINT_LIGHTING)) {
                (
                    var2 as typeof var2 & {
                        method_5689: (
                            arg0: number,
                            arg1: {
                                // 855 obf: f._njk
                                getEffectList: () => { isEnabled: (arg0: number) => unknown };

                                // 855 obf: f._nkh
                                getAttributeLocation: (arg0: number) => number;

                                // 855 obf: f._nky
                                setUniform: (arg0: unknown, arg1: unknown) => void;
                            }
                        ) => void;
                    }
                ).method_5689(EffectId.POINTLIGHT, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_7183)) {
            (
                var2 as typeof var2 & {
                    method_5689: (
                        arg0: number,
                        arg1: {
                            // 855 obf: f._njk
                            getEffectList: () => { isEnabled: (arg0: number) => unknown };

                            // 855 obf: f._nkh
                            getAttributeLocation: (arg0: number) => number;

                            // 855 obf: f._nky
                            setUniform: (arg0: unknown, arg1: unknown) => void;
                        }
                    ) => void;
                }
            ).method_5689(EffectId.field_7183, arg7);
        }
        if (var3.isEnabled(EffectType.field_7187)) {
            arg7.setUniform(ShaderElement.field_7249, ReflectionManager.method_5709());
        }
        if (var3.isEnabled(EffectType.field_7188)) {
            arg7.setUniform(ShaderElement.field_7250, ReflectionManager.method_5709());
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
        var1.drawArrays(this.field_7374.polygonMode as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_7374.incrementActiveBatchesCount();
        this.field_7374.incrementTrianglesCount(this.faceCount);
        this.field_7374.method_5525();
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7140', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 855 obf: f.dbw.s
class TerrainPatchSInstanceImpl {
    // 855 obf: f.dbw.s._ccl
    shaderTypeID: number;
    // 855 obf: f.dbw.s._bqj
    terrainPatch:
        | {
              method_5824: (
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
    // 855 obf: f.dbw.s._cco
    pointLightEffect: { method_5660: (arg0: undefined) => void } | undefined;
    // 855 obf: f.dbw.s._ccp
    field_7589: undefined;
    // 855 obf: f.dbw.s._ccr
    field_7380: undefined;
    // 855 obf: f.dbw.s._cct
    field_7590: undefined;
    // 855 obf: f.dbw.s._ccu
    field_7591: undefined;
    // 855 obf: f.dbw.s._ccw
    field_7592: undefined;
    // 855 obf: f.dbw.s._ccx
    field_7593: undefined;
    // 855 obf: f.dbw.s._ccy
    field_7594: undefined;
    // 855 obf: f.dbw.s._cda
    field_7595: undefined;
    // 855 obf: f.dbw.s._cdc
    field_7596: undefined;
    // 855 obf: f.dbw.s._cdd
    field_7597: undefined;
    // 855 obf: f.dfu._cdr
    drawEyeDepth!: number;
    // 855 obf: f.dfu._ewx
    field_7371: unknown;
    // 855 obf: f.dfu._fem
    field_7492!: boolean;
    // 855 obf: f.dfu._fen
    field_7493!: number;
    // 855 obf: f.dfu._fep
    field_7494!: boolean;

    // 855 obf: f.dbw.s.<init>
    constructor() {
        (BrowserRuntime.method_5459 as (arg0: TerrainPatchSInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.TERRAIN.id;
        this.terrainPatch = undefined;
        this.pointLightEffect = undefined;
        this.field_7589 = undefined;
        this.field_7380 = undefined;
        this.field_7590 = undefined;
        this.field_7591 = undefined;
        this.field_7592 = undefined;
        this.field_7593 = undefined;
        this.field_7594 = undefined;
        this.field_7595 = undefined;
        this.field_7596 = undefined;
        this.field_7597 = undefined;
    }

    // 855 obf: f.dbw.s._cdf
    execute(): void {
        this.pointLightEffect!.method_5660(this.field_7589);
        this.terrainPatch!.method_5824(
            this.field_7380,
            this.field_7590,
            this.field_7591,
            this.field_7592,
            this.field_7593,
            this.field_7594,
            this.field_7595,
            this.field_7596,
            this.field_7597
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7140', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 855 obf: f.dbw.e
const method_6332 = () => {
    return new TerrainPatchSInstanceImpl();
};

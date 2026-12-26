import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { PointLightList } from '../lighting/PointLightList';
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

// 858 obf: bootstrap.bmf.t
type TerrainPatchTInstance = TerrainPatchTInstanceImpl;

// Candidate method: _bf = init

// 858 obf: bootstrap.bmf.n
const field_3711 = new Float32Array(4);
// 858 obf: bootstrap.bmf.a
let field_3712 = 0;
// 858 obf: bootstrap.bmf.A
let field_3713 = 0;
// 858 obf: bootstrap.bmf.s
const field_3714 = undefined;
// 858 obf: bootstrap.bmf.g
const field_3715 = undefined;
// 858 obf: bootstrap.bmf.q
const field_3716 = undefined;
// 858 obf: bootstrap.bmf.o
const field_3717 = undefined;
// 858 obf: bootstrap.bmf.x
let field_3718:
    | {
          // 858 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 858 obf: bootstrap.bmf.v
const field_3719 = new EffectList();
// 858 obf: bootstrap.bmf.k
const field_3720 = {
    // 858 obf: bootstrap.bmf._bnt
    tileNormal: new Float32Array(3)
};
// 858 obf: bootstrap.bmf.j
const field_3721 = {
    // 858 obf: bootstrap.bmf._bnt
    tileNormal: new Float32Array(3)
};
// 858 obf: bootstrap.bmf.h
const field_3722 = {
    // 858 obf: bootstrap.bmf._bnt
    tileNormal: new Float32Array(3)
};
// 858 obf: bootstrap.bmf.b
const field_3723 = new Array<{ tileNormal: Float32Array }>(3);
field_3723[0] = field_3720;
field_3723[1] = field_3721;
field_3723[2] = field_3722;
// 858 obf: bootstrap.bmf.d
const field_3724 = new Float32Array(3);
// 858 obf: bootstrap.bmf.z
let field_3725 = new Float32Array(3);
// 858 obf: bootstrap.bmf.i
const field_3726 = {
    // 858 obf: bootstrap.bmf.x
    x: 0,
    // 858 obf: bootstrap.bmf.y
    y: 0,
    // 858 obf: bootstrap.bmf._bnu
    z: 0
};
// 858 obf: bootstrap.bmf.e
const field_3727 = {};
// 858 obf: bootstrap.bmf.y
const field_3728 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 858 obf: bootstrap.bmf.m
let field_3729 = 0;
field_3729 += 12;
field_3729 += 6;
field_3729 += 2;
field_3729 += 48;
field_3729 += 4;
field_3729 += 3;
field_3729 += 1;
field_3729 += 4;
// 858 obf: bootstrap.bmf.u
let field_3730 = 0;
field_3730 += 12;
field_3730 += 4;
// 858 obf: bootstrap.bmf
export class TerrainPatch {
    // 858 obf: bootstrap.bmf._bnv
    field_1315: number;
    // 858 obf: bootstrap.bmf._bg
    field_33!: {
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        isDepthTextureSupported: () => unknown;
        method_560: () => unknown;
        setBlendState: (arg0: boolean) => void;
        polygonMode: unknown;
        incrementActiveBatchesCount: () => void;
        incrementTrianglesCount: (arg0: number) => void;
        method_194: () => void;
    };
    // 858 obf: bootstrap.bmf._bnx
    tileResolution: number | undefined;
    // 858 obf: bootstrap.bmf._bny
    tileUnit: number | undefined;
    // 858 obf: bootstrap.bmf._boa
    tiles:
        | {
              height: number;
              overlayShape: {
                  getTriangles: (
                      arg0: { overlayShape: unknown; field_1316: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  getDominantSource: (arg0: { overlayShape: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_1316: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 858 obf: bootstrap.bmf._boc
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 858 obf: bootstrap.bmf._boe
    field_563: undefined;
    // 858 obf: bootstrap.bmf._bog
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
    // 858 obf: bootstrap.bmf._boh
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
    // 858 obf: bootstrap.bmf._boi
    field_564: boolean;
    // 858 obf: bootstrap.bmf._boj
    faceCount: number;
    // 858 obf: bootstrap.bmf._bol
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 858 obf: bootstrap.bmf._bon
    arrayBufferData: ArrayBuffer | undefined;
    // 858 obf: bootstrap.bmf._bop
    field_499: number;
    // 858 obf: bootstrap.bmf._boq
    arrayBufferId: WebGLBuffer | null | undefined;
    // 858 obf: bootstrap.bmf._bor
    field_533!: Record<string, unknown>;
    // 858 obf: bootstrap.bmf._box
    arrayBufferDataFloat: Float32Array | undefined;
    // 858 obf: bootstrap.bmf._boy
    field_1317: Uint16Array | undefined;
    // 858 obf: bootstrap.bmf._boz
    arrayBufferDataShort: Int16Array | undefined;
    // 858 obf: bootstrap.bmf._bpa
    arrayBufferDataByte: Uint8Array | undefined;
    // 858 obf: bootstrap.fh._eui
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 858 obf: bootstrap.fh._ftx
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 858 obf: bootstrap.fh._kfu
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 858 obf: bootstrap.fh._kfv
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 858 obf: bootstrap.fh._kfx
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 858 obf: bootstrap.fh._eiq
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 858 obf: bootstrap.fh._kfp
    trackerResourceID: number | undefined;
    // 858 obf: bootstrap.fh._kfr
    referenceCount!: number;
    // 858 obf: bootstrap.fh._fta
    entityType!: number;
    // 858 obf: bootstrap.fh._kfs
    destroyed!: boolean;

    // 858 obf: bootstrap.bmf.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bnx
        tileResolution?: number;
        // 858 obf: bootstrap._bny
        tileUnit?: number;
        // 858 obf: bootstrap._boa
        tiles?: unknown;
        // 858 obf: bootstrap._bog
        buildWorld: unknown;
        // 858 obf: bootstrap._bol
        textureAtlasesInfo: unknown;
        // 858 obf: bootstrap._bg
        field_33?: unknown;
        // 858 obf: bootstrap._jyw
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
        this.field_1315 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_563 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_564 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_499 = 0;
        this.arrayBufferId = undefined;
        this.field_533 = {};
        this.method_7(arg0);
        (BrowserRuntime.method_15 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_251
        );
    }

    // 858 obf: bootstrap.bmf._bf
    method_7(arg0: {
        // 858 obf: bootstrap._bnx
        tileResolution?: number;
        // 858 obf: bootstrap._bny
        tileUnit?: number;
        // 858 obf: bootstrap._boa
        tiles?: unknown;
        // 858 obf: bootstrap._bog
        buildWorld: unknown;
        // 858 obf: bootstrap._bol
        textureAtlasesInfo: unknown;
        // 858 obf: bootstrap._bg
        field_33?: unknown;
        // 858 obf: bootstrap._jyw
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
                              arg0: { overlayShape: unknown; field_1316: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          getDominantSource: (arg0: { overlayShape: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_1316: number;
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
            this.method_1302();
        } else if (arg0.field_33 !== undefined && arg0.serializedModel !== undefined) {
            this.field_33 = arg0.field_33 as {
                getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                isDepthTextureSupported: () => unknown;
                method_560: () => unknown;
                setBlendState: (arg0: boolean) => void;
                polygonMode: unknown;
                incrementActiveBatchesCount: () => void;
                incrementTrianglesCount: (arg0: number) => void;
                method_194: () => void;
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
            throw new Error('892 ');
        }
    }

    // 858 obf: bootstrap.bmf._bot
    getVboMemoryUsage(): number {
        if (this.field_564) {
            return this.field_499;
        } else {
            return 0;
        }
    }

    // 858 obf: bootstrap.bmf._iv
    destroy(): void {
        if (this.field_33 !== undefined) {
            const var1 = this.field_33.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_533) {
                    var1.deleteVertexArrayOES(this.field_533[var2]);
                }
                this.field_533 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        if (this.field_564) {
            this.field_33.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 858 obf: bootstrap.bmf._bov
    method_1302(): void {
        field_3712 = 0;
        field_3713 = 0;
        const var1 = this.buildWorld !== undefined ? field_3730 : field_3729;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_1317 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_1315] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 858 obf: bootstrap._bpg
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_1315;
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
            field_3725[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_3725[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_3725[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            field_3725 = vec3.normalize(field_3725);
            this.method_1303(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 858 obf: bootstrap._bpg
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.addTile(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_3713 * var1);
        if (this.faceCount > 0 && this.field_33 !== undefined) {
            this.uploadState();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_1317 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 858 obf: bootstrap.bmf._bpn
    expandSource(arg0?: {
        // 858 obf: bootstrap._hfr
        textureID?: number;
        // 858 obf: bootstrap._bpo
        textureSlot: number;
        // 858 obf: bootstrap._bpq
        textureSize: number;
        // 858 obf: bootstrap._bpr
        textured: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.textureID !== undefined) {
            arg0.textureSlot = this.getMaterialTextureSlotID(arg0.textureID);
            arg0.textureSize = this.getTextureSize(arg0.textureID);
            arg0.textured = this.method_1304(arg0.textureID);
        }
    }

    // 858 obf: bootstrap.bmf._bpt
    method_1303(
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
                field_3724[1] = 0;
                field_3724[0] = -var6;
                field_3724[2] = -var7;
                quat4.multiplyVec3(var2.rotation, field_3724);
                const var8 = {
                    x: field_3724[0] + var2.patchOrigin[0],
                    y: field_3724[2] + var2.patchOrigin[2]
                };
                field_3724[0] = -var6;
                field_3724[2] = var5 * var2.gridSize - var7;
                quat4.multiplyVec3(var2.rotation, field_3724);
                const var9 = {
                    x: field_3724[0] + var2.patchOrigin[0],
                    y: field_3724[2] + var2.patchOrigin[2]
                };
                field_3724[0] = var4 * var2.gridSize - var6;
                field_3724[2] = var5 * var2.gridSize - var7;
                quat4.multiplyVec3(var2.rotation, field_3724);
                const var10 = {
                    x: field_3724[0] + var2.patchOrigin[0],
                    y: field_3724[2] + var2.patchOrigin[2]
                };
                field_3724[0] = var4 * var2.gridSize - var6;
                field_3724[2] = -var7;
                quat4.multiplyVec3(var2.rotation, field_3724);
                const var11 = {
                    x: field_3724[0] + var2.patchOrigin[0],
                    y: field_3724[2] + var2.patchOrigin[2]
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

    // 858 obf: bootstrap.bmf._bqh
    addTile(arg0: number, arg1: number): undefined;
    addTile(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.overlayShape.getTriangles(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_1316 === TerrainConstants.field_1308;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.expandSource(
                        (
                            var2[var4] as Array<
                                | {
                                      // 858 obf: bootstrap._hfr
                                      textureID?: number;
                                      // 858 obf: bootstrap._bpo
                                      textureSlot: number;
                                      // 858 obf: bootstrap._bpq
                                      textureSize: number;
                                      // 858 obf: bootstrap._bpr
                                      textured: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_1306: boolean }).field_1306;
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

    // 858 obf: bootstrap.bmf._bqi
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

    // 858 obf: bootstrap.bmf._bqk
    getTextureSize(arg0: number): number {
        let var1:
            | {
                  // 858 obf: bootstrap._bqk
                  getTextureSize: (arg0: number) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.getMaterial(arg0);
            if (var2 !== undefined && var2.isHdr() && TextureManager.isTextureFloatSupported()) {
                var1 = this.textureAtlasesInfo.getSecondaryTextureAtlas() as
                    | {
                          // 858 obf: bootstrap._bqk
                          getTextureSize: (arg0: number) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.getPrimaryTextureAtlas() as
                    | {
                          // 858 obf: bootstrap._bqk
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

    // 858 obf: bootstrap.bmf._bqm
    method_1304(arg0: number): number {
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

    // 858 obf: bootstrap.bmf._bqo
    getSharedVertex(
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap._bnu
            z: number;
            // 858 obf: bootstrap._bnt
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: bootstrap._icq
            blended: unknown;
        }
    ): { x: number; y: number; z: number; tileNormal: Float32Array };
    getSharedVertex(
        this: TerrainPatch,
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap._bnu
            z: number;
            // 858 obf: bootstrap._bnt
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: bootstrap._icq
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
                      // 858 obf: bootstrap._icq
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
                      // 858 obf: bootstrap._icq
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
                      // 858 obf: bootstrap._icq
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
                      // 858 obf: bootstrap._icq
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

    // 858 obf: bootstrap.bmf._bqq
    interpolateCentreVertex(
        arg0: {
            // 858 obf: bootstrap.height
            height: number;
            // 858 obf: bootstrap._bqr
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap._bnu
            z: number;
            // 858 obf: bootstrap._bnt
            tileNormal: Float32Array;
            // 858 obf: bootstrap._bqr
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
                    field_64: unknown;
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
                field_64: unknown;
                textureID: unknown;
                textureScale: unknown;
                underwaterColour: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 858 obf: bootstrap.bmf._bqs
    method_1305(arg0: { x: number; z: number }[]): number {
        field_3726.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_3726.y = (arg0[0].z + arg0[1].z + arg0[2].z) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.isPointInTriangle as ((arg0: typeof field_3726, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_3726, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.isPointInTriangle as ((arg0: typeof field_3726, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_3726, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_3726.x) * (var4.patchOrigin.x - field_3726.x) +
                (var4.patchOrigin.y - field_3726.y) * (var4.patchOrigin.y - field_3726.y);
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

    // 858 obf: bootstrap.bmf._bqt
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
            const var2 = arg2 ? this.method_1305(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_3713++) {
                this.method_1306(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].textureSlot, arg0[1].textureSlot, arg0[2].textureSlot];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].textured, arg0[1].textured, arg0[2].textured];
            for (let var7 = 0; var7 < 3; var7++, field_3713++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].z / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].z / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].z / this.tileUnit! / arg0[2].textureScale]
                ];
                this.addVertex(arg0[var7], var4, var5, field_3728[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 858 obf: bootstrap.bmf._bqv
    method_1306(
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap._bnu
            z: number;
            // 858 obf: bootstrap._bnt
            tileNormal: number[];
            // 858 obf: bootstrap._bqf
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_3712 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_3712 += 4;
        this.arrayBufferDataFloat![field_3712 / 4] = Math.floor(arg2 ?? arg0.y);
        field_3712 += 4;
        this.arrayBufferDataFloat![field_3712 / 4] = Math.floor(arg0.z - this.tileUnit!);
        field_3712 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = vec3.dot(field_3725, arg0.tileNormal);
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_3712++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_3712++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_3712++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_3712++] = var3 & 255;
    }

    // 858 obf: bootstrap.bmf._bqw
    addVertex(
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap._bnu
            z: number;
            // 858 obf: bootstrap._bnt
            tileNormal: ArrayLike<number>;
            // 858 obf: bootstrap._bqf
            materialRgba: number;
            // 858 obf: bootstrap._dsq
            underwaterColour: number;
            // 858 obf: bootstrap._bqr
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_3712 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_3712 += 4;
        this.arrayBufferDataFloat![field_3712 / 4] = Math.floor(arg0.y);
        field_3712 += 4;
        this.arrayBufferDataFloat![field_3712 / 4] = Math.floor(arg0.z - this.tileUnit!);
        field_3712 += 4;
        this.arrayBufferDataShort![field_3712 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_3712 += 2;
        this.arrayBufferDataShort![field_3712 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_3712 += 2;
        this.arrayBufferDataShort![field_3712 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_3712 += 2;
        field_3712 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_3712 / 4] = var2;
            field_3712 += 4;
            this.arrayBufferDataFloat![field_3712 / 4] = var3;
            field_3712 += 4;
            this.arrayBufferDataFloat![field_3712 / 4] = var4;
            field_3712 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_3712 / 4] = var7;
            field_3712 += 4;
        }
        this.arrayBufferDataByte![field_3712++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_3712++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_3712++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_3712++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_3712++] = arg3[var8];
        }
        field_3712 += 1;
        this.arrayBufferDataByte![field_3712++] = (arg0.underwaterColour >> 24) & 255;
        this.arrayBufferDataByte![field_3712++] = (arg0.underwaterColour >> 16) & 255;
        this.arrayBufferDataByte![field_3712++] = (arg0.underwaterColour >> 8) & 255;
        this.arrayBufferDataByte![field_3712++] = arg0.underwaterHeight * 255;
    }

    // 858 obf: bootstrap.bmf._bqx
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

    // 858 obf: bootstrap.bmf._bqy
    getCentreVertexNormal(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        const var1 = this.getVertexNormal(arg0, arg1, arg2);
        vec3.scale(var1, (1 - arg3) * (1 - arg4));
        let var2: Float32Array = this.getVertexNormal(field_3724, arg1 + 1, arg2);
        vec3.scale(var2, (1 + arg3) * (1 - arg4));
        vec3.add(var1, var2);
        var2 = this.getVertexNormal(field_3724, arg1 + 1, arg2 + 1);
        vec3.scale(var2, (1 + arg3) * (1 + arg4));
        vec3.add(var1, var2);
        var2 = this.getVertexNormal(field_3724, arg1, arg2 + 1);
        vec3.scale(var2, (1 - arg3) * (1 + arg4));
        vec3.add(var1, var2);
        vec3.scale(var1, 1 / 4);
        return var1;
    }

    // 858 obf: bootstrap.bmf._bra
    uploadState(): void {
        this.field_499 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_33.gl.createBuffer();
        this.field_33.gl.bindBuffer(this.field_33.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_33.gl.bufferData(this.field_33.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_33.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_1317 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_564 = true;
    }

    // 858 obf: bootstrap.bmf._bdb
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

    // 858 obf: bootstrap.bmf._bru
    method_552(): void {
        field_3718 = ShaderType.TERRAIN;
        field_3719.enable(EffectType.field_218);
        if (this.field_33.isDepthTextureSupported()) {
            field_3719.enable(EffectType.field_219);
        }
    }

    // 858 obf: bootstrap.bmf._brw
    method_553(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: boolean
    ): void {
        this.method_556(arg0, arg1, arg2, arg3);
        field_3719.enable(EffectType.field_209);
    }

    // 858 obf: bootstrap.bmf._bry
    method_554(): void {
        field_3718 = ShaderType.TERRAIN;
        field_3719.enable(EffectType.field_218);
        if (this.field_33.isDepthTextureSupported()) {
            field_3719.enable(EffectType.field_219);
        }
    }

    // 858 obf: bootstrap.bmf._bsa
    method_555(): void {
        field_3718 = ShaderType.TERRAIN;
        field_3719.enable(EffectType.field_218);
        field_3719.enable(EffectType.field_223);
        if (this.field_33.isDepthTextureSupported()) {
            field_3719.enable(EffectType.field_219);
        }
    }

    // 858 obf: bootstrap.bmf._bsb
    method_556(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: boolean
    ): void {
        field_3718 = arg0;
        const var1 = EffectManager.getEffectState();
        if (arg1) {
            field_3719.enable(EffectType.field_217);
        } else {
            field_3719.enable(EffectType.field_217);
            field_3719.enable(EffectType.field_207);
            if (this.textureAtlasesInfo !== undefined) {
                field_3719.enable(EffectType.TEXTURE_ATLAS);
                if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                    field_3719.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
                }
            }
            if (arg2) {
                field_3719.enable(EffectType.DISTANCE_FOG);
            }
            if (var1!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                field_3719.enable(EffectType.SHADOW_MAP);
                if (this.field_33.isDepthTextureSupported()) {
                    field_3719.enable(EffectType.field_219);
                }
                const var2 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.method_205(field_3719, var2.method_216());
            }
            if (ReflectionManager.method_276()) {
                field_3719.enable(EffectType.field_215);
            }
            if (ReflectionManager.method_277()) {
                field_3719.enable(EffectType.field_216);
            }
            if (arg3 && var1!.isEffectEnabled(EffectId.field_211)) {
                field_3719.enable(EffectType.field_211);
            }
            const var3 = var1!.getEffect(EffectId.POINTLIGHT);
            if ((var3 as { method_370: () => number }).method_370() > 0) {
                field_3719.enable(EffectType.POINT_LIGHTING);
            }
            if (var1!.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
                field_3719.enable(EffectType.LIGHT_SCATTERING);
            }
        }
    }

    // 858 obf: bootstrap.bmf._ij
    gatherDrawCommands(
        arg0: DrawableQueueManager,
        arg1: PointLightList,
        arg2: {
            // 858 obf: bootstrap._jko
            viewMatrix: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: boolean,
        arg7: number | undefined,
        arg8: {
            // 858 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var2!.isEffectEnabled(EffectId.field_209);
        const var5 = var2!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var6 = var2!.method_185(EffectId.field_209);
        const var7 = var2!.method_185(EffectId.field_249);
        const var8 = var2!.method_185(EffectId.field_223);
        let var9 = false;
        if (var2!.isEffectEnabled(EffectId.field_344)) {
            const var10 = var2!.getEffect(EffectId.field_344);
            if ((var10 as { method_391: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_391(arg3, this.tileUnit! * this.tileResolution!, arg2.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_276());

        field_3718 = undefined;
        field_3719.reset();
        if (var5) {
            this.method_552();
        } else if (var6) {
            this.method_553(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_554();
        } else if (var8) {
            this.method_555();
        } else {
            this.method_556(arg8, var1, var9, arg6);
            if (this.field_33.method_560()) {
                field_3719.enable(EffectType.field_209);
            }
        }

        let var12: unknown = ShaderManager.getShader(field_3718!.id, field_3719);
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_557(arg0, arg0.drawRenderPassType, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_223 && arg0.isDrawGathering(RenderPassType.field_223)) {
            field_3719.reset();
            this.method_555();
            var12 = ShaderManager.getShader(field_3718!.id, field_3719);
            this.method_557(arg0, RenderPassType.field_223, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_249 && arg0.isDrawGathering(RenderPassType.field_249)) {
            field_3719.reset();
            this.method_554();
            var12 = ShaderManager.getShader(field_3718!.id, field_3719);
            this.method_557(arg0, RenderPassType.field_249, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_209 && arg0.isDrawGathering(RenderPassType.field_209)) {
            field_3719.reset();
            this.method_553(arg8, var1, var9, arg6);
            var12 = ShaderManager.getShader(field_3718!.id, field_3719);
            this.method_557(arg0, RenderPassType.field_209, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 858 obf: bootstrap.bmf._bsd
    method_557(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._jko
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
    method_557(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._jko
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.TERRAIN, method_3455);
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_486;
        (var1 as { field_519: unknown }).field_519 = var3;
        (var1 as { field_1310: unknown }).field_1310 = arg2;
        (
            var1 as {
                field_336: {
                    // 858 obf: bootstrap._jko
                    viewMatrix: unknown;
                };
            }
        ).field_336 = arg3;
        (var1 as { field_523: unknown }).field_523 = arg4;
        (var1 as { field_524: unknown }).field_524 = arg5;
        (var1 as { field_525: unknown }).field_525 = arg6;
        (var1 as { field_1311: unknown }).field_1311 = arg7;
        (var1 as { field_1312: unknown }).field_1312 = arg8;
        (var1 as { field_1313: boolean }).field_1313 = arg9;
        (var1 as { field_521: unknown }).field_521 = arg10;
        (var1 as { field_1314: boolean }).field_1314 = arg11;
        arg0.append2(arg1, var1);
    }

    // 858 obf: bootstrap.bmf._bsi
    method_486(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: {
            // 858 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var2!.isEffectEnabled(EffectId.field_209);
        const var5 = var2!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var6 = var2!.method_185(EffectId.field_209);
        const var7 = var2!.method_185(EffectId.field_249);
        const var8 = var2!.method_185(EffectId.field_223);
        let var9 = false;
        if (var2!.isEffectEnabled(EffectId.field_344)) {
            const var10 = var2!.getEffect(EffectId.field_344);
            if ((var10 as { method_391: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_391(arg1, this.tileUnit! * this.tileResolution!, arg0.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_276());
        field_3718 = undefined;
        field_3719.reset();
        if (var5) {
            this.method_552();
        } else if (var6) {
            this.method_553(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_554();
        } else if (var8) {
            this.method_555();
        } else {
            this.method_556(arg6, var1, var9, arg4);
            if (this.field_33.method_560()) {
                field_3719.enable(EffectType.field_209);
            }
        }

        const var12 = ShaderManager.getShader(field_3718!.id, field_3719);
        (
            this.method_468 as ((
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
                typeof this.method_468
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 858 obf: bootstrap.bmf._bsj
    method_468(
        arg0: {
            // 858 obf: bootstrap._jkt
            method_465: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => unknown;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: boolean,
        arg7: GLProgram,
        arg8: boolean
    ): undefined {
        const var1 = this.field_33.gl;
        const var2 = EffectManager.getEffectState();
        this.field_33.setBlendState(arg8);
        const var3 = arg7.getEffectList();
        let var4 = this.field_33.getOESVaoExt();
        let var5 = this.field_533[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.bindShader(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_533[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (!var3.isEnabled(EffectType.field_209) && var3.isEnabled(EffectType.field_217)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_189.id));
                }
                if (var3.isEnabled(EffectType.field_209) || var3.isEnabled(EffectType.field_206) || var3.isEnabled(EffectType.field_207)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_188.id));
                }
                if (!var3.isEnabled(EffectType.field_209) && var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_195.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_197.id));
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_192.id));
                }
                if (!var3.isEnabled(EffectType.field_209) && var3.isEnabled(EffectType.field_210)) {
                    var1.enableVertexAttribArray(arg7.getAttributeLocation(ShaderElement.field_201.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_33.gl.vertexAttribPointer(
                    arg7.getAttributeLocation(ShaderElement.aVertexPosition.id),
                    3,
                    var1.FLOAT,
                    false,
                    field_3730,
                    0
                );
                if (!var3.isEnabled(EffectType.field_209)) {
                    this.field_33.gl.vertexAttribPointer(
                        arg7.getAttributeLocation(ShaderElement.field_189.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_3730,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_3729, 0);
                if (var3.isEnabled(EffectType.field_209) || var3.isEnabled(EffectType.field_206) || var3.isEnabled(EffectType.field_207)) {
                    var1.vertexAttribPointer(arg7.getAttributeLocation(ShaderElement.field_188.id), 3, var1.SHORT, true, field_3729, 12);
                }
                if (!var3.isEnabled(EffectType.field_209)) {
                    if (var3.isEnabled(EffectType.field_217)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_189.id),
                            4,
                            var1.UNSIGNED_BYTE,
                            true,
                            field_3729,
                            68
                        );
                    }
                    if (var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_3729,
                            20
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_195.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_3729,
                            36
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_197.id),
                            4,
                            var1.FLOAT,
                            false,
                            field_3729,
                            52
                        );
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_192.id),
                            3,
                            var1.UNSIGNED_BYTE,
                            false,
                            field_3729,
                            72
                        );
                    }
                    if (var3.isEnabled(EffectType.field_210)) {
                        var1.vertexAttribPointer(
                            arg7.getAttributeLocation(ShaderElement.field_201.id),
                            4,
                            var1.UNSIGNED_BYTE,
                            false,
                            field_3729,
                            76
                        );
                    }
                }
            }
        }
        arg0.method_465(
            arg7 as {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => unknown;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.setUniform(ShaderElement.uModelMatrix, arg1);
        if (!var3.isEnabled(EffectType.field_209) && var3.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_223) && !var3.isEnabled(EffectType.field_218) && (!var3.isEnabled(EffectType.field_209) || var3.isEnabled(EffectType.field_206) || var3.isEnabled(EffectType.field_207))) {
            arg7.setUniform(ShaderElement.field_100, arg2);
            if (!var3.isEnabled(EffectType.field_209)) {
                var2!.method_432(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_209)) {
            if (var3.isEnabled(EffectType.field_217)) {
                if (arg3 !== undefined) {
                    arg7.setUniform(ShaderElement.field_158, arg3);
                } else {
                    arg7.setUniform(ShaderElement.field_158, field_3711);
                }
            }
            if (var3.isEnabled(EffectType.SHADOW_MAP)) {
                const var6 = var2!.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg7.setUniform(ShaderElement.uSunlightViewMatrix, var6.geSuntLightViewMatrix());
                var6.method_225(arg7);
            }
            if (var3.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var2!.method_446(EffectId.LIGHT_SCATTERING, arg7);
            }
            if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
                var2!.method_446(EffectId.field_344, arg7);
            }
            if (var3.isEnabled(EffectType.POINT_LIGHTING)) {
                var2!.method_446(EffectId.POINTLIGHT, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_211)) {
            var2!.method_446(EffectId.field_211, arg7);
        }
        if (var3.isEnabled(EffectType.field_215)) {
            arg7.setUniform(ShaderElement.field_144, ReflectionManager.method_262());
        }
        if (var3.isEnabled(EffectType.field_216)) {
            arg7.setUniform(ShaderElement.field_145, ReflectionManager.method_262());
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
        var1.drawArrays(this.field_33.polygonMode as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_33.incrementActiveBatchesCount();
        this.field_33.incrementTrianglesCount(this.faceCount);
        this.field_33.method_194();
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 858 obf: bootstrap.bmf.t
class TerrainPatchTInstanceImpl {
    // 858 obf: bootstrap.bmf.t._brb
    shaderTypeID: number;
    // 858 obf: bootstrap.bmf.t._brd
    terrainPatch:
        | {
              method_468: (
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
    // 858 obf: bootstrap.bmf.t._bre
    field_519: { method_371: (arg0: undefined) => void } | undefined;
    // 858 obf: bootstrap.bmf.t._brf
    field_1310: undefined;
    // 858 obf: bootstrap.bmf.t._brh
    field_336: undefined;
    // 858 obf: bootstrap.bmf.t._bri
    field_523: undefined;
    // 858 obf: bootstrap.bmf.t._brk
    field_524: undefined;
    // 858 obf: bootstrap.bmf.t._brl
    field_525: undefined;
    // 858 obf: bootstrap.bmf.t._brn
    field_1311: undefined;
    // 858 obf: bootstrap.bmf.t._brp
    field_1312: undefined;
    // 858 obf: bootstrap.bmf.t._brq
    field_1313: undefined;
    // 858 obf: bootstrap.bmf.t._brr
    field_521: undefined;
    // 858 obf: bootstrap.bmf.t._brs
    field_1314: undefined;
    // 858 obf: bootstrap.mp._duv
    field_312: unknown;
    // 858 obf: bootstrap.mp._bsf
    drawEyeDepth!: number;
    // 858 obf: bootstrap.mp._fzp
    field_412!: boolean;
    // 858 obf: bootstrap.mp._ozu
    field_413!: number;
    // 858 obf: bootstrap.mp._fzr
    field_414!: boolean;

    // 858 obf: bootstrap.bmf.t.<init>
    constructor() {
        (BrowserRuntime.method_15 as (arg0: TerrainPatchTInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.TERRAIN.id;
        this.terrainPatch = undefined;
        this.field_519 = undefined;
        this.field_1310 = undefined;
        this.field_336 = undefined;
        this.field_523 = undefined;
        this.field_524 = undefined;
        this.field_525 = undefined;
        this.field_1311 = undefined;
        this.field_1312 = undefined;
        this.field_1313 = undefined;
        this.field_521 = undefined;
        this.field_1314 = undefined;
    }

    // 858 obf: bootstrap.bmf.t._bcc
    execute(): void {
        this.field_519!.method_371(this.field_1310);
        this.terrainPatch!.method_468(
            this.field_336,
            this.field_523,
            this.field_524,
            this.field_525,
            this.field_1311,
            this.field_1312,
            this.field_1313,
            this.field_521,
            this.field_1314
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: bootstrap.bmf.c
const method_3455 = () => {
    return new TerrainPatchTInstanceImpl();
};

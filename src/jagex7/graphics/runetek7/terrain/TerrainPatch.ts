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

// 822 obf: bootstrap.bdz.r
type TerrainPatchRInstance = TerrainPatchRInstanceImpl;

// Candidate method: _bpm = addTile
// Candidate method: _bps = getSharedVertex
// Candidate method: _bpu = interpolateCentreVertex
// Candidate method: _bpz = addTriangle
// Candidate method: _bqc = addVertex
// Candidate method: _bqd = getVertexNormal
// Candidate method: _bqf = getCentreVertexNormal
// Candidate method: _bqh = uploadState
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bdz.o
const field_6368 = new Float32Array(4);
// 822 obf: bootstrap.bdz.z
let field_6369 = 0;
// 822 obf: bootstrap.bdz.v
let field_6370 = 0;
// 822 obf: bootstrap.bdz.a
const field_6371 = undefined;
// 822 obf: bootstrap.bdz.x
const field_6372 = undefined;
// 822 obf: bootstrap.bdz.A
const field_6373 = undefined;
// 822 obf: bootstrap.bdz.y
const field_6374 = undefined;
// 822 obf: bootstrap.bdz.g
let field_6375:
    | {
          // 822 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 822 obf: bootstrap.bdz.d
const field_6376 = new EffectList();
// 822 obf: bootstrap.bdz.n
const field_6377 = {
    // 822 obf: bootstrap.bdz._bna
    tileNormal: new Float32Array(3)
};
// 822 obf: bootstrap.bdz.m
const field_6378 = {
    // 822 obf: bootstrap.bdz._bna
    tileNormal: new Float32Array(3)
};
// 822 obf: bootstrap.bdz.j
const field_6379 = {
    // 822 obf: bootstrap.bdz._bna
    tileNormal: new Float32Array(3)
};
// 822 obf: bootstrap.bdz.b
const field_6380 = new Array<{ tileNormal: Float32Array }>(3);
field_6380[0] = field_6377;
field_6380[1] = field_6378;
field_6380[2] = field_6379;
// 822 obf: bootstrap.bdz.e
const field_6381 = new Float32Array(3);
// 822 obf: bootstrap.bdz.u
let field_6382 = new Float32Array(3);
// 822 obf: bootstrap.bdz.k
const field_6383 = {
    // 822 obf: bootstrap.bdz.x
    x: 0,
    // 822 obf: bootstrap.bdz.y
    y: 0,
    // 822 obf: bootstrap.bdz._bnc
    field_1519: 0
};
// 822 obf: bootstrap.bdz.i
const field_6384 = {};
// 822 obf: bootstrap.bdz.t
const field_6385 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 822 obf: bootstrap.bdz.h
let field_6386 = 0;
field_6386 += 12;
field_6386 += 6;
field_6386 += 2;
field_6386 += 48;
field_6386 += 4;
field_6386 += 3;
field_6386 += 1;
field_6386 += 4;
// 822 obf: bootstrap.bdz.s
let field_6387 = 0;
field_6387 += 12;
field_6387 += 4;
// 822 obf: bootstrap.bdz
export class TerrainPatch {
    // 822 obf: bootstrap.bdz._bnd
    field_3667: number;
    // 822 obf: bootstrap.bdz._bi
    field_236!: {
        method_595: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        method_414: () => unknown;
        method_946: () => unknown;
        setBlendState: (arg0: boolean) => void;
        field_696: unknown;
        method_596: () => void;
        method_597: (arg0: number) => void;
        method_329: () => void;
    };
    // 822 obf: bootstrap.bdz._bne
    tileResolution: number | undefined;
    // 822 obf: bootstrap.bdz._bnf
    tileUnit: number | undefined;
    // 822 obf: bootstrap.bdz._bng
    tiles:
        | {
              height: number;
              field_3668: {
                  method_3574: (
                      arg0: { field_3668: unknown; field_3669: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  method_3559: (arg0: { field_3668: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_3669: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 822 obf: bootstrap.bdz._bni
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 822 obf: bootstrap.bdz._bnk
    field_994: undefined;
    // 822 obf: bootstrap.bdz._bnm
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
    // 822 obf: bootstrap.bdz._bnn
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
    // 822 obf: bootstrap.bdz._bno
    field_995: boolean;
    // 822 obf: bootstrap.bdz._bnq
    faceCount: number;
    // 822 obf: bootstrap.bdz._bnr
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 822 obf: bootstrap.bdz._bns
    arrayBufferData: ArrayBuffer | undefined;
    // 822 obf: bootstrap.bdz._bnu
    field_694: number;
    // 822 obf: bootstrap.bdz._bnv
    arrayBufferId: WebGLBuffer | null | undefined;
    // 822 obf: bootstrap.bdz._bnw
    field_707!: Record<string, unknown>;
    // 822 obf: bootstrap.bdz._boc
    arrayBufferDataFloat: Float32Array | undefined;
    // 822 obf: bootstrap.bdz._boe
    field_3670: Uint16Array | undefined;
    // 822 obf: bootstrap.bdz._bog
    arrayBufferDataShort: Int16Array | undefined;
    // 822 obf: bootstrap.bdz._boh
    arrayBufferDataByte: Uint8Array | undefined;
    // 822 obf: bootstrap.bud._exp
    method_126!: typeof RenderResource.prototype.method_126;
    // 822 obf: bootstrap.bud._fwc
    method_129!: typeof RenderResource.prototype.method_129;
    // 822 obf: bootstrap.bud._kbw
    method_155!: typeof RenderResource.prototype.method_155;
    // 822 obf: bootstrap.bud._kby
    method_156!: typeof RenderResource.prototype.method_156;
    // 822 obf: bootstrap.bud._kbz
    method_157!: typeof RenderResource.prototype.method_157;
    // 822 obf: bootstrap.bud._elj
    method_128!: typeof RenderResource.prototype.method_128;
    // 822 obf: bootstrap.bud._kbr
    field_232: number | undefined;
    // 822 obf: bootstrap.bud._kbt
    field_233!: number;
    // 822 obf: bootstrap.bud._fvf
    field_234!: number;
    // 822 obf: bootstrap.bud._kbu
    field_235!: boolean;

    // 822 obf: bootstrap.bdz.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bne
        tileResolution?: number;
        // 822 obf: bootstrap._bnf
        tileUnit?: number;
        // 822 obf: bootstrap._bng
        tiles?: unknown;
        // 822 obf: bootstrap._bnm
        buildWorld: unknown;
        // 822 obf: bootstrap._bnr
        textureAtlasesInfo: unknown;
        // 822 obf: bootstrap._bi
        field_236?: unknown;
        // 822 obf: bootstrap._jvb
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
        this.field_3667 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_994 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_995 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_694 = 0;
        this.arrayBufferId = undefined;
        this.field_707 = {};
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_158
        );
    }

    // 822 obf: bootstrap.bdz._bg
    method_1(arg0: {
        // 822 obf: bootstrap._bne
        tileResolution?: number;
        // 822 obf: bootstrap._bnf
        tileUnit?: number;
        // 822 obf: bootstrap._bng
        tiles?: unknown;
        // 822 obf: bootstrap._bnm
        buildWorld: unknown;
        // 822 obf: bootstrap._bnr
        textureAtlasesInfo: unknown;
        // 822 obf: bootstrap._bi
        field_236?: unknown;
        // 822 obf: bootstrap._jvb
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
                      field_3668: {
                          method_3574: (
                              arg0: { field_3668: unknown; field_3669: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          method_3559: (arg0: { field_3668: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_3669: number;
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
            this.method_3560();
        } else if (arg0.field_236 !== undefined && arg0.serializedModel !== undefined) {
            this.field_236 = arg0.field_236 as {
                method_595: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                method_414: () => unknown;
                method_946: () => unknown;
                setBlendState: (arg0: boolean) => void;
                field_696: unknown;
                method_596: () => void;
                method_597: (arg0: number) => void;
                method_329: () => void;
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
            this.method_169();
        } else {
            throw new Error('770 ');
        }
    }

    // 822 obf: bootstrap.bdz._bny
    method_127(): number {
        if (this.field_995) {
            return this.field_694;
        } else {
            return 0;
        }
    }

    // 822 obf: bootstrap.bdz._jk
    method_150(): void {
        if (this.field_236 !== undefined) {
            const var1 = this.field_236.method_595();
            if (var1 !== undefined) {
                for (const var2 in this.field_707) {
                    var1.deleteVertexArrayOES(this.field_707[var2]);
                }
                this.field_707 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_150();
        }
        if (this.field_995) {
            this.field_236.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 822 obf: bootstrap.bdz._boa
    method_3560(): void {
        field_6369 = 0;
        field_6370 = 0;
        const var1 = this.buildWorld !== undefined ? field_6387 : field_6386;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_3670 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_3667] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 822 obf: bootstrap._bol
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_3667;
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
            field_6382[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_6382[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_6382[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            (field_6382 as Float32Array<ArrayBuffer> | number[]) = (
                vec3.normalize as ((arg0: typeof field_6382) => number[]) & typeof vec3.normalize
            )(field_6382);
            this.method_3562(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 822 obf: bootstrap._bol
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.method_3563(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_6370 * var1);
        if (this.faceCount > 0 && this.field_236 !== undefined) {
            this.method_169();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_3670 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 822 obf: bootstrap.bdz._bot
    method_3561(arg0?: {
        // 822 obf: bootstrap._hza
        field_740?: number;
        // 822 obf: bootstrap.texture
        texture?: unknown;
        // 822 obf: bootstrap._bov
        field_3657: number;
        // 822 obf: bootstrap._box
        textureSize: number;
        // 822 obf: bootstrap._boz
        field_3661: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.field_740 !== undefined && arg0.texture !== undefined) {
            arg0.field_3657 = this.method_3564(arg0.field_740, arg0.texture);
            arg0.textureSize = this.method_185(arg0.field_740, arg0.texture);
            arg0.field_3661 = this.method_3565(arg0.field_740);
        }
    }

    // 822 obf: bootstrap.bdz._bpa
    method_3562(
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
                field_6381[1] = 0;
                field_6381[0] = -var6;
                field_6381[2] = -var7;
                quat4.method_243(var2.rotation, field_6381);
                const var8 = {
                    x: field_6381[0] + var2.patchOrigin[0],
                    y: field_6381[2] + var2.patchOrigin[2]
                };
                field_6381[0] = -var6;
                field_6381[2] = var5 * var2.gridSize - var7;
                quat4.method_243(var2.rotation, field_6381);
                const var9 = {
                    x: field_6381[0] + var2.patchOrigin[0],
                    y: field_6381[2] + var2.patchOrigin[2]
                };
                field_6381[0] = var4 * var2.gridSize - var6;
                field_6381[2] = var5 * var2.gridSize - var7;
                quat4.method_243(var2.rotation, field_6381);
                const var10 = {
                    x: field_6381[0] + var2.patchOrigin[0],
                    y: field_6381[2] + var2.patchOrigin[2]
                };
                field_6381[0] = var4 * var2.gridSize - var6;
                field_6381[2] = -var7;
                quat4.method_243(var2.rotation, field_6381);
                const var11 = {
                    x: field_6381[0] + var2.patchOrigin[0],
                    y: field_6381[2] + var2.patchOrigin[2]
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

    // 822 obf: bootstrap.bdz._bpm
    method_3563(arg0: number, arg1: number): undefined;
    method_3563(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.field_3668.method_3574(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_3669 === TerrainConstants.field_3659;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.method_3561(
                        (
                            var2[var4] as Array<
                                | {
                                      // 822 obf: bootstrap._hza
                                      field_740?: number;
                                      // 822 obf: bootstrap.texture
                                      texture?: unknown;
                                      // 822 obf: bootstrap._bov
                                      field_3657: number;
                                      // 822 obf: bootstrap._box
                                      textureSize: number;
                                      // 822 obf: bootstrap._boz
                                      field_3661: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_3647: boolean }).field_3647;
                this.method_3569(
                    var2[var4] as {
                        field_3657: number;
                        textureSize: number;
                        field_3661: number;
                        x: number;
                        textureScale: number;
                        field_1519: number;
                        y: number;
                        tileNormal: number[];
                        materialRgba: number;
                        field_3645: number;
                        underwaterHeight: number;
                    }[],
                    var1.roofRemovable,
                    var6
                );
            }
        }
    }

    // 822 obf: bootstrap.bdz._bpo
    method_3564(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 822 obf: bootstrap._jta
                  method_184: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_195(arg0);
            if (var2 !== undefined && var2.method_106() && TextureManager.method_158()) {
                var1 = this.textureAtlasesInfo.method_208() as
                    | {
                          // 822 obf: bootstrap._jta
                          method_184: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_207() as
                    | {
                          // 822 obf: bootstrap._jta
                          method_184: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_184(arg1);
        }
    }

    // 822 obf: bootstrap.bdz._bpp
    method_185(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 822 obf: bootstrap._bpp
                  method_185: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_195(arg0);
            if (var2 !== undefined && var2.method_106() && TextureManager.method_158()) {
                var1 = this.textureAtlasesInfo.method_208() as
                    | {
                          // 822 obf: bootstrap._bpp
                          method_185: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_207() as
                    | {
                          // 822 obf: bootstrap._bpp
                          method_185: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_185(arg1);
        }
    }

    // 822 obf: bootstrap.bdz._bpr
    method_3565(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.method_195(arg0);
            if (var1 !== undefined && var1.method_106() && TextureManager.method_158()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 822 obf: bootstrap.bdz._bps
    method_3566(
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
            // 822 obf: bootstrap._bna
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap._hzd
            field_3646: unknown;
        }
    ): { x: number; y: number; field_1519: number; tileNormal: Float32Array };
    method_3566(
        this: TerrainPatch,
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
            // 822 obf: bootstrap._bna
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap._hzd
            field_3646: unknown;
        }
    ): { x: number; y: number; field_1519: number; tileNormal: Float32Array } {
        if (!arg5.field_3646) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.field_1519 = arg2 * this.tileUnit!;
            arg0.tileNormal = this.method_3572(arg0.tileNormal, arg1, arg2);
            (TerrainConstants.method_3555 as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) & typeof TerrainConstants.method_3555)(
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
                      // 822 obf: bootstrap._hzd
                      field_3646: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3559 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3559
            )(var1, var2, var3.field_3668.method_3559(var3, TerrainConstants.field_3652, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 822 obf: bootstrap._hzd
                      field_3646: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3559 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3559
            )(var1, var2, var4.field_3668.method_3559(var4, TerrainConstants.field_3654, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 822 obf: bootstrap._hzd
                      field_3646: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3559 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3559
            )(var1, var2, var5.field_3668.method_3559(var5, TerrainConstants.field_3653, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 822 obf: bootstrap._hzd
                      field_3646: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_3559 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_3559
            )(var1, var2, var6.field_3668.method_3559(var6, TerrainConstants.field_3655, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.field_1519 = arg2 * this.tileUnit!;
        arg0.tileNormal = this.method_3572(arg0.tileNormal, arg1, arg2);
        (TerrainConstants.method_3555 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof TerrainConstants.method_3555)(
            var2,
            arg0
        );
        return arg0;
    }

    // 822 obf: bootstrap.bdz._bpu
    method_3567(
        arg0: {
            // 822 obf: bootstrap.height
            height: number;
            // 822 obf: bootstrap._bpw
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
            // 822 obf: bootstrap._bna
            tileNormal: Float32Array;
            // 822 obf: bootstrap._bpw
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
        arg5.field_1519 = var2;
        arg5.tileNormal = this.method_3573(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.method_3555 as ((
                arg0: {
                    materialRgba: unknown;
                    field_740: unknown;
                    texture: unknown;
                    textureScale: unknown;
                    field_3645: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.method_3555
        )(
            arg6 as {
                materialRgba: unknown;
                field_740: unknown;
                texture: unknown;
                textureScale: unknown;
                field_3645: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 822 obf: bootstrap.bdz._bpy
    method_3568(arg0: { x: number; field_1519: number }[]): number {
        field_6383.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_6383.y = (arg0[0].field_1519 + arg0[1].field_1519 + arg0[2].field_1519) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.isPointInTriangle as ((arg0: typeof field_6383, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_6383, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.isPointInTriangle as ((arg0: typeof field_6383, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_6383, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_6383.x) * (var4.patchOrigin.x - field_6383.x) +
                (var4.patchOrigin.y - field_6383.y) * (var4.patchOrigin.y - field_6383.y);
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

    // 822 obf: bootstrap.bdz._bpz
    method_3569(
        arg0: {
            field_3657: number;
            textureSize: number;
            field_3661: number;
            x: number;
            textureScale: number;
            field_1519: number;
            y: number;
            tileNormal: number[];
            materialRgba: number;
            field_3645: number;
            underwaterHeight: number;
        }[],
        arg1: number,
        arg2: boolean
    ): void {
        const var1 = this.terrainRanges![arg1];
        if (this.buildWorld !== undefined) {
            const var2 = arg2 ? this.method_3568(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_6370++) {
                this.method_3570(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].field_3657, arg0[1].field_3657, arg0[2].field_3657];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].field_3661, arg0[1].field_3661, arg0[2].field_3661];
            for (let var7 = 0; var7 < 3; var7++, field_6370++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].field_1519 / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].field_1519 / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].field_1519 / this.tileUnit! / arg0[2].textureScale]
                ];
                this.method_3571(arg0[var7], var4, var5, field_6385[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 822 obf: bootstrap.bdz._bqa
    method_3570(
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
            // 822 obf: bootstrap._bna
            tileNormal: number[];
            // 822 obf: bootstrap._bpl
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_6369 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_6369 += 4;
        this.arrayBufferDataFloat![field_6369 / 4] = Math.floor(arg2 ?? arg0.y);
        field_6369 += 4;
        this.arrayBufferDataFloat![field_6369 / 4] = Math.floor(arg0.field_1519 - this.tileUnit!);
        field_6369 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = (vec3.method_231 as ((arg0: typeof field_6382, arg1: number[]) => number) & typeof vec3.method_231)(
                field_6382,
                arg0.tileNormal
            );
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_6369++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6369++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6369++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6369++] = var3 & 255;
    }

    // 822 obf: bootstrap.bdz._bqc
    method_3571(
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
            // 822 obf: bootstrap._bna
            tileNormal: ArrayLike<number>;
            // 822 obf: bootstrap._bpl
            materialRgba: number;
            // 822 obf: bootstrap._duz
            field_3645: number;
            // 822 obf: bootstrap._bpw
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_6369 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_6369 += 4;
        this.arrayBufferDataFloat![field_6369 / 4] = Math.floor(arg0.y);
        field_6369 += 4;
        this.arrayBufferDataFloat![field_6369 / 4] = Math.floor(arg0.field_1519 - this.tileUnit!);
        field_6369 += 4;
        this.arrayBufferDataShort![field_6369 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_6369 += 2;
        this.arrayBufferDataShort![field_6369 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_6369 += 2;
        this.arrayBufferDataShort![field_6369 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_6369 += 2;
        field_6369 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_6369 / 4] = var2;
            field_6369 += 4;
            this.arrayBufferDataFloat![field_6369 / 4] = var3;
            field_6369 += 4;
            this.arrayBufferDataFloat![field_6369 / 4] = var4;
            field_6369 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_6369 / 4] = var7;
            field_6369 += 4;
        }
        this.arrayBufferDataByte![field_6369++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_6369++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_6369++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_6369++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_6369++] = arg3[var8];
        }
        field_6369 += 1;
        this.arrayBufferDataByte![field_6369++] = (arg0.field_3645 >> 24) & 255;
        this.arrayBufferDataByte![field_6369++] = (arg0.field_3645 >> 16) & 255;
        this.arrayBufferDataByte![field_6369++] = (arg0.field_3645 >> 8) & 255;
        this.arrayBufferDataByte![field_6369++] = arg0.underwaterHeight * 255;
    }

    // 822 obf: bootstrap.bdz._bqd
    method_3572(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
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

    // 822 obf: bootstrap.bdz._bqf
    method_3573(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        let var1: Float32Array;

        const var2 = this.method_3572(arg0, arg1, arg2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, (1 - arg3) * (1 - arg4));
        var1 = this.method_3572(field_6381, arg1 + 1, arg2);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 - arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_3572(field_6381, arg1 + 1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_3572(field_6381, arg1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 - arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 4);
        return var2;
    }

    // 822 obf: bootstrap.bdz._bqh
    method_169(): void {
        this.field_694 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_236.gl.createBuffer();
        this.field_236.gl.bindBuffer(this.field_236.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_236.gl.bufferData(this.field_236.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_236.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_3670 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_995 = true;
    }

    // 822 obf: bootstrap.bdz._bdd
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

    // 822 obf: bootstrap.bdz._brc
    method_960(): void {
        field_6375 = ShaderType.field_442;
        field_6376.enable(EffectType.field_141);
        if (this.field_236.method_414()) {
            field_6376.enable(EffectType.field_142);
        }
    }

    // 822 obf: bootstrap.bdz._brd
    method_961(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_964(arg0, arg1, arg2, arg3);
        field_6376.enable(EffectType.field_127);
    }

    // 822 obf: bootstrap.bdz._brf
    method_962(): void {
        field_6375 = ShaderType.field_442;
        field_6376.enable(EffectType.field_141);
        if (this.field_236.method_414()) {
            field_6376.enable(EffectType.field_142);
        }
    }

    // 822 obf: bootstrap.bdz._brg
    method_963(): void {
        field_6375 = ShaderType.field_442;
        field_6376.enable(EffectType.field_141);
        field_6376.enable(EffectType.field_148);
        if (this.field_236.method_414()) {
            field_6376.enable(EffectType.field_142);
        }
    }

    // 822 obf: bootstrap.bdz._brh
    method_964(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_6375 = arg0;
        const var1 = EffectManager.getEffectState();
        if (arg1) {
            field_6376.enable(EffectType.field_140);
        } else {
            field_6376.enable(EffectType.field_140);
            field_6376.enable(EffectType.field_120);
            if (this.textureAtlasesInfo !== undefined) {
                field_6376.enable(EffectType.field_124);
                if (this.textureAtlasesInfo.method_577()) {
                    field_6376.enable(EffectType.field_125);
                }
            }
            if (arg2) {
                field_6376.enable(EffectType.field_131);
            }
            if (var1!.method_538(EffectId.field_384)) {
                field_6376.enable(EffectType.field_126);
                if (this.field_236.method_414()) {
                    field_6376.enable(EffectType.field_142);
                }
                const var2 = var1!.method_212(EffectId.field_384);
                ShadowQuality.method_412(field_6376, var2.method_426());
            }
            if (ReflectionManager.method_716()) {
                field_6376.enable(EffectType.field_138);
            }
            if (ReflectionManager.method_717()) {
                field_6376.enable(EffectType.field_139);
            }
            if (arg3 && var1!.method_538(EffectId.field_133)) {
                field_6376.enable(EffectType.field_133);
            }
            const var3 = var1!.method_212(EffectId.field_383);
            if ((var3 as { method_521: () => number }).method_521() > 0) {
                field_6376.enable(EffectType.field_122);
            }
            if (var1!.method_538(EffectId.field_149)) {
                field_6376.enable(EffectType.field_149);
            }
        }
    }

    // 822 obf: bootstrap.bdz._jd
    method_334(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._jgw
            viewMatrix: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 822 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_538(EffectId.field_384);
        const var4 = var2!.method_538(EffectId.field_127);
        const var5 = var2!.method_285(EffectId.field_384);
        const var6 = var2!.method_285(EffectId.field_127);
        const var7 = var2!.method_285(EffectId.field_393);
        const var8 = var2!.method_285(EffectId.field_148);
        let var9 = false;
        if (var2!.method_538(EffectId.field_385)) {
            const var10 = var2!.method_212(EffectId.field_385);
            if ((var10 as { method_509: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_509(arg3, this.tileUnit! * this.tileResolution!, arg2.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_716());

        field_6375 = undefined;
        field_6376.method_33();
        if (var5) {
            this.method_960();
        } else if (var6) {
            this.method_961(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_962();
        } else if (var8) {
            this.method_963();
        } else {
            this.method_964(arg8, var1, var9, arg6);
            if (this.field_236.method_946()) {
                field_6376.enable(EffectType.field_127);
            }
        }

        let var12: unknown = ShaderManager.getShader(field_6375!.id, field_6376);
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            this.method_965(arg0, arg0.drawRenderPassType, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_148 && arg0.isDrawGathering(RenderPassType.field_148)) {
            field_6376.method_33();
            this.method_963();
            var12 = ShaderManager.getShader(field_6375!.id, field_6376);
            this.method_965(arg0, RenderPassType.field_148, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_393 && arg0.isDrawGathering(RenderPassType.field_393)) {
            field_6376.method_33();
            this.method_962();
            var12 = ShaderManager.getShader(field_6375!.id, field_6376);
            this.method_965(arg0, RenderPassType.field_393, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_127 && arg0.isDrawGathering(RenderPassType.field_127)) {
            field_6376.method_33();
            this.method_961(arg8, var1, var9, arg6);
            var12 = ShaderManager.getShader(field_6375!.id, field_6376);
            this.method_965(arg0, RenderPassType.field_127, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 822 obf: bootstrap.bdz._brj
    method_965(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._jgw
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
    method_965(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._jgw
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_442, method_4943);
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_212(EffectId.field_383);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_502;
        (var1 as { field_698: unknown }).field_698 = var3;
        (var1 as { field_3662: unknown }).field_3662 = arg2;
        (
            var1 as {
                field_495: {
                    // 822 obf: bootstrap._jgw
                    viewMatrix: unknown;
                };
            }
        ).field_495 = arg3;
        (var1 as { field_700: unknown }).field_700 = arg4;
        (var1 as { field_819: unknown }).field_819 = arg5;
        (var1 as { field_701: unknown }).field_701 = arg6;
        (var1 as { field_3663: unknown }).field_3663 = arg7;
        (var1 as { field_3664: unknown }).field_3664 = arg8;
        (var1 as { field_3665: boolean }).field_3665 = arg9;
        (var1 as { field_817: unknown }).field_817 = arg10;
        (var1 as { field_3666: boolean }).field_3666 = arg11;
        arg0.append2(arg1, var1);
    }

    // 822 obf: bootstrap.bdz._brp
    method_601(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 822 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_538(EffectId.field_384);
        const var4 = var2!.method_538(EffectId.field_127);
        const var5 = var2!.method_285(EffectId.field_384);
        const var6 = var2!.method_285(EffectId.field_127);
        const var7 = var2!.method_285(EffectId.field_393);
        const var8 = var2!.method_285(EffectId.field_148);
        let var9 = false;
        if (var2!.method_538(EffectId.field_385)) {
            const var10 = var2!.method_212(EffectId.field_385);
            if ((var10 as { method_509: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_509(arg1, this.tileUnit! * this.tileResolution!, arg0.viewMatrix)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_716());
        field_6375 = undefined;
        field_6376.method_33();
        if (var5) {
            this.method_960();
        } else if (var6) {
            this.method_961(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_962();
        } else if (var8) {
            this.method_963();
        } else {
            this.method_964(arg6, var1, var9, arg4);
            if (this.field_236.method_946()) {
                field_6376.enable(EffectType.field_127);
            }
        }

        const var12 = ShaderManager.getShader(field_6375!.id, field_6376);
        (
            this.method_741 as ((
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
                typeof this.method_741
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 822 obf: bootstrap.bdz._brr
    method_741(
        arg0: {
            // 822 obf: bootstrap._jhc
            method_618: (arg0: {
                method_198: () => { isEnabled: (arg0: unknown) => unknown };
                method_312: (arg0: number) => unknown;
                method_197: (arg0: unknown, arg1: unknown) => void;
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
        const var1 = this.field_236.gl;
        const var2 = EffectManager.getEffectState();
        this.field_236.setBlendState(arg8);
        const var3 = arg7.method_198();
        let var4 = this.field_236.method_595();
        let var5 = this.field_707[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.method_324(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_707[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_362.id));
                if (!var3.isEnabled(EffectType.field_127) && var3.isEnabled(EffectType.field_140)) {
                    var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_364.id));
                }
                if (var3.isEnabled(EffectType.field_127) || var3.isEnabled(EffectType.field_119) || var3.isEnabled(EffectType.field_120)) {
                    var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_363.id));
                }
                if (!var3.isEnabled(EffectType.field_127) && var3.isEnabled(EffectType.field_124)) {
                    var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_369.id));
                    var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_371.id));
                    var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_373.id));
                    var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_367.id));
                }
                if (!var3.isEnabled(EffectType.field_127) && var3.isEnabled(EffectType.field_132)) {
                    var1.enableVertexAttribArray(arg7.method_312(ShaderElement.field_377.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_236.gl.vertexAttribPointer(arg7.method_312(ShaderElement.field_362.id), 3, var1.FLOAT, false, field_6387, 0);
                if (!var3.isEnabled(EffectType.field_127)) {
                    this.field_236.gl.vertexAttribPointer(
                        arg7.method_312(ShaderElement.field_364.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_6387,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_362.id), 3, var1.FLOAT, false, field_6386, 0);
                if (var3.isEnabled(EffectType.field_127) || var3.isEnabled(EffectType.field_119) || var3.isEnabled(EffectType.field_120)) {
                    var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_363.id), 3, var1.SHORT, true, field_6386, 12);
                }
                if (!var3.isEnabled(EffectType.field_127)) {
                    if (var3.isEnabled(EffectType.field_140)) {
                        var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_364.id), 4, var1.UNSIGNED_BYTE, true, field_6386, 68);
                    }
                    if (var3.isEnabled(EffectType.field_124)) {
                        var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_369.id), 4, var1.FLOAT, false, field_6386, 20);
                        var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_371.id), 4, var1.FLOAT, false, field_6386, 36);
                        var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_373.id), 4, var1.FLOAT, false, field_6386, 52);
                        var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_367.id), 3, var1.UNSIGNED_BYTE, false, field_6386, 72);
                    }
                    if (var3.isEnabled(EffectType.field_132)) {
                        var1.vertexAttribPointer(arg7.method_312(ShaderElement.field_377.id), 4, var1.UNSIGNED_BYTE, false, field_6386, 76);
                    }
                }
            }
        }
        arg0.method_618(
            arg7 as {
                method_198: () => { isEnabled: (arg0: unknown) => unknown };
                method_312: (arg0: number) => unknown;
                method_197: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.method_197(ShaderElement.field_245, arg1);
        if (!var3.isEnabled(EffectType.field_127) && var3.isEnabled(EffectType.field_124)) {
            (
                TextureAtlasManager.method_206 as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.method_206
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_148) && !var3.isEnabled(EffectType.field_141) && (!var3.isEnabled(EffectType.field_127) || var3.isEnabled(EffectType.field_119) || var3.isEnabled(EffectType.field_120))) {
            arg7.method_197(ShaderElement.field_246, arg2);
            if (!var3.isEnabled(EffectType.field_127)) {
                var2!.method_331(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_127)) {
            if (var3.isEnabled(EffectType.field_140)) {
                if (arg3 !== undefined) {
                    arg7.method_197(ShaderElement.field_330, arg3);
                } else {
                    arg7.method_197(ShaderElement.field_330, field_6368);
                }
            }
            if (var3.isEnabled(EffectType.field_126)) {
                const var6 = var2!.method_212(EffectId.field_384);
                arg7.method_197(ShaderElement.field_266, var6.method_432());
                var6.method_435(arg7);
            }
            if (var3.isEnabled(EffectType.field_149)) {
                var2!.method_539(EffectId.field_149, arg7);
            }
            if (var3.isEnabled(EffectType.field_131)) {
                var2!.method_539(EffectId.field_385, arg7);
            }
            if (var3.isEnabled(EffectType.field_122)) {
                var2!.method_539(EffectId.field_383, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_133)) {
            var2!.method_539(EffectId.field_133, arg7);
        }
        if (var3.isEnabled(EffectType.field_138)) {
            arg7.method_197(ShaderElement.field_313, ReflectionManager.method_705());
        }
        if (var3.isEnabled(EffectType.field_139)) {
            arg7.method_197(ShaderElement.field_314, ReflectionManager.method_705());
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
        var1.drawArrays(this.field_236.field_696 as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_236.method_596();
        this.field_236.method_597(this.faceCount);
        this.field_236.method_329();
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
// 822 obf: bootstrap.bdz.r
class TerrainPatchRInstanceImpl {
    // 822 obf: bootstrap.bdz.r._bqi
    shaderTypeID: number;
    // 822 obf: bootstrap.bdz.r._bqj
    terrainPatch:
        | {
              method_741: (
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
    // 822 obf: bootstrap.bdz.r._bql
    field_698: { method_522: (arg0: undefined) => void } | undefined;
    // 822 obf: bootstrap.bdz.r._bqn
    field_3662: undefined;
    // 822 obf: bootstrap.bdz.r._bqo
    field_495: undefined;
    // 822 obf: bootstrap.bdz.r._bqq
    field_700: undefined;
    // 822 obf: bootstrap.bdz.r._bqs
    field_819: undefined;
    // 822 obf: bootstrap.bdz.r._bqu
    field_701: undefined;
    // 822 obf: bootstrap.bdz.r._bqw
    field_3663: undefined;
    // 822 obf: bootstrap.bdz.r._bqx
    field_3664: undefined;
    // 822 obf: bootstrap.bdz.r._bqy
    field_3665: undefined;
    // 822 obf: bootstrap.bdz.r._bqz
    field_817: undefined;
    // 822 obf: bootstrap.bdz.r._brb
    field_3666: undefined;
    // 822 obf: bootstrap.nf._dxe
    field_480: unknown;
    // 822 obf: bootstrap.nf._brl
    drawEyeDepth!: number;
    // 822 obf: bootstrap.nf._gbt
    field_482!: boolean;
    // 822 obf: bootstrap.nf._osy
    field_483!: number;
    // 822 obf: bootstrap.nf._gbu
    field_484!: boolean;

    // 822 obf: bootstrap.bdz.r.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainPatchRInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_442.id;
        this.terrainPatch = undefined;
        this.field_698 = undefined;
        this.field_3662 = undefined;
        this.field_495 = undefined;
        this.field_700 = undefined;
        this.field_819 = undefined;
        this.field_701 = undefined;
        this.field_3663 = undefined;
        this.field_3664 = undefined;
        this.field_3665 = undefined;
        this.field_817 = undefined;
        this.field_3666 = undefined;
    }

    // 822 obf: bootstrap.bdz.r._bcg
    execute(): void {
        this.field_698!.method_522(this.field_3662);
        this.terrainPatch!.method_741(
            this.field_495,
            this.field_700,
            this.field_819,
            this.field_701,
            this.field_3663,
            this.field_3664,
            this.field_3665,
            this.field_817,
            this.field_3666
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

// 822 obf: bootstrap.bdz.c
const method_4943 = () => {
    return new TerrainPatchRInstanceImpl();
};

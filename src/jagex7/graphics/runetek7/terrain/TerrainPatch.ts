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

// 831 obf: bootstrap.bfo.u
type TerrainPatchUInstance = TerrainPatchUInstanceImpl;

// Candidate method: _bqp = addTile
// Candidate method: _bqt = getSharedVertex
// Candidate method: _bqu = interpolateCentreVertex
// Candidate method: _bqx = addTriangle
// Candidate method: _bqz = addVertex
// Candidate method: _bra = getVertexNormal
// Candidate method: _brc = getCentreVertexNormal
// Candidate method: _bre = uploadState
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.bfo.s
const field_6071 = new Float32Array(4);
// 831 obf: bootstrap.bfo.A
let field_6072 = 0;
// 831 obf: bootstrap.bfo.x
let field_6073 = 0;
// 831 obf: bootstrap.bfo.k
const field_6074 = undefined;
// 831 obf: bootstrap.bfo.g
const field_6075 = undefined;
// 831 obf: bootstrap.bfo.j
const field_6076 = undefined;
// 831 obf: bootstrap.bfo.h
const field_6077 = undefined;
// 831 obf: bootstrap.bfo.b
let field_6078:
    | {
          // 831 obf: bootstrap.id
          id: number;
      }
    | undefined;
// 831 obf: bootstrap.bfo.a
const field_6079 = new EffectList();
// 831 obf: bootstrap.bfo.r
const field_6080 = {
    // 831 obf: bootstrap.bfo._boa
    tileNormal: new Float32Array(3)
};
// 831 obf: bootstrap.bfo.q
const field_6081 = {
    // 831 obf: bootstrap.bfo._boa
    tileNormal: new Float32Array(3)
};
// 831 obf: bootstrap.bfo.n
const field_6082 = {
    // 831 obf: bootstrap.bfo._boa
    tileNormal: new Float32Array(3)
};
// 831 obf: bootstrap.bfo.c
const field_6083 = new Array<{ tileNormal: Float32Array }>(3);
field_6083[0] = field_6080;
field_6083[1] = field_6081;
field_6083[2] = field_6082;
// 831 obf: bootstrap.bfo.e
const field_6084 = new Float32Array(3);
// 831 obf: bootstrap.bfo.z
let field_6085 = new Float32Array(3);
// 831 obf: bootstrap.bfo.o
const field_6086 = {
    // 831 obf: bootstrap.bfo.x
    x: 0,
    // 831 obf: bootstrap.bfo.y
    y: 0,
    // 831 obf: bootstrap.bfo._bob
    field_1989: 0
};
// 831 obf: bootstrap.bfo.m
const field_6087 = {};
// 831 obf: bootstrap.bfo.y
const field_6088 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
// 831 obf: bootstrap.bfo.i
let field_6089 = 0;
field_6089 += 12;
field_6089 += 6;
field_6089 += 2;
field_6089 += 48;
field_6089 += 4;
field_6089 += 3;
field_6089 += 1;
field_6089 += 4;
// 831 obf: bootstrap.bfo.v
let field_6090 = 0;
field_6090 += 12;
field_6090 += 4;
// 831 obf: bootstrap.bfo
export class TerrainPatch {
    // 831 obf: bootstrap.bfo._bod
    field_3443: number;
    // 831 obf: bootstrap.bfo._bh
    field_936!: {
        method_840: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        gl: WebGLRenderingContext;
        method_521: () => unknown;
        method_1031: () => unknown;
        setBlendState: (arg0: boolean) => void;
        field_1348: unknown;
        method_841: () => void;
        method_842: (arg0: number) => void;
        method_484: () => void;
    };
    // 831 obf: bootstrap.bfo._boe
    tileResolution: number | undefined;
    // 831 obf: bootstrap.bfo._bog
    tileUnit: number | undefined;
    // 831 obf: bootstrap.bfo._boi
    tiles:
        | {
              height: number;
              field_3444: {
                  method_2826: (
                      arg0: { field_3444: unknown; field_3445: unknown; roofRemovable: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: TerrainPatch
                  ) => unknown[];
                  method_2791: (arg0: { field_3444: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
              };
              field_3445: number;
              roofRemovable: number;
          }[][]
        | undefined;
    // 831 obf: bootstrap.bfo._bok
    terrainRanges: { firstVertex: number; faceOffset: number; triangleCount: number }[] | undefined;
    // 831 obf: bootstrap.bfo._bom
    field_1128: undefined;
    // 831 obf: bootstrap.bfo._boo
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
    // 831 obf: bootstrap.bfo._bop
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
    // 831 obf: bootstrap.bfo._boq
    field_1510: boolean;
    // 831 obf: bootstrap.bfo._bor
    faceCount: number;
    // 831 obf: bootstrap.bfo._bot
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    // 831 obf: bootstrap.bfo._bou
    arrayBufferData: ArrayBuffer | undefined;
    // 831 obf: bootstrap.bfo._bov
    field_1346: number;
    // 831 obf: bootstrap.bfo._box
    arrayBufferId: WebGLBuffer | null | undefined;
    // 831 obf: bootstrap.bfo._boy
    field_1359!: Record<string, unknown>;
    // 831 obf: bootstrap.bfo._bpf
    arrayBufferDataFloat: Float32Array | undefined;
    // 831 obf: bootstrap.bfo._bph
    field_3446: Uint16Array | undefined;
    // 831 obf: bootstrap.bfo._bpj
    arrayBufferDataShort: Int16Array | undefined;
    // 831 obf: bootstrap.bfo._bpk
    arrayBufferDataByte: Uint8Array | undefined;
    // 831 obf: bootstrap.cad._eyf
    method_178!: typeof RenderResource.prototype.method_178;
    // 831 obf: bootstrap.cad._fxa
    method_181!: typeof RenderResource.prototype.method_181;
    // 831 obf: bootstrap.cad._khq
    method_417!: typeof RenderResource.prototype.method_417;
    // 831 obf: bootstrap.cad._khr
    method_418!: typeof RenderResource.prototype.method_418;
    // 831 obf: bootstrap.cad._khs
    method_419!: typeof RenderResource.prototype.method_419;
    // 831 obf: bootstrap.cad._elq
    method_180!: typeof RenderResource.prototype.method_180;
    // 831 obf: bootstrap.cad._khl
    field_1018: number | undefined;
    // 831 obf: bootstrap.cad._khm
    field_1019!: number;
    // 831 obf: bootstrap.cad._fwc
    field_1020!: number;
    // 831 obf: bootstrap.cad._kho
    field_1021!: boolean;

    // 831 obf: bootstrap.bfo.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._boe
        tileResolution?: number;
        // 831 obf: bootstrap._bog
        tileUnit?: number;
        // 831 obf: bootstrap._boi
        tiles?: unknown;
        // 831 obf: bootstrap._boo
        buildWorld: unknown;
        // 831 obf: bootstrap._bot
        textureAtlasesInfo: unknown;
        // 831 obf: bootstrap._bh
        field_936?: unknown;
        // 831 obf: bootstrap._kat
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
        this.field_3443 = 0;

        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.terrainRanges = undefined;
        this.field_1128 = undefined;
        this.buildWorld = undefined;
        this.waterPatches = undefined;
        this.field_1510 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.field_1346 = 0;
        this.arrayBufferId = undefined;
        this.field_1359 = {};
        this.method_21(arg0);
        (BrowserRuntime.method_36 as (arg0: TerrainPatch, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_859
        );
    }

    // 831 obf: bootstrap.bfo._bg
    method_21(arg0: {
        // 831 obf: bootstrap._boe
        tileResolution?: number;
        // 831 obf: bootstrap._bog
        tileUnit?: number;
        // 831 obf: bootstrap._boi
        tiles?: unknown;
        // 831 obf: bootstrap._boo
        buildWorld: unknown;
        // 831 obf: bootstrap._bot
        textureAtlasesInfo: unknown;
        // 831 obf: bootstrap._bh
        field_936?: unknown;
        // 831 obf: bootstrap._kat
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
                      field_3444: {
                          method_2826: (
                              arg0: { field_3444: unknown; field_3445: unknown; roofRemovable: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: TerrainPatch
                          ) => unknown[];
                          method_2791: (arg0: { field_3444: unknown }, arg1: number, arg2: TerrainPatch) => unknown;
                      };
                      field_3445: number;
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
            this.method_2813();
        } else if (arg0.field_936 !== undefined && arg0.serializedModel !== undefined) {
            this.field_936 = arg0.field_936 as {
                method_840: () => { deleteVertexArrayOES: (arg0: unknown) => void };
                gl: WebGLRenderingContext;
                method_521: () => unknown;
                method_1031: () => unknown;
                setBlendState: (arg0: boolean) => void;
                field_1348: unknown;
                method_841: () => void;
                method_842: (arg0: number) => void;
                method_484: () => void;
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
            this.method_446();
        } else {
            throw new Error('33 ');
        }
    }

    // 831 obf: bootstrap.bfo._bpa
    method_179(): number {
        if (this.field_1510) {
            return this.field_1346;
        } else {
            return 0;
        }
    }

    // 831 obf: bootstrap.bfo._je
    method_420(): void {
        if (this.field_936 !== undefined) {
            const var1 = this.field_936.method_840();
            if (var1 !== undefined) {
                for (const var2 in this.field_1359) {
                    var1.deleteVertexArrayOES(this.field_1359[var2]);
                }
                this.field_1359 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_420();
        }
        if (this.field_1510) {
            this.field_936.gl.deleteBuffer(this.arrayBufferId!);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    // 831 obf: bootstrap.bfo._bpc
    method_2813(): void {
        field_6072 = 0;
        field_6073 = 0;
        const var1 = this.buildWorld !== undefined ? field_6090 : field_6089;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution! * this.tileResolution! * 12 * var1);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.field_3446 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);
        const var2 = 0;
        this.faceCount = 0;
        this.terrainRanges = new Array<{ firstVertex: number; faceOffset: number; triangleCount: number }>(1);
        this.terrainRanges[this.field_3443] = {
            firstVertex: 0,
            faceOffset: 0,
            triangleCount: 0
        };
        for (let var3 = 1; var3 < this.tileResolution! + 1; var3++) {
            for (let var4 = 1; var4 < this.tileResolution! + 1; var4++) {
                const var5: {
                    // 831 obf: bootstrap._bpq
                    roofRemovable: number;
                } = this.tiles![var4][var3];
                if (var5 !== undefined) {
                    if (var5.roofRemovable === undefined) {
                        var5.roofRemovable = this.field_3443;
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
            field_6085[0] = this.buildWorld.worldMap3DViewLightingX as number;
            field_6085[1] = this.buildWorld.worldMap3DViewLightingY as number;
            field_6085[2] = this.buildWorld.worldMap3DViewLightingZ as number;
            (field_6085 as Float32Array<ArrayBuffer> | number[]) = (
                vec3.normalize as ((arg0: typeof field_6085) => number[]) & typeof vec3.normalize
            )(field_6085);
            this.method_2815(this.buildWorld.waterPatches);
        }
        for (let var6 = 0; var6 < this.terrainRanges.length; var6++) {
            for (let var7 = 1; var7 < this.tileResolution! + 1; var7++) {
                for (let var8 = 1; var8 < this.tileResolution! + 1; var8++) {
                    const var9: {
                        // 831 obf: bootstrap._bpq
                        roofRemovable: number;
                    } = this.tiles![var8][var7];
                    if (var9 !== undefined && var9.roofRemovable === var6) {
                        this.method_2816(var8, var7);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, field_6073 * var1);
        if (this.faceCount > 0 && this.field_936 !== undefined) {
            this.method_446();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_3446 = undefined;
        this.arrayBufferDataShort = undefined;
        this.waterPatches = undefined;
    }

    // 831 obf: bootstrap.bfo._bpu
    method_2814(arg0?: {
        // 831 obf: bootstrap._ies
        field_1383?: number;
        // 831 obf: bootstrap.texture
        texture?: unknown;
        // 831 obf: bootstrap._bpw
        field_3357: number;
        // 831 obf: bootstrap._bpy
        textureSize: number;
        // 831 obf: bootstrap._bqa
        field_3437: number;
    }): void {
        if (arg0 !== undefined && arg0 !== null && arg0.field_1383 !== undefined && arg0.texture !== undefined) {
            arg0.field_3357 = this.method_2817(arg0.field_1383, arg0.texture);
            arg0.textureSize = this.method_772(arg0.field_1383, arg0.texture);
            arg0.field_3437 = this.method_2818(arg0.field_1383);
        }
    }

    // 831 obf: bootstrap.bfo._bqc
    method_2815(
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
                field_6084[1] = 0;
                field_6084[0] = -var6;
                field_6084[2] = -var7;
                quat4.method_368(var2.rotation, field_6084);
                const var8 = {
                    x: field_6084[0] + var2.patchOrigin[0],
                    y: field_6084[2] + var2.patchOrigin[2]
                };
                field_6084[0] = -var6;
                field_6084[2] = var5 * var2.gridSize - var7;
                quat4.method_368(var2.rotation, field_6084);
                const var9 = {
                    x: field_6084[0] + var2.patchOrigin[0],
                    y: field_6084[2] + var2.patchOrigin[2]
                };
                field_6084[0] = var4 * var2.gridSize - var6;
                field_6084[2] = var5 * var2.gridSize - var7;
                quat4.method_368(var2.rotation, field_6084);
                const var10 = {
                    x: field_6084[0] + var2.patchOrigin[0],
                    y: field_6084[2] + var2.patchOrigin[2]
                };
                field_6084[0] = var4 * var2.gridSize - var6;
                field_6084[2] = -var7;
                quat4.method_368(var2.rotation, field_6084);
                const var11 = {
                    x: field_6084[0] + var2.patchOrigin[0],
                    y: field_6084[2] + var2.patchOrigin[2]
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

    // 831 obf: bootstrap.bfo._bqp
    method_2816(arg0: number, arg1: number): undefined;
    method_2816(this: TerrainPatch, arg0: number, arg1: number): undefined {
        const var1 = this.tiles![arg0][arg1];
        if (var1 === undefined) {
            return;
        }
        const var2 = var1.field_3444.method_2826(var1, arg0, arg1, this);
        if (var2 !== undefined) {
            const var3 = var1.field_3445 === TerrainConstants.field_3359;
            for (let var4 = 0; var4 < var2.length; var4++) {
                if (var2[var4] === undefined) {
                    continue;
                }
                for (let var5 = 0; var5 < 3; var5++) {
                    this.method_2814(
                        (
                            var2[var4] as Array<
                                | {
                                      // 831 obf: bootstrap._ies
                                      field_1383?: number;
                                      // 831 obf: bootstrap.texture
                                      texture?: unknown;
                                      // 831 obf: bootstrap._bpw
                                      field_3357: number;
                                      // 831 obf: bootstrap._bpy
                                      textureSize: number;
                                      // 831 obf: bootstrap._bqa
                                      field_3437: number;
                                  }
                                | undefined
                            >
                        )[var5]
                    );
                }
                const var6 = var3 || (var2[var4] as { field_3347: boolean }).field_3347;
                this.method_2822(
                    var2[var4] as {
                        field_3357: number;
                        textureSize: number;
                        field_3437: number;
                        x: number;
                        textureScale: number;
                        field_1989: number;
                        y: number;
                        tileNormal: number[];
                        materialRgba: number;
                        field_3345: number;
                        underwaterHeight: number;
                    }[],
                    var1.roofRemovable,
                    var6
                );
            }
        }
    }

    // 831 obf: bootstrap.bfo._bqq
    method_2817(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 831 obf: bootstrap._jyv
                  method_771: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_756(arg0);
            if (var2 !== undefined && var2.method_744() && TextureManager.method_435()) {
                var1 = this.textureAtlasesInfo.method_825() as
                    | {
                          // 831 obf: bootstrap._jyv
                          method_771: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_824() as
                    | {
                          // 831 obf: bootstrap._jyv
                          method_771: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_771(arg1);
        }
    }

    // 831 obf: bootstrap.bfo._bqr
    method_772(arg0: number, arg1: unknown): number {
        let var1:
            | {
                  // 831 obf: bootstrap._bqr
                  method_772: (arg0: unknown) => number;
              }
            | undefined = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const var2 = MaterialManager.method_756(arg0);
            if (var2 !== undefined && var2.method_744() && TextureManager.method_435()) {
                var1 = this.textureAtlasesInfo.method_825() as
                    | {
                          // 831 obf: bootstrap._bqr
                          method_772: (arg0: unknown) => number;
                      }
                    | undefined;
            } else {
                var1 = this.textureAtlasesInfo.method_824() as
                    | {
                          // 831 obf: bootstrap._bqr
                          method_772: (arg0: unknown) => number;
                      }
                    | undefined;
            }
        }
        if (var1 === undefined) {
            return -1;
        } else {
            return var1.method_772(arg1);
        }
    }

    // 831 obf: bootstrap.bfo._bqs
    method_2818(arg0: number): number {
        if (this.textureAtlasesInfo !== undefined) {
            const var1 = MaterialManager.method_756(arg0);
            if (var1 !== undefined && var1.method_744() && TextureManager.method_435()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    // 831 obf: bootstrap.bfo._bqt
    method_2819(
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
            // 831 obf: bootstrap._boa
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap._ieu
            field_3346: unknown;
        }
    ): { x: number; y: number; field_1989: number; tileNormal: Float32Array };
    method_2819(
        this: TerrainPatch,
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
            // 831 obf: bootstrap._boa
            tileNormal: Float32Array;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap._ieu
            field_3346: unknown;
        }
    ): { x: number; y: number; field_1989: number; tileNormal: Float32Array } {
        if (!arg5.field_3346) {
            arg0.x = arg1 * this.tileUnit!;
            arg0.y = this.tiles![arg1][arg2].height;
            arg0.field_1989 = arg2 * this.tileUnit!;
            arg0.tileNormal = this.method_2824(arg0.tileNormal, arg1, arg2);
            (TerrainConstants.method_2787 as ((arg0_2: typeof arg5, arg1: typeof arg0) => void) & typeof TerrainConstants.method_2787)(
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
                      // 831 obf: bootstrap._ieu
                      field_3346: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2791 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2791
            )(var1, var2, var3.field_3444.method_2791(var3, TerrainConstants.field_3352, this));
            var1 = false;
        }
        const var4 = this.tiles![arg1 - 1][arg2 - 1];
        if (var4 !== undefined) {
            (var2 as
                | {
                      // 831 obf: bootstrap._ieu
                      field_3346: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2791 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2791
            )(var1, var2, var4.field_3444.method_2791(var4, TerrainConstants.field_3354, this));
            var1 = false;
        }
        const var5 = this.tiles![arg1][arg2 - 1];
        if (var5 !== undefined) {
            (var2 as
                | {
                      // 831 obf: bootstrap._ieu
                      field_3346: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2791 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2791
            )(var1, var2, var5.field_3444.method_2791(var5, TerrainConstants.field_3353, this));
            var1 = false;
        }
        const var6 = this.tiles![arg1 - 1][arg2];
        if (var6 !== undefined) {
            (var2 as
                | {
                      // 831 obf: bootstrap._ieu
                      field_3346: unknown;
                  }
                | { priority: unknown }) = (
                TerrainConstants.method_2791 as ((arg0: boolean, arg1: typeof var2, arg2: unknown) => { priority: unknown }) &
                    typeof TerrainConstants.method_2791
            )(var1, var2, var6.field_3444.method_2791(var6, TerrainConstants.field_3355, this));
            var1 = false;
        }
        arg0.x = arg1 * this.tileUnit!;
        arg0.y = this.tiles![arg1][arg2].height;
        arg0.field_1989 = arg2 * this.tileUnit!;
        arg0.tileNormal = this.method_2824(arg0.tileNormal, arg1, arg2);
        (TerrainConstants.method_2787 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof TerrainConstants.method_2787)(
            var2,
            arg0
        );
        return arg0;
    }

    // 831 obf: bootstrap.bfo._bqu
    method_2820(
        arg0: {
            // 831 obf: bootstrap.height
            height: number;
            // 831 obf: bootstrap._bqv
            underwaterHeight: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
            // 831 obf: bootstrap._boa
            tileNormal: Float32Array;
            // 831 obf: bootstrap._bqv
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
        arg5.field_1989 = var2;
        arg5.tileNormal = this.method_2825(arg5.tileNormal, arg1, arg2, arg3, arg4);
        (
            TerrainConstants.method_2787 as ((
                arg0: {
                    materialRgba: unknown;
                    field_1383: unknown;
                    texture: unknown;
                    textureScale: unknown;
                    field_3345: unknown;
                    underwaterHeight: unknown;
                },
                arg1: typeof arg5
            ) => void) &
                typeof TerrainConstants.method_2787
        )(
            arg6 as {
                materialRgba: unknown;
                field_1383: unknown;
                texture: unknown;
                textureScale: unknown;
                field_3345: unknown;
                underwaterHeight: unknown;
            },
            arg5
        );
        arg5.underwaterHeight = var5;
    }

    // 831 obf: bootstrap.bfo._bqw
    method_2821(arg0: { x: number; field_1989: number }[]): number {
        field_6086.x = (arg0[0].x + arg0[1].x + arg0[2].x) / 3;
        field_6086.y = (arg0[0].field_1989 + arg0[1].field_1989 + arg0[2].field_1989) / 3;
        let var1 = -1;
        let var2 = Number.MAX_VALUE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            const var4 = this.waterPatches![var3];
            if ((IntersectionTests.isPointInTriangle as ((arg0: typeof field_6086, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_6086, var4.vertexA as { x: number; y: number }, var4.vertexB, var4.vertexC) || (IntersectionTests.isPointInTriangle as ((arg0: typeof field_6086, arg1: { x: number; y: number }, arg2: unknown, arg3: unknown) => boolean) & typeof IntersectionTests.isPointInTriangle)(field_6086, var4.vertexA as { x: number; y: number }, var4.vertexC, var4.vertexD)) {
                return var4.materialRgba;
            }
            const var5 =
                (var4.patchOrigin.x - field_6086.x) * (var4.patchOrigin.x - field_6086.x) +
                (var4.patchOrigin.y - field_6086.y) * (var4.patchOrigin.y - field_6086.y);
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

    // 831 obf: bootstrap.bfo._bqx
    method_2822(
        arg0: {
            field_3357: number;
            textureSize: number;
            field_3437: number;
            x: number;
            textureScale: number;
            field_1989: number;
            y: number;
            tileNormal: number[];
            materialRgba: number;
            field_3345: number;
            underwaterHeight: number;
        }[],
        arg1: number,
        arg2: boolean
    ): void {
        const var1 = this.terrainRanges![arg1];
        if (this.buildWorld !== undefined) {
            const var2 = arg2 ? this.method_2821(arg0) : undefined;
            for (let var3 = 0; var3 < 3; var3++, field_6073++) {
                this.method_2823(arg0[var3], !arg2, this.buildWorld.level, var2);
            }
        } else {
            const var4 = [arg0[0].field_3357, arg0[1].field_3357, arg0[2].field_3357];
            const var5 = [arg0[0].textureSize, arg0[1].textureSize, arg0[2].textureSize];
            const var6 = [arg0[0].field_3437, arg0[1].field_3437, arg0[2].field_3437];
            for (let var7 = 0; var7 < 3; var7++, field_6073++) {
                const var8 = [
                    [arg0[var7].x / this.tileUnit! / arg0[0].textureScale, arg0[var7].field_1989 / this.tileUnit! / arg0[0].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[1].textureScale, arg0[var7].field_1989 / this.tileUnit! / arg0[1].textureScale],
                    [arg0[var7].x / this.tileUnit! / arg0[2].textureScale, arg0[var7].field_1989 / this.tileUnit! / arg0[2].textureScale]
                ];
                this.method_2585(arg0[var7], var4, var5, field_6088[var7], var6, var8);
            }
        }
        this.faceCount++;
        var1.triangleCount++;
    }

    // 831 obf: bootstrap.bfo._bqy
    method_2823(
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
            // 831 obf: bootstrap._boa
            tileNormal: number[];
            // 831 obf: bootstrap._bqn
            materialRgba: number;
        },
        arg1: boolean,
        arg2?: number,
        arg3?: number
    ): void {
        this.arrayBufferDataFloat![field_6072 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_6072 += 4;
        this.arrayBufferDataFloat![field_6072 / 4] = Math.floor(arg2 ?? arg0.y);
        field_6072 += 4;
        this.arrayBufferDataFloat![field_6072 / 4] = Math.floor(arg0.field_1989 - this.tileUnit!);
        field_6072 += 4;
        let var1 = 1;
        if (arg1) {
            let var2 = (vec3.method_189 as ((arg0: typeof field_6085, arg1: number[]) => number) & typeof vec3.method_189)(
                field_6085,
                arg0.tileNormal
            );
            var2 = Math.max(0, Math.min(var2, 1));
            var1 = this.buildWorld!.terrainLightingA + (this.buildWorld!.terrainLightingB - this.buildWorld!.terrainLightingA) * var2;
        }
        const var3 = arg3 ?? arg0.materialRgba;
        this.arrayBufferDataByte![field_6072++] = Math.min(255, ((var3 >> 24) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6072++] = Math.min(255, ((var3 >> 16) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6072++] = Math.min(255, ((var3 >> 8) & 255) * var1) & 255;
        this.arrayBufferDataByte![field_6072++] = var3 & 255;
    }

    // 831 obf: bootstrap.bfo._bqz
    method_2585(
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
            // 831 obf: bootstrap._boa
            tileNormal: ArrayLike<number>;
            // 831 obf: bootstrap._bqn
            materialRgba: number;
            // 831 obf: bootstrap._dva
            field_3345: number;
            // 831 obf: bootstrap._bqv
            underwaterHeight: number;
        },
        arg1: number[],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[][]
    ): void {
        this.arrayBufferDataFloat![field_6072 / 4] = Math.floor(arg0.x - this.tileUnit!);
        field_6072 += 4;
        this.arrayBufferDataFloat![field_6072 / 4] = Math.floor(arg0.y);
        field_6072 += 4;
        this.arrayBufferDataFloat![field_6072 / 4] = Math.floor(arg0.field_1989 - this.tileUnit!);
        field_6072 += 4;
        this.arrayBufferDataShort![field_6072 / 2] = Math.floor(arg0.tileNormal[0] * 32767);
        field_6072 += 2;
        this.arrayBufferDataShort![field_6072 / 2] = Math.floor(arg0.tileNormal[1] * 32767);
        field_6072 += 2;
        this.arrayBufferDataShort![field_6072 / 2] = Math.floor(arg0.tileNormal[2] * 32767);
        field_6072 += 2;
        field_6072 += 2;
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg5[var1][0];
            const var3 = arg5[var1][1];
            const var4 = arg1[var1];
            const var5 = arg2[var1];
            const var6 = arg4[var1];
            this.arrayBufferDataFloat![field_6072 / 4] = var2;
            field_6072 += 4;
            this.arrayBufferDataFloat![field_6072 / 4] = var3;
            field_6072 += 4;
            this.arrayBufferDataFloat![field_6072 / 4] = var4;
            field_6072 += 4;
            const var7 = var5 | (var6 << 16);
            this.arrayBufferDataFloat![field_6072 / 4] = var7;
            field_6072 += 4;
        }
        this.arrayBufferDataByte![field_6072++] = (arg0.materialRgba >> 24) & 255;
        this.arrayBufferDataByte![field_6072++] = (arg0.materialRgba >> 16) & 255;
        this.arrayBufferDataByte![field_6072++] = (arg0.materialRgba >> 8) & 255;
        this.arrayBufferDataByte![field_6072++] = arg0.materialRgba & 255;
        for (let var8 = 0; var8 < 3; var8++) {
            this.arrayBufferDataByte![field_6072++] = arg3[var8];
        }
        field_6072 += 1;
        this.arrayBufferDataByte![field_6072++] = (arg0.field_3345 >> 24) & 255;
        this.arrayBufferDataByte![field_6072++] = (arg0.field_3345 >> 16) & 255;
        this.arrayBufferDataByte![field_6072++] = (arg0.field_3345 >> 8) & 255;
        this.arrayBufferDataByte![field_6072++] = arg0.underwaterHeight * 255;
    }

    // 831 obf: bootstrap.bfo._bra
    method_2824(arg0: Float32Array, arg1: number, arg2: number): Float32Array {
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

    // 831 obf: bootstrap.bfo._brc
    method_2825(arg0: Float32Array, arg1: number, arg2: number, arg3: number, arg4: number): Float32Array {
        let var1: Float32Array;

        const var2 = this.method_2824(arg0, arg1, arg2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, (1 - arg3) * (1 - arg4));
        var1 = this.method_2824(field_6084, arg1 + 1, arg2);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 - arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_2824(field_6084, arg1 + 1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 + arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        var1 = this.method_2824(field_6084, arg1, arg2 + 1);
        (vec3.scale as ((arg0: typeof var1, arg1: number) => number[]) & typeof vec3.scale)(var1, (1 - arg3) * (1 + arg4));
        (vec3.add as ((arg0: typeof var2, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var2, var1);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 4);
        return var2;
    }

    // 831 obf: bootstrap.bfo._bre
    method_446(): void {
        this.field_1346 = this.arrayBufferData!.byteLength;
        this.arrayBufferId = this.field_936.gl.createBuffer();
        this.field_936.gl.bindBuffer(this.field_936.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_936.gl.bufferData(this.field_936.gl.ARRAY_BUFFER, this.arrayBufferData!, this.field_936.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.field_3446 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.field_1510 = true;
    }

    // 831 obf: bootstrap.bfo._bdo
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

    // 831 obf: bootstrap.bfo._bsa
    method_1045(): void {
        field_6078 = ShaderType.field_977;
        field_6079.enable(EffectType.field_681);
        if (this.field_936.method_521()) {
            field_6079.enable(EffectType.field_682);
        }
    }

    // 831 obf: bootstrap.bfo._bsb
    method_1046(
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        this.method_1049(arg0, arg1, arg2, arg3);
        field_6079.enable(EffectType.field_644);
    }

    // 831 obf: bootstrap.bfo._bsd
    method_1047(): void {
        field_6078 = ShaderType.field_977;
        field_6079.enable(EffectType.field_681);
        if (this.field_936.method_521()) {
            field_6079.enable(EffectType.field_682);
        }
    }

    // 831 obf: bootstrap.bfo._bsf
    method_1048(): void {
        field_6078 = ShaderType.field_977;
        field_6079.enable(EffectType.field_681);
        field_6079.enable(EffectType.field_657);
        if (this.field_936.method_521()) {
            field_6079.enable(EffectType.field_682);
        }
    }

    // 831 obf: bootstrap.bfo._bsh
    method_1049(
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: boolean,
        arg2: boolean,
        arg3: unknown
    ): void {
        field_6078 = arg0;
        const var1 = EffectManager.method_758();
        if (arg1) {
            field_6079.enable(EffectType.field_680);
        } else {
            field_6079.enable(EffectType.field_680);
            field_6079.enable(EffectType.field_662);
            if (this.textureAtlasesInfo !== undefined) {
                field_6079.enable(EffectType.field_666);
                if (this.textureAtlasesInfo.method_830()) {
                    field_6079.enable(EffectType.field_667);
                }
            }
            if (arg2) {
                field_6079.enable(EffectType.field_672);
            }
            if (var1!.method_602(EffectId.field_645)) {
                field_6079.enable(EffectType.field_668);
                if (this.field_936.method_521()) {
                    field_6079.enable(EffectType.field_682);
                }
                const var2 = var1!.method_144(EffectId.field_645);
                ShadowQuality.method_516(field_6079, var2.method_533());
            }
            if (ReflectionManager.method_914()) {
                field_6079.enable(EffectType.field_678);
            }
            if (ReflectionManager.method_915()) {
                field_6079.enable(EffectType.field_679);
            }
            if (arg3 && var1!.method_602(EffectId.field_654)) {
                field_6079.enable(EffectType.field_654);
            }
            const var3 = var1!.method_144(EffectId.field_643);
            if ((var3 as { method_504: () => number }).method_504() > 0) {
                field_6079.enable(EffectType.field_664);
            }
            if (var1!.method_602(EffectId.field_658)) {
                field_6079.enable(EffectType.field_658);
            }
        }
    }

    // 831 obf: bootstrap.bfo._it
    method_569(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._jmq
            field_1500: unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_602(EffectId.field_645);
        const var4 = var2!.method_602(EffectId.field_644);
        const var5 = var2!.method_356(EffectId.field_645);
        const var6 = var2!.method_356(EffectId.field_644);
        const var7 = var2!.method_356(EffectId.field_656);
        const var8 = var2!.method_356(EffectId.field_657);
        let var9 = false;
        if (var2!.method_602(EffectId.field_646)) {
            const var10 = var2!.method_144(EffectId.field_646);
            if ((var10 as { method_498: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_498(arg3, this.tileUnit! * this.tileResolution!, arg2.field_1500)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg5 !== undefined || ReflectionManager.method_914());

        field_6078 = undefined;
        field_6079.method_154();
        if (var5) {
            this.method_1045();
        } else if (var6) {
            this.method_1046(arg8, var1, var9, arg6);
        } else if (var7) {
            this.method_1047();
        } else if (var8) {
            this.method_1048();
        } else {
            this.method_1049(arg8, var1, var9, arg6);
            if (this.field_936.method_1031()) {
                field_6079.enable(EffectType.field_644);
            }
        }

        let var12: unknown = ShaderManager.method_394(field_6078!.id, field_6079);
        if (arg0.isDrawGathering(arg0.field_1516)) {
            this.method_1050(arg0, arg0.field_1516, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1516 !== RenderPassType.field_657 && arg0.isDrawGathering(RenderPassType.field_657)) {
            field_6079.method_154();
            this.method_1048();
            var12 = ShaderManager.method_394(field_6078!.id, field_6079);
            this.method_1050(arg0, RenderPassType.field_657, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1516 !== RenderPassType.field_656 && arg0.isDrawGathering(RenderPassType.field_656)) {
            field_6079.method_154();
            this.method_1047();
            var12 = ShaderManager.method_394(field_6078!.id, field_6079);
            this.method_1050(arg0, RenderPassType.field_656, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
        if (arg0.field_1516 !== RenderPassType.field_644 && arg0.isDrawGathering(RenderPassType.field_644)) {
            field_6079.method_154();
            this.method_1046(arg8, var1, var9, arg6);
            var12 = ShaderManager.method_394(field_6078!.id, field_6079);
            this.method_1050(arg0, RenderPassType.field_644, arg1, arg2, arg3, arg4, arg5, arg6, arg7, var1, var12, var11);
        }
    }

    // 831 obf: bootstrap.bfo._bsj
    method_1050(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._jmq
            field_1500: unknown;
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
    method_1050(
        this: TerrainPatch,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._jmq
            field_1500: unknown;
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_977, method_4802);
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_144(EffectId.field_643);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainPatch: TerrainPatch }).terrainPatch = this;
        (var1 as { priority: number }).priority = DrawCommandPriority.field_1117;
        (var1 as { field_1350: unknown }).field_1350 = var3;
        (var1 as { field_3438: unknown }).field_3438 = arg2;
        (
            var1 as {
                field_1015: {
                    // 831 obf: bootstrap._jmq
                    field_1500: unknown;
                };
            }
        ).field_1015 = arg3;
        (var1 as { field_1352: unknown }).field_1352 = arg4;
        (var1 as { field_1433: unknown }).field_1433 = arg5;
        (var1 as { field_1353: unknown }).field_1353 = arg6;
        (var1 as { field_3439: unknown }).field_3439 = arg7;
        (var1 as { field_3440: unknown }).field_3440 = arg8;
        (var1 as { field_3441: boolean }).field_3441 = arg9;
        (var1 as { field_1431: unknown }).field_1431 = arg10;
        (var1 as { field_3442: boolean }).field_3442 = arg11;
        arg0.method_1053(arg1, var1);
    }

    // 831 obf: bootstrap.bfo._bsm
    method_844(
        arg0: ViewTransforms,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: {
            // 831 obf: bootstrap.id
            id: number;
        }
    ): undefined {
        if (this.faceCount === 0) {
            return;
        }
        const var1 = this.buildWorld !== undefined;
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_602(EffectId.field_645);
        const var4 = var2!.method_602(EffectId.field_644);
        const var5 = var2!.method_356(EffectId.field_645);
        const var6 = var2!.method_356(EffectId.field_644);
        const var7 = var2!.method_356(EffectId.field_656);
        const var8 = var2!.method_356(EffectId.field_657);
        let var9 = false;
        if (var2!.method_602(EffectId.field_646)) {
            const var10 = var2!.method_144(EffectId.field_646);
            if ((var10 as { method_498: (arg0: unknown, arg1: number, arg2: unknown) => unknown }).method_498(arg1, this.tileUnit! * this.tileResolution!, arg0.field_1500)) {
                var9 = true;
            }
        }
        const var11 = !var5 && (var9 || arg3 !== undefined || ReflectionManager.method_914());
        field_6078 = undefined;
        field_6079.method_154();
        if (var5) {
            this.method_1045();
        } else if (var6) {
            this.method_1046(arg6, var1, var9, arg4);
        } else if (var7) {
            this.method_1047();
        } else if (var8) {
            this.method_1048();
        } else {
            this.method_1049(arg6, var1, var9, arg4);
            if (this.field_936.method_1031()) {
                field_6079.enable(EffectType.field_644);
            }
        }

        const var12 = ShaderManager.method_394(field_6078!.id, field_6079);
        (
            this.method_925 as ((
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
                typeof this.method_925
        )(arg0, arg1, arg2, arg3, arg4, arg5, var1, var12, var11);
    }

    // 831 obf: bootstrap.bfo._bsn
    method_925(
        arg0: {
            // 831 obf: bootstrap._jmw
            method_861: (arg0: {
                method_398: () => { isEnabled: (arg0: unknown) => unknown };
                method_412: (arg0: number) => unknown;
                method_364: (arg0: unknown, arg1: unknown) => void;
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
        const var1 = this.field_936.gl;
        const var2 = EffectManager.method_758();
        this.field_936.setBlendState(arg8);
        const var3 = arg7.method_398();
        let var4 = this.field_936.method_840();
        let var5 = this.field_1359[String(var3)];
        if (arg6) {
            (var4 as { deleteVertexArrayOES: (arg0: unknown) => void } | undefined) = undefined;
            var5 = undefined;
        }
        ShaderManager.method_431(arg7, var4 === undefined || var5 === undefined);
        if (var5 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
        } else {
            if (var4 !== undefined) {
                var5 = this.field_1359[String(var3)] = (
                    var4 as typeof var4 & { createVertexArrayOES: () => unknown }
                ).createVertexArrayOES();
                (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(var5);
                var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_827.id));
                if (!var3.isEnabled(EffectType.field_644) && var3.isEnabled(EffectType.field_680)) {
                    var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_829.id));
                }
                if (var3.isEnabled(EffectType.field_644) || var3.isEnabled(EffectType.field_661) || var3.isEnabled(EffectType.field_662)) {
                    var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_828.id));
                }
                if (!var3.isEnabled(EffectType.field_644) && var3.isEnabled(EffectType.field_666)) {
                    var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_834.id));
                    var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_836.id));
                    var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_838.id));
                    var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_832.id));
                }
                if (!var3.isEnabled(EffectType.field_644) && var3.isEnabled(EffectType.field_673)) {
                    var1.enableVertexAttribArray(arg7.method_412(ShaderElement.field_842.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId!);
            if (arg6) {
                this.field_936.gl.vertexAttribPointer(arg7.method_412(ShaderElement.field_827.id), 3, var1.FLOAT, false, field_6090, 0);
                if (!var3.isEnabled(EffectType.field_644)) {
                    this.field_936.gl.vertexAttribPointer(
                        arg7.method_412(ShaderElement.field_829.id),
                        4,
                        var1.UNSIGNED_BYTE,
                        true,
                        field_6090,
                        12
                    );
                }
            } else {
                var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_827.id), 3, var1.FLOAT, false, field_6089, 0);
                if (var3.isEnabled(EffectType.field_644) || var3.isEnabled(EffectType.field_661) || var3.isEnabled(EffectType.field_662)) {
                    var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_828.id), 3, var1.SHORT, true, field_6089, 12);
                }
                if (!var3.isEnabled(EffectType.field_644)) {
                    if (var3.isEnabled(EffectType.field_680)) {
                        var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_829.id), 4, var1.UNSIGNED_BYTE, true, field_6089, 68);
                    }
                    if (var3.isEnabled(EffectType.field_666)) {
                        var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_834.id), 4, var1.FLOAT, false, field_6089, 20);
                        var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_836.id), 4, var1.FLOAT, false, field_6089, 36);
                        var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_838.id), 4, var1.FLOAT, false, field_6089, 52);
                        var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_832.id), 3, var1.UNSIGNED_BYTE, false, field_6089, 72);
                    }
                    if (var3.isEnabled(EffectType.field_673)) {
                        var1.vertexAttribPointer(arg7.method_412(ShaderElement.field_842.id), 4, var1.UNSIGNED_BYTE, false, field_6089, 76);
                    }
                }
            }
        }
        arg0.method_861(
            arg7 as {
                method_398: () => { isEnabled: (arg0: unknown) => unknown };
                method_412: (arg0: number) => unknown;
                method_364: (arg0: unknown, arg1: unknown) => void;
            }
        );
        arg7.method_364(ShaderElement.field_710, arg1);
        if (!var3.isEnabled(EffectType.field_644) && var3.isEnabled(EffectType.field_666)) {
            (
                TextureAtlasManager.method_823 as ((arg0: TextureAtlasesInfo, arg1: typeof arg7) => void) &
                    typeof TextureAtlasManager.method_823
            )(this.textureAtlasesInfo!, arg7);
        }
        if (!var3.isEnabled(EffectType.field_657) && !var3.isEnabled(EffectType.field_681) && (!var3.isEnabled(EffectType.field_644) || var3.isEnabled(EffectType.field_661) || var3.isEnabled(EffectType.field_662))) {
            arg7.method_364(ShaderElement.field_711, arg2);
            if (!var3.isEnabled(EffectType.field_644)) {
                var2!.method_566(arg7);
            }
        }
        if (!var3.isEnabled(EffectType.field_644)) {
            if (var3.isEnabled(EffectType.field_680)) {
                if (arg3 !== undefined) {
                    arg7.method_364(ShaderElement.field_795, arg3);
                } else {
                    arg7.method_364(ShaderElement.field_795, field_6071);
                }
            }
            if (var3.isEnabled(EffectType.field_668)) {
                const var6 = var2!.method_144(EffectId.field_645);
                arg7.method_364(ShaderElement.field_731, var6.method_539());
                var6.method_542(arg7);
            }
            if (var3.isEnabled(EffectType.field_658)) {
                var2!.method_603(EffectId.field_658, arg7);
            }
            if (var3.isEnabled(EffectType.field_672)) {
                var2!.method_603(EffectId.field_646, arg7);
            }
            if (var3.isEnabled(EffectType.field_664)) {
                var2!.method_603(EffectId.field_643, arg7);
            }
        }
        if (var3.isEnabled(EffectType.field_654)) {
            var2!.method_603(EffectId.field_654, arg7);
        }
        if (var3.isEnabled(EffectType.field_678)) {
            arg7.method_364(ShaderElement.field_778, ReflectionManager.method_903());
        }
        if (var3.isEnabled(EffectType.field_679)) {
            arg7.method_364(ShaderElement.field_779, ReflectionManager.method_903());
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
        var1.drawArrays(this.field_936.field_1348 as number, var7, var8);
        if (var4 !== undefined) {
            (var4 as typeof var4 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
        }
        this.field_936.method_841();
        this.field_936.method_842(this.faceCount);
        this.field_936.method_484();
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 831 obf: bootstrap.bfo.u
class TerrainPatchUInstanceImpl {
    // 831 obf: bootstrap.bfo.u._brf
    shaderTypeID: number;
    // 831 obf: bootstrap.bfo.u._brh
    terrainPatch:
        | {
              method_925: (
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
    // 831 obf: bootstrap.bfo.u._brj
    field_1350: { method_505: (arg0: undefined) => void } | undefined;
    // 831 obf: bootstrap.bfo.u._brl
    field_3438: undefined;
    // 831 obf: bootstrap.bfo.u._brm
    field_1015: undefined;
    // 831 obf: bootstrap.bfo.u._brn
    field_1352: undefined;
    // 831 obf: bootstrap.bfo.u._bro
    field_1433: undefined;
    // 831 obf: bootstrap.bfo.u._brp
    field_1353: undefined;
    // 831 obf: bootstrap.bfo.u._brq
    field_3439: undefined;
    // 831 obf: bootstrap.bfo.u._brs
    field_3440: undefined;
    // 831 obf: bootstrap.bfo.u._bru
    field_3441: undefined;
    // 831 obf: bootstrap.bfo.u._brw
    field_1431: undefined;
    // 831 obf: bootstrap.bfo.u._bry
    field_3442: undefined;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth!: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105!: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106!: number;
    // 831 obf: bootstrap.bor._gct
    field_1107!: boolean;

    // 831 obf: bootstrap.bfo.u.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: TerrainPatchUInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_977.id;
        this.terrainPatch = undefined;
        this.field_1350 = undefined;
        this.field_3438 = undefined;
        this.field_1015 = undefined;
        this.field_1352 = undefined;
        this.field_1433 = undefined;
        this.field_1353 = undefined;
        this.field_3439 = undefined;
        this.field_3440 = undefined;
        this.field_3441 = undefined;
        this.field_1431 = undefined;
        this.field_3442 = undefined;
    }

    // 831 obf: bootstrap.bfo.u._bcq
    execute(): void {
        this.field_1350!.method_505(this.field_3438);
        this.terrainPatch!.method_925(
            this.field_1015,
            this.field_1352,
            this.field_1433,
            this.field_1353,
            this.field_3439,
            this.field_3440,
            this.field_3441,
            this.field_1431,
            this.field_3442
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.bfo.d
const method_4802 = () => {
    return new TerrainPatchUInstanceImpl();
};

import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { Material } from '../materials/Material';

import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { RenderResource } from '../RenderResource';
import { RenderResourceTracker } from '../RenderResourceTracker';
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
import { TextureAtlasSettings } from '../materials/textures/TextureAtlasSettings';
import { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { TextureManager } from '../materials/textures/TextureManager';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';

// 854 obf: bootstrap.bvf.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// Candidate method: _bql = addVertex
// Candidate method: _bqo = uploadState
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bvf.m
const field_5469 = new Float32Array(4);
// 854 obf: bootstrap.bvf.k
const field_5470 = vec3.create();
// 854 obf: bootstrap.bvf.d
const field_5471 = vec3.create();
// 854 obf: bootstrap.bvf.b
const field_5472 = mat3_.create();
// 854 obf: bootstrap.bvf.a
const field_5473 = mat4.create();
// 854 obf: bootstrap.bvf.e
const field_5474 = quat4.create();
// 854 obf: bootstrap.bvf.g
const field_5475 = new Float32Array(2);
// 854 obf: bootstrap.bvf.c
const field_5476 = new EffectList();
// 854 obf: bootstrap.bvf.j
const field_5477 = Math.pow(2, 16) - 1;
// 854 obf: bootstrap.bvf.o
let field_5478 = 0;
field_5478 += 8;
field_5478 += 8;
field_5478 += 8;
field_5478 += 2;
field_5478 += 2;
// 854 obf: bootstrap.bvf
export class WaterPatchRenderer {
    // 854 obf: bootstrap.bvf._bi
    field_261!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_321: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        field_1366: number;
        field_1367: number;
        method_606: () => void;
        field_443: unknown;
        method_607: () => void;
        method_731: () => void;
        method_732: (arg0: number) => void;
        method_326: () => void;
    };
    // 854 obf: bootstrap.bvf._xzn
    hasVisibleSurface: boolean | number;
    // 854 obf: bootstrap.bvf._lig
    waterPatch!: {
        diffuseMaterialId: number;
        normalMaterialId: number;
        secondaryDiffuseMaterialId: number;
        secondaryNormalMaterialId: number;
        blendDuration: number;
        foamMaterialId: number;
        blendMaskMaterialId: number;
        blendMaskSpeed: unknown;
        flowX: number;
        flowZ: number;
        foamRgba: number;
        materialScale: number;
        secondaryMaterialScale: number;
        foamMaterialScale: number;
        blendMaskScale: number;
        heightOffset: number;
        gridSize: number;
        width: number;
        length: number;
        waveAmplitude: number;
        opacityDepth: number;
        edgeFadeDistance: number;
        rotation: Float32Array | number[];
        patchOrigin: number[];
        specularFactor: unknown;
        wavelength: number;
        baseRgba: number;
        waveDepth: unknown;
        foamDepth: unknown;
        normalStrength: unknown;
        specularShininess: unknown;
        sunColour: unknown;
        reflectionStrength: unknown;
        fresnelBias: unknown;
        waterColour: number;
        colourEndDistance: unknown;
        colourStartDistance: unknown;
        flowRotation: unknown;
    };
    // 854 obf: bootstrap.bvf._lih
    method_1890: unknown;
    // 854 obf: bootstrap.bvf._bns
    field_924: null;
    // 854 obf: bootstrap.bvf._hwf
    locationWidth: unknown;
    // 854 obf: bootstrap.bvf._hwg
    locationLength: unknown;
    // 854 obf: bootstrap.bvf._xfy
    field_1794!: number;
    // 854 obf: bootstrap.bvf._xfz
    field_1795!: number;
    // 854 obf: bootstrap.bvf._fdx
    foamRgba: Float32Array;
    // 854 obf: bootstrap.bvf._feg
    waterColour: Float32Array;
    // 854 obf: bootstrap.bvf._xzy
    field_1855!: number[];
    // 854 obf: bootstrap.bvf._feo
    diffuseMaterialId!: Material;
    // 854 obf: bootstrap.bvf._fep
    normalMaterialId!: Material;
    // 854 obf: bootstrap.bvf._fes
    secondaryDiffuseMaterialId!: Material;
    // 854 obf: bootstrap.bvf._feu
    secondaryNormalMaterialId!: Material;
    // 854 obf: bootstrap.bvf._fex
    blendDuration!: number;
    // 854 obf: bootstrap.bvf._fey
    foamMaterialId!: Material;
    // 854 obf: bootstrap.bvf._ffc
    blendMaskMaterialId!: Material;
    // 854 obf: bootstrap.bvf._fff
    blendMaskSpeed: unknown;
    // 854 obf: bootstrap.bvf._xzo
    field_1856: boolean;
    // 854 obf: bootstrap.bvf._boa
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 854 obf: bootstrap.bvf._xzp
    field_1857: boolean;
    // 854 obf: bootstrap.bvf._yaa
    field_1858!: Float32Array;
    // 854 obf: bootstrap.bvf._yac
    field_1859!: Float32Array;
    // 854 obf: bootstrap.bvf._yae
    field_1860!: Float32Array;
    // 854 obf: bootstrap.bvf._yaf
    field_1861!: Float32Array;
    // 854 obf: bootstrap.bvf._bny
    faceCount: number;
    // 854 obf: bootstrap.bvf._boc
    arrayBufferData: ArrayBuffer | null;
    // 854 obf: bootstrap.bvf._boe
    field_745!: number;
    // 854 obf: bootstrap.bvf._bof
    arrayBufferId!: WebGLBuffer | null;
    // 854 obf: bootstrap.bvf._fyv
    indexBufferData: ArrayBuffer | null;
    // 854 obf: bootstrap.bvf._fyx
    field_746!: number;
    // 854 obf: bootstrap.bvf._fzx
    indexBufferId!: WebGLBuffer | null;
    // 854 obf: bootstrap.bvf._bnx
    field_925: boolean;
    // 854 obf: bootstrap.bvf._xzr
    field_1862: number;
    // 854 obf: bootstrap.bvf._bon
    arrayBufferDataShort!: Int16Array;
    // 854 obf: bootstrap.bvf._yan
    field_1863!: Uint16Array;
    // 854 obf: bootstrap.bvf._xzs
    field_1864: number;
    // 854 obf: bootstrap.bvf._bog
    field_780!: Record<string, unknown>;
    // 854 obf: bootstrap.bvf._xzu
    field_1865: Float32Array;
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

    // 854 obf: bootstrap.bvf.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._lig
        waterPatch?: unknown;
        // 854 obf: bootstrap._lih
        method_1890?: unknown;
        // 854 obf: bootstrap._bi
        field_261?: unknown;
        // 854 obf: bootstrap._boa
        textureAtlasesInfo?: unknown;
        // 854 obf: bootstrap._jyf
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }) {
        this.hasVisibleSurface = false;

        this.field_924 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_1856 = false;
        this.textureAtlasesInfo = null;
        this.field_1857 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_925 = false;
        this.field_1862 = 0;

        this.field_1864 = 0;
        this.field_780 = {};
        this.method_1(arg0);
        this.field_1865 = mat3_.create();
        (BrowserRuntime.method_16 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_421
        );
    }

    // 854 obf: bootstrap.bvf._bg
    method_1(arg0: {
        // 854 obf: bootstrap._lig
        waterPatch?: unknown;
        // 854 obf: bootstrap._lih
        method_1890?: unknown;
        // 854 obf: bootstrap._bi
        field_261?: unknown;
        // 854 obf: bootstrap._boa
        textureAtlasesInfo?: unknown;
        // 854 obf: bootstrap._jyf
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_1890 !== undefined) {
            this.field_261 = arg0.field_261 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_321: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1366: number;
                field_1367: number;
                method_606: () => void;
                field_443: unknown;
                method_607: () => void;
                method_731: () => void;
                method_732: (arg0: number) => void;
                method_326: () => void;
            };
            this.waterPatch = arg0.waterPatch as {
                diffuseMaterialId: number;
                normalMaterialId: number;
                secondaryDiffuseMaterialId: number;
                secondaryNormalMaterialId: number;
                blendDuration: number;
                foamMaterialId: number;
                blendMaskMaterialId: number;
                blendMaskSpeed: unknown;
                flowX: number;
                flowZ: number;
                foamRgba: number;
                materialScale: number;
                secondaryMaterialScale: number;
                foamMaterialScale: number;
                blendMaskScale: number;
                heightOffset: number;
                gridSize: number;
                width: number;
                length: number;
                waveAmplitude: number;
                opacityDepth: number;
                edgeFadeDistance: number;
                rotation: Float32Array | number[];
                patchOrigin: number[];
                specularFactor: unknown;
                wavelength: number;
                baseRgba: number;
                waveDepth: unknown;
                foamDepth: unknown;
                normalStrength: unknown;
                specularShininess: unknown;
                sunColour: unknown;
                reflectionStrength: unknown;
                fresnelBias: unknown;
                waterColour: number;
                colourEndDistance: unknown;
                colourStartDistance: unknown;
                flowRotation: unknown;
            };
            if (arg0.textureAtlasesInfo !== undefined) {
                this.textureAtlasesInfo = arg0.textureAtlasesInfo as TextureAtlasesInfo | null;
            }
            this.diffuseMaterialId = MaterialManager.method_449(this.waterPatch.diffuseMaterialId);
            this.normalMaterialId = MaterialManager.method_449(this.waterPatch.normalMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_449(this.waterPatch.secondaryDiffuseMaterialId);
            this.secondaryNormalMaterialId = MaterialManager.method_449(this.waterPatch.secondaryNormalMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_449(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_449(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_1890 = arg0.method_1890;
            this.method_1891();
            this.method_1895();
        } else if (arg0.field_261 !== undefined && arg0.serializedModel !== undefined) {
            this.field_261 = arg0.field_261 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_321: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1366: number;
                field_1367: number;
                method_606: () => void;
                field_443: unknown;
                method_607: () => void;
                method_731: () => void;
                method_732: (arg0: number) => void;
                method_326: () => void;
            };
            this.hasVisibleSurface = arg0.serializedModel.hasVisibleSurface as boolean;
            this.waterPatch = arg0.serializedModel.waterPatch as {
                diffuseMaterialId: number;
                normalMaterialId: number;
                secondaryDiffuseMaterialId: number;
                secondaryNormalMaterialId: number;
                blendDuration: number;
                foamMaterialId: number;
                blendMaskMaterialId: number;
                blendMaskSpeed: unknown;
                flowX: number;
                flowZ: number;
                foamRgba: number;
                materialScale: number;
                secondaryMaterialScale: number;
                foamMaterialScale: number;
                blendMaskScale: number;
                heightOffset: number;
                gridSize: number;
                width: number;
                length: number;
                waveAmplitude: number;
                opacityDepth: number;
                edgeFadeDistance: number;
                rotation: Float32Array | number[];
                patchOrigin: number[];
                specularFactor: unknown;
                wavelength: number;
                baseRgba: number;
                waveDepth: unknown;
                foamDepth: unknown;
                normalStrength: unknown;
                specularShininess: unknown;
                sunColour: unknown;
                reflectionStrength: unknown;
                fresnelBias: unknown;
                waterColour: number;
                colourEndDistance: unknown;
                colourStartDistance: unknown;
                flowRotation: unknown;
            };
            this.faceCount = arg0.serializedModel.faceCount;
            this.arrayBufferData = arg0.serializedModel.arrayBufferData;
            this.indexBufferData = arg0.serializedModel.indexBufferData;
            this.textureAtlasesInfo = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                arg0.serializedModel.textureAtlasesInfo
            );
            this.diffuseMaterialId = MaterialManager.method_449(this.waterPatch.diffuseMaterialId);
            this.normalMaterialId = MaterialManager.method_449(this.waterPatch.normalMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_449(this.waterPatch.secondaryDiffuseMaterialId);
            this.secondaryNormalMaterialId = MaterialManager.method_449(this.waterPatch.secondaryNormalMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_449(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_449(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_1856 = true;
            this.method_1891();
            this.method_315();
        } else {
            throw new Error('1961 ');
        }
    }

    // 854 obf: bootstrap.bvf._xzw
    method_1891(): void {
        this.field_1855 = [this.waterPatch.flowX * TextureAtlasSettings.field_459, this.waterPatch.flowZ * TextureAtlasSettings.field_459];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined || this.normalMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.method_458() as TextureAtlas;
            if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_416() && TextureManager.method_305()) {
                var1 = this.textureAtlasesInfo!.method_459() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_395()) {
                    this.field_1857 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_1858 = new Float32Array([
                    var2 * TextureAtlasSettings.field_459,
                    this.diffuseMaterialId !== undefined ? var1.method_438(this.diffuseMaterialId.getID()) : -1,
                    this.normalMaterialId !== undefined ? var1.method_438(this.normalMaterialId.getID()) : -1,
                    this.waterPatch.materialScale / TextureAtlasSettings.field_459
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined || this.secondaryNormalMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.method_458() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_416() && TextureManager.method_305()) {
                var3 = this.textureAtlasesInfo!.method_459() as TextureAtlas;
            }
            if (var3 !== undefined) {
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_395()) {
                    this.field_1857 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_1859 = new Float32Array([
                    var4 * TextureAtlasSettings.field_459,
                    this.secondaryDiffuseMaterialId !== undefined ? var3.method_438(this.secondaryDiffuseMaterialId.getID()) : -1,
                    this.secondaryNormalMaterialId !== undefined ? var3.method_438(this.secondaryNormalMaterialId.getID()) : -1,
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.field_459
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var5 = this.textureAtlasesInfo!.method_458() as TextureAtlas;
            if (this.foamMaterialId.method_416() && TextureManager.method_305()) {
                var5 = this.textureAtlasesInfo!.method_459() as TextureAtlas;
            }
            if (var5 !== undefined) {
                this.field_1860 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.field_459,
                    var5.method_438(this.foamMaterialId.getID()),
                    -1,
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.field_459
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var6 = this.textureAtlasesInfo!.method_458() as TextureAtlas;
            if (this.blendMaskMaterialId.method_416() && TextureManager.method_305()) {
                var6 = this.textureAtlasesInfo!.method_459() as TextureAtlas;
            }
            if (var6 !== undefined) {
                this.field_1861 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.field_459,
                    var6.method_438(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.field_459
                ]);
            }
        }
    }

    // 854 obf: bootstrap.bvf._yah
    method_1889(): unknown {
        return this.waterPatch;
    }

    // 854 obf: bootstrap.bvf._yai
    method_1892(): boolean {
        return this.field_1856;
    }

    // 854 obf: bootstrap.bvf._yak
    method_1893(arg0: number, arg1: number): number {
        const var1 = this.method_1898(arg0, arg1);
        this.method_1899(var1);
        const var2 = (this.method_1890 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 854 obf: bootstrap.bvf._yal
    method_1894(arg0: number, arg1: number): number {
        const var1 = arg0 * this.waterPatch.gridSize;
        const var2 = arg1 * this.waterPatch.gridSize;
        const var3 = this.waterPatch.width - var1;
        const var4 = this.waterPatch.length - var2;
        let var5 = var1 < var2 ? var1 : var2;
        var5 = var5 < var3 ? var5 : var3;
        var5 = var5 < var4 ? var5 : var4;
        if (var5 < 0) {
            var5 = 0;
        }
        return var5;
    }

    // 854 obf: bootstrap.bvf._yam
    method_1895(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.method_453([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.normalMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.secondaryNormalMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_1794 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_1795 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_1794 * this.field_1795 * field_5478);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_1794 * this.field_1795 * 2 * 3 * 2);
        this.field_1863 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_1794; ++var1) {
                for (let var2 = 0; var2 < this.field_1795; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_1893(var1, var2) >= 0);
                    }
                    this.method_967(var1, var2);
                    if (var1 < this.field_1794 - 1 && var2 < this.field_1795 - 1) {
                        this.field_1863[this.faceCount * 3 + 0] = var1 * this.field_1795 + var2;
                        this.field_1863[this.faceCount * 3 + 1] = (var1 + 1) * this.field_1795 + var2;
                        this.field_1863[this.faceCount * 3 + 2] = var1 * this.field_1795 + var2 + 1;
                        this.faceCount++;
                        this.field_1863[this.faceCount * 3 + 0] = (var1 + 1) * this.field_1795 + var2;
                        this.field_1863[this.faceCount * 3 + 1] = (var1 + 1) * this.field_1795 + var2 + 1;
                        this.field_1863[this.faceCount * 3 + 2] = var1 * this.field_1795 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_1794 * this.field_1795 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_1794 * this.field_1795);
            for (let var6 = 0; var6 < this.field_1794; ++var6) {
                for (let var7 = 0; var7 < this.field_1795; ++var7) {
                    const var8 = this.method_1893(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_1894(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_1795 + var7] = !var10;
                    var4[var6 * this.field_1795 + var7] = field_5477;
                }
            }
            this.method_1896(var4, var5, 0, this.field_1794, 0, this.field_1795);
        }
        if (this.field_261 !== undefined) {
            this.method_315();
        }
        this.field_1856 = true;
    }

    // 854 obf: bootstrap.bvf._yao
    method_1896(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1: boolean;

        if (arg3 - arg2 === 0 || arg5 - arg4 === 0) {
            return;
        }
        const var2 = new Array<number[]>();
        let var3 = 1;
        var2[0] = [arg2, arg3, arg4, arg5];
        while (var3 > 0) {
            --var3;
            arg2 = var2[var3][0];
            arg3 = var2[var3][1];
            arg4 = var2[var3][2];
            arg5 = var2[var3][3];
            const var4 = arg3 - arg2;
            const var5 = arg5 - arg4;

            if (var4 > 1 && var5 > 1) {
                var1 = true;
                for (let var6 = arg2; var1 && var6 <= arg3; var6++) {
                    if (var6 <= 0 || var6 >= this.field_1794) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_1795) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_1795 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_1897(arg0, arg2, arg4);
                this.method_1897(arg0, arg3, arg4);
                this.method_1897(arg0, arg2, arg5);
                this.method_1897(arg0, arg3, arg5);
                this.field_1863[this.faceCount * 3 + 0] = arg0[arg2 * this.field_1795 + arg4];
                this.field_1863[this.faceCount * 3 + 1] = arg0[arg3 * this.field_1795 + arg4];
                this.field_1863[this.faceCount * 3 + 2] = arg0[arg2 * this.field_1795 + arg5];
                this.faceCount++;
                this.field_1863[this.faceCount * 3 + 0] = arg0[arg3 * this.field_1795 + arg4];
                this.field_1863[this.faceCount * 3 + 1] = arg0[arg3 * this.field_1795 + arg5];
                this.field_1863[this.faceCount * 3 + 2] = arg0[arg2 * this.field_1795 + arg5];
                this.faceCount++;
            } else {
                const var8 = Math.floor(var4 / 2);
                const var9 = Math.floor(var5 / 2);
                if (var8 > 0 && var9 > 0) {
                    var2[var3++] = [arg2, arg2 + var8, arg4, arg4 + var9];
                }
                if (arg3 - var8 - arg2 > 0 && var9 > 0) {
                    var2[var3++] = [arg2 + var8, arg3, arg4, arg4 + var9];
                }
                if (var8 > 0 && arg5 - var9 - arg4 > 0) {
                    var2[var3++] = [arg2, arg2 + var8, arg4 + var9, arg5];
                }
                if (arg3 - var8 - arg2 > 0 && arg5 - var9 - arg4 > 0) {
                    var2[var3++] = [arg2 + var8, arg3, arg4 + var9, arg5];
                }
            }
        }
    }

    // 854 obf: bootstrap.bvf._yap
    method_1897(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_1795 + arg2] === field_5477) {
            arg0[arg1 * this.field_1795 + arg2] = this.field_1862 / field_5478;
            this.method_967(arg1, arg2);
        }
    }

    // 854 obf: bootstrap.bvf._bql
    method_967(arg0: number, arg1: number): void {
        const var1 = this.method_1898(arg0, arg1);
        let var2 = this.method_1899(var1, field_5471);
        this.arrayBufferDataShort[this.field_1862 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] = var1[1];
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] =
            var2[1] - (this.method_1890 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1862 += 2;
        const var3 = this.method_1894(arg0, arg1);
        var2 = this.method_1898(arg0, arg1 + 1);
        this.method_1899(var2);
        this.arrayBufferDataShort[this.field_1862 / 2] = var2[1];
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] =
            var2[1] - (this.method_1890 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1862 += 2;
        var2 = this.method_1898(arg0 + 1, arg1);
        this.method_1899(var2);
        this.arrayBufferDataShort[this.field_1862 / 2] = var2[1];
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] =
            var2[1] - (this.method_1890 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1862 += 2;
        var2 = this.method_1898(arg0, arg1 - 1);
        this.method_1899(var2);
        this.arrayBufferDataShort[this.field_1862 / 2] = var2[1];
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] =
            var2[1] - (this.method_1890 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1862 += 2;
        var2 = this.method_1898(arg0 - 1, arg1);
        this.method_1899(var2);
        this.arrayBufferDataShort[this.field_1862 / 2] = var2[1];
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] =
            var2[1] - (this.method_1890 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1862 += 2;
        this.arrayBufferDataShort[this.field_1862 / 2] = var3;
        this.field_1862 += 2;
        this.field_1862 += 2;
    }

    // 854 obf: bootstrap.bvf._yas
    method_1898(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_5470[0] = arg0 * this.waterPatch.gridSize - var1;
        field_5470[2] = arg1 * this.waterPatch.gridSize - var2;
        field_5470[1] = 0;
        return field_5470;
    }

    // 854 obf: bootstrap.bvf._yau
    method_1899(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.method_40(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 854 obf: bootstrap.bvf._bqo
    method_315(): void {
        this.field_745 = this.arrayBufferData!.byteLength;
        this.field_746 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_261.gl.createBuffer();
        this.field_261.gl.bindBuffer(this.field_261.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_261.gl.bufferData(this.field_261.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_261.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_261.gl.createBuffer();
        this.field_261.gl.bindBuffer(this.field_261.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_261.gl.bufferData(this.field_261.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_261.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_925 = true;
    }

    // 854 obf: bootstrap.bvf._jf
    method_612(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    method_612(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_1856 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_378, method_4651);
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_608(EffectId.field_85);
        const var4 = var3.method_595();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_765: unknown }).field_765 = var3;
        (var1 as { field_1854: unknown }).field_1854 = var4;
        (var1 as { field_772: unknown }).field_772 = arg1;
        (var1 as { field_413: unknown }).field_413 = arg2;
        (var1 as { field_769: unknown }).field_769 = arg3;
        (var1 as { field_770: unknown }).field_770 = arg4;
        (var1 as { field_771: unknown }).field_771 = arg5;
        arg0.append(var1);
    }

    // 854 obf: bootstrap.bvf._bry
    method_755(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_261.gl;
        if (!this.field_1856) {
            this.method_1895();
        }
        if (!this.field_1856) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_699(EffectId.field_87);
        const var4 = var2!.method_126(EffectId.field_87);
        const var5 = var2!.method_126(EffectId.field_86);
        const var6 = var2!.method_340();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_344()) {
            return;
        }
        this.field_261.setBlendState(true);
        field_5476.method_64();
        field_5476.enable(EffectType.field_305);
        field_5476.enable(EffectType.field_306);
        field_5476.enable(EffectType.field_309);
        if (this.field_1857) {
            field_5476.enable(EffectType.field_335);
        }
        if (this.textureAtlasesInfo!.method_464()) {
            field_5476.enable(EffectType.field_310);
        }
        if (var2!.method_699(EffectId.field_100)) {
            field_5476.enable(EffectType.field_100);
        }
        if (var2!.method_699(EffectId.field_88)) {
            field_5476.enable(EffectType.field_314);
        }
        if (var2!.method_699(EffectId.field_87)) {
            field_5476.enable(EffectType.field_253);
            const var7 = var2!.method_608(EffectId.field_87);
            ShadowQuality.method_620(field_5476, var7.method_654());
        }
        if (ReflectionManager.method_340() && var6) {
            field_5476.enable(EffectType.field_325);
            field_5476.enable(EffectType.field_326);
        }
        field_5476.enable(EffectType.field_316);
        const var8 = ShaderManager.method_259(ShaderType.field_378.id, field_5476);
        const var9 = var8.method_262();
        const var10 = this.field_261.method_321();
        let var11 = this.field_780[String(var9)];
        ShaderManager.method_288(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_780[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.method_276(ShaderElement.field_220.id));
                var1.enableVertexAttribArray(var8.method_276(ShaderElement.field_232.id));
                var1.enableVertexAttribArray(var8.method_276(ShaderElement.field_233.id));
                var1.enableVertexAttribArray(var8.method_276(ShaderElement.field_234.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.method_276(ShaderElement.field_220.id), 4, var1.SHORT, false, field_5478, 0);
            var1.vertexAttribPointer(var8.method_276(ShaderElement.field_232.id), 4, var1.SHORT, false, field_5478, 8);
            var1.vertexAttribPointer(var8.method_276(ShaderElement.field_233.id), 4, var1.SHORT, false, field_5478, 16);
            var1.vertexAttribPointer(var8.method_276(ShaderElement.field_234.id), 1, var1.SHORT, false, field_5478, 24);
        }
        (arg1.method_733 as ((arg0: typeof var8) => void) & typeof arg1.method_733)(var8);
        var8.method_133(ShaderElement.field_103, arg2);
        quat4.method_43(this.waterPatch.rotation, this.field_1865);
        var8.method_133(ShaderElement.field_107, this.field_1865);
        var8.method_133(ShaderElement.field_213, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.field_309)) {
            (
                TextureAtlasManager.method_457 as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.method_457
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_304) || var9.isEnabled(EffectType.field_305)) {
            var2!.method_609(var8);
            if (var9.isEnabled(EffectType.field_306)) {
                var8.method_133(ShaderElement.field_112, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.method_133(ShaderElement.field_188, arg4);
        } else {
            var8.method_133(ShaderElement.field_188, field_5469);
        }
        if (var9.isEnabled(EffectType.field_253)) {
            const var12 = var2!.method_608(EffectId.field_87);
            var8.method_133(ShaderElement.field_124, var12.method_660());
            var12.method_663(var8);
        }
        if (var9.isEnabled(EffectType.field_325)) {
            const var13 = ReflectionManager.method_327();
            const var14 = ReflectionManager.method_328();
            field_5475[0] = var13 / this.field_261.field_1366 / var13;
            field_5475[1] = var14 / this.field_261.field_1367 / var14;
            var8.method_133(ShaderElement.field_166, field_5475);
            (ReflectionManager.method_346 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_346)(var8);
            (ReflectionManager.method_347 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_347)(var8);
        }
        if (var9.isEnabled(EffectType.field_100)) {
            var2!.method_700(EffectId.field_100, var8);
        }
        if (var9.isEnabled(EffectType.field_316)) {
            var2!.method_700(EffectId.field_89, var8);
        }
        if (var9.isEnabled(EffectType.field_314)) {
            var2!.method_700(EffectId.field_88, var8);
        }
        var8.method_133(ShaderElement.field_184, arg0);
        var8.method_133(ShaderElement.field_189, this.field_1855);
        var8.method_133(ShaderElement.field_190, this.waterPatch.waveAmplitude);
        var8.method_133(ShaderElement.field_201, this.waterPatch.wavelength / (Math.PI * 2));
        var8.method_133(ShaderElement.field_191, this.waterPatch.baseRgba / 256);
        var8.method_133(ShaderElement.field_192, this.waterPatch.gridSize);
        var8.method_133(ShaderElement.field_196, this.waterPatch.edgeFadeDistance);
        var8.method_133(ShaderElement.field_197, this.waterPatch.opacityDepth);
        var8.method_133(ShaderElement.field_202, this.waterPatch.waveDepth);
        var8.method_133(ShaderElement.field_198, this.waterPatch.foamDepth);
        var8.method_133(ShaderElement.field_199, this.foamRgba);
        if (var9.isEnabled(EffectType.field_325) || var9.isEnabled(EffectType.field_326)) {
            var8.method_133(ShaderElement.field_203, this.waterPatch.normalStrength);
        } else {
            var8.method_133(ShaderElement.field_204, this.waterPatch.normalStrength);
        }
        var8.method_133(ShaderElement.field_211, this.waterPatch.heightOffset);
        var8.method_133(ShaderElement.field_209, this.waterPatch.specularShininess);
        var8.method_133(ShaderElement.field_210, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.field_325)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_330() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.method_133(ShaderElement.field_212, var15 * ReflectionManager.method_332());
        }
        var8.method_133(ShaderElement.field_200, this.waterPatch.reflectionStrength);
        var8.method_133(ShaderElement.field_205, this.waterPatch.fresnelBias);
        var8.method_133(ShaderElement.field_206, this.method_1900(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.method_133(ShaderElement.field_168, this.waterColour);
        var8.method_133(ShaderElement.field_169, this.waterPatch.colourEndDistance);
        var8.method_133(ShaderElement.field_170, this.waterPatch.colourStartDistance);
        if (this.field_1858 !== undefined) {
            var8.method_133(ShaderElement.field_193, this.field_1858);
        }
        if (this.field_1859 !== undefined) {
            var8.method_133(ShaderElement.field_194, this.field_1859);
        }
        if (this.field_1860 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_1860[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.method_133(ShaderElement.field_195, this.field_1860);
        }
        if (this.field_1861 !== undefined) {
            var8.method_133(ShaderElement.field_207, this.field_1861);
        }
        var8.method_133(ShaderElement.field_106, this.waterPatch.flowRotation);
        this.field_261.method_606();
        var1.drawElements(this.field_261.field_443 as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_261.method_607();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_261.method_731();
        this.field_261.method_732(this.faceCount);
        this.field_261.method_326();
    }

    // 854 obf: bootstrap.bvf._ybb
    method_1900(arg0: number): number;
    method_1900(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 854 obf: bootstrap.bvf._bcw
    serialize(): {
        hasVisibleSurface: number | boolean;
        waterPatch: {
            diffuseMaterialId: number;
            normalMaterialId: number;
            secondaryDiffuseMaterialId: number;
            secondaryNormalMaterialId: number;
            blendDuration: number;
            foamMaterialId: number;
            blendMaskMaterialId: number;
            blendMaskSpeed: unknown;
            flowX: number;
            flowZ: number;
            foamRgba: number;
            materialScale: number;
            secondaryMaterialScale: number;
            foamMaterialScale: number;
            blendMaskScale: number;
            heightOffset: number;
            gridSize: number;
            width: number;
            length: number;
            waveAmplitude: number;
            opacityDepth: number;
            edgeFadeDistance: number;
            rotation: unknown;
            patchOrigin: number[];
            specularFactor: unknown;
            wavelength: number;
            baseRgba: number;
            waveDepth: unknown;
            foamDepth: unknown;
            normalStrength: unknown;
            specularShininess: unknown;
            sunColour: unknown;
            reflectionStrength: unknown;
            fresnelBias: unknown;
            waterColour: number;
            colourEndDistance: unknown;
            colourStartDistance: unknown;
            flowRotation: unknown;
        };
        faceCount: number;
        arrayBufferData: ArrayBuffer | null;
        indexBufferData: ArrayBuffer | null;
        textureAtlasesInfo: unknown;
    } {
        return {
            hasVisibleSurface: this.hasVisibleSurface,
            waterPatch: this.waterPatch,
            faceCount: this.faceCount,
            arrayBufferData: this.arrayBufferData,
            indexBufferData: this.indexBufferData,
            textureAtlasesInfo: this.textureAtlasesInfo!.serialize(false)
        };
    }

    // 854 obf: bootstrap.bvf._jl
    method_302(): void {
        if (this.field_261 !== undefined) {
            const var1 = this.field_261.method_321();
            if (var1 !== undefined) {
                for (const var2 in this.field_780) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_780[var2]);
                }
                this.field_780 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.method_302();
        }
        if (this.field_925) {
            this.field_261.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_261.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 854 obf: bootstrap.bvf._boi
    method_298(): number {
        if (this.field_925) {
            let var1 = 0;
            var1 += this.field_745;
            var1 += this.field_746;
            return var1;
        } else {
            return 0;
        }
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
// 854 obf: bootstrap.bvf.n
class WaterPatchRendererNInstanceImpl {
    // 854 obf: bootstrap.bvf.n._bqp
    shaderTypeID: number;
    // 854 obf: bootstrap.bvf.n._bzq
    patchData: { method_755: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 854 obf: bootstrap.bvf.n._bqt
    field_765: { method_597: (arg0: undefined) => void } | undefined;
    // 854 obf: bootstrap.bvf.n._yaw
    field_1854: undefined;
    // 854 obf: bootstrap.bvf.n._wnx
    field_772: undefined;
    // 854 obf: bootstrap.bvf.n._bqw
    field_413: undefined;
    // 854 obf: bootstrap.bvf.n._bqy
    field_769: undefined;
    // 854 obf: bootstrap.bvf.n._bra
    field_770: undefined;
    // 854 obf: bootstrap.bvf.n._brb
    field_771: undefined;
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

    // 854 obf: bootstrap.bvf.n.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_378.id;
        this.patchData = undefined;
        this.field_765 = undefined;
        this.field_1854 = undefined;
        this.field_772 = undefined;
        this.field_413 = undefined;
        this.field_769 = undefined;
        this.field_770 = undefined;
        this.field_771 = undefined;
    }

    // 854 obf: bootstrap.bvf.n._bcb
    execute(): void {
        this.field_765!.method_597(this.field_1854);
        this.patchData!.method_755(this.field_772, this.field_413, this.field_769, this.field_770, this.field_771);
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

// 854 obf: bootstrap.bvf.h
const method_4651 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

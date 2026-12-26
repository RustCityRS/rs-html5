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

// 858 obf: bootstrap.bhy.o
type WaterPatchRendererOInstance = WaterPatchRendererOInstanceImpl;

// Candidate method: _bf = init

// 858 obf: bootstrap.bhy.n
const field_3698 = new Float32Array(4);
// 858 obf: bootstrap.bhy.m
const field_3699 = vec3.create();
// 858 obf: bootstrap.bhy.d
const field_3700 = vec3.create();
// 858 obf: bootstrap.bhy.b
const field_3701 = mat3_.create();
// 858 obf: bootstrap.bhy.a
const field_3702 = mat4.create();
// 858 obf: bootstrap.bhy.e
const field_3703 = quat4.create();
// 858 obf: bootstrap.bhy.g
const field_3704 = new Float32Array(2);
// 858 obf: bootstrap.bhy.c
const field_3705 = new EffectList();
// 858 obf: bootstrap.bhy.k
const field_3706 = Math.pow(2, 16) - 1;
// 858 obf: bootstrap.bhy.i
let field_3707 = 0;
field_3707 += 8;
field_3707 += 8;
field_3707 += 8;
field_3707 += 2;
field_3707 += 2;
// 858 obf: bootstrap.bhy
export class WaterPatchRenderer {
    // 858 obf: bootstrap.bhy._bg
    field_33!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        clipRectWidth: number;
        clipRectHeight: number;
        disableDepthMask: () => void;
        polygonMode: unknown;
        enableDepthMask: () => void;
        incrementActiveBatchesCount: () => void;
        incrementTrianglesCount: (arg0: number) => void;
        method_194: () => void;
    };
    // 858 obf: bootstrap.bhy._xzv
    hasVisibleSurface: boolean | number;
    // 858 obf: bootstrap.bhy._lie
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
    // 858 obf: bootstrap.bhy._lig
    method_1290: unknown;
    // 858 obf: bootstrap.bhy._boe
    field_563: null;
    // 858 obf: bootstrap.bhy._hvz
    locationWidth: unknown;
    // 858 obf: bootstrap.bhy._hwb
    locationLength: unknown;
    // 858 obf: bootstrap.bhy._xfe
    field_1271!: number;
    // 858 obf: bootstrap.bhy._xfg
    field_1272!: number;
    // 858 obf: bootstrap.bhy._fcx
    foamRgba: Float32Array;
    // 858 obf: bootstrap.bhy._fdg
    waterColour: Float32Array;
    // 858 obf: bootstrap.bhy._yag
    field_1288!: number[];
    // 858 obf: bootstrap.bhy._fdp
    diffuseMaterialId!: Material;
    // 858 obf: bootstrap.bhy._fds
    normalMaterialId!: Material;
    // 858 obf: bootstrap.bhy._fdu
    secondaryDiffuseMaterialId!: Material;
    // 858 obf: bootstrap.bhy._fdv
    secondaryNormalMaterialId!: Material;
    // 858 obf: bootstrap.bhy._fdx
    blendDuration!: number;
    // 858 obf: bootstrap.bhy._fdz
    foamMaterialId!: Material;
    // 858 obf: bootstrap.bhy._fed
    blendMaskMaterialId!: Material;
    // 858 obf: bootstrap.bhy._feg
    blendMaskSpeed: unknown;
    // 858 obf: bootstrap.bhy._xzx
    field_1289: boolean;
    // 858 obf: bootstrap.bhy._bol
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 858 obf: bootstrap.bhy._xzy
    field_1290: boolean;
    // 858 obf: bootstrap.bhy._yah
    field_1291!: Float32Array;
    // 858 obf: bootstrap.bhy._yaj
    field_1292!: Float32Array;
    // 858 obf: bootstrap.bhy._yak
    field_1293!: Float32Array;
    // 858 obf: bootstrap.bhy._yal
    field_1294!: Float32Array;
    // 858 obf: bootstrap.bhy._boj
    faceCount: number;
    // 858 obf: bootstrap.bhy._bon
    arrayBufferData: ArrayBuffer | null;
    // 858 obf: bootstrap.bhy._bop
    field_499!: number;
    // 858 obf: bootstrap.bhy._boq
    arrayBufferId!: WebGLBuffer | null;
    // 858 obf: bootstrap.bhy._fye
    indexBufferData: ArrayBuffer | null;
    // 858 obf: bootstrap.bhy._fyf
    field_500!: number;
    // 858 obf: bootstrap.bhy._fze
    indexBufferId!: WebGLBuffer | null;
    // 858 obf: bootstrap.bhy._boi
    field_564: boolean;
    // 858 obf: bootstrap.bhy._yaa
    field_1295: number;
    // 858 obf: bootstrap.bhy._boz
    arrayBufferDataShort!: Int16Array;
    // 858 obf: bootstrap.bhy._yat
    field_1296!: Uint16Array;
    // 858 obf: bootstrap.bhy._yac
    field_1297: number;
    // 858 obf: bootstrap.bhy._bor
    field_533!: Record<string, unknown>;
    // 858 obf: bootstrap.bhy._yad
    field_1298: Float32Array;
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

    // 858 obf: bootstrap.bhy.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._lie
        waterPatch?: unknown;
        // 858 obf: bootstrap._lig
        method_1290?: unknown;
        // 858 obf: bootstrap._bg
        field_33?: unknown;
        // 858 obf: bootstrap._bol
        textureAtlasesInfo?: unknown;
        // 858 obf: bootstrap._jyw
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

        this.field_563 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_1289 = false;
        this.textureAtlasesInfo = null;
        this.field_1290 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_564 = false;
        this.field_1295 = 0;

        this.field_1297 = 0;
        this.field_533 = {};
        this.method_7(arg0);
        this.field_1298 = mat3_.create();
        (BrowserRuntime.method_15 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_252
        );
    }

    // 858 obf: bootstrap.bhy._bf
    method_7(arg0: {
        // 858 obf: bootstrap._lie
        waterPatch?: unknown;
        // 858 obf: bootstrap._lig
        method_1290?: unknown;
        // 858 obf: bootstrap._bg
        field_33?: unknown;
        // 858 obf: bootstrap._bol
        textureAtlasesInfo?: unknown;
        // 858 obf: bootstrap._jyw
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_1290 !== undefined) {
            this.field_33 = arg0.field_33 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                clipRectWidth: number;
                clipRectHeight: number;
                disableDepthMask: () => void;
                polygonMode: unknown;
                enableDepthMask: () => void;
                incrementActiveBatchesCount: () => void;
                incrementTrianglesCount: (arg0: number) => void;
                method_194: () => void;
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
            this.diffuseMaterialId = MaterialManager.getMaterial(this.waterPatch.diffuseMaterialId);
            this.normalMaterialId = MaterialManager.getMaterial(this.waterPatch.normalMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.getMaterial(this.waterPatch.secondaryDiffuseMaterialId);
            this.secondaryNormalMaterialId = MaterialManager.getMaterial(this.waterPatch.secondaryNormalMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.getMaterial(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.getMaterial(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_1290 = arg0.method_1290;
            this.method_1291();
            this.method_1296();
        } else if (arg0.field_33 !== undefined && arg0.serializedModel !== undefined) {
            this.field_33 = arg0.field_33 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                clipRectWidth: number;
                clipRectHeight: number;
                disableDepthMask: () => void;
                polygonMode: unknown;
                enableDepthMask: () => void;
                incrementActiveBatchesCount: () => void;
                incrementTrianglesCount: (arg0: number) => void;
                method_194: () => void;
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
            this.diffuseMaterialId = MaterialManager.getMaterial(this.waterPatch.diffuseMaterialId);
            this.normalMaterialId = MaterialManager.getMaterial(this.waterPatch.normalMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.getMaterial(this.waterPatch.secondaryDiffuseMaterialId);
            this.secondaryNormalMaterialId = MaterialManager.getMaterial(this.waterPatch.secondaryNormalMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.getMaterial(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.getMaterial(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_1289 = true;
            this.method_1291();
            this.uploadState();
        } else {
            throw new Error('1827 ');
        }
    }

    // 858 obf: bootstrap.bhy._yaf
    method_1291(): void {
        this.field_1288 = [
            this.waterPatch.flowX * TextureAtlasSettings.atlasTextureScale,
            this.waterPatch.flowZ * TextureAtlasSettings.atlasTextureScale
        ];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined || this.normalMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.getPrimaryTextureAtlas() as TextureAtlas;
            if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.isHdr() && TextureManager.isTextureFloatSupported()) {
                var1 = this.textureAtlasesInfo!.getSecondaryTextureAtlas() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_125()) {
                    this.field_1290 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_1291 = new Float32Array([
                    var2 * TextureAtlasSettings.atlasTextureScale,
                    this.diffuseMaterialId !== undefined ? var1.getTextureSlotID(this.diffuseMaterialId.getID()) : -1,
                    this.normalMaterialId !== undefined ? var1.getTextureSlotID(this.normalMaterialId.getID()) : -1,
                    this.waterPatch.materialScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined || this.secondaryNormalMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.getPrimaryTextureAtlas() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.isHdr() && TextureManager.isTextureFloatSupported()) {
                var3 = this.textureAtlasesInfo!.getSecondaryTextureAtlas() as TextureAtlas;
            }
            if (var3 !== undefined) {
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_125()) {
                    this.field_1290 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_1292 = new Float32Array([
                    var4 * TextureAtlasSettings.atlasTextureScale,
                    this.secondaryDiffuseMaterialId !== undefined ? var3.getTextureSlotID(this.secondaryDiffuseMaterialId.getID()) : -1,
                    this.secondaryNormalMaterialId !== undefined ? var3.getTextureSlotID(this.secondaryNormalMaterialId.getID()) : -1,
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var5 = this.textureAtlasesInfo!.getPrimaryTextureAtlas() as TextureAtlas;
            if (this.foamMaterialId.isHdr() && TextureManager.isTextureFloatSupported()) {
                var5 = this.textureAtlasesInfo!.getSecondaryTextureAtlas() as TextureAtlas;
            }
            if (var5 !== undefined) {
                this.field_1293 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var5.getTextureSlotID(this.foamMaterialId.getID()),
                    -1,
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var6 = this.textureAtlasesInfo!.getPrimaryTextureAtlas() as TextureAtlas;
            if (this.blendMaskMaterialId.isHdr() && TextureManager.isTextureFloatSupported()) {
                var6 = this.textureAtlasesInfo!.getSecondaryTextureAtlas() as TextureAtlas;
            }
            if (var6 !== undefined) {
                this.field_1294 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 858 obf: bootstrap.bhy._yan
    method_1292(): unknown {
        return this.waterPatch;
    }

    // 858 obf: bootstrap.bhy._yao
    method_1293(): boolean {
        return this.field_1289;
    }

    // 858 obf: bootstrap.bhy._yap
    method_1294(arg0: number, arg1: number): number {
        const var1 = this.method_1299(arg0, arg1);
        this.method_1300(var1);
        const var2 = (this.method_1290 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 858 obf: bootstrap.bhy._yaq
    method_1295(arg0: number, arg1: number): number {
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

    // 858 obf: bootstrap.bhy._yar
    method_1296(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterials([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.normalMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.secondaryNormalMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_1271 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_1272 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_1271 * this.field_1272 * field_3707);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_1271 * this.field_1272 * 2 * 3 * 2);
        this.field_1296 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_1271; ++var1) {
                for (let var2 = 0; var2 < this.field_1272; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_1294(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_1271 - 1 && var2 < this.field_1272 - 1) {
                        this.field_1296[this.faceCount * 3 + 0] = var1 * this.field_1272 + var2;
                        this.field_1296[this.faceCount * 3 + 1] = (var1 + 1) * this.field_1272 + var2;
                        this.field_1296[this.faceCount * 3 + 2] = var1 * this.field_1272 + var2 + 1;
                        this.faceCount++;
                        this.field_1296[this.faceCount * 3 + 0] = (var1 + 1) * this.field_1272 + var2;
                        this.field_1296[this.faceCount * 3 + 1] = (var1 + 1) * this.field_1272 + var2 + 1;
                        this.field_1296[this.faceCount * 3 + 2] = var1 * this.field_1272 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_1271 * this.field_1272 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_1271 * this.field_1272);
            for (let var6 = 0; var6 < this.field_1271; ++var6) {
                for (let var7 = 0; var7 < this.field_1272; ++var7) {
                    const var8 = this.method_1294(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_1295(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_1272 + var7] = !var10;
                    var4[var6 * this.field_1272 + var7] = field_3706;
                }
            }
            this.method_1297(var4, var5, 0, this.field_1271, 0, this.field_1272);
        }
        if (this.field_33 !== undefined) {
            this.uploadState();
        }
        this.field_1289 = true;
    }

    // 858 obf: bootstrap.bhy._yav
    method_1297(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_1271) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_1272) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_1272 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_1298(arg0, arg2, arg4);
                this.method_1298(arg0, arg3, arg4);
                this.method_1298(arg0, arg2, arg5);
                this.method_1298(arg0, arg3, arg5);
                this.field_1296[this.faceCount * 3 + 0] = arg0[arg2 * this.field_1272 + arg4];
                this.field_1296[this.faceCount * 3 + 1] = arg0[arg3 * this.field_1272 + arg4];
                this.field_1296[this.faceCount * 3 + 2] = arg0[arg2 * this.field_1272 + arg5];
                this.faceCount++;
                this.field_1296[this.faceCount * 3 + 0] = arg0[arg3 * this.field_1272 + arg4];
                this.field_1296[this.faceCount * 3 + 1] = arg0[arg3 * this.field_1272 + arg5];
                this.field_1296[this.faceCount * 3 + 2] = arg0[arg2 * this.field_1272 + arg5];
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

    // 858 obf: bootstrap.bhy._yax
    method_1298(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_1272 + arg2] === field_3706) {
            arg0[arg1 * this.field_1272 + arg2] = this.field_1295 / field_3707;
            this.addVertex(arg1, arg2);
        }
    }

    // 858 obf: bootstrap.bhy._bqw
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_1299(arg0, arg1);
        let var2 = this.method_1300(var1, field_3700);
        this.arrayBufferDataShort[this.field_1295 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] = var1[1];
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] =
            var2[1] - (this.method_1290 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1295 += 2;
        const var3 = this.method_1295(arg0, arg1);
        var2 = this.method_1299(arg0, arg1 + 1);
        this.method_1300(var2);
        this.arrayBufferDataShort[this.field_1295 / 2] = var2[1];
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] =
            var2[1] - (this.method_1290 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1295 += 2;
        var2 = this.method_1299(arg0 + 1, arg1);
        this.method_1300(var2);
        this.arrayBufferDataShort[this.field_1295 / 2] = var2[1];
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] =
            var2[1] - (this.method_1290 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1295 += 2;
        var2 = this.method_1299(arg0, arg1 - 1);
        this.method_1300(var2);
        this.arrayBufferDataShort[this.field_1295 / 2] = var2[1];
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] =
            var2[1] - (this.method_1290 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1295 += 2;
        var2 = this.method_1299(arg0 - 1, arg1);
        this.method_1300(var2);
        this.arrayBufferDataShort[this.field_1295 / 2] = var2[1];
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] =
            var2[1] - (this.method_1290 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_1295 += 2;
        this.arrayBufferDataShort[this.field_1295 / 2] = var3;
        this.field_1295 += 2;
        this.field_1295 += 2;
    }

    // 858 obf: bootstrap.bhy._yaz
    method_1299(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_3699[0] = arg0 * this.waterPatch.gridSize - var1;
        field_3699[2] = arg1 * this.waterPatch.gridSize - var2;
        field_3699[1] = 0;
        return field_3699;
    }

    // 858 obf: bootstrap.bhy._yba
    method_1300(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 858 obf: bootstrap.bhy._bra
    uploadState(): void {
        this.field_499 = this.arrayBufferData!.byteLength;
        this.field_500 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_33.gl.createBuffer();
        this.field_33.gl.bindBuffer(this.field_33.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_33.gl.bufferData(this.field_33.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_33.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_33.gl.createBuffer();
        this.field_33.gl.bindBuffer(this.field_33.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_33.gl.bufferData(this.field_33.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_33.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_564 = true;
    }

    // 858 obf: bootstrap.bhy._ij
    gatherDrawCommands(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    gatherDrawCommands(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_1289 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_3451);
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_369();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_519: unknown }).field_519 = var3;
        (var1 as { field_1287: unknown }).field_1287 = var4;
        (var1 as { field_526: unknown }).field_526 = arg1;
        (var1 as { field_336: unknown }).field_336 = arg2;
        (var1 as { field_523: unknown }).field_523 = arg3;
        (var1 as { field_524: unknown }).field_524 = arg4;
        (var1 as { field_525: unknown }).field_525 = arg5;
        arg0.append(var1);
    }

    // 858 obf: bootstrap.bhy._bsi
    method_486(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_33.gl;
        if (!this.field_1289) {
            this.method_1296();
        }
        if (!this.field_1289) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = var2!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var5 = var2!.method_185(EffectId.field_209);
        const var6 = var2!.method_272();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_276()) {
            return;
        }
        this.field_33.setBlendState(true);
        field_3705.reset();
        field_3705.enable(EffectType.field_207);
        field_3705.enable(EffectType.SPECULAR_LIGHTING);
        field_3705.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_1290) {
            field_3705.enable(EffectType.field_228);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_3705.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if (var2!.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_3705.enable(EffectType.LIGHT_SCATTERING);
        }
        if (var2!.isEffectEnabled(EffectId.field_344)) {
            field_3705.enable(EffectType.DISTANCE_FOG);
        }
        if (var2!.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_3705.enable(EffectType.SHADOW_MAP);
            const var7 = var2!.getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_205(field_3705, var7.method_216());
        }
        if (ReflectionManager.method_272() && var6) {
            field_3705.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_3705.enable(EffectType.REFLECTION);
        }
        field_3705.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_3705);
        const var9 = var8.getEffectList();
        const var10 = this.field_33.getOESVaoExt();
        let var11 = this.field_533[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_533[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_198.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_199.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_200.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_3707, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_198.id), 4, var1.SHORT, false, field_3707, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_199.id), 4, var1.SHORT, false, field_3707, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_200.id), 1, var1.SHORT, false, field_3707, 24);
        }
        (arg1.method_465 as ((arg0: typeof var8) => void) & typeof arg1.method_465)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_142(this.waterPatch.rotation, this.field_1298);
        var8.setUniform(ShaderElement.field_103, this.field_1298);
        var8.setUniform(ShaderElement.field_181, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_206) || var9.isEnabled(EffectType.field_207)) {
            var2!.method_432(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_158, arg4);
        } else {
            var8.setUniform(ShaderElement.field_158, field_3698);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = var2!.getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, var12.geSuntLightViewMatrix());
            var12.method_225(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_259();
            const var14 = ReflectionManager.method_260();
            field_3704[0] = var13 / this.field_33.clipRectWidth / var13;
            field_3704[1] = var14 / this.field_33.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_140, field_3704);
            (ReflectionManager.method_278 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_278)(var8);
            (ReflectionManager.method_279 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_279)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var2!.method_446(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var2!.method_446(EffectId.field_324, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            var2!.method_446(EffectId.field_344, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_159, this.field_1288);
        var8.setUniform(ShaderElement.field_160, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_171, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_161, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_162, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_166, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_167, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_172, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_168, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_169, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_173, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_174, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_179, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_262() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_180, var15 * ReflectionManager.method_264());
        }
        var8.setUniform(ShaderElement.field_170, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_175, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_176, this.method_1301(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_141, this.waterColour);
        var8.setUniform(ShaderElement.field_142, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_143, this.waterPatch.colourStartDistance);
        if (this.field_1291 !== undefined) {
            var8.setUniform(ShaderElement.field_163, this.field_1291);
        }
        if (this.field_1292 !== undefined) {
            var8.setUniform(ShaderElement.field_164, this.field_1292);
        }
        if (this.field_1293 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_1293[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_165, this.field_1293);
        }
        if (this.field_1294 !== undefined) {
            var8.setUniform(ShaderElement.field_177, this.field_1294);
        }
        var8.setUniform(ShaderElement.field_102, this.waterPatch.flowRotation);
        this.field_33.disableDepthMask();
        var1.drawElements(this.field_33.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_33.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_33.incrementActiveBatchesCount();
        this.field_33.incrementTrianglesCount(this.faceCount);
        this.field_33.method_194();
    }

    // 858 obf: bootstrap.bhy._ybi
    method_1301(arg0: number): number;
    method_1301(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 858 obf: bootstrap.bhy._bdb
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

    // 858 obf: bootstrap.bhy._iv
    destroy(): void {
        if (this.field_33 !== undefined) {
            const var1 = this.field_33.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_533) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_533[var2]);
                }
                this.field_533 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_564) {
            this.field_33.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_33.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 858 obf: bootstrap.bhy._bot
    getVboMemoryUsage(): number {
        if (this.field_564) {
            let var1 = 0;
            var1 += this.field_499;
            var1 += this.field_500;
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
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 858 obf: bootstrap.bhy.o
class WaterPatchRendererOInstanceImpl {
    // 858 obf: bootstrap.bhy.o._brb
    shaderTypeID: number;
    // 858 obf: bootstrap.bhy.o._can
    patchData: { method_486: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 858 obf: bootstrap.bhy.o._bre
    field_519: { method_371: (arg0: undefined) => void } | undefined;
    // 858 obf: bootstrap.bhy.o._ybc
    field_1287: undefined;
    // 858 obf: bootstrap.bhy.o._wmz
    field_526: undefined;
    // 858 obf: bootstrap.bhy.o._brh
    field_336: undefined;
    // 858 obf: bootstrap.bhy.o._bri
    field_523: undefined;
    // 858 obf: bootstrap.bhy.o._brk
    field_524: undefined;
    // 858 obf: bootstrap.bhy.o._brl
    field_525: undefined;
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

    // 858 obf: bootstrap.bhy.o.<init>
    constructor() {
        (BrowserRuntime.method_15 as (arg0: WaterPatchRendererOInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.field_519 = undefined;
        this.field_1287 = undefined;
        this.field_526 = undefined;
        this.field_336 = undefined;
        this.field_523 = undefined;
        this.field_524 = undefined;
        this.field_525 = undefined;
    }

    // 858 obf: bootstrap.bhy.o._bcc
    execute(): void {
        this.field_519!.method_371(this.field_1287);
        this.patchData!.method_486(this.field_526, this.field_336, this.field_523, this.field_524, this.field_525);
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

// 858 obf: bootstrap.bhy.h
const method_3451 = () => {
    return new WaterPatchRendererOInstanceImpl();
};

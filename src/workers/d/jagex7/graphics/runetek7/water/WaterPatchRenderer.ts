import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { Material } from '../materials/Material';

import { mat3_ } from '../../../glMatrix/mat3';
import { mat4_ } from '../../../glMatrix/mat4';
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

// 831 obf: d.ekr.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// 831 obf: d.ekr.m
const field_8497 = new Float32Array(4);
// 831 obf: d.ekr.k
const field_8498 = vec3.create();
// 831 obf: d.ekr.d
const field_8499 = vec3.create();
// 831 obf: d.ekr.c
const field_8500 = mat3_.create();
// 831 obf: d.ekr.b
const field_8501 = mat4_.create();
// 831 obf: d.ekr.e
const field_8502 = quat4.create();
// 831 obf: d.ekr.g
const field_8503 = new Float32Array(2);
// 831 obf: d.ekr.l
const field_8504 = new EffectList();
// 831 obf: d.ekr.j
const field_8505 = Math.pow(2, 16) - 1;
// 831 obf: d.ekr.a
let field_8506 = 0;
field_8506 += 8;
field_8506 += 8;
field_8506 += 8;
field_8506 += 2;
field_8506 += 2;
// 831 obf: d.ekr
export class WaterPatchRenderer {
    // 831 obf: d.ekr._bi
    field_7452!: {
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
        method_5506: () => void;
    };
    // 831 obf: d.ekr._xwa
    hasVisibleSurface: boolean | number;
    // 831 obf: d.ekr._ljs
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
    // 831 obf: d.ekr._rsu
    method_6058: unknown;
    // 831 obf: d.ekr._bzy
    field_7670: null;
    // 831 obf: d.ekr._hxt
    locationWidth: unknown;
    // 831 obf: d.ekr._hxv
    locationLength: unknown;
    // 831 obf: d.ekr._rjr
    field_7844!: number;
    // 831 obf: d.ekr._rjs
    field_7845!: number;
    // 831 obf: d.ekr._fhb
    foamRgba: Float32Array;
    // 831 obf: d.ekr._fhk
    waterColour: Float32Array;
    // 831 obf: d.ekr._syb
    field_7846!: number[];
    // 831 obf: d.ekr._fht
    diffuseMaterialId!: Material;
    // 831 obf: d.ekr._hmg
    normalMaterialId!: Material;
    // 831 obf: d.ekr._fhw
    secondaryDiffuseMaterialId!: Material;
    // 831 obf: d.ekr._hmk
    secondaryNormalMaterialId!: Material;
    // 831 obf: d.ekr._fhy
    blendDuration!: number;
    // 831 obf: d.ekr._fia
    foamMaterialId!: Material;
    // 831 obf: d.ekr._fie
    blendMaskMaterialId!: Material;
    // 831 obf: d.ekr._fih
    blendMaskSpeed: unknown;
    // 831 obf: d.ekr._sxq
    field_7847: boolean;
    // 831 obf: d.ekr._bot
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 831 obf: d.ekr._sxs
    field_7848: boolean;
    // 831 obf: d.ekr._syc
    field_7849!: Float32Array;
    // 831 obf: d.ekr._syd
    field_7850!: Float32Array;
    // 831 obf: d.ekr._syf
    field_7851!: Float32Array;
    // 831 obf: d.ekr._syh
    field_7852!: Float32Array;
    // 831 obf: d.ekr._cab
    faceCount: number;
    // 831 obf: d.ekr._bou
    arrayBufferData: ArrayBuffer | null;
    // 831 obf: d.ekr._bov
    field_7672!: number;
    // 831 obf: d.ekr._cah
    arrayBufferId!: WebGLBuffer | null;
    // 831 obf: d.ekr._gbi
    indexBufferData: ArrayBuffer | null;
    // 831 obf: d.ekr._gbk
    field_7692!: number;
    // 831 obf: d.ekr._hwn
    indexBufferId!: WebGLBuffer | null;
    // 831 obf: d.ekr._bzz
    field_7671: boolean;
    // 831 obf: d.ekr._sxu
    field_7853: number;
    // 831 obf: d.ekr._cap
    arrayBufferDataShort!: Int16Array;
    // 831 obf: d.ekr._syq
    field_7854!: Uint16Array;
    // 831 obf: d.ekr._sxw
    field_7855: number;
    // 831 obf: d.ekr._cai
    field_7673!: Record<string, unknown>;
    // 831 obf: d.ekr._sxx
    field_7856: Float32Array;
    // 831 obf: d.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 831 obf: d.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 831 obf: d.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 831 obf: d.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 831 obf: d.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 831 obf: d.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 831 obf: d.eam._qco
    trackerResourceID: number | undefined;
    // 831 obf: d.eam._qcp
    referenceCount!: number;
    // 831 obf: d.eam._hqj
    entityType!: number;
    // 831 obf: d.eam._llj
    destroyed!: boolean;

    // 831 obf: d.ekr.<init>
    constructor(arg0: {
        // 831 obf: d._ljs
        waterPatch?: unknown;
        // 831 obf: d._rsu
        method_6058?: unknown;
        // 831 obf: d._bi
        field_7452?: unknown;
        // 831 obf: d._bot
        textureAtlasesInfo?: unknown;
        // 831 obf: d._kat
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

        this.field_7670 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_7847 = false;
        this.textureAtlasesInfo = null;
        this.field_7848 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_7671 = false;
        this.field_7853 = 0;

        this.field_7855 = 0;
        this.field_7673 = {};
        this.init(arg0);
        this.field_7856 = mat3_.create();
        (BrowserRuntime.method_5442 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_7244
        );
    }

    // 831 obf: d.ekr._bg
    init(arg0: {
        // 831 obf: d._ljs
        waterPatch?: unknown;
        // 831 obf: d._rsu
        method_6058?: unknown;
        // 831 obf: d._bi
        field_7452?: unknown;
        // 831 obf: d._bot
        textureAtlasesInfo?: unknown;
        // 831 obf: d._kat
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_6058 !== undefined) {
            this.field_7452 = arg0.field_7452 as {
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
                method_5506: () => void;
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
            this.method_6058 = arg0.method_6058;
            this.method_6059();
            this.method_6064();
        } else if (arg0.field_7452 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7452 = arg0.field_7452 as {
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
                method_5506: () => void;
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
            this.field_7847 = true;
            this.method_6059();
            this.uploadState();
        } else {
            throw new Error('2231 ');
        }
    }

    // 831 obf: d.ekr._sxz
    method_6059(): void {
        this.field_7846 = [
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
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_5748()) {
                    this.field_7848 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_7849 = new Float32Array([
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
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_5748()) {
                    this.field_7848 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_7850 = new Float32Array([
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
                this.field_7851 = new Float32Array([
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
                this.field_7852 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 831 obf: d.ekr._syi
    method_6060(): unknown {
        return this.waterPatch;
    }

    // 831 obf: d.ekr._syk
    method_6061(): boolean {
        return this.field_7847;
    }

    // 831 obf: d.ekr._sym
    method_6062(arg0: number, arg1: number): number {
        const var1 = this.method_6067(arg0, arg1);
        this.method_6068(var1);
        const var2 = (this.method_6058 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 831 obf: d.ekr._syo
    method_6063(arg0: number, arg1: number): number {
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

    // 831 obf: d.ekr._syp
    method_6064(): void {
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
        this.field_7844 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_7845 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_7844 * this.field_7845 * field_8506);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_7844 * this.field_7845 * 2 * 3 * 2);
        this.field_7854 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_7844; ++var1) {
                for (let var2 = 0; var2 < this.field_7845; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_6062(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_7844 - 1 && var2 < this.field_7845 - 1) {
                        this.field_7854[this.faceCount * 3 + 0] = var1 * this.field_7845 + var2;
                        this.field_7854[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7845 + var2;
                        this.field_7854[this.faceCount * 3 + 2] = var1 * this.field_7845 + var2 + 1;
                        this.faceCount++;
                        this.field_7854[this.faceCount * 3 + 0] = (var1 + 1) * this.field_7845 + var2;
                        this.field_7854[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7845 + var2 + 1;
                        this.field_7854[this.faceCount * 3 + 2] = var1 * this.field_7845 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_7844 * this.field_7845 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_7844 * this.field_7845);
            for (let var6 = 0; var6 < this.field_7844; ++var6) {
                for (let var7 = 0; var7 < this.field_7845; ++var7) {
                    const var8 = this.method_6062(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_6063(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_7845 + var7] = !var10;
                    var4[var6 * this.field_7845 + var7] = field_8505;
                }
            }
            this.method_6065(var4, var5, 0, this.field_7844, 0, this.field_7845);
        }
        if (this.field_7452 !== undefined) {
            this.uploadState();
        }
        this.field_7847 = true;
    }

    // 831 obf: d.ekr._sys
    method_6065(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_7844) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_7845) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_7845 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_6066(arg0, arg2, arg4);
                this.method_6066(arg0, arg3, arg4);
                this.method_6066(arg0, arg2, arg5);
                this.method_6066(arg0, arg3, arg5);
                this.field_7854[this.faceCount * 3 + 0] = arg0[arg2 * this.field_7845 + arg4];
                this.field_7854[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7845 + arg4];
                this.field_7854[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7845 + arg5];
                this.faceCount++;
                this.field_7854[this.faceCount * 3 + 0] = arg0[arg3 * this.field_7845 + arg4];
                this.field_7854[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7845 + arg5];
                this.field_7854[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7845 + arg5];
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

    // 831 obf: d.ekr._syt
    method_6066(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_7845 + arg2] === field_8505) {
            arg0[arg1 * this.field_7845 + arg2] = this.field_7853 / field_8506;
            this.addVertex(arg1, arg2);
        }
    }

    // 831 obf: d.ekr._ccf
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_6067(arg0, arg1);
        let var2 = this.method_6068(var1, field_8499);
        this.arrayBufferDataShort[this.field_7853 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] = var1[1];
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] =
            var2[1] - (this.method_6058 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7853 += 2;
        const var3 = this.method_6063(arg0, arg1);
        var2 = this.method_6067(arg0, arg1 + 1);
        this.method_6068(var2);
        this.arrayBufferDataShort[this.field_7853 / 2] = var2[1];
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] =
            var2[1] - (this.method_6058 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7853 += 2;
        var2 = this.method_6067(arg0 + 1, arg1);
        this.method_6068(var2);
        this.arrayBufferDataShort[this.field_7853 / 2] = var2[1];
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] =
            var2[1] - (this.method_6058 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7853 += 2;
        var2 = this.method_6067(arg0, arg1 - 1);
        this.method_6068(var2);
        this.arrayBufferDataShort[this.field_7853 / 2] = var2[1];
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] =
            var2[1] - (this.method_6058 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7853 += 2;
        var2 = this.method_6067(arg0 - 1, arg1);
        this.method_6068(var2);
        this.arrayBufferDataShort[this.field_7853 / 2] = var2[1];
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] =
            var2[1] - (this.method_6058 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7853 += 2;
        this.arrayBufferDataShort[this.field_7853 / 2] = var3;
        this.field_7853 += 2;
        this.field_7853 += 2;
    }

    // 831 obf: d.ekr._syv
    method_6067(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_8498[0] = arg0 * this.waterPatch.gridSize - var1;
        field_8498[2] = arg1 * this.waterPatch.gridSize - var2;
        field_8498[1] = 0;
        return field_8498;
    }

    // 831 obf: d.ekr._syw
    method_6068(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 831 obf: d.ekr._ccj
    uploadState(): void {
        this.field_7672 = this.arrayBufferData!.byteLength;
        this.field_7692 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_7452.gl.createBuffer();
        this.field_7452.gl.bindBuffer(this.field_7452.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7452.gl.bufferData(this.field_7452.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_7452.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_7452.gl.createBuffer();
        this.field_7452.gl.bindBuffer(this.field_7452.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_7452.gl.bufferData(this.field_7452.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_7452.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_7671 = true;
    }

    // 831 obf: d.ekr._cdp
    gatherDrawCommands(
        arg0: {
            // 831 obf: d._cdr
            drawEyeDepth: unknown;

            // 831 obf: d.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5640: () => unknown };
                field_7843: unknown;
                field_7756: unknown;
                field_7458: unknown;
                field_7661: unknown;
                field_7662: unknown;
                field_7663: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined;
    gatherDrawCommands(
        this: WaterPatchRenderer,
        arg0: {
            // 831 obf: d._cdr
            drawEyeDepth: unknown;

            // 831 obf: d.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5640: () => unknown };
                field_7843: unknown;
                field_7756: unknown;
                field_7458: unknown;
                field_7661: unknown;
                field_7662: unknown;
                field_7663: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_7847 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_6368);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5640: () => unknown }).method_5640();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7843: unknown }).field_7843 = var4;
        (var1 as { field_7756: unknown }).field_7756 = arg1;
        (var1 as { field_7458: unknown }).field_7458 = arg2;
        (var1 as { field_7661: unknown }).field_7661 = arg3;
        (var1 as { field_7662: unknown }).field_7662 = arg4;
        (var1 as { field_7663: unknown }).field_7663 = arg5;
        arg0.append(
            var1 as {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5640: () => unknown };
                field_7843: unknown;
                field_7756: unknown;
                field_7458: unknown;
                field_7661: unknown;
                field_7662: unknown;
                field_7663: unknown;
            }
        );
    }

    // 831 obf: d.ekr._cdt
    method_5801(
        arg0: number,
        arg1: {
            // 831 obf: d._pes
            method_5790: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg2: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): undefined {
        const var1 = this.field_7452.gl;
        if (!this.field_7847) {
            this.method_6064();
        }
        if (!this.field_7847) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.SUNLIGHT_SHADOWS);
        const var5 = (var2 as typeof var2 & { method_5499: (arg0: number) => unknown }).method_5499(EffectId.field_7256);
        const var6 = (var2 as typeof var2 & { method_5668: () => unknown }).method_5668();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_5702()) {
            return;
        }
        this.field_7452.setBlendState(true);
        field_8504.reset();
        field_8504.enable(EffectType.field_7254);
        field_8504.enable(EffectType.SPECULAR_LIGHTING);
        field_8504.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_7848) {
            field_8504.enable(EffectType.field_7275);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_8504.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_8504.enable(EffectType.LIGHT_SCATTERING);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7467)) {
            field_8504.enable(EffectType.DISTANCE_FOG);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_8504.enable(EffectType.SHADOW_MAP);
            const var7 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_5595(field_8504, (var7 as { method_5627: () => unknown }).method_5627());
        }
        if (ReflectionManager.method_5668() && var6) {
            field_8504.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_8504.enable(EffectType.REFLECTION);
        }
        field_8504.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_8504);
        const var9 = var8.getEffectList();
        const var10 = this.field_7452.getOESVaoExt();
        let var11 = this.field_7673[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_7673[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7380.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7381.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7382.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_8506, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7380.id), 4, var1.SHORT, false, field_8506, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7381.id), 4, var1.SHORT, false, field_8506, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7382.id), 1, var1.SHORT, false, field_8506, 24);
        }
        (arg1.method_5790 as ((arg0: typeof var8) => void) & typeof arg1.method_5790)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_5452(this.waterPatch.rotation, this.field_7856);
        var8.setUniform(ShaderElement.field_7285, this.field_7856);
        var8.setUniform(ShaderElement.field_7363, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_7253) || var9.isEnabled(EffectType.field_7254)) {
            (var2 as typeof var2 & { method_5614: (arg0: unknown) => void }).method_5614(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_7340, arg4);
        } else {
            var8.setUniform(ShaderElement.field_7340, field_8497);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, (var12 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix());
            (var12 as { method_5635: (arg0: unknown) => void }).method_5635(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_5688();
            const var14 = ReflectionManager.method_5689();
            field_8503[0] = var13 / this.field_7452.clipRectWidth / var13;
            field_8503[1] = var14 / this.field_7452.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_7322, field_8503);
            (ReflectionManager.method_5704 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5704)(var8);
            (ReflectionManager.method_5705 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5705)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            (var2 as typeof var2 & { method_5671: (arg0: number, arg1: unknown) => void }).method_5671(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            (var2 as typeof var2 & { method_5671: (arg0: number, arg1: unknown) => void }).method_5671(EffectId.field_7468, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            (var2 as typeof var2 & { method_5671: (arg0: number, arg1: unknown) => void }).method_5671(EffectId.field_7467, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_7341, this.field_7846);
        var8.setUniform(ShaderElement.field_7342, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_7353, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_7343, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_7344, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_7348, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_7349, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_7354, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_7350, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_7351, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_7355, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_7356, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_7361, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_5691() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_7362, var15 * ReflectionManager.method_5693());
        }
        var8.setUniform(ShaderElement.field_7352, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_7357, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_7358, this.method_6069(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_7323, this.waterColour);
        var8.setUniform(ShaderElement.field_7324, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_7325, this.waterPatch.colourStartDistance);
        if (this.field_7849 !== undefined) {
            var8.setUniform(ShaderElement.field_7345, this.field_7849);
        }
        if (this.field_7850 !== undefined) {
            var8.setUniform(ShaderElement.field_7346, this.field_7850);
        }
        if (this.field_7851 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_7851[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_7347, this.field_7851);
        }
        if (this.field_7852 !== undefined) {
            var8.setUniform(ShaderElement.field_7359, this.field_7852);
        }
        var8.setUniform(ShaderElement.field_7284, this.waterPatch.flowRotation);
        this.field_7452.disableDepthMask();
        var1.drawElements(this.field_7452.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_7452.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_7452.incrementActiveBatchesCount();
        this.field_7452.incrementTrianglesCount(this.faceCount);
        this.field_7452.method_5506();
    }

    // 831 obf: d.ekr._szd
    method_6069(arg0: number): number;
    method_6069(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 831 obf: d.ekr._rv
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

    // 831 obf: d.ekr._kb
    destroy(): void {
        if (this.field_7452 !== undefined) {
            const var1 = this.field_7452.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7673) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_7673[var2]);
                }
                this.field_7673 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_7671) {
            this.field_7452.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_7452.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 831 obf: d.ekr._cak
    getVboMemoryUsage(): number {
        if (this.field_7671) {
            let var1 = 0;
            var1 += this.field_7672;
            var1 += this.field_7692;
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
        Object.defineProperty(this.prototype, 'field_7213', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 831 obf: d.ekr.n
class WaterPatchRendererNInstanceImpl {
    // 831 obf: d.ekr.n._ccl
    shaderTypeID: number;
    // 831 obf: d.ekr.n._cal
    patchData: { method_5801: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 831 obf: d.ekr.n._cco
    pointLightEffect: { method_5642: (arg0: undefined) => void } | undefined;
    // 831 obf: d.ekr.n._syy
    field_7843: undefined;
    // 831 obf: d.ekr.n._sqo
    field_7756: undefined;
    // 831 obf: d.ekr.n._ccr
    field_7458: undefined;
    // 831 obf: d.ekr.n._cct
    field_7661: undefined;
    // 831 obf: d.ekr.n._ccu
    field_7662: undefined;
    // 831 obf: d.ekr.n._ccw
    field_7663: undefined;
    // 831 obf: d.dfu._cdr
    drawEyeDepth!: number;
    // 831 obf: d.dfu._ewx
    field_7449: unknown;
    // 831 obf: d.dfu._fem
    field_7567!: boolean;
    // 831 obf: d.dfu._fen
    field_7568!: number;
    // 831 obf: d.dfu._fep
    field_7569!: boolean;

    // 831 obf: d.ekr.n.<init>
    constructor() {
        (BrowserRuntime.method_5442 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.pointLightEffect = undefined;
        this.field_7843 = undefined;
        this.field_7756 = undefined;
        this.field_7458 = undefined;
        this.field_7661 = undefined;
        this.field_7662 = undefined;
        this.field_7663 = undefined;
    }

    // 831 obf: d.ekr.n._cdf
    execute(): void {
        this.pointLightEffect!.method_5642(this.field_7843);
        this.patchData!.method_5801(this.field_7756, this.field_7458, this.field_7661, this.field_7662, this.field_7663);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7213', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: d.ekr.h
const method_6368 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

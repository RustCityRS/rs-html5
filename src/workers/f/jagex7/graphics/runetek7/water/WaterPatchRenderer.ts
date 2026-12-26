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

// 855 obf: f.ekr.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// 855 obf: f.ekr.m
const field_8425 = new Float32Array(4);
// 855 obf: f.ekr.k
const field_8426 = vec3.create();
// 855 obf: f.ekr.d
const field_8427 = vec3.create();
// 855 obf: f.ekr.c
const field_8428 = mat3_.create();
// 855 obf: f.ekr.b
const field_8429 = mat4_.create();
// 855 obf: f.ekr.e
const field_8430 = quat4.create();
// 855 obf: f.ekr.g
const field_8431 = new Float32Array(2);
// 855 obf: f.ekr.l
const field_8432 = new EffectList();
// 855 obf: f.ekr.j
const field_8433 = Math.pow(2, 16) - 1;
// 855 obf: f.ekr.a
let field_8434 = 0;
field_8434 += 8;
field_8434 += 8;
field_8434 += 8;
field_8434 += 2;
field_8434 += 2;
// 855 obf: f.ekr
export class WaterPatchRenderer {
    // 855 obf: f.ekr._bi
    field_7374!: {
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
        method_5525: () => void;
    };
    // 855 obf: f.ekr._yal
    hasVisibleSurface: boolean | number;
    // 855 obf: f.ekr._liq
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
    // 855 obf: f.ekr._rsu
    method_6070: unknown;
    // 855 obf: f.ekr._bzy
    field_7599: null;
    // 855 obf: f.ekr._hwk
    locationWidth: unknown;
    // 855 obf: f.ekr._hwm
    locationLength: unknown;
    // 855 obf: f.ekr._rjr
    field_7772!: number;
    // 855 obf: f.ekr._rjs
    field_7773!: number;
    // 855 obf: f.ekr._fde
    foamRgba: Float32Array;
    // 855 obf: f.ekr._fdm
    waterColour: Float32Array;
    // 855 obf: f.ekr._syb
    field_7774!: number[];
    // 855 obf: f.ekr._fdu
    diffuseMaterialId!: Material;
    // 855 obf: f.ekr._fdw
    normalMaterialId!: Material;
    // 855 obf: f.ekr._fdz
    secondaryDiffuseMaterialId!: Material;
    // 855 obf: f.ekr._feb
    secondaryNormalMaterialId!: Material;
    // 855 obf: f.ekr._fed
    blendDuration!: number;
    // 855 obf: f.ekr._fef
    foamMaterialId!: Material;
    // 855 obf: f.ekr._fei
    blendMaskMaterialId!: Material;
    // 855 obf: f.ekr._fel
    blendMaskSpeed: unknown;
    // 855 obf: f.ekr._sxq
    field_7775: boolean;
    // 855 obf: f.ekr._bns
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 855 obf: f.ekr._sxs
    field_7776: boolean;
    // 855 obf: f.ekr._syc
    field_7777!: Float32Array;
    // 855 obf: f.ekr._syd
    field_7778!: Float32Array;
    // 855 obf: f.ekr._syf
    field_7779!: Float32Array;
    // 855 obf: f.ekr._syh
    field_7780!: Float32Array;
    // 855 obf: f.ekr._cab
    faceCount: number;
    // 855 obf: f.ekr._bnu
    arrayBufferData: ArrayBuffer | null;
    // 855 obf: f.ekr._bnv
    field_7601!: number;
    // 855 obf: f.ekr._cah
    arrayBufferId!: WebGLBuffer | null;
    // 855 obf: f.ekr._fyx
    indexBufferData: ArrayBuffer | null;
    // 855 obf: f.ekr._fyz
    field_7621!: number;
    // 855 obf: f.ekr._internal_hwn
    indexBufferId!: WebGLBuffer | null;
    // 855 obf: f.ekr._bzz
    field_7600: boolean;
    // 855 obf: f.ekr._sxu
    field_7781: number;
    // 855 obf: f.ekr._cap
    arrayBufferDataShort!: Int16Array;
    // 855 obf: f.ekr._syq
    field_7782!: Uint16Array;
    // 855 obf: f.ekr._sxw
    field_7783: number;
    // 855 obf: f.ekr._cai
    field_7602!: Record<string, unknown>;
    // 855 obf: f.ekr._sxx
    field_7784: Float32Array;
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

    // 855 obf: f.ekr.<init>
    constructor(arg0: {
        // 855 obf: f._liq
        waterPatch?: unknown;
        // 855 obf: f._rsu
        method_6070?: unknown;
        // 855 obf: f._bi
        field_7374?: unknown;
        // 855 obf: f._bns
        textureAtlasesInfo?: unknown;
        // 855 obf: f._jys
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

        this.field_7599 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_7775 = false;
        this.textureAtlasesInfo = null;
        this.field_7776 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_7600 = false;
        this.field_7781 = 0;

        this.field_7783 = 0;
        this.field_7602 = {};
        this.init(arg0);
        this.field_7784 = mat3_.create();
        (BrowserRuntime.method_5459 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_7169
        );
    }

    // 855 obf: f.ekr._bg
    init(arg0: {
        // 855 obf: f._liq
        waterPatch?: unknown;
        // 855 obf: f._rsu
        method_6070?: unknown;
        // 855 obf: f._bi
        field_7374?: unknown;
        // 855 obf: f._bns
        textureAtlasesInfo?: unknown;
        // 855 obf: f._jys
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_6070 !== undefined) {
            this.field_7374 = arg0.field_7374 as {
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
                method_5525: () => void;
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
            this.method_6070 = arg0.method_6070;
            this.method_6071();
            this.method_6076();
        } else if (arg0.field_7374 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7374 = arg0.field_7374 as {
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
                method_5525: () => void;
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
            this.field_7775 = true;
            this.method_6071();
            this.uploadState();
        } else {
            throw new Error('2231 ');
        }
    }

    // 855 obf: f.ekr._sxz
    method_6071(): void {
        this.field_7774 = [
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
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_5769()) {
                    this.field_7776 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_7777 = new Float32Array([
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
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_5769()) {
                    this.field_7776 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_7778 = new Float32Array([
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
                this.field_7779 = new Float32Array([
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
                this.field_7780 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 855 obf: f.ekr._syi
    method_6072(): unknown {
        return this.waterPatch;
    }

    // 855 obf: f.ekr._syk
    method_6073(): boolean {
        return this.field_7775;
    }

    // 855 obf: f.ekr._sym
    method_6074(arg0: number, arg1: number): number {
        const var1 = this.method_6079(arg0, arg1);
        this.method_6080(var1);
        const var2 = (this.method_6070 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 855 obf: f.ekr._syo
    method_6075(arg0: number, arg1: number): number {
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

    // 855 obf: f.ekr._syp
    method_6076(): void {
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
        this.field_7772 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_7773 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_7772 * this.field_7773 * field_8434);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_7772 * this.field_7773 * 2 * 3 * 2);
        this.field_7782 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_7772; ++var1) {
                for (let var2 = 0; var2 < this.field_7773; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_6074(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_7772 - 1 && var2 < this.field_7773 - 1) {
                        this.field_7782[this.faceCount * 3 + 0] = var1 * this.field_7773 + var2;
                        this.field_7782[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7773 + var2;
                        this.field_7782[this.faceCount * 3 + 2] = var1 * this.field_7773 + var2 + 1;
                        this.faceCount++;
                        this.field_7782[this.faceCount * 3 + 0] = (var1 + 1) * this.field_7773 + var2;
                        this.field_7782[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7773 + var2 + 1;
                        this.field_7782[this.faceCount * 3 + 2] = var1 * this.field_7773 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_7772 * this.field_7773 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_7772 * this.field_7773);
            for (let var6 = 0; var6 < this.field_7772; ++var6) {
                for (let var7 = 0; var7 < this.field_7773; ++var7) {
                    const var8 = this.method_6074(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_6075(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_7773 + var7] = !var10;
                    var4[var6 * this.field_7773 + var7] = field_8433;
                }
            }
            this.method_6077(var4, var5, 0, this.field_7772, 0, this.field_7773);
        }
        if (this.field_7374 !== undefined) {
            this.uploadState();
        }
        this.field_7775 = true;
    }

    // 855 obf: f.ekr._sys
    method_6077(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_7772) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_7773) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_7773 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_6078(arg0, arg2, arg4);
                this.method_6078(arg0, arg3, arg4);
                this.method_6078(arg0, arg2, arg5);
                this.method_6078(arg0, arg3, arg5);
                this.field_7782[this.faceCount * 3 + 0] = arg0[arg2 * this.field_7773 + arg4];
                this.field_7782[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7773 + arg4];
                this.field_7782[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7773 + arg5];
                this.faceCount++;
                this.field_7782[this.faceCount * 3 + 0] = arg0[arg3 * this.field_7773 + arg4];
                this.field_7782[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7773 + arg5];
                this.field_7782[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7773 + arg5];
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

    // 855 obf: f.ekr._syt
    method_6078(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_7773 + arg2] === field_8433) {
            arg0[arg1 * this.field_7773 + arg2] = this.field_7781 / field_8434;
            this.addVertex(arg1, arg2);
        }
    }

    // 855 obf: f.ekr._ccf
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_6079(arg0, arg1);
        let var2 = this.method_6080(var1, field_8427);
        this.arrayBufferDataShort[this.field_7781 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] = var1[1];
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] =
            var2[1] - (this.method_6070 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7781 += 2;
        const var3 = this.method_6075(arg0, arg1);
        var2 = this.method_6079(arg0, arg1 + 1);
        this.method_6080(var2);
        this.arrayBufferDataShort[this.field_7781 / 2] = var2[1];
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] =
            var2[1] - (this.method_6070 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7781 += 2;
        var2 = this.method_6079(arg0 + 1, arg1);
        this.method_6080(var2);
        this.arrayBufferDataShort[this.field_7781 / 2] = var2[1];
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] =
            var2[1] - (this.method_6070 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7781 += 2;
        var2 = this.method_6079(arg0, arg1 - 1);
        this.method_6080(var2);
        this.arrayBufferDataShort[this.field_7781 / 2] = var2[1];
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] =
            var2[1] - (this.method_6070 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7781 += 2;
        var2 = this.method_6079(arg0 - 1, arg1);
        this.method_6080(var2);
        this.arrayBufferDataShort[this.field_7781 / 2] = var2[1];
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] =
            var2[1] - (this.method_6070 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7781 += 2;
        this.arrayBufferDataShort[this.field_7781 / 2] = var3;
        this.field_7781 += 2;
        this.field_7781 += 2;
    }

    // 855 obf: f.ekr._syv
    method_6079(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_8426[0] = arg0 * this.waterPatch.gridSize - var1;
        field_8426[2] = arg1 * this.waterPatch.gridSize - var2;
        field_8426[1] = 0;
        return field_8426;
    }

    // 855 obf: f.ekr._syw
    method_6080(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 855 obf: f.ekr._ccj
    uploadState(): void {
        this.field_7601 = this.arrayBufferData!.byteLength;
        this.field_7621 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_7374.gl.createBuffer();
        this.field_7374.gl.bindBuffer(this.field_7374.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7374.gl.bufferData(this.field_7374.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_7374.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_7374.gl.createBuffer();
        this.field_7374.gl.bindBuffer(this.field_7374.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_7374.gl.bufferData(this.field_7374.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_7374.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_7600 = true;
    }

    // 855 obf: f.ekr._cdp
    gatherDrawCommands(
        arg0: {
            // 855 obf: f._cdr
            drawEyeDepth: unknown;

            // 855 obf: f.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5658: () => unknown };
                field_7771: unknown;
                field_7685: unknown;
                field_7380: unknown;
                field_7590: unknown;
                field_7591: unknown;
                field_7592: unknown;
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
            // 855 obf: f._cdr
            drawEyeDepth: unknown;

            // 855 obf: f.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5658: () => unknown };
                field_7771: unknown;
                field_7685: unknown;
                field_7380: unknown;
                field_7590: unknown;
                field_7591: unknown;
                field_7592: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_7775 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_6380);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5658: () => unknown }).method_5658();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7771: unknown }).field_7771 = var4;
        (var1 as { field_7685: unknown }).field_7685 = arg1;
        (var1 as { field_7380: unknown }).field_7380 = arg2;
        (var1 as { field_7590: unknown }).field_7590 = arg3;
        (var1 as { field_7591: unknown }).field_7591 = arg4;
        (var1 as { field_7592: unknown }).field_7592 = arg5;
        arg0.append(
            var1 as {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5658: () => unknown };
                field_7771: unknown;
                field_7685: unknown;
                field_7380: unknown;
                field_7590: unknown;
                field_7591: unknown;
                field_7592: unknown;
            }
        );
    }

    // 855 obf: f.ekr._cdt
    method_5823(
        arg0: number,
        arg1: {
            // 855 obf: f._pes
            method_5811: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg2: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): undefined {
        const var1 = this.field_7374.gl;
        if (!this.field_7775) {
            this.method_6076();
        }
        if (!this.field_7775) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId.SUNLIGHT_SHADOWS);
        const var5 = (var2 as typeof var2 & { method_5518: (arg0: number) => unknown }).method_5518(EffectId.field_7181);
        const var6 = (var2 as typeof var2 & { method_5686: () => unknown }).method_5686();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_5720()) {
            return;
        }
        this.field_7374.setBlendState(true);
        field_8432.reset();
        field_8432.enable(EffectType.field_7179);
        field_8432.enable(EffectType.SPECULAR_LIGHTING);
        field_8432.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_7776) {
            field_8432.enable(EffectType._internal_dro);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_8432.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_8432.enable(EffectType.LIGHT_SCATTERING);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7390)) {
            field_8432.enable(EffectType.DISTANCE_FOG);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_8432.enable(EffectType.SHADOW_MAP);
            const var7 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_5613(field_8432, (var7 as { method_5645: () => unknown }).method_5645());
        }
        if (ReflectionManager.method_5686() && var6) {
            field_8432.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_8432.enable(EffectType.REFLECTION);
        }
        field_8432.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_8432);
        const var9 = var8.getEffectList();
        const var10 = this.field_7374.getOESVaoExt();
        let var11 = this.field_7602[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_7602[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7303.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7304.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7305.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_8434, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7303.id), 4, var1.SHORT, false, field_8434, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7304.id), 4, var1.SHORT, false, field_8434, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7305.id), 1, var1.SHORT, false, field_8434, 24);
        }
        (arg1.method_5811 as ((arg0: typeof var8) => void) & typeof arg1.method_5811)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_5470(this.waterPatch.rotation, this.field_7784);
        var8.setUniform(ShaderElement.field_7208, this.field_7784);
        var8.setUniform(ShaderElement.field_7286, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_7178) || var9.isEnabled(EffectType.field_7179)) {
            (var2 as typeof var2 & { method_5634: (arg0: unknown) => void }).method_5634(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_7263, arg4);
        } else {
            var8.setUniform(ShaderElement.field_7263, field_8425);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, (var12 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix());
            (var12 as { method_5653: (arg0: unknown) => void }).method_5653(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_5706();
            const var14 = ReflectionManager.method_5707();
            field_8431[0] = var13 / this.field_7374.clipRectWidth / var13;
            field_8431[1] = var14 / this.field_7374.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_7245, field_8431);
            (ReflectionManager.method_5722 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5722)(var8);
            (ReflectionManager.method_5723 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5723)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            (var2 as typeof var2 & { method_5689: (arg0: number, arg1: unknown) => void }).method_5689(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            (var2 as typeof var2 & { method_5689: (arg0: number, arg1: unknown) => void }).method_5689(EffectId.field_7391, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            (var2 as typeof var2 & { method_5689: (arg0: number, arg1: unknown) => void }).method_5689(EffectId.field_7390, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_7264, this.field_7774);
        var8.setUniform(ShaderElement.field_7265, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_7276, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_7266, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_7267, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_7271, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_7272, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_7277, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_7273, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_7274, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_7278, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_7279, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_7284, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_5709() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_7285, var15 * ReflectionManager.method_5711());
        }
        var8.setUniform(ShaderElement.field_7275, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_7280, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_7281, this.method_6081(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_7246, this.waterColour);
        var8.setUniform(ShaderElement.field_7247, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_7248, this.waterPatch.colourStartDistance);
        if (this.field_7777 !== undefined) {
            var8.setUniform(ShaderElement.field_7268, this.field_7777);
        }
        if (this.field_7778 !== undefined) {
            var8.setUniform(ShaderElement.field_7269, this.field_7778);
        }
        if (this.field_7779 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_7779[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_7270, this.field_7779);
        }
        if (this.field_7780 !== undefined) {
            var8.setUniform(ShaderElement.field_7282, this.field_7780);
        }
        var8.setUniform(ShaderElement.field_7207, this.waterPatch.flowRotation);
        this.field_7374.disableDepthMask();
        var1.drawElements(this.field_7374.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_7374.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_7374.incrementActiveBatchesCount();
        this.field_7374.incrementTrianglesCount(this.faceCount);
        this.field_7374.method_5525();
    }

    // 855 obf: f.ekr._szd
    method_6081(arg0: number): number;
    method_6081(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 855 obf: f.ekr._rv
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

    // 855 obf: f.ekr._kb
    destroy(): void {
        if (this.field_7374 !== undefined) {
            const var1 = this.field_7374.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7602) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_7602[var2]);
                }
                this.field_7602 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_7600) {
            this.field_7374.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_7374.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 855 obf: f.ekr._cak
    getVboMemoryUsage(): number {
        if (this.field_7600) {
            let var1 = 0;
            var1 += this.field_7601;
            var1 += this.field_7621;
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
        Object.defineProperty(this.prototype, 'field_7140', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 855 obf: f.ekr.n
class WaterPatchRendererNInstanceImpl {
    // 855 obf: f.ekr.n._ccl
    shaderTypeID: number;
    // 855 obf: f.ekr.n._bze
    patchData: { method_5823: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 855 obf: f.ekr.n._cco
    pointLightEffect: { method_5660: (arg0: undefined) => void } | undefined;
    // 855 obf: f.ekr.n._syy
    field_7771: undefined;
    // 855 obf: f.ekr.n._sqo
    field_7685: undefined;
    // 855 obf: f.ekr.n._ccr
    field_7380: undefined;
    // 855 obf: f.ekr.n._cct
    field_7590: undefined;
    // 855 obf: f.ekr.n._ccu
    field_7591: undefined;
    // 855 obf: f.ekr.n._ccw
    field_7592: undefined;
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

    // 855 obf: f.ekr.n.<init>
    constructor() {
        (BrowserRuntime.method_5459 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.pointLightEffect = undefined;
        this.field_7771 = undefined;
        this.field_7685 = undefined;
        this.field_7380 = undefined;
        this.field_7590 = undefined;
        this.field_7591 = undefined;
        this.field_7592 = undefined;
    }

    // 855 obf: f.ekr.n._cdf
    execute(): void {
        this.pointLightEffect!.method_5660(this.field_7771);
        this.patchData!.method_5823(this.field_7685, this.field_7380, this.field_7590, this.field_7591, this.field_7592);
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

// 855 obf: f.ekr.h
const method_6380 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

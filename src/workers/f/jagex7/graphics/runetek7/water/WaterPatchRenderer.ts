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

// 858 obf: f.ekr.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// 858 obf: f.ekr.m
const field_6709 = new Float32Array(4);
// 858 obf: f.ekr.k
const field_6710 = vec3.create();
// 858 obf: f.ekr.d
const field_6711 = vec3.create();
// 858 obf: f.ekr.c
const field_6712 = mat3_.create();
// 858 obf: f.ekr.b
const field_6713 = mat4_.create();
// 858 obf: f.ekr.e
const field_6714 = quat4.create();
// 858 obf: f.ekr.g
const field_6715 = new Float32Array(2);
// 858 obf: f.ekr.l
const field_6716 = new EffectList();
// 858 obf: f.ekr.j
const field_6717 = Math.pow(2, 16) - 1;
// 858 obf: f.ekr.a
let field_6718 = 0;
field_6718 += 8;
field_6718 += 8;
field_6718 += 8;
field_6718 += 2;
field_6718 += 2;
// 858 obf: f.ekr
export class WaterPatchRenderer {
    // 858 obf: f.ekr._bi
    field_5656!: {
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
        method_4324: () => void;
    };
    // 858 obf: f.ekr._sxo
    hasVisibleSurface: boolean | number;
    // 858 obf: f.ekr._rss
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
    // 858 obf: f.ekr._rsu
    method_4882: unknown;
    // 858 obf: f.ekr._bzy
    field_5882: null;
    // 858 obf: f.ekr._nfy
    locationWidth: unknown;
    // 858 obf: f.ekr._nga
    locationLength: unknown;
    // 858 obf: f.ekr._rjr
    field_6056!: number;
    // 858 obf: f.ekr._rjs
    field_6057!: number;
    // 858 obf: f.ekr._hlp
    foamRgba: Float32Array;
    // 858 obf: f.ekr._hlx
    waterColour: Float32Array;
    // 858 obf: f.ekr._syb
    field_6058!: number[];
    // 858 obf: f.ekr._hmf
    diffuseMaterialId!: Material;
    // 858 obf: f.ekr._hmg
    normalMaterialId!: Material;
    // 858 obf: f.ekr._hmj
    secondaryDiffuseMaterialId!: Material;
    // 858 obf: f.ekr._hmk
    secondaryNormalMaterialId!: Material;
    // 858 obf: f.ekr._hmo
    blendDuration!: number;
    // 858 obf: f.ekr._hmq
    foamMaterialId!: Material;
    // 858 obf: f.ekr._hmt
    blendMaskMaterialId!: Material;
    // 858 obf: f.ekr._hmv
    blendMaskSpeed: unknown;
    // 858 obf: f.ekr._sxq
    field_6059: boolean;
    // 858 obf: f.ekr._cac
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 858 obf: f.ekr._sxs
    field_6060: boolean;
    // 858 obf: f.ekr._syc
    field_6061!: Float32Array;
    // 858 obf: f.ekr._syd
    field_6062!: Float32Array;
    // 858 obf: f.ekr._syf
    field_6063!: Float32Array;
    // 858 obf: f.ekr._syh
    field_6064!: Float32Array;
    // 858 obf: f.ekr._cab
    faceCount: number;
    // 858 obf: f.ekr._cad
    arrayBufferData: ArrayBuffer | null;
    // 858 obf: f.ekr._caf
    field_5884!: number;
    // 858 obf: f.ekr._cah
    arrayBufferId!: WebGLBuffer | null;
    // 858 obf: f.ekr._hvq
    indexBufferData: ArrayBuffer | null;
    // 858 obf: f.ekr._hvr
    field_5904!: number;
    // 858 obf: f.ekr._hwn
    indexBufferId!: WebGLBuffer | null;
    // 858 obf: f.ekr._bzz
    field_5883: boolean;
    // 858 obf: f.ekr._sxu
    field_6065: number;
    // 858 obf: f.ekr._cap
    arrayBufferDataShort!: Int16Array;
    // 858 obf: f.ekr._syq
    field_6066!: Uint16Array;
    // 858 obf: f.ekr._sxw
    field_6067: number;
    // 858 obf: f.ekr._cai
    field_5885!: Record<string, unknown>;
    // 858 obf: f.ekr._sxx
    field_6068: Float32Array;
    // 858 obf: f.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 858 obf: f.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 858 obf: f.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 858 obf: f.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 858 obf: f.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 858 obf: f.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 858 obf: f.eam._qco
    trackerResourceID: number | undefined;
    // 858 obf: f.eam._qcp
    referenceCount!: number;
    // 858 obf: f.eam._hqj
    entityType!: number;
    // 858 obf: f.eam._llj
    destroyed!: boolean;

    // 858 obf: f.ekr.<init>
    constructor(arg0: {
        // 858 obf: f._rss
        waterPatch?: unknown;
        // 858 obf: f._rsu
        method_4882?: unknown;
        // 858 obf: f._bi
        field_5656?: unknown;
        // 858 obf: f._cac
        textureAtlasesInfo?: unknown;
        // 858 obf: f._hqh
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

        this.field_5882 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_6059 = false;
        this.textureAtlasesInfo = null;
        this.field_6060 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_5883 = false;
        this.field_6065 = 0;

        this.field_6067 = 0;
        this.field_5885 = {};
        this.init(arg0);
        this.field_6068 = mat3_.create();
        (BrowserRuntime.method_4258 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_5448
        );
    }

    // 858 obf: f.ekr._bg
    init(arg0: {
        // 858 obf: f._rss
        waterPatch?: unknown;
        // 858 obf: f._rsu
        method_4882?: unknown;
        // 858 obf: f._bi
        field_5656?: unknown;
        // 858 obf: f._cac
        textureAtlasesInfo?: unknown;
        // 858 obf: f._hqh
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_4882 !== undefined) {
            this.field_5656 = arg0.field_5656 as {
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
                method_4324: () => void;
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
            this.method_4882 = arg0.method_4882;
            this.method_4883();
            this.method_4888();
        } else if (arg0.field_5656 !== undefined && arg0.serializedModel !== undefined) {
            this.field_5656 = arg0.field_5656 as {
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
                method_4324: () => void;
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
            this.field_6059 = true;
            this.method_4883();
            this.uploadState();
        } else {
            throw new Error('2231 ');
        }
    }

    // 858 obf: f.ekr._sxz
    method_4883(): void {
        this.field_6058 = [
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
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_4571()) {
                    this.field_6060 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_6061 = new Float32Array([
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
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_4571()) {
                    this.field_6060 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_6062 = new Float32Array([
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
                this.field_6063 = new Float32Array([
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
                this.field_6064 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 858 obf: f.ekr._syi
    method_4884(): unknown {
        return this.waterPatch;
    }

    // 858 obf: f.ekr._syk
    method_4885(): boolean {
        return this.field_6059;
    }

    // 858 obf: f.ekr._sym
    method_4886(arg0: number, arg1: number): number {
        const var1 = this.method_4891(arg0, arg1);
        this.method_4892(var1);
        const var2 = (this.method_4882 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 858 obf: f.ekr._syo
    method_4887(arg0: number, arg1: number): number {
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

    // 858 obf: f.ekr._syp
    method_4888(): void {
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
        this.field_6056 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_6057 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_6056 * this.field_6057 * field_6718);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_6056 * this.field_6057 * 2 * 3 * 2);
        this.field_6066 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_6056; ++var1) {
                for (let var2 = 0; var2 < this.field_6057; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_4886(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_6056 - 1 && var2 < this.field_6057 - 1) {
                        this.field_6066[this.faceCount * 3 + 0] = var1 * this.field_6057 + var2;
                        this.field_6066[this.faceCount * 3 + 1] = (var1 + 1) * this.field_6057 + var2;
                        this.field_6066[this.faceCount * 3 + 2] = var1 * this.field_6057 + var2 + 1;
                        this.faceCount++;
                        this.field_6066[this.faceCount * 3 + 0] = (var1 + 1) * this.field_6057 + var2;
                        this.field_6066[this.faceCount * 3 + 1] = (var1 + 1) * this.field_6057 + var2 + 1;
                        this.field_6066[this.faceCount * 3 + 2] = var1 * this.field_6057 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_6056 * this.field_6057 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_6056 * this.field_6057);
            for (let var6 = 0; var6 < this.field_6056; ++var6) {
                for (let var7 = 0; var7 < this.field_6057; ++var7) {
                    const var8 = this.method_4886(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_4887(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_6057 + var7] = !var10;
                    var4[var6 * this.field_6057 + var7] = field_6717;
                }
            }
            this.method_4889(var4, var5, 0, this.field_6056, 0, this.field_6057);
        }
        if (this.field_5656 !== undefined) {
            this.uploadState();
        }
        this.field_6059 = true;
    }

    // 858 obf: f.ekr._sys
    method_4889(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_6056) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_6057) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_6057 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_4890(arg0, arg2, arg4);
                this.method_4890(arg0, arg3, arg4);
                this.method_4890(arg0, arg2, arg5);
                this.method_4890(arg0, arg3, arg5);
                this.field_6066[this.faceCount * 3 + 0] = arg0[arg2 * this.field_6057 + arg4];
                this.field_6066[this.faceCount * 3 + 1] = arg0[arg3 * this.field_6057 + arg4];
                this.field_6066[this.faceCount * 3 + 2] = arg0[arg2 * this.field_6057 + arg5];
                this.faceCount++;
                this.field_6066[this.faceCount * 3 + 0] = arg0[arg3 * this.field_6057 + arg4];
                this.field_6066[this.faceCount * 3 + 1] = arg0[arg3 * this.field_6057 + arg5];
                this.field_6066[this.faceCount * 3 + 2] = arg0[arg2 * this.field_6057 + arg5];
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

    // 858 obf: f.ekr._syt
    method_4890(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_6057 + arg2] === field_6717) {
            arg0[arg1 * this.field_6057 + arg2] = this.field_6065 / field_6718;
            this.addVertex(arg1, arg2);
        }
    }

    // 858 obf: f.ekr._ccf
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_4891(arg0, arg1);
        let var2 = this.method_4892(var1, field_6711);
        this.arrayBufferDataShort[this.field_6065 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] = var1[1];
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] =
            var2[1] - (this.method_4882 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_6065 += 2;
        const var3 = this.method_4887(arg0, arg1);
        var2 = this.method_4891(arg0, arg1 + 1);
        this.method_4892(var2);
        this.arrayBufferDataShort[this.field_6065 / 2] = var2[1];
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] =
            var2[1] - (this.method_4882 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_6065 += 2;
        var2 = this.method_4891(arg0 + 1, arg1);
        this.method_4892(var2);
        this.arrayBufferDataShort[this.field_6065 / 2] = var2[1];
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] =
            var2[1] - (this.method_4882 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_6065 += 2;
        var2 = this.method_4891(arg0, arg1 - 1);
        this.method_4892(var2);
        this.arrayBufferDataShort[this.field_6065 / 2] = var2[1];
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] =
            var2[1] - (this.method_4882 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_6065 += 2;
        var2 = this.method_4891(arg0 - 1, arg1);
        this.method_4892(var2);
        this.arrayBufferDataShort[this.field_6065 / 2] = var2[1];
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] =
            var2[1] - (this.method_4882 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_6065 += 2;
        this.arrayBufferDataShort[this.field_6065 / 2] = var3;
        this.field_6065 += 2;
        this.field_6065 += 2;
    }

    // 858 obf: f.ekr._syv
    method_4891(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_6710[0] = arg0 * this.waterPatch.gridSize - var1;
        field_6710[2] = arg1 * this.waterPatch.gridSize - var2;
        field_6710[1] = 0;
        return field_6710;
    }

    // 858 obf: f.ekr._syw
    method_4892(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 858 obf: f.ekr._ccj
    uploadState(): void {
        this.field_5884 = this.arrayBufferData!.byteLength;
        this.field_5904 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_5656.gl.createBuffer();
        this.field_5656.gl.bindBuffer(this.field_5656.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_5656.gl.bufferData(this.field_5656.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_5656.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_5656.gl.createBuffer();
        this.field_5656.gl.bindBuffer(this.field_5656.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_5656.gl.bufferData(this.field_5656.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_5656.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_5883 = true;
    }

    // 858 obf: f.ekr._cdp
    gatherDrawCommands(
        arg0: {
            // 858 obf: f._cdr
            drawEyeDepth: unknown;

            // 858 obf: f.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_4460: () => unknown };
                field_6055: unknown;
                field_5968: unknown;
                field_5662: unknown;
                field_5873: unknown;
                field_5874: unknown;
                field_5875: unknown;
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
            // 858 obf: f._cdr
            drawEyeDepth: unknown;

            // 858 obf: f.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_4460: () => unknown };
                field_6055: unknown;
                field_5968: unknown;
                field_5662: unknown;
                field_5873: unknown;
                field_5874: unknown;
                field_5875: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_6059 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_5192);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_4460: () => unknown }).method_4460();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_6055: unknown }).field_6055 = var4;
        (var1 as { field_5968: unknown }).field_5968 = arg1;
        (var1 as { field_5662: unknown }).field_5662 = arg2;
        (var1 as { field_5873: unknown }).field_5873 = arg3;
        (var1 as { field_5874: unknown }).field_5874 = arg4;
        (var1 as { field_5875: unknown }).field_5875 = arg5;
        arg0.append(
            var1 as {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_4460: () => unknown };
                field_6055: unknown;
                field_5968: unknown;
                field_5662: unknown;
                field_5873: unknown;
                field_5874: unknown;
                field_5875: unknown;
            }
        );
    }

    // 858 obf: f.ekr._cdt
    method_4625(
        arg0: number,
        arg1: {
            // 858 obf: f._pes
            method_4613: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg2: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): undefined {
        const var1 = this.field_5656.gl;
        if (!this.field_6059) {
            this.method_4888();
        }
        if (!this.field_6059) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { method_4317: (arg0: number) => unknown }).method_4317(EffectId.SUNLIGHT_SHADOWS);
        const var5 = (var2 as typeof var2 & { method_4317: (arg0: number) => unknown }).method_4317(EffectId.field_5460);
        const var6 = (var2 as typeof var2 & { method_4488: () => unknown }).method_4488();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_4522()) {
            return;
        }
        this.field_5656.setBlendState(true);
        field_6716.reset();
        field_6716.enable(EffectType.field_5458);
        field_6716.enable(EffectType.SPECULAR_LIGHTING);
        field_6716.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_6060) {
            field_6716.enable(EffectType.field_5479);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_6716.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_6716.enable(EffectType.LIGHT_SCATTERING);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_5672)) {
            field_6716.enable(EffectType.DISTANCE_FOG);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_6716.enable(EffectType.SHADOW_MAP);
            const var7 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_4413(field_6716, (var7 as { method_4447: () => unknown }).method_4447());
        }
        if (ReflectionManager.method_4488() && var6) {
            field_6716.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_6716.enable(EffectType.REFLECTION);
        }
        field_6716.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_6716);
        const var9 = var8.getEffectList();
        const var10 = this.field_5656.getOESVaoExt();
        let var11 = this.field_5885[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_5885[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_5584.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_5585.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_5586.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_6718, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_5584.id), 4, var1.SHORT, false, field_6718, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_5585.id), 4, var1.SHORT, false, field_6718, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_5586.id), 1, var1.SHORT, false, field_6718, 24);
        }
        (arg1.method_4613 as ((arg0: typeof var8) => void) & typeof arg1.method_4613)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_4269(this.waterPatch.rotation, this.field_6068);
        var8.setUniform(ShaderElement.field_5489, this.field_6068);
        var8.setUniform(ShaderElement.field_5567, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_5457) || var9.isEnabled(EffectType.field_5458)) {
            (var2 as typeof var2 & { method_4434: (arg0: unknown) => void }).method_4434(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_5544, arg4);
        } else {
            var8.setUniform(ShaderElement.field_5544, field_6709);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, (var12 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix());
            (var12 as { method_4455: (arg0: unknown) => void }).method_4455(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_4508();
            const var14 = ReflectionManager.method_4509();
            field_6715[0] = var13 / this.field_5656.clipRectWidth / var13;
            field_6715[1] = var14 / this.field_5656.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_5526, field_6715);
            (ReflectionManager.method_4524 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_4524)(var8);
            (ReflectionManager.method_4525 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_4525)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            (var2 as typeof var2 & { method_4491: (arg0: number, arg1: unknown) => void }).method_4491(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            (var2 as typeof var2 & { method_4491: (arg0: number, arg1: unknown) => void }).method_4491(EffectId.field_5673, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            (var2 as typeof var2 & { method_4491: (arg0: number, arg1: unknown) => void }).method_4491(EffectId.field_5672, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_5545, this.field_6058);
        var8.setUniform(ShaderElement.field_5546, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_5557, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_5547, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_5548, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_5552, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_5553, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_5558, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_5554, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_5555, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_5559, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_5560, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_5565, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_4511() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_5566, var15 * ReflectionManager.method_4513());
        }
        var8.setUniform(ShaderElement.field_5556, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_5561, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_5562, this.method_4893(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_5527, this.waterColour);
        var8.setUniform(ShaderElement.field_5528, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_5529, this.waterPatch.colourStartDistance);
        if (this.field_6061 !== undefined) {
            var8.setUniform(ShaderElement.field_5549, this.field_6061);
        }
        if (this.field_6062 !== undefined) {
            var8.setUniform(ShaderElement.field_5550, this.field_6062);
        }
        if (this.field_6063 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_6063[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_5551, this.field_6063);
        }
        if (this.field_6064 !== undefined) {
            var8.setUniform(ShaderElement.field_5563, this.field_6064);
        }
        var8.setUniform(ShaderElement.field_5488, this.waterPatch.flowRotation);
        this.field_5656.disableDepthMask();
        var1.drawElements(this.field_5656.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_5656.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_5656.incrementActiveBatchesCount();
        this.field_5656.incrementTrianglesCount(this.faceCount);
        this.field_5656.method_4324();
    }

    // 858 obf: f.ekr._szd
    method_4893(arg0: number): number;
    method_4893(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 858 obf: f.ekr._rv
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

    // 858 obf: f.ekr._kb
    destroy(): void {
        if (this.field_5656 !== undefined) {
            const var1 = this.field_5656.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_5885) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_5885[var2]);
                }
                this.field_5885 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_5883) {
            this.field_5656.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_5656.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 858 obf: f.ekr._cak
    getVboMemoryUsage(): number {
        if (this.field_5883) {
            let var1 = 0;
            var1 += this.field_5884;
            var1 += this.field_5904;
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
        Object.defineProperty(this.prototype, 'field_5417', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 858 obf: f.ekr.n
class WaterPatchRendererNInstanceImpl {
    // 858 obf: f.ekr.n._ccl
    shaderTypeID: number;
    // 858 obf: f.ekr.n._cob
    patchData: { method_4625: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 858 obf: f.ekr.n._cco
    pointLightEffect: { method_4462: (arg0: undefined) => void } | undefined;
    // 858 obf: f.ekr.n._syy
    field_6055: undefined;
    // 858 obf: f.ekr.n._sqo
    field_5968: undefined;
    // 858 obf: f.ekr.n._ccr
    field_5662: undefined;
    // 858 obf: f.ekr.n._cct
    field_5873: undefined;
    // 858 obf: f.ekr.n._ccu
    field_5874: undefined;
    // 858 obf: f.ekr.n._ccw
    field_5875: undefined;
    // 858 obf: f.dfu._cdr
    drawEyeDepth!: number;
    // 858 obf: f.dfu._ewx
    field_5653: unknown;
    // 858 obf: f.dfu._fem
    field_5774!: boolean;
    // 858 obf: f.dfu._fen
    field_5775!: number;
    // 858 obf: f.dfu._fep
    field_5776!: boolean;

    // 858 obf: f.ekr.n.<init>
    constructor() {
        (BrowserRuntime.method_4258 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.pointLightEffect = undefined;
        this.field_6055 = undefined;
        this.field_5968 = undefined;
        this.field_5662 = undefined;
        this.field_5873 = undefined;
        this.field_5874 = undefined;
        this.field_5875 = undefined;
    }

    // 858 obf: f.ekr.n._cdf
    execute(): void {
        this.pointLightEffect!.method_4462(this.field_6055);
        this.patchData!.method_4625(this.field_5968, this.field_5662, this.field_5873, this.field_5874, this.field_5875);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5417', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: f.ekr.h
const method_5192 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

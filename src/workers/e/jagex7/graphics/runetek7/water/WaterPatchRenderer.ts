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

// 822 obf: e.ekr.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// 822 obf: e.ekr.m
const field_8453 = new Float32Array(4);
// 822 obf: e.ekr.k
const field_8454 = vec3.create();
// 822 obf: e.ekr.d
const field_8455 = vec3.create();
// 822 obf: e.ekr.c
const field_8456 = mat3_.create();
// 822 obf: e.ekr.b
const field_8457 = mat4_.create();
// 822 obf: e.ekr.e
const field_8458 = quat4.create();
// 822 obf: e.ekr.g
const field_8459 = new Float32Array(2);
// 822 obf: e.ekr.l
const field_8460 = new EffectList();
// 822 obf: e.ekr.j
const field_8461 = Math.pow(2, 16) - 1;
// 822 obf: e.ekr.a
let field_8462 = 0;
field_8462 += 8;
field_8462 += 8;
field_8462 += 8;
field_8462 += 2;
field_8462 += 2;
// 822 obf: e.ekr
export class WaterPatchRenderer {
    // 822 obf: e.ekr._bi
    field_7407!: {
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
        method_5529: () => void;
    };
    // 822 obf: e.ekr._xli
    hasVisibleSurface: boolean | number;
    // 822 obf: e.ekr._ldm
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
    // 822 obf: e.ekr._rsu
    method_6081: unknown;
    // 822 obf: e.ekr._bzy
    field_7626: null;
    // 822 obf: e.ekr._hrt
    locationWidth: unknown;
    // 822 obf: e.ekr._hrv
    locationLength: unknown;
    // 822 obf: e.ekr._rjr
    field_7800!: number;
    // 822 obf: e.ekr._rjs
    field_7801!: number;
    // 822 obf: e.ekr._fgm
    foamRgba: Float32Array;
    // 822 obf: e.ekr._fgv
    waterColour: Float32Array;
    // 822 obf: e.ekr._syb
    field_7802!: number[];
    // 822 obf: e.ekr._fhc
    diffuseMaterialId!: Material;
    // 822 obf: e.ekr._hmg
    normalMaterialId!: Material;
    // 822 obf: e.ekr._fhg
    secondaryDiffuseMaterialId!: Material;
    // 822 obf: e.ekr._hmk
    secondaryNormalMaterialId!: Material;
    // 822 obf: e.ekr._fhi
    blendDuration!: number;
    // 822 obf: e.ekr._fhk
    foamMaterialId!: Material;
    // 822 obf: e.ekr._fhn
    blendMaskMaterialId!: Material;
    // 822 obf: e.ekr._fhq
    blendMaskSpeed: unknown;
    // 822 obf: e.ekr._sxq
    field_7803: boolean;
    // 822 obf: e.ekr._bnr
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 822 obf: e.ekr._sxs
    field_7804: boolean;
    // 822 obf: e.ekr._syc
    field_7805!: Float32Array;
    // 822 obf: e.ekr._syd
    field_7806!: Float32Array;
    // 822 obf: e.ekr._syf
    field_7807!: Float32Array;
    // 822 obf: e.ekr._syh
    field_7808!: Float32Array;
    // 822 obf: e.ekr._cab
    faceCount: number;
    // 822 obf: e.ekr._bns
    arrayBufferData: ArrayBuffer | null;
    // 822 obf: e.ekr._bnu
    field_7628!: number;
    // 822 obf: e.ekr._cah
    arrayBufferId!: WebGLBuffer | null;
    // 822 obf: e.ekr._gai
    indexBufferData: ArrayBuffer | null;
    // 822 obf: e.ekr._gaj
    field_7648!: number;
    // 822 obf: e.ekr._hwn
    indexBufferId!: WebGLBuffer | null;
    // 822 obf: e.ekr._bzz
    field_7627: boolean;
    // 822 obf: e.ekr._sxu
    field_7809: number;
    // 822 obf: e.ekr._cap
    arrayBufferDataShort!: Int16Array;
    // 822 obf: e.ekr._syq
    field_7810!: Uint16Array;
    // 822 obf: e.ekr._sxw
    field_7811: number;
    // 822 obf: e.ekr._cai
    field_7629!: Record<string, unknown>;
    // 822 obf: e.ekr._sxx
    field_7812: Float32Array;
    // 822 obf: e.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 822 obf: e.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 822 obf: e.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 822 obf: e.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 822 obf: e.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 822 obf: e.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 822 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 822 obf: e.eam._qcp
    referenceCount!: number;
    // 822 obf: e.eam._hqj
    entityType!: number;
    // 822 obf: e.eam._llj
    destroyed!: boolean;

    // 822 obf: e.ekr.<init>
    constructor(arg0: {
        // 822 obf: e._ldm
        waterPatch?: unknown;
        // 822 obf: e._rsu
        method_6081?: unknown;
        // 822 obf: e._bi
        field_7407?: unknown;
        // 822 obf: e._bnr
        textureAtlasesInfo?: unknown;
        // 822 obf: e._jvb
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

        this.field_7626 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_7803 = false;
        this.textureAtlasesInfo = null;
        this.field_7804 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_7627 = false;
        this.field_7809 = 0;

        this.field_7811 = 0;
        this.field_7629 = {};
        this.init(arg0);
        this.field_7812 = mat3_.create();
        (BrowserRuntime.method_5463 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_7200
        );
    }

    // 822 obf: e.ekr._bg
    init(arg0: {
        // 822 obf: e._ldm
        waterPatch?: unknown;
        // 822 obf: e._rsu
        method_6081?: unknown;
        // 822 obf: e._bi
        field_7407?: unknown;
        // 822 obf: e._bnr
        textureAtlasesInfo?: unknown;
        // 822 obf: e._jvb
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_6081 !== undefined) {
            this.field_7407 = arg0.field_7407 as {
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
                method_5529: () => void;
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
            this.method_6081 = arg0.method_6081;
            this.method_6082();
            this.method_6087();
        } else if (arg0.field_7407 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7407 = arg0.field_7407 as {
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
                method_5529: () => void;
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
            this.field_7803 = true;
            this.method_6082();
            this.uploadState();
        } else {
            throw new Error('2231 ');
        }
    }

    // 822 obf: e.ekr._sxz
    method_6082(): void {
        this.field_7802 = [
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
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_5772()) {
                    this.field_7804 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_7805 = new Float32Array([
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
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_5772()) {
                    this.field_7804 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_7806 = new Float32Array([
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
                this.field_7807 = new Float32Array([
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
                this.field_7808 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 822 obf: e.ekr._syi
    method_6083(): unknown {
        return this.waterPatch;
    }

    // 822 obf: e.ekr._syk
    method_6084(): boolean {
        return this.field_7803;
    }

    // 822 obf: e.ekr._sym
    method_6085(arg0: number, arg1: number): number {
        const var1 = this.method_6090(arg0, arg1);
        this.method_6091(var1);
        const var2 = (this.method_6081 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 822 obf: e.ekr._syo
    method_6086(arg0: number, arg1: number): number {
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

    // 822 obf: e.ekr._syp
    method_6087(): void {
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
        this.field_7800 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_7801 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_7800 * this.field_7801 * field_8462);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_7800 * this.field_7801 * 2 * 3 * 2);
        this.field_7810 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_7800; ++var1) {
                for (let var2 = 0; var2 < this.field_7801; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_6085(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_7800 - 1 && var2 < this.field_7801 - 1) {
                        this.field_7810[this.faceCount * 3 + 0] = var1 * this.field_7801 + var2;
                        this.field_7810[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7801 + var2;
                        this.field_7810[this.faceCount * 3 + 2] = var1 * this.field_7801 + var2 + 1;
                        this.faceCount++;
                        this.field_7810[this.faceCount * 3 + 0] = (var1 + 1) * this.field_7801 + var2;
                        this.field_7810[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7801 + var2 + 1;
                        this.field_7810[this.faceCount * 3 + 2] = var1 * this.field_7801 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_7800 * this.field_7801 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_7800 * this.field_7801);
            for (let var6 = 0; var6 < this.field_7800; ++var6) {
                for (let var7 = 0; var7 < this.field_7801; ++var7) {
                    const var8 = this.method_6085(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_6086(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_7801 + var7] = !var10;
                    var4[var6 * this.field_7801 + var7] = field_8461;
                }
            }
            this.method_6088(var4, var5, 0, this.field_7800, 0, this.field_7801);
        }
        if (this.field_7407 !== undefined) {
            this.uploadState();
        }
        this.field_7803 = true;
    }

    // 822 obf: e.ekr._sys
    method_6088(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_7800) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_7801) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_7801 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_6089(arg0, arg2, arg4);
                this.method_6089(arg0, arg3, arg4);
                this.method_6089(arg0, arg2, arg5);
                this.method_6089(arg0, arg3, arg5);
                this.field_7810[this.faceCount * 3 + 0] = arg0[arg2 * this.field_7801 + arg4];
                this.field_7810[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7801 + arg4];
                this.field_7810[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7801 + arg5];
                this.faceCount++;
                this.field_7810[this.faceCount * 3 + 0] = arg0[arg3 * this.field_7801 + arg4];
                this.field_7810[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7801 + arg5];
                this.field_7810[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7801 + arg5];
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

    // 822 obf: e.ekr._syt
    method_6089(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_7801 + arg2] === field_8461) {
            arg0[arg1 * this.field_7801 + arg2] = this.field_7809 / field_8462;
            this.addVertex(arg1, arg2);
        }
    }

    // 822 obf: e.ekr._ccf
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_6090(arg0, arg1);
        let var2 = this.method_6091(var1, field_8455);
        this.arrayBufferDataShort[this.field_7809 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] = var1[1];
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] =
            var2[1] - (this.method_6081 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7809 += 2;
        const var3 = this.method_6086(arg0, arg1);
        var2 = this.method_6090(arg0, arg1 + 1);
        this.method_6091(var2);
        this.arrayBufferDataShort[this.field_7809 / 2] = var2[1];
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] =
            var2[1] - (this.method_6081 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7809 += 2;
        var2 = this.method_6090(arg0 + 1, arg1);
        this.method_6091(var2);
        this.arrayBufferDataShort[this.field_7809 / 2] = var2[1];
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] =
            var2[1] - (this.method_6081 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7809 += 2;
        var2 = this.method_6090(arg0, arg1 - 1);
        this.method_6091(var2);
        this.arrayBufferDataShort[this.field_7809 / 2] = var2[1];
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] =
            var2[1] - (this.method_6081 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7809 += 2;
        var2 = this.method_6090(arg0 - 1, arg1);
        this.method_6091(var2);
        this.arrayBufferDataShort[this.field_7809 / 2] = var2[1];
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] =
            var2[1] - (this.method_6081 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7809 += 2;
        this.arrayBufferDataShort[this.field_7809 / 2] = var3;
        this.field_7809 += 2;
        this.field_7809 += 2;
    }

    // 822 obf: e.ekr._syv
    method_6090(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_8454[0] = arg0 * this.waterPatch.gridSize - var1;
        field_8454[2] = arg1 * this.waterPatch.gridSize - var2;
        field_8454[1] = 0;
        return field_8454;
    }

    // 822 obf: e.ekr._syw
    method_6091(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 822 obf: e.ekr._ccj
    uploadState(): void {
        this.field_7628 = this.arrayBufferData!.byteLength;
        this.field_7648 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_7407.gl.createBuffer();
        this.field_7407.gl.bindBuffer(this.field_7407.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7407.gl.bufferData(this.field_7407.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_7407.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_7407.gl.createBuffer();
        this.field_7407.gl.bindBuffer(this.field_7407.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_7407.gl.bufferData(this.field_7407.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_7407.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_7627 = true;
    }

    // 822 obf: e.ekr._cdp
    gatherDrawCommands(
        arg0: {
            // 822 obf: e._cdr
            drawEyeDepth: unknown;

            // 822 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5663: () => unknown };
                field_7799: unknown;
                field_7712: unknown;
                field_7413: unknown;
                field_7617: unknown;
                field_7618: unknown;
                field_7619: unknown;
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
            // 822 obf: e._cdr
            drawEyeDepth: unknown;

            // 822 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5663: () => unknown };
                field_7799: unknown;
                field_7712: unknown;
                field_7413: unknown;
                field_7617: unknown;
                field_7618: unknown;
                field_7619: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_7803 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_6391);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5663: () => unknown }).method_5663();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7799: unknown }).field_7799 = var4;
        (var1 as { field_7712: unknown }).field_7712 = arg1;
        (var1 as { field_7413: unknown }).field_7413 = arg2;
        (var1 as { field_7617: unknown }).field_7617 = arg3;
        (var1 as { field_7618: unknown }).field_7618 = arg4;
        (var1 as { field_7619: unknown }).field_7619 = arg5;
        arg0.append(
            var1 as {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5663: () => unknown };
                field_7799: unknown;
                field_7712: unknown;
                field_7413: unknown;
                field_7617: unknown;
                field_7618: unknown;
                field_7619: unknown;
            }
        );
    }

    // 822 obf: e.ekr._cdt
    method_5826(
        arg0: number,
        arg1: {
            // 822 obf: e._pes
            method_5814: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg2: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): undefined {
        const var1 = this.field_7407.gl;
        if (!this.field_7803) {
            this.method_6087();
        }
        if (!this.field_7803) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { method_5522: (arg0: number) => unknown }).method_5522(EffectId.SUNLIGHT_SHADOWS);
        const var5 = (var2 as typeof var2 & { method_5522: (arg0: number) => unknown }).method_5522(EffectId.field_7212);
        const var6 = (var2 as typeof var2 & { method_5691: () => unknown }).method_5691();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_5725()) {
            return;
        }
        this.field_7407.setBlendState(true);
        field_8460.reset();
        field_8460.enable(EffectType.field_7210);
        field_8460.enable(EffectType.SPECULAR_LIGHTING);
        field_8460.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_7804) {
            field_8460.enable(EffectType.field_7231);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_8460.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_8460.enable(EffectType.LIGHT_SCATTERING);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7423)) {
            field_8460.enable(EffectType.DISTANCE_FOG);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_8460.enable(EffectType.SHADOW_MAP);
            const var7 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_5617(field_8460, (var7 as { method_5651: () => unknown }).method_5651());
        }
        if (ReflectionManager.method_5691() && var6) {
            field_8460.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_8460.enable(EffectType.REFLECTION);
        }
        field_8460.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_8460);
        const var9 = var8.getEffectList();
        const var10 = this.field_7407.getOESVaoExt();
        let var11 = this.field_7629[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_7629[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7335.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7336.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7337.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_8462, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7335.id), 4, var1.SHORT, false, field_8462, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7336.id), 4, var1.SHORT, false, field_8462, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7337.id), 1, var1.SHORT, false, field_8462, 24);
        }
        (arg1.method_5814 as ((arg0: typeof var8) => void) & typeof arg1.method_5814)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_5474(this.waterPatch.rotation, this.field_7812);
        var8.setUniform(ShaderElement.field_7241, this.field_7812);
        var8.setUniform(ShaderElement.field_7318, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_7209) || var9.isEnabled(EffectType.field_7210)) {
            (var2 as typeof var2 & { method_5638: (arg0: unknown) => void }).method_5638(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_7295, arg4);
        } else {
            var8.setUniform(ShaderElement.field_7295, field_8453);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, (var12 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix());
            (var12 as { method_5659: (arg0: unknown) => void }).method_5659(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_5711();
            const var14 = ReflectionManager.method_5712();
            field_8459[0] = var13 / this.field_7407.clipRectWidth / var13;
            field_8459[1] = var14 / this.field_7407.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_7277, field_8459);
            (ReflectionManager.method_5727 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5727)(var8);
            (ReflectionManager.method_5728 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5728)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            (var2 as typeof var2 & { method_5694: (arg0: number, arg1: unknown) => void }).method_5694(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            (var2 as typeof var2 & { method_5694: (arg0: number, arg1: unknown) => void }).method_5694(EffectId.field_7424, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            (var2 as typeof var2 & { method_5694: (arg0: number, arg1: unknown) => void }).method_5694(EffectId.field_7423, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_7296, this.field_7802);
        var8.setUniform(ShaderElement.field_7297, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_7308, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_7298, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_7299, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_7303, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_7304, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_7309, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_7305, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_7306, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_7310, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_7311, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_7316, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_5714() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_7317, var15 * ReflectionManager.method_5716());
        }
        var8.setUniform(ShaderElement.field_7307, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_7312, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_7313, this.method_6092(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_7278, this.waterColour);
        var8.setUniform(ShaderElement.field_7279, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_7280, this.waterPatch.colourStartDistance);
        if (this.field_7805 !== undefined) {
            var8.setUniform(ShaderElement.field_7300, this.field_7805);
        }
        if (this.field_7806 !== undefined) {
            var8.setUniform(ShaderElement.field_7301, this.field_7806);
        }
        if (this.field_7807 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_7807[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_7302, this.field_7807);
        }
        if (this.field_7808 !== undefined) {
            var8.setUniform(ShaderElement.field_7314, this.field_7808);
        }
        var8.setUniform(ShaderElement.field_7240, this.waterPatch.flowRotation);
        this.field_7407.disableDepthMask();
        var1.drawElements(this.field_7407.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_7407.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_7407.incrementActiveBatchesCount();
        this.field_7407.incrementTrianglesCount(this.faceCount);
        this.field_7407.method_5529();
    }

    // 822 obf: e.ekr._szd
    method_6092(arg0: number): number;
    method_6092(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 822 obf: e.ekr._rv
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

    // 822 obf: e.ekr._kb
    destroy(): void {
        if (this.field_7407 !== undefined) {
            const var1 = this.field_7407.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7629) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_7629[var2]);
                }
                this.field_7629 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_7627) {
            this.field_7407.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_7407.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 822 obf: e.ekr._cak
    getVboMemoryUsage(): number {
        if (this.field_7627) {
            let var1 = 0;
            var1 += this.field_7628;
            var1 += this.field_7648;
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
        Object.defineProperty(this.prototype, 'field_7169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 822 obf: e.ekr.n
class WaterPatchRendererNInstanceImpl {
    // 822 obf: e.ekr.n._ccl
    shaderTypeID: number;
    // 822 obf: e.ekr.n._bzu
    patchData: { method_5826: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 822 obf: e.ekr.n._cco
    pointLightEffect: { method_5665: (arg0: undefined) => void } | undefined;
    // 822 obf: e.ekr.n._syy
    field_7799: undefined;
    // 822 obf: e.ekr.n._sqo
    field_7712: undefined;
    // 822 obf: e.ekr.n._ccr
    field_7413: undefined;
    // 822 obf: e.ekr.n._cct
    field_7617: undefined;
    // 822 obf: e.ekr.n._ccu
    field_7618: undefined;
    // 822 obf: e.ekr.n._ccw
    field_7619: undefined;
    // 822 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 822 obf: e.dfu._ewx
    field_7404: unknown;
    // 822 obf: e.dfu._fem
    field_7520!: boolean;
    // 822 obf: e.dfu._fen
    field_7521!: number;
    // 822 obf: e.dfu._fep
    field_7522!: boolean;

    // 822 obf: e.ekr.n.<init>
    constructor() {
        (BrowserRuntime.method_5463 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.pointLightEffect = undefined;
        this.field_7799 = undefined;
        this.field_7712 = undefined;
        this.field_7413 = undefined;
        this.field_7617 = undefined;
        this.field_7618 = undefined;
        this.field_7619 = undefined;
    }

    // 822 obf: e.ekr.n._cdf
    execute(): void {
        this.pointLightEffect!.method_5665(this.field_7799);
        this.patchData!.method_5826(this.field_7712, this.field_7413, this.field_7617, this.field_7618, this.field_7619);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 822 obf: e.ekr.h
const method_6391 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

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

// 780 obf: e.ekr.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// 780 obf: e.ekr.m
const field_8089 = new Float32Array(4);
// 780 obf: e.ekr.k
const field_8090 = vec3.create();
// 780 obf: e.ekr.d
const field_8091 = vec3.create();
// 780 obf: e.ekr.c
const field_8092 = mat3_.create();
// 780 obf: e.ekr.b
const field_8093 = mat4_.create();
// 780 obf: e.ekr.e
const field_8094 = quat4.create();
// 780 obf: e.ekr.g
const field_8095 = new Float32Array(2);
// 780 obf: e.ekr.l
const field_8096 = new EffectList();
// 780 obf: e.ekr.j
const field_8097 = Math.pow(2, 16) - 1;
// 780 obf: e.ekr.a
let field_8098 = 0;
field_8098 += 8;
field_8098 += 8;
field_8098 += 8;
field_8098 += 2;
field_8098 += 2;
// 780 obf: e.ekr
export class WaterPatchRenderer {
    // 780 obf: e.ekr._bi
    field_7040!: {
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
        method_5264: () => void;
    };
    // 780 obf: e.ekr._wfe
    hasVisibleSurface: boolean | number;
    // 780 obf: e.ekr._kvf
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
    // 780 obf: e.ekr._rsu
    method_5815: unknown;
    // 780 obf: e.ekr._bzy
    field_7264: null;
    // 780 obf: e.ekr._hly
    locationWidth: unknown;
    // 780 obf: e.ekr._hlz
    locationLength: unknown;
    // 780 obf: e.ekr._rjr
    field_7436!: number;
    // 780 obf: e.ekr._rjs
    field_7437!: number;
    // 780 obf: e.ekr._fbf
    foamRgba: Float32Array;
    // 780 obf: e.ekr._fbn
    waterColour: Float32Array;
    // 780 obf: e.ekr._syb
    field_7438!: number[];
    // 780 obf: e.ekr._fbw
    diffuseMaterialId!: Material;
    // 780 obf: e.ekr._hmg
    normalMaterialId!: Material;
    // 780 obf: e.ekr._fby
    secondaryDiffuseMaterialId!: Material;
    // 780 obf: e.ekr._hmk
    secondaryNormalMaterialId!: Material;
    // 780 obf: e.ekr._fcb
    blendDuration!: number;
    // 780 obf: e.ekr._fcc
    foamMaterialId!: Material;
    // 780 obf: e.ekr._fcf
    blendMaskMaterialId!: Material;
    // 780 obf: e.ekr._fch
    blendMaskSpeed: unknown;
    // 780 obf: e.ekr._sxq
    field_7439: boolean;
    // 780 obf: e.ekr._bnw
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 780 obf: e.ekr._sxs
    field_7440: boolean;
    // 780 obf: e.ekr._syc
    field_7441!: Float32Array;
    // 780 obf: e.ekr._syd
    field_7442!: Float32Array;
    // 780 obf: e.ekr._syf
    field_7443!: Float32Array;
    // 780 obf: e.ekr._syh
    field_7444!: Float32Array;
    // 780 obf: e.ekr._cab
    faceCount: number;
    // 780 obf: e.ekr._bny
    arrayBufferData: ArrayBuffer | null;
    // 780 obf: e.ekr._boa
    field_7266!: number;
    // 780 obf: e.ekr._cah
    arrayBufferId!: WebGLBuffer | null;
    // 780 obf: e.ekr._fuy
    indexBufferData: ArrayBuffer | null;
    // 780 obf: e.ekr._fva
    field_7286!: number;
    // 780 obf: e.ekr._hwn
    indexBufferId!: WebGLBuffer | null;
    // 780 obf: e.ekr._bzz
    field_7265: boolean;
    // 780 obf: e.ekr._sxu
    field_7445: number;
    // 780 obf: e.ekr._cap
    arrayBufferDataShort!: Int16Array;
    // 780 obf: e.ekr._syq
    field_7446!: Uint16Array;
    // 780 obf: e.ekr._sxw
    field_7447: number;
    // 780 obf: e.ekr._cai
    field_7267!: Record<string, unknown>;
    // 780 obf: e.ekr._sxx
    field_7448: Float32Array;
    // 780 obf: e.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 780 obf: e.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 780 obf: e.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 780 obf: e.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 780 obf: e.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 780 obf: e.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 780 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 780 obf: e.eam._qcp
    referenceCount!: number;
    // 780 obf: e.eam._hqj
    entityType!: number;
    // 780 obf: e.eam._llj
    destroyed!: boolean;

    // 780 obf: e.ekr.<init>
    constructor(arg0: {
        // 780 obf: e._kvf
        waterPatch?: unknown;
        // 780 obf: e._rsu
        method_5815?: unknown;
        // 780 obf: e._bi
        field_7040?: unknown;
        // 780 obf: e._bnw
        textureAtlasesInfo?: unknown;
        // 780 obf: e._jnt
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

        this.field_7264 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_7439 = false;
        this.textureAtlasesInfo = null;
        this.field_7440 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_7265 = false;
        this.field_7445 = 0;

        this.field_7447 = 0;
        this.field_7267 = {};
        this.init(arg0);
        this.field_7448 = mat3_.create();
        (BrowserRuntime.method_5198 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_6835
        );
    }

    // 780 obf: e.ekr._bg
    init(arg0: {
        // 780 obf: e._kvf
        waterPatch?: unknown;
        // 780 obf: e._rsu
        method_5815?: unknown;
        // 780 obf: e._bi
        field_7040?: unknown;
        // 780 obf: e._bnw
        textureAtlasesInfo?: unknown;
        // 780 obf: e._jnt
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_5815 !== undefined) {
            this.field_7040 = arg0.field_7040 as {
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
                method_5264: () => void;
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
            this.method_5815 = arg0.method_5815;
            this.method_5816();
            this.method_5821();
        } else if (arg0.field_7040 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7040 = arg0.field_7040 as {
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
                method_5264: () => void;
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
            this.field_7439 = true;
            this.method_5816();
            this.uploadState();
        } else {
            throw new Error('2231 ');
        }
    }

    // 780 obf: e.ekr._sxz
    method_5816(): void {
        this.field_7438 = [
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
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_5509()) {
                    this.field_7440 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_7441 = new Float32Array([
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
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_5509()) {
                    this.field_7440 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_7442 = new Float32Array([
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
                this.field_7443 = new Float32Array([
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
                this.field_7444 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 780 obf: e.ekr._syi
    method_5817(): unknown {
        return this.waterPatch;
    }

    // 780 obf: e.ekr._syk
    method_5818(): boolean {
        return this.field_7439;
    }

    // 780 obf: e.ekr._sym
    method_5819(arg0: number, arg1: number): number {
        const var1 = this.method_5824(arg0, arg1);
        this.method_5825(var1);
        const var2 = (this.method_5815 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 780 obf: e.ekr._syo
    method_5820(arg0: number, arg1: number): number {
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

    // 780 obf: e.ekr._syp
    method_5821(): void {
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
        this.field_7436 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_7437 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_7436 * this.field_7437 * field_8098);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_7436 * this.field_7437 * 2 * 3 * 2);
        this.field_7446 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_7436; ++var1) {
                for (let var2 = 0; var2 < this.field_7437; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_5819(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_7436 - 1 && var2 < this.field_7437 - 1) {
                        this.field_7446[this.faceCount * 3 + 0] = var1 * this.field_7437 + var2;
                        this.field_7446[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7437 + var2;
                        this.field_7446[this.faceCount * 3 + 2] = var1 * this.field_7437 + var2 + 1;
                        this.faceCount++;
                        this.field_7446[this.faceCount * 3 + 0] = (var1 + 1) * this.field_7437 + var2;
                        this.field_7446[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7437 + var2 + 1;
                        this.field_7446[this.faceCount * 3 + 2] = var1 * this.field_7437 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_7436 * this.field_7437 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_7436 * this.field_7437);
            for (let var6 = 0; var6 < this.field_7436; ++var6) {
                for (let var7 = 0; var7 < this.field_7437; ++var7) {
                    const var8 = this.method_5819(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_5820(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_7437 + var7] = !var10;
                    var4[var6 * this.field_7437 + var7] = field_8097;
                }
            }
            this.method_5822(var4, var5, 0, this.field_7436, 0, this.field_7437);
        }
        if (this.field_7040 !== undefined) {
            this.uploadState();
        }
        this.field_7439 = true;
    }

    // 780 obf: e.ekr._sys
    method_5822(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_7436) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_7437) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_7437 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_5823(arg0, arg2, arg4);
                this.method_5823(arg0, arg3, arg4);
                this.method_5823(arg0, arg2, arg5);
                this.method_5823(arg0, arg3, arg5);
                this.field_7446[this.faceCount * 3 + 0] = arg0[arg2 * this.field_7437 + arg4];
                this.field_7446[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7437 + arg4];
                this.field_7446[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7437 + arg5];
                this.faceCount++;
                this.field_7446[this.faceCount * 3 + 0] = arg0[arg3 * this.field_7437 + arg4];
                this.field_7446[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7437 + arg5];
                this.field_7446[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7437 + arg5];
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

    // 780 obf: e.ekr._syt
    method_5823(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_7437 + arg2] === field_8097) {
            arg0[arg1 * this.field_7437 + arg2] = this.field_7445 / field_8098;
            this.addVertex(arg1, arg2);
        }
    }

    // 780 obf: e.ekr._ccf
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_5824(arg0, arg1);
        let var2 = this.method_5825(var1, field_8091);
        this.arrayBufferDataShort[this.field_7445 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] = var1[1];
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] =
            var2[1] - (this.method_5815 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7445 += 2;
        const var3 = this.method_5820(arg0, arg1);
        var2 = this.method_5824(arg0, arg1 + 1);
        this.method_5825(var2);
        this.arrayBufferDataShort[this.field_7445 / 2] = var2[1];
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] =
            var2[1] - (this.method_5815 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7445 += 2;
        var2 = this.method_5824(arg0 + 1, arg1);
        this.method_5825(var2);
        this.arrayBufferDataShort[this.field_7445 / 2] = var2[1];
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] =
            var2[1] - (this.method_5815 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7445 += 2;
        var2 = this.method_5824(arg0, arg1 - 1);
        this.method_5825(var2);
        this.arrayBufferDataShort[this.field_7445 / 2] = var2[1];
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] =
            var2[1] - (this.method_5815 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7445 += 2;
        var2 = this.method_5824(arg0 - 1, arg1);
        this.method_5825(var2);
        this.arrayBufferDataShort[this.field_7445 / 2] = var2[1];
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] =
            var2[1] - (this.method_5815 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7445 += 2;
        this.arrayBufferDataShort[this.field_7445 / 2] = var3;
        this.field_7445 += 2;
        this.field_7445 += 2;
    }

    // 780 obf: e.ekr._syv
    method_5824(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_8090[0] = arg0 * this.waterPatch.gridSize - var1;
        field_8090[2] = arg1 * this.waterPatch.gridSize - var2;
        field_8090[1] = 0;
        return field_8090;
    }

    // 780 obf: e.ekr._syw
    method_5825(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 780 obf: e.ekr._ccj
    uploadState(): void {
        this.field_7266 = this.arrayBufferData!.byteLength;
        this.field_7286 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_7040.gl.createBuffer();
        this.field_7040.gl.bindBuffer(this.field_7040.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7040.gl.bufferData(this.field_7040.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_7040.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_7040.gl.createBuffer();
        this.field_7040.gl.bindBuffer(this.field_7040.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_7040.gl.bufferData(this.field_7040.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_7040.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_7265 = true;
    }

    // 780 obf: e.ekr._cdp
    gatherDrawCommands(
        arg0: {
            // 780 obf: e._cdr
            drawEyeDepth: unknown;

            // 780 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5399: () => unknown };
                field_7435: unknown;
                field_7350: unknown;
                field_7046: unknown;
                field_7255: unknown;
                field_7256: unknown;
                field_7257: unknown;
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
            // 780 obf: e._cdr
            drawEyeDepth: unknown;

            // 780 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5399: () => unknown };
                field_7435: unknown;
                field_7350: unknown;
                field_7046: unknown;
                field_7255: unknown;
                field_7256: unknown;
                field_7257: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_7439 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_6125);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5399: () => unknown }).method_5399();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7435: unknown }).field_7435 = var4;
        (var1 as { field_7350: unknown }).field_7350 = arg1;
        (var1 as { field_7046: unknown }).field_7046 = arg2;
        (var1 as { field_7255: unknown }).field_7255 = arg3;
        (var1 as { field_7256: unknown }).field_7256 = arg4;
        (var1 as { field_7257: unknown }).field_7257 = arg5;
        arg0.append(
            var1 as {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5399: () => unknown };
                field_7435: unknown;
                field_7350: unknown;
                field_7046: unknown;
                field_7255: unknown;
                field_7256: unknown;
                field_7257: unknown;
            }
        );
    }

    // 780 obf: e.ekr._cdt
    method_5563(
        arg0: number,
        arg1: {
            // 780 obf: e._pes
            method_5551: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg2: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): undefined {
        const var1 = this.field_7040.gl;
        if (!this.field_7439) {
            this.method_5821();
        }
        if (!this.field_7439) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { method_5257: (arg0: number) => unknown }).method_5257(EffectId.SUNLIGHT_SHADOWS);
        const var5 = (var2 as typeof var2 & { method_5257: (arg0: number) => unknown }).method_5257(EffectId.field_6847);
        const var6 = (var2 as typeof var2 & { method_5427: () => unknown }).method_5427();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_5461()) {
            return;
        }
        this.field_7040.setBlendState(true);
        field_8096.reset();
        field_8096.enable(EffectType.field_6845);
        field_8096.enable(EffectType.SPECULAR_LIGHTING);
        field_8096.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_7440) {
            field_8096.enable(EffectType.field_6866);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_8096.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_8096.enable(EffectType.LIGHT_SCATTERING);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7056)) {
            field_8096.enable(EffectType.DISTANCE_FOG);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_8096.enable(EffectType.SHADOW_MAP);
            const var7 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_5352(field_8096, (var7 as { method_5386: () => unknown }).method_5386());
        }
        if (ReflectionManager.method_5427() && var6) {
            field_8096.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_8096.enable(EffectType.REFLECTION);
        }
        field_8096.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_8096);
        const var9 = var8.getEffectList();
        const var10 = this.field_7040.getOESVaoExt();
        let var11 = this.field_7267[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_7267[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_6971.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_6972.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_6973.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_8098, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_6971.id), 4, var1.SHORT, false, field_8098, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_6972.id), 4, var1.SHORT, false, field_8098, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_6973.id), 1, var1.SHORT, false, field_8098, 24);
        }
        (arg1.method_5551 as ((arg0: typeof var8) => void) & typeof arg1.method_5551)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_5209(this.waterPatch.rotation, this.field_7448);
        var8.setUniform(ShaderElement.field_6876, this.field_7448);
        var8.setUniform(ShaderElement.field_6954, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_6844) || var9.isEnabled(EffectType.field_6845)) {
            (var2 as typeof var2 & { method_5373: (arg0: unknown) => void }).method_5373(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_6931, arg4);
        } else {
            var8.setUniform(ShaderElement.field_6931, field_8089);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, (var12 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix());
            (var12 as { method_5394: (arg0: unknown) => void }).method_5394(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_5447();
            const var14 = ReflectionManager.method_5448();
            field_8095[0] = var13 / this.field_7040.clipRectWidth / var13;
            field_8095[1] = var14 / this.field_7040.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_6913, field_8095);
            (ReflectionManager.method_5463 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5463)(var8);
            (ReflectionManager.method_5464 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5464)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            (var2 as typeof var2 & { method_5430: (arg0: number, arg1: unknown) => void }).method_5430(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            (var2 as typeof var2 & { method_5430: (arg0: number, arg1: unknown) => void }).method_5430(EffectId.field_7057, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            (var2 as typeof var2 & { method_5430: (arg0: number, arg1: unknown) => void }).method_5430(EffectId.field_7056, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_6932, this.field_7438);
        var8.setUniform(ShaderElement.field_6933, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_6944, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_6934, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_6935, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_6939, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_6940, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_6945, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_6941, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_6942, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_6946, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_6947, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_6952, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_5450() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_6953, var15 * ReflectionManager.method_5452());
        }
        var8.setUniform(ShaderElement.field_6943, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_6948, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_6949, this.method_5826(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_6914, this.waterColour);
        var8.setUniform(ShaderElement.field_6915, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_6916, this.waterPatch.colourStartDistance);
        if (this.field_7441 !== undefined) {
            var8.setUniform(ShaderElement.field_6936, this.field_7441);
        }
        if (this.field_7442 !== undefined) {
            var8.setUniform(ShaderElement.field_6937, this.field_7442);
        }
        if (this.field_7443 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_7443[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_6938, this.field_7443);
        }
        if (this.field_7444 !== undefined) {
            var8.setUniform(ShaderElement.field_6950, this.field_7444);
        }
        var8.setUniform(ShaderElement.field_6875, this.waterPatch.flowRotation);
        this.field_7040.disableDepthMask();
        var1.drawElements(this.field_7040.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_7040.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_7040.incrementActiveBatchesCount();
        this.field_7040.incrementTrianglesCount(this.faceCount);
        this.field_7040.method_5264();
    }

    // 780 obf: e.ekr._szd
    method_5826(arg0: number): number;
    method_5826(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 780 obf: e.ekr._rv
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

    // 780 obf: e.ekr._kb
    destroy(): void {
        if (this.field_7040 !== undefined) {
            const var1 = this.field_7040.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7267) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_7267[var2]);
                }
                this.field_7267 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_7265) {
            this.field_7040.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_7040.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 780 obf: e.ekr._cak
    getVboMemoryUsage(): number {
        if (this.field_7265) {
            let var1 = 0;
            var1 += this.field_7266;
            var1 += this.field_7286;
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
        Object.defineProperty(this.prototype, 'field_6804', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 780 obf: e.ekr.n
class WaterPatchRendererNInstanceImpl {
    // 780 obf: e.ekr.n._ccl
    shaderTypeID: number;
    // 780 obf: e.ekr.n._bzl
    patchData: { method_5563: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 780 obf: e.ekr.n._cco
    pointLightEffect: { method_5401: (arg0: undefined) => void } | undefined;
    // 780 obf: e.ekr.n._syy
    field_7435: undefined;
    // 780 obf: e.ekr.n._sqo
    field_7350: undefined;
    // 780 obf: e.ekr.n._ccr
    field_7046: undefined;
    // 780 obf: e.ekr.n._cct
    field_7255: undefined;
    // 780 obf: e.ekr.n._ccu
    field_7256: undefined;
    // 780 obf: e.ekr.n._ccw
    field_7257: undefined;
    // 780 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 780 obf: e.dfu._ewx
    field_7037: unknown;
    // 780 obf: e.dfu._fem
    field_7157!: boolean;
    // 780 obf: e.dfu._fen
    field_7158!: number;
    // 780 obf: e.dfu._fep
    field_7159!: boolean;

    // 780 obf: e.ekr.n.<init>
    constructor() {
        (BrowserRuntime.method_5198 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.pointLightEffect = undefined;
        this.field_7435 = undefined;
        this.field_7350 = undefined;
        this.field_7046 = undefined;
        this.field_7255 = undefined;
        this.field_7256 = undefined;
        this.field_7257 = undefined;
    }

    // 780 obf: e.ekr.n._cdf
    execute(): void {
        this.pointLightEffect!.method_5401(this.field_7435);
        this.patchData!.method_5563(this.field_7350, this.field_7046, this.field_7255, this.field_7256, this.field_7257);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6804', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: e.ekr.h
const method_6125 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

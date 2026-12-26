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

// 783 obf: e.ekr.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// 783 obf: e.ekr.m
const field_8117 = new Float32Array(4);
// 783 obf: e.ekr.k
const field_8118 = vec3.create();
// 783 obf: e.ekr.d
const field_8119 = vec3.create();
// 783 obf: e.ekr.c
const field_8120 = mat3_.create();
// 783 obf: e.ekr.b
const field_8121 = mat4_.create();
// 783 obf: e.ekr.e
const field_8122 = quat4.create();
// 783 obf: e.ekr.g
const field_8123 = new Float32Array(2);
// 783 obf: e.ekr.l
const field_8124 = new EffectList();
// 783 obf: e.ekr.j
const field_8125 = Math.pow(2, 16) - 1;
// 783 obf: e.ekr.a
let field_8126 = 0;
field_8126 += 8;
field_8126 += 8;
field_8126 += 8;
field_8126 += 2;
field_8126 += 2;
// 783 obf: e.ekr
export class WaterPatchRenderer {
    // 783 obf: e.ekr._bi
    field_7069!: {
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
        method_5294: () => void;
    };
    // 783 obf: e.ekr._wfw
    hasVisibleSurface: boolean | number;
    // 783 obf: e.ekr._kur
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
    // 783 obf: e.ekr._rsu
    method_5842: unknown;
    // 783 obf: e.ekr._bzy
    field_7295: null;
    // 783 obf: e.ekr._hlm
    locationWidth: unknown;
    // 783 obf: e.ekr._hln
    locationLength: unknown;
    // 783 obf: e.ekr._rjr
    field_7464!: number;
    // 783 obf: e.ekr._rjs
    field_7465!: number;
    // 783 obf: e.ekr._fbd
    foamRgba: Float32Array;
    // 783 obf: e.ekr._fbl
    waterColour: Float32Array;
    // 783 obf: e.ekr._syb
    field_7466!: number[];
    // 783 obf: e.ekr._fbt
    diffuseMaterialId!: Material;
    // 783 obf: e.ekr._hmg
    normalMaterialId!: Material;
    // 783 obf: e.ekr._fbw
    secondaryDiffuseMaterialId!: Material;
    // 783 obf: e.ekr._hmk
    secondaryNormalMaterialId!: Material;
    // 783 obf: e.ekr._fby
    blendDuration!: number;
    // 783 obf: e.ekr._fca
    foamMaterialId!: Material;
    // 783 obf: e.ekr._fce
    blendMaskMaterialId!: Material;
    // 783 obf: e.ekr._fch
    blendMaskSpeed: unknown;
    // 783 obf: e.ekr._sxq
    field_7467: boolean;
    // 783 obf: e.ekr._bnm
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 783 obf: e.ekr._sxs
    field_7468: boolean;
    // 783 obf: e.ekr._syc
    field_7469!: Float32Array;
    // 783 obf: e.ekr._syd
    field_7470!: Float32Array;
    // 783 obf: e.ekr._syf
    field_7471!: Float32Array;
    // 783 obf: e.ekr._syh
    field_7472!: Float32Array;
    // 783 obf: e.ekr._cab
    faceCount: number;
    // 783 obf: e.ekr._bnn
    arrayBufferData: ArrayBuffer | null;
    // 783 obf: e.ekr._bno
    field_7297!: number;
    // 783 obf: e.ekr._cah
    arrayBufferId!: WebGLBuffer | null;
    // 783 obf: e.ekr._fum
    indexBufferData: ArrayBuffer | null;
    // 783 obf: e.ekr._fuo
    field_7317!: number;
    // 783 obf: e.ekr._hwn
    indexBufferId!: WebGLBuffer | null;
    // 783 obf: e.ekr._bzz
    field_7296: boolean;
    // 783 obf: e.ekr._sxu
    field_7473: number;
    // 783 obf: e.ekr._cap
    arrayBufferDataShort!: Int16Array;
    // 783 obf: e.ekr._syq
    field_7474!: Uint16Array;
    // 783 obf: e.ekr._sxw
    field_7475: number;
    // 783 obf: e.ekr._cai
    field_7298!: Record<string, unknown>;
    // 783 obf: e.ekr._sxx
    field_7476: Float32Array;
    // 783 obf: e.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 783 obf: e.eam._internal_hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 783 obf: e.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 783 obf: e.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 783 obf: e.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 783 obf: e.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 783 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 783 obf: e.eam._qcp
    referenceCount!: number;
    // 783 obf: e.eam._hqj
    entityType!: number;
    // 783 obf: e.eam._llj
    destroyed!: boolean;

    // 783 obf: e.ekr.<init>
    constructor(arg0: {
        // 783 obf: e._kur
        waterPatch?: unknown;
        // 783 obf: e._rsu
        method_5842?: unknown;
        // 783 obf: e._bi
        field_7069?: unknown;
        // 783 obf: e._bnm
        textureAtlasesInfo?: unknown;
        // 783 obf: e._jnw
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

        this.field_7295 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_7467 = false;
        this.textureAtlasesInfo = null;
        this.field_7468 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_7296 = false;
        this.field_7473 = 0;

        this.field_7475 = 0;
        this.field_7298 = {};
        this.init(arg0);
        this.field_7476 = mat3_.create();
        (BrowserRuntime.method_5228 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_6862
        );
    }

    // 783 obf: e.ekr._bg
    init(arg0: {
        // 783 obf: e._kur
        waterPatch?: unknown;
        // 783 obf: e._rsu
        method_5842?: unknown;
        // 783 obf: e._bi
        field_7069?: unknown;
        // 783 obf: e._bnm
        textureAtlasesInfo?: unknown;
        // 783 obf: e._jnw
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_5842 !== undefined) {
            this.field_7069 = arg0.field_7069 as {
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
                method_5294: () => void;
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
            this.method_5842 = arg0.method_5842;
            this.method_5843();
            this.method_5848();
        } else if (arg0.field_7069 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7069 = arg0.field_7069 as {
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
                method_5294: () => void;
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
            this.field_7467 = true;
            this.method_5843();
            this.uploadState();
        } else {
            throw new Error('2231 ');
        }
    }

    // 783 obf: e.ekr._sxz
    method_5843(): void {
        this.field_7466 = [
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
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_5537()) {
                    this.field_7468 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_7469 = new Float32Array([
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
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_5537()) {
                    this.field_7468 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_7470 = new Float32Array([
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
                this.field_7471 = new Float32Array([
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
                this.field_7472 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 783 obf: e.ekr._syi
    method_5844(): unknown {
        return this.waterPatch;
    }

    // 783 obf: e.ekr._syk
    method_5845(): boolean {
        return this.field_7467;
    }

    // 783 obf: e.ekr._sym
    method_5846(arg0: number, arg1: number): number {
        const var1 = this.method_5851(arg0, arg1);
        this.method_5852(var1);
        const var2 = (this.method_5842 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 783 obf: e.ekr._syo
    method_5847(arg0: number, arg1: number): number {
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

    // 783 obf: e.ekr._syp
    method_5848(): void {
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
        this.field_7464 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_7465 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_7464 * this.field_7465 * field_8126);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_7464 * this.field_7465 * 2 * 3 * 2);
        this.field_7474 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_7464; ++var1) {
                for (let var2 = 0; var2 < this.field_7465; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_5846(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_7464 - 1 && var2 < this.field_7465 - 1) {
                        this.field_7474[this.faceCount * 3 + 0] = var1 * this.field_7465 + var2;
                        this.field_7474[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7465 + var2;
                        this.field_7474[this.faceCount * 3 + 2] = var1 * this.field_7465 + var2 + 1;
                        this.faceCount++;
                        this.field_7474[this.faceCount * 3 + 0] = (var1 + 1) * this.field_7465 + var2;
                        this.field_7474[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7465 + var2 + 1;
                        this.field_7474[this.faceCount * 3 + 2] = var1 * this.field_7465 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_7464 * this.field_7465 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_7464 * this.field_7465);
            for (let var6 = 0; var6 < this.field_7464; ++var6) {
                for (let var7 = 0; var7 < this.field_7465; ++var7) {
                    const var8 = this.method_5846(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_5847(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_7465 + var7] = !var10;
                    var4[var6 * this.field_7465 + var7] = field_8125;
                }
            }
            this.method_5849(var4, var5, 0, this.field_7464, 0, this.field_7465);
        }
        if (this.field_7069 !== undefined) {
            this.uploadState();
        }
        this.field_7467 = true;
    }

    // 783 obf: e.ekr._sys
    method_5849(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_7464) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_7465) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_7465 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_5850(arg0, arg2, arg4);
                this.method_5850(arg0, arg3, arg4);
                this.method_5850(arg0, arg2, arg5);
                this.method_5850(arg0, arg3, arg5);
                this.field_7474[this.faceCount * 3 + 0] = arg0[arg2 * this.field_7465 + arg4];
                this.field_7474[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7465 + arg4];
                this.field_7474[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7465 + arg5];
                this.faceCount++;
                this.field_7474[this.faceCount * 3 + 0] = arg0[arg3 * this.field_7465 + arg4];
                this.field_7474[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7465 + arg5];
                this.field_7474[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7465 + arg5];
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

    // 783 obf: e.ekr._syt
    method_5850(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_7465 + arg2] === field_8125) {
            arg0[arg1 * this.field_7465 + arg2] = this.field_7473 / field_8126;
            this.addVertex(arg1, arg2);
        }
    }

    // 783 obf: e.ekr._ccf
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_5851(arg0, arg1);
        let var2 = this.method_5852(var1, field_8119);
        this.arrayBufferDataShort[this.field_7473 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] = var1[1];
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] =
            var2[1] - (this.method_5842 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7473 += 2;
        const var3 = this.method_5847(arg0, arg1);
        var2 = this.method_5851(arg0, arg1 + 1);
        this.method_5852(var2);
        this.arrayBufferDataShort[this.field_7473 / 2] = var2[1];
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] =
            var2[1] - (this.method_5842 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7473 += 2;
        var2 = this.method_5851(arg0 + 1, arg1);
        this.method_5852(var2);
        this.arrayBufferDataShort[this.field_7473 / 2] = var2[1];
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] =
            var2[1] - (this.method_5842 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7473 += 2;
        var2 = this.method_5851(arg0, arg1 - 1);
        this.method_5852(var2);
        this.arrayBufferDataShort[this.field_7473 / 2] = var2[1];
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] =
            var2[1] - (this.method_5842 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7473 += 2;
        var2 = this.method_5851(arg0 - 1, arg1);
        this.method_5852(var2);
        this.arrayBufferDataShort[this.field_7473 / 2] = var2[1];
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] =
            var2[1] - (this.method_5842 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7473 += 2;
        this.arrayBufferDataShort[this.field_7473 / 2] = var3;
        this.field_7473 += 2;
        this.field_7473 += 2;
    }

    // 783 obf: e.ekr._syv
    method_5851(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_8118[0] = arg0 * this.waterPatch.gridSize - var1;
        field_8118[2] = arg1 * this.waterPatch.gridSize - var2;
        field_8118[1] = 0;
        return field_8118;
    }

    // 783 obf: e.ekr._syw
    method_5852(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 783 obf: e.ekr._ccj
    uploadState(): void {
        this.field_7297 = this.arrayBufferData!.byteLength;
        this.field_7317 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_7069.gl.createBuffer();
        this.field_7069.gl.bindBuffer(this.field_7069.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7069.gl.bufferData(this.field_7069.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_7069.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_7069.gl.createBuffer();
        this.field_7069.gl.bindBuffer(this.field_7069.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_7069.gl.bufferData(this.field_7069.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_7069.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_7296 = true;
    }

    // 783 obf: e.ekr._cdp
    gatherDrawCommands(
        arg0: {
            // 783 obf: e._cdr
            drawEyeDepth: unknown;

            // 783 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5428: () => unknown };
                field_7463: unknown;
                field_7380: unknown;
                field_7075: unknown;
                field_7286: unknown;
                field_7287: unknown;
                field_7288: unknown;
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
            // 783 obf: e._cdr
            drawEyeDepth: unknown;

            // 783 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5428: () => unknown };
                field_7463: unknown;
                field_7380: unknown;
                field_7075: unknown;
                field_7286: unknown;
                field_7287: unknown;
                field_7288: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_7467 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_6152);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5428: () => unknown }).method_5428();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7463: unknown }).field_7463 = var4;
        (var1 as { field_7380: unknown }).field_7380 = arg1;
        (var1 as { field_7075: unknown }).field_7075 = arg2;
        (var1 as { field_7286: unknown }).field_7286 = arg3;
        (var1 as { field_7287: unknown }).field_7287 = arg4;
        (var1 as { field_7288: unknown }).field_7288 = arg5;
        arg0.append(
            var1 as {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5428: () => unknown };
                field_7463: unknown;
                field_7380: unknown;
                field_7075: unknown;
                field_7286: unknown;
                field_7287: unknown;
                field_7288: unknown;
            }
        );
    }

    // 783 obf: e.ekr._cdt
    method_5591(
        arg0: number,
        arg1: {
            // 783 obf: e._pes
            method_5579: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg2: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): undefined {
        const var1 = this.field_7069.gl;
        if (!this.field_7467) {
            this.method_5848();
        }
        if (!this.field_7467) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { method_5287: (arg0: number) => unknown }).method_5287(EffectId.SUNLIGHT_SHADOWS);
        const var5 = (var2 as typeof var2 & { method_5287: (arg0: number) => unknown }).method_5287(EffectId.field_6874);
        const var6 = (var2 as typeof var2 & { method_5456: () => unknown }).method_5456();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_5489()) {
            return;
        }
        this.field_7069.setBlendState(true);
        field_8124.reset();
        field_8124.enable(EffectType.field_6872);
        field_8124.enable(EffectType.SPECULAR_LIGHTING);
        field_8124.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_7468) {
            field_8124.enable(EffectType.field_6893);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_8124.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_8124.enable(EffectType.LIGHT_SCATTERING);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7085)) {
            field_8124.enable(EffectType.DISTANCE_FOG);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_8124.enable(EffectType.SHADOW_MAP);
            const var7 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_5381(field_8124, (var7 as { method_5415: () => unknown }).method_5415());
        }
        if (ReflectionManager.method_5456() && var6) {
            field_8124.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_8124.enable(EffectType.REFLECTION);
        }
        field_8124.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_8124);
        const var9 = var8.getEffectList();
        const var10 = this.field_7069.getOESVaoExt();
        let var11 = this.field_7298[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_7298[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_6998.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_6999.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7000.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_8126, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_6998.id), 4, var1.SHORT, false, field_8126, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_6999.id), 4, var1.SHORT, false, field_8126, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7000.id), 1, var1.SHORT, false, field_8126, 24);
        }
        (arg1.method_5579 as ((arg0: typeof var8) => void) & typeof arg1.method_5579)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_5239(this.waterPatch.rotation, this.field_7476);
        var8.setUniform(ShaderElement.field_6903, this.field_7476);
        var8.setUniform(ShaderElement.field_6981, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_6871) || var9.isEnabled(EffectType.field_6872)) {
            (var2 as typeof var2 & { method_5402: (arg0: unknown) => void }).method_5402(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_6958, arg4);
        } else {
            var8.setUniform(ShaderElement.field_6958, field_8117);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, (var12 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix());
            (var12 as { method_5423: (arg0: unknown) => void }).method_5423(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_5475();
            const var14 = ReflectionManager.method_5476();
            field_8123[0] = var13 / this.field_7069.clipRectWidth / var13;
            field_8123[1] = var14 / this.field_7069.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_6940, field_8123);
            (ReflectionManager.method_5491 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5491)(var8);
            (ReflectionManager.method_5492 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5492)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            (var2 as typeof var2 & { method_5459: (arg0: number, arg1: unknown) => void }).method_5459(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            (var2 as typeof var2 & { method_5459: (arg0: number, arg1: unknown) => void }).method_5459(EffectId.field_7086, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            (var2 as typeof var2 & { method_5459: (arg0: number, arg1: unknown) => void }).method_5459(EffectId.field_7085, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_6959, this.field_7466);
        var8.setUniform(ShaderElement.field_6960, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_6971, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_6961, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_6962, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_6966, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_6967, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_6972, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_6968, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_6969, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_6973, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_6974, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_6979, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_5478() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_6980, var15 * ReflectionManager.method_5480());
        }
        var8.setUniform(ShaderElement.field_6970, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_6975, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_6976, this.method_5853(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_6941, this.waterColour);
        var8.setUniform(ShaderElement.field_6942, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_6943, this.waterPatch.colourStartDistance);
        if (this.field_7469 !== undefined) {
            var8.setUniform(ShaderElement.field_6963, this.field_7469);
        }
        if (this.field_7470 !== undefined) {
            var8.setUniform(ShaderElement.field_6964, this.field_7470);
        }
        if (this.field_7471 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_7471[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_6965, this.field_7471);
        }
        if (this.field_7472 !== undefined) {
            var8.setUniform(ShaderElement.field_6977, this.field_7472);
        }
        var8.setUniform(ShaderElement.field_6902, this.waterPatch.flowRotation);
        this.field_7069.disableDepthMask();
        var1.drawElements(this.field_7069.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_7069.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_7069.incrementActiveBatchesCount();
        this.field_7069.incrementTrianglesCount(this.faceCount);
        this.field_7069.method_5294();
    }

    // 783 obf: e.ekr._szd
    method_5853(arg0: number): number;
    method_5853(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 783 obf: e.ekr._rv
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

    // 783 obf: e.ekr._kb
    destroy(): void {
        if (this.field_7069 !== undefined) {
            const var1 = this.field_7069.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7298) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_7298[var2]);
                }
                this.field_7298 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_7296) {
            this.field_7069.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_7069.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 783 obf: e.ekr._cak
    getVboMemoryUsage(): number {
        if (this.field_7296) {
            let var1 = 0;
            var1 += this.field_7297;
            var1 += this.field_7317;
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
        Object.defineProperty(this.prototype, 'field_6831', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 783 obf: e.ekr.n
class WaterPatchRendererNInstanceImpl {
    // 783 obf: e.ekr.n._ccl
    shaderTypeID: number;
    // 783 obf: e.ekr.n._bzf
    patchData: { method_5591: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 783 obf: e.ekr.n._cco
    pointLightEffect: { method_5430: (arg0: undefined) => void } | undefined;
    // 783 obf: e.ekr.n._syy
    field_7463: undefined;
    // 783 obf: e.ekr.n._sqo
    field_7380: undefined;
    // 783 obf: e.ekr.n._ccr
    field_7075: undefined;
    // 783 obf: e.ekr.n._cct
    field_7286: undefined;
    // 783 obf: e.ekr.n._ccu
    field_7287: undefined;
    // 783 obf: e.ekr.n._ccw
    field_7288: undefined;
    // 783 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 783 obf: e.dfu._ewx
    field_7066: unknown;
    // 783 obf: e.dfu._fem
    field_7187!: boolean;
    // 783 obf: e.dfu._fen
    field_7188!: number;
    // 783 obf: e.dfu._fep
    field_7189!: boolean;

    // 783 obf: e.ekr.n.<init>
    constructor() {
        (BrowserRuntime.method_5228 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.pointLightEffect = undefined;
        this.field_7463 = undefined;
        this.field_7380 = undefined;
        this.field_7075 = undefined;
        this.field_7286 = undefined;
        this.field_7287 = undefined;
        this.field_7288 = undefined;
    }

    // 783 obf: e.ekr.n._cdf
    execute(): void {
        this.pointLightEffect!.method_5430(this.field_7463);
        this.patchData!.method_5591(this.field_7380, this.field_7075, this.field_7286, this.field_7287, this.field_7288);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6831', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 783 obf: e.ekr.h
const method_6152 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

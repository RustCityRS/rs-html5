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

// 789 obf: e.ekr.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// 789 obf: e.ekr.m
const field_8226 = new Float32Array(4);
// 789 obf: e.ekr.k
const field_8227 = vec3.create();
// 789 obf: e.ekr.d
const field_8228 = vec3.create();
// 789 obf: e.ekr.c
const field_8229 = mat3_.create();
// 789 obf: e.ekr.b
const field_8230 = mat4_.create();
// 789 obf: e.ekr.e
const field_8231 = quat4.create();
// 789 obf: e.ekr.g
const field_8232 = new Float32Array(2);
// 789 obf: e.ekr.l
const field_8233 = new EffectList();
// 789 obf: e.ekr.j
const field_8234 = Math.pow(2, 16) - 1;
// 789 obf: e.ekr.a
let field_8235 = 0;
field_8235 += 8;
field_8235 += 8;
field_8235 += 8;
field_8235 += 2;
field_8235 += 2;
// 789 obf: e.ekr
export class WaterPatchRenderer {
    // 789 obf: e.ekr._bi
    field_7184!: {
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
        method_5377: () => void;
    };
    // 789 obf: e.ekr._wth
    hasVisibleSurface: boolean | number;
    // 789 obf: e.ekr._kyz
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
    // 789 obf: e.ekr._rsu
    method_5926: unknown;
    // 789 obf: e.ekr._bzy
    field_7403: null;
    // 789 obf: e.ekr._hoa
    locationWidth: unknown;
    // 789 obf: e.ekr._hoc
    locationLength: unknown;
    // 789 obf: e.ekr._rjr
    field_7573!: number;
    // 789 obf: e.ekr._rjs
    field_7574!: number;
    // 789 obf: e.ekr._fdf
    foamRgba: Float32Array;
    // 789 obf: e.ekr._fdp
    waterColour: Float32Array;
    // 789 obf: e.ekr._syb
    field_7575!: number[];
    // 789 obf: e.ekr._fdw
    diffuseMaterialId!: Material;
    // 789 obf: e.ekr._hmg
    normalMaterialId!: Material;
    // 789 obf: e.ekr._fdy
    secondaryDiffuseMaterialId!: Material;
    // 789 obf: e.ekr._hmk
    secondaryNormalMaterialId!: Material;
    // 789 obf: e.ekr._feb
    blendDuration!: number;
    // 789 obf: e.ekr._fed
    foamMaterialId!: Material;
    // 789 obf: e.ekr._feg
    blendMaskMaterialId!: Material;
    // 789 obf: e.ekr._fei
    blendMaskSpeed: unknown;
    // 789 obf: e.ekr._sxq
    field_7576: boolean;
    // 789 obf: e.ekr._bnm
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 789 obf: e.ekr._sxs
    field_7577: boolean;
    // 789 obf: e.ekr._syc
    field_7578!: Float32Array;
    // 789 obf: e.ekr._syd
    field_7579!: Float32Array;
    // 789 obf: e.ekr._syf
    field_7580!: Float32Array;
    // 789 obf: e.ekr._syh
    field_7581!: Float32Array;
    // 789 obf: e.ekr._cab
    faceCount: number;
    // 789 obf: e.ekr._bno
    arrayBufferData: ArrayBuffer | null;
    // 789 obf: e.ekr._bnq
    field_7405!: number;
    // 789 obf: e.ekr._cah
    arrayBufferId!: WebGLBuffer | null;
    // 789 obf: e.ekr._fxo
    indexBufferData: ArrayBuffer | null;
    // 789 obf: e.ekr._fxq
    field_7425!: number;
    // 789 obf: e.ekr._hwn
    indexBufferId!: WebGLBuffer | null;
    // 789 obf: e.ekr._bzz
    field_7404: boolean;
    // 789 obf: e.ekr._sxu
    field_7582: number;
    // 789 obf: e.ekr._cap
    arrayBufferDataShort!: Int16Array;
    // 789 obf: e.ekr._syq
    field_7583!: Uint16Array;
    // 789 obf: e.ekr._sxw
    field_7584: number;
    // 789 obf: e.ekr._cai
    field_7406!: Record<string, unknown>;
    // 789 obf: e.ekr._sxx
    field_7585: Float32Array;
    // 789 obf: e.eam._gxd
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 789 obf: e.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 789 obf: e.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 789 obf: e.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 789 obf: e.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 789 obf: e.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 789 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 789 obf: e.eam._qcp
    referenceCount!: number;
    // 789 obf: e.eam._hqj
    entityType!: number;
    // 789 obf: e.eam._llj
    destroyed!: boolean;

    // 789 obf: e.ekr.<init>
    constructor(arg0: {
        // 789 obf: e._kyz
        waterPatch?: unknown;
        // 789 obf: e._rsu
        method_5926?: unknown;
        // 789 obf: e._bi
        field_7184?: unknown;
        // 789 obf: e._bnm
        textureAtlasesInfo?: unknown;
        // 789 obf: e._jqj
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

        this.field_7403 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_7576 = false;
        this.textureAtlasesInfo = null;
        this.field_7577 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_7404 = false;
        this.field_7582 = 0;

        this.field_7584 = 0;
        this.field_7406 = {};
        this.init(arg0);
        this.field_7585 = mat3_.create();
        (BrowserRuntime.method_5311 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_6977
        );
    }

    // 789 obf: e.ekr._bg
    init(arg0: {
        // 789 obf: e._kyz
        waterPatch?: unknown;
        // 789 obf: e._rsu
        method_5926?: unknown;
        // 789 obf: e._bi
        field_7184?: unknown;
        // 789 obf: e._bnm
        textureAtlasesInfo?: unknown;
        // 789 obf: e._jqj
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_5926 !== undefined) {
            this.field_7184 = arg0.field_7184 as {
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
                method_5377: () => void;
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
            this.method_5926 = arg0.method_5926;
            this.method_5927();
            this.method_5932();
        } else if (arg0.field_7184 !== undefined && arg0.serializedModel !== undefined) {
            this.field_7184 = arg0.field_7184 as {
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
                method_5377: () => void;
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
            this.field_7576 = true;
            this.method_5927();
            this.uploadState();
        } else {
            throw new Error('2231 ');
        }
    }

    // 789 obf: e.ekr._sxz
    method_5927(): void {
        this.field_7575 = [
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
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_5621()) {
                    this.field_7577 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_7578 = new Float32Array([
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
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_5621()) {
                    this.field_7577 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_7579 = new Float32Array([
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
                this.field_7580 = new Float32Array([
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
                this.field_7581 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.atlasTextureScale,
                    var6.getTextureSlotID(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.atlasTextureScale
                ]);
            }
        }
    }

    // 789 obf: e.ekr._syi
    method_5928(): unknown {
        return this.waterPatch;
    }

    // 789 obf: e.ekr._syk
    method_5929(): boolean {
        return this.field_7576;
    }

    // 789 obf: e.ekr._sym
    method_5930(arg0: number, arg1: number): number {
        const var1 = this.method_5935(arg0, arg1);
        this.method_5936(var1);
        const var2 = (this.method_5926 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 789 obf: e.ekr._syo
    method_5931(arg0: number, arg1: number): number {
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

    // 789 obf: e.ekr._syp
    method_5932(): void {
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
        this.field_7573 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_7574 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_7573 * this.field_7574 * field_8235);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_7573 * this.field_7574 * 2 * 3 * 2);
        this.field_7583 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_7573; ++var1) {
                for (let var2 = 0; var2 < this.field_7574; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_5930(var1, var2) >= 0);
                    }
                    this.addVertex(var1, var2);
                    if (var1 < this.field_7573 - 1 && var2 < this.field_7574 - 1) {
                        this.field_7583[this.faceCount * 3 + 0] = var1 * this.field_7574 + var2;
                        this.field_7583[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7574 + var2;
                        this.field_7583[this.faceCount * 3 + 2] = var1 * this.field_7574 + var2 + 1;
                        this.faceCount++;
                        this.field_7583[this.faceCount * 3 + 0] = (var1 + 1) * this.field_7574 + var2;
                        this.field_7583[this.faceCount * 3 + 1] = (var1 + 1) * this.field_7574 + var2 + 1;
                        this.field_7583[this.faceCount * 3 + 2] = var1 * this.field_7574 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_7573 * this.field_7574 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_7573 * this.field_7574);
            for (let var6 = 0; var6 < this.field_7573; ++var6) {
                for (let var7 = 0; var7 < this.field_7574; ++var7) {
                    const var8 = this.method_5930(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_5931(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_7574 + var7] = !var10;
                    var4[var6 * this.field_7574 + var7] = field_8234;
                }
            }
            this.method_5933(var4, var5, 0, this.field_7573, 0, this.field_7574);
        }
        if (this.field_7184 !== undefined) {
            this.uploadState();
        }
        this.field_7576 = true;
    }

    // 789 obf: e.ekr._sys
    method_5933(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_7573) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_7574) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_7574 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_5934(arg0, arg2, arg4);
                this.method_5934(arg0, arg3, arg4);
                this.method_5934(arg0, arg2, arg5);
                this.method_5934(arg0, arg3, arg5);
                this.field_7583[this.faceCount * 3 + 0] = arg0[arg2 * this.field_7574 + arg4];
                this.field_7583[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7574 + arg4];
                this.field_7583[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7574 + arg5];
                this.faceCount++;
                this.field_7583[this.faceCount * 3 + 0] = arg0[arg3 * this.field_7574 + arg4];
                this.field_7583[this.faceCount * 3 + 1] = arg0[arg3 * this.field_7574 + arg5];
                this.field_7583[this.faceCount * 3 + 2] = arg0[arg2 * this.field_7574 + arg5];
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

    // 789 obf: e.ekr._syt
    method_5934(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_7574 + arg2] === field_8234) {
            arg0[arg1 * this.field_7574 + arg2] = this.field_7582 / field_8235;
            this.addVertex(arg1, arg2);
        }
    }

    // 789 obf: e.ekr._ccf
    addVertex(arg0: number, arg1: number): void {
        const var1 = this.method_5935(arg0, arg1);
        let var2 = this.method_5936(var1, field_8228);
        this.arrayBufferDataShort[this.field_7582 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] = var1[1];
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] =
            var2[1] - (this.method_5926 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7582 += 2;
        const var3 = this.method_5931(arg0, arg1);
        var2 = this.method_5935(arg0, arg1 + 1);
        this.method_5936(var2);
        this.arrayBufferDataShort[this.field_7582 / 2] = var2[1];
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] =
            var2[1] - (this.method_5926 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7582 += 2;
        var2 = this.method_5935(arg0 + 1, arg1);
        this.method_5936(var2);
        this.arrayBufferDataShort[this.field_7582 / 2] = var2[1];
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] =
            var2[1] - (this.method_5926 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7582 += 2;
        var2 = this.method_5935(arg0, arg1 - 1);
        this.method_5936(var2);
        this.arrayBufferDataShort[this.field_7582 / 2] = var2[1];
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] =
            var2[1] - (this.method_5926 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7582 += 2;
        var2 = this.method_5935(arg0 - 1, arg1);
        this.method_5936(var2);
        this.arrayBufferDataShort[this.field_7582 / 2] = var2[1];
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] =
            var2[1] - (this.method_5926 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_7582 += 2;
        this.arrayBufferDataShort[this.field_7582 / 2] = var3;
        this.field_7582 += 2;
        this.field_7582 += 2;
    }

    // 789 obf: e.ekr._syv
    method_5935(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_8227[0] = arg0 * this.waterPatch.gridSize - var1;
        field_8227[2] = arg1 * this.waterPatch.gridSize - var2;
        field_8227[1] = 0;
        return field_8227;
    }

    // 789 obf: e.ekr._syw
    method_5936(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.multiplyVec3(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 789 obf: e.ekr._ccj
    uploadState(): void {
        this.field_7405 = this.arrayBufferData!.byteLength;
        this.field_7425 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_7184.gl.createBuffer();
        this.field_7184.gl.bindBuffer(this.field_7184.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_7184.gl.bufferData(this.field_7184.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_7184.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_7184.gl.createBuffer();
        this.field_7184.gl.bindBuffer(this.field_7184.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_7184.gl.bufferData(this.field_7184.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_7184.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_7404 = true;
    }

    // 789 obf: e.ekr._cdp
    gatherDrawCommands(
        arg0: {
            // 789 obf: e._cdr
            drawEyeDepth: unknown;

            // 789 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5512: () => unknown };
                field_7572: unknown;
                field_7488: unknown;
                field_7190: unknown;
                field_7394: unknown;
                field_7395: unknown;
                field_7396: unknown;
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
            // 789 obf: e._cdr
            drawEyeDepth: unknown;

            // 789 obf: e.append
            append: (arg0: {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5512: () => unknown };
                field_7572: unknown;
                field_7488: unknown;
                field_7190: unknown;
                field_7394: unknown;
                field_7395: unknown;
                field_7396: unknown;
            }) => void;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_7576 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.WATER, method_6236);
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5512: () => unknown }).method_5512();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7572: unknown }).field_7572 = var4;
        (var1 as { field_7488: unknown }).field_7488 = arg1;
        (var1 as { field_7190: unknown }).field_7190 = arg2;
        (var1 as { field_7394: unknown }).field_7394 = arg3;
        (var1 as { field_7395: unknown }).field_7395 = arg4;
        (var1 as { field_7396: unknown }).field_7396 = arg5;
        arg0.append(
            var1 as {
                drawEyeDepth: unknown;
                patchData: WaterPatchRenderer;
                pointLightEffect: { method_5512: () => unknown };
                field_7572: unknown;
                field_7488: unknown;
                field_7190: unknown;
                field_7394: unknown;
                field_7395: unknown;
                field_7396: unknown;
            }
        );
    }

    // 789 obf: e.ekr._cdt
    method_5675(
        arg0: number,
        arg1: {
            // 789 obf: e._pes
            method_5663: (arg0: {
                getEffectList: () => { isEnabled: (arg0: unknown) => unknown };
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg2: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): undefined {
        const var1 = this.field_7184.gl;
        if (!this.field_7576) {
            this.method_5932();
        }
        if (!this.field_7576) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const var4 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.SUNLIGHT_SHADOWS);
        const var5 = (var2 as typeof var2 & { method_5370: (arg0: number) => unknown }).method_5370(EffectId.field_6989);
        const var6 = (var2 as typeof var2 & { method_5540: () => unknown }).method_5540();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_5574()) {
            return;
        }
        this.field_7184.setBlendState(true);
        field_8233.reset();
        field_8233.enable(EffectType.field_6987);
        field_8233.enable(EffectType.SPECULAR_LIGHTING);
        field_8233.enable(EffectType.TEXTURE_ATLAS);
        if (this.field_7577) {
            field_8233.enable(EffectType.field_7008);
        }
        if (this.textureAtlasesInfo!.hasSecondaryTextureInfos()) {
            field_8233.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
            field_8233.enable(EffectType.LIGHT_SCATTERING);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.field_7200)) {
            field_8233.enable(EffectType.DISTANCE_FOG);
        }
        if ((var2 as typeof var2 & { isEffectEnabled: (arg0: number) => unknown }).isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
            field_8233.enable(EffectType.SHADOW_MAP);
            const var7 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            ShadowQuality.method_5465(field_8233, (var7 as { method_5499: () => unknown }).method_5499());
        }
        if (ReflectionManager.method_5540() && var6) {
            field_8233.enable(EffectType.GLOBAL_ENVIRONMENTMAPPING);
            field_8233.enable(EffectType.REFLECTION);
        }
        field_8233.enable(EffectType.ENVIRONMENT_CUBE);
        const var8 = ShaderManager.getShader(ShaderType.WATER.id, field_8233);
        const var9 = var8.getEffectList();
        const var10 = this.field_7184.getOESVaoExt();
        let var11 = this.field_7406[String(var9)];
        ShaderManager.bindShader(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_7406[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7112.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7113.id));
                var1.enableVertexAttribArray(var8.getAttributeLocation(ShaderElement.field_7114.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.SHORT, false, field_8235, 0);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7112.id), 4, var1.SHORT, false, field_8235, 8);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7113.id), 4, var1.SHORT, false, field_8235, 16);
            var1.vertexAttribPointer(var8.getAttributeLocation(ShaderElement.field_7114.id), 1, var1.SHORT, false, field_8235, 24);
        }
        (arg1.method_5663 as ((arg0: typeof var8) => void) & typeof arg1.method_5663)(var8);
        var8.setUniform(ShaderElement.uModelMatrix, arg2);
        quat4.method_5322(this.waterPatch.rotation, this.field_7585);
        var8.setUniform(ShaderElement.field_7018, this.field_7585);
        var8.setUniform(ShaderElement.field_7095, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_6986) || var9.isEnabled(EffectType.field_6987)) {
            (var2 as typeof var2 & { method_5486: (arg0: unknown) => void }).method_5486(var8);
            if (var9.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var8.setUniform(ShaderElement.uSpecularIntensity, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.setUniform(ShaderElement.field_7072, arg4);
        } else {
            var8.setUniform(ShaderElement.field_7072, field_8226);
        }
        if (var9.isEnabled(EffectType.SHADOW_MAP)) {
            const var12 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.SUNLIGHT_SHADOWS);
            var8.setUniform(ShaderElement.uSunlightViewMatrix, (var12 as { geSuntLightViewMatrix: () => unknown }).geSuntLightViewMatrix());
            (var12 as { method_5507: (arg0: unknown) => void }).method_5507(var8);
        }
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            const var13 = ReflectionManager.method_5560();
            const var14 = ReflectionManager.method_5561();
            field_8232[0] = var13 / this.field_7184.clipRectWidth / var13;
            field_8232[1] = var14 / this.field_7184.clipRectHeight / var14;
            var8.setUniform(ShaderElement.field_7054, field_8232);
            (ReflectionManager.method_5576 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5576)(var8);
            (ReflectionManager.method_5577 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_5577)(var8);
        }
        if (var9.isEnabled(EffectType.LIGHT_SCATTERING)) {
            (var2 as typeof var2 & { method_5543: (arg0: number, arg1: unknown) => void }).method_5543(EffectId.LIGHT_SCATTERING, var8);
        }
        if (var9.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            (var2 as typeof var2 & { method_5543: (arg0: number, arg1: unknown) => void }).method_5543(EffectId.field_7201, var8);
        }
        if (var9.isEnabled(EffectType.DISTANCE_FOG)) {
            (var2 as typeof var2 & { method_5543: (arg0: number, arg1: unknown) => void }).method_5543(EffectId.field_7200, var8);
        }
        var8.setUniform(ShaderElement.uTime, arg0);
        var8.setUniform(ShaderElement.field_7073, this.field_7575);
        var8.setUniform(ShaderElement.field_7074, this.waterPatch.waveAmplitude);
        var8.setUniform(ShaderElement.field_7085, this.waterPatch.wavelength / (Math.PI * 2));
        var8.setUniform(ShaderElement.field_7075, this.waterPatch.baseRgba / 256);
        var8.setUniform(ShaderElement.field_7076, this.waterPatch.gridSize);
        var8.setUniform(ShaderElement.field_7080, this.waterPatch.edgeFadeDistance);
        var8.setUniform(ShaderElement.field_7081, this.waterPatch.opacityDepth);
        var8.setUniform(ShaderElement.field_7086, this.waterPatch.waveDepth);
        var8.setUniform(ShaderElement.field_7082, this.waterPatch.foamDepth);
        var8.setUniform(ShaderElement.field_7083, this.foamRgba);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || var9.isEnabled(EffectType.REFLECTION)) {
            var8.setUniform(ShaderElement.field_7087, this.waterPatch.normalStrength);
        } else {
            var8.setUniform(ShaderElement.field_7088, this.waterPatch.normalStrength);
        }
        var8.setUniform(ShaderElement.field_7093, this.waterPatch.heightOffset);
        var8.setUniform(ShaderElement.uSpecularShininess, this.waterPatch.specularShininess);
        var8.setUniform(ShaderElement.uSunColour, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_5563() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.setUniform(ShaderElement.field_7094, var15 * ReflectionManager.method_5565());
        }
        var8.setUniform(ShaderElement.field_7084, this.waterPatch.reflectionStrength);
        var8.setUniform(ShaderElement.field_7089, this.waterPatch.fresnelBias);
        var8.setUniform(ShaderElement.field_7090, this.method_5937(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.setUniform(ShaderElement.field_7055, this.waterColour);
        var8.setUniform(ShaderElement.field_7056, this.waterPatch.colourEndDistance);
        var8.setUniform(ShaderElement.field_7057, this.waterPatch.colourStartDistance);
        if (this.field_7578 !== undefined) {
            var8.setUniform(ShaderElement.field_7077, this.field_7578);
        }
        if (this.field_7579 !== undefined) {
            var8.setUniform(ShaderElement.field_7078, this.field_7579);
        }
        if (this.field_7580 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_7580[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.setUniform(ShaderElement.field_7079, this.field_7580);
        }
        if (this.field_7581 !== undefined) {
            var8.setUniform(ShaderElement.field_7091, this.field_7581);
        }
        var8.setUniform(ShaderElement.field_7017, this.waterPatch.flowRotation);
        this.field_7184.disableDepthMask();
        var1.drawElements(this.field_7184.polygonMode as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_7184.enableDepthMask();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_7184.incrementActiveBatchesCount();
        this.field_7184.incrementTrianglesCount(this.faceCount);
        this.field_7184.method_5377();
    }

    // 789 obf: e.ekr._szd
    method_5937(arg0: number): number;
    method_5937(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 789 obf: e.ekr._rv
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

    // 789 obf: e.ekr._kb
    destroy(): void {
        if (this.field_7184 !== undefined) {
            const var1 = this.field_7184.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7406) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_7406[var2]);
                }
                this.field_7406 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.destroy();
        }
        if (this.field_7404) {
            this.field_7184.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_7184.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 789 obf: e.ekr._cak
    getVboMemoryUsage(): number {
        if (this.field_7404) {
            let var1 = 0;
            var1 += this.field_7405;
            var1 += this.field_7425;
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
        Object.defineProperty(this.prototype, 'field_6946', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 789 obf: e.ekr.n
class WaterPatchRendererNInstanceImpl {
    // 789 obf: e.ekr.n._ccl
    shaderTypeID: number;
    // 789 obf: e.ekr.n._bzu
    patchData: { method_5675: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 789 obf: e.ekr.n._cco
    pointLightEffect: { method_5514: (arg0: undefined) => void } | undefined;
    // 789 obf: e.ekr.n._syy
    field_7572: undefined;
    // 789 obf: e.ekr.n._sqo
    field_7488: undefined;
    // 789 obf: e.ekr.n._ccr
    field_7190: undefined;
    // 789 obf: e.ekr.n._cct
    field_7394: undefined;
    // 789 obf: e.ekr.n._ccu
    field_7395: undefined;
    // 789 obf: e.ekr.n._ccw
    field_7396: undefined;
    // 789 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 789 obf: e.dfu._ewx
    field_7181: unknown;
    // 789 obf: e.dfu._fem
    field_7302!: boolean;
    // 789 obf: e.dfu._fen
    field_7303!: number;
    // 789 obf: e.dfu._fep
    field_7304!: boolean;

    // 789 obf: e.ekr.n.<init>
    constructor() {
        (BrowserRuntime.method_5311 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.WATER.id;
        this.patchData = undefined;
        this.pointLightEffect = undefined;
        this.field_7572 = undefined;
        this.field_7488 = undefined;
        this.field_7190 = undefined;
        this.field_7394 = undefined;
        this.field_7395 = undefined;
        this.field_7396 = undefined;
    }

    // 789 obf: e.ekr.n._cdf
    execute(): void {
        this.pointLightEffect!.method_5514(this.field_7572);
        this.patchData!.method_5675(this.field_7488, this.field_7190, this.field_7394, this.field_7395, this.field_7396);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6946', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: e.ekr.h
const method_6236 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

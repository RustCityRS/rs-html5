import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { class_114 } from '../../../unidentified/class_114';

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

// 783 obf: bootstrap.bii.m
type WaterPatchRendererMInstance = WaterPatchRendererMInstanceImpl;

// Candidate method: _bpu = addVertex
// Candidate method: _bpy = uploadState
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.bii.k
const field_5690 = new Float32Array(4);
// 783 obf: bootstrap.bii.i
const field_5691 = vec3.create();
// 783 obf: bootstrap.bii.c
const field_5692 = vec3.create();
// 783 obf: bootstrap.bii.b
const field_5693 = mat3_.create();
// 783 obf: bootstrap.bii.a
const field_5694 = mat4.create();
// 783 obf: bootstrap.bii.d
const field_5695 = quat4.create();
// 783 obf: bootstrap.bii.e
const field_5696 = new Float32Array(2);
// 783 obf: bootstrap.bii.n
const field_5697 = new EffectList();
// 783 obf: bootstrap.bii.h
const field_5698 = Math.pow(2, 16) - 1;
// 783 obf: bootstrap.bii.j
let field_5699 = 0;
field_5699 += 8;
field_5699 += 8;
field_5699 += 8;
field_5699 += 2;
field_5699 += 2;
// 783 obf: bootstrap.bii
export class WaterPatchRenderer {
    // 783 obf: bootstrap.bii._bh
    field_159!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_925: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        field_1581: number;
        field_1582: number;
        method_1004: () => void;
        field_1178: unknown;
        method_1005: () => void;
        method_1096: () => void;
        method_1097: (arg0: number) => void;
        method_713: () => void;
    };
    // 783 obf: bootstrap.bii._wfw
    hasVisibleSurface: boolean | number;
    // 783 obf: bootstrap.bii._kur
    waterPatch!: {
        diffuseMaterialId: number;
        florMaterial2: number;
        blendDuration: number;
        foamMaterialId: number;
        blendMaskMaterialId: number;
        blendMaskSpeed: unknown;
        secondaryDiffuseMaterialId: number;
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
    // 783 obf: bootstrap.bii._kut
    method_2714: unknown;
    // 783 obf: bootstrap.bii._bne
    field_1402: null;
    // 783 obf: bootstrap.bii._hlm
    locationWidth: unknown;
    // 783 obf: bootstrap.bii._hln
    locationLength: unknown;
    // 783 obf: bootstrap.bii._vnd
    field_2621!: number;
    // 783 obf: bootstrap.bii._vnf
    field_2622!: number;
    // 783 obf: bootstrap.bii._fbd
    foamRgba: Float32Array;
    // 783 obf: bootstrap.bii._fbl
    waterColour: Float32Array;
    // 783 obf: bootstrap.bii._wgh
    field_3108!: number[];
    // 783 obf: bootstrap.bii._fbt
    diffuseMaterialId!: class_114;
    // 783 obf: bootstrap.bii._fbw
    secondaryDiffuseMaterialId!: class_114;
    // 783 obf: bootstrap.bii._fby
    blendDuration!: number;
    // 783 obf: bootstrap.bii._fca
    foamMaterialId!: class_114;
    // 783 obf: bootstrap.bii._fce
    blendMaskMaterialId!: class_114;
    // 783 obf: bootstrap.bii._fch
    blendMaskSpeed: unknown;
    // 783 obf: bootstrap.bii._wfy
    field_3109: boolean;
    // 783 obf: bootstrap.bii._bnm
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 783 obf: bootstrap.bii._wfz
    field_3110: boolean;
    // 783 obf: bootstrap.bii._wgi
    field_3111!: Float32Array;
    // 783 obf: bootstrap.bii._wgj
    field_3112!: Float32Array;
    // 783 obf: bootstrap.bii._wgk
    field_3113!: Float32Array;
    // 783 obf: bootstrap.bii._wgl
    field_3114!: Float32Array;
    // 783 obf: bootstrap.bii._bnk
    faceCount: number;
    // 783 obf: bootstrap.bii._bnn
    arrayBufferData: ArrayBuffer | null;
    // 783 obf: bootstrap.bii._bno
    field_1221!: number;
    // 783 obf: bootstrap.bii._bnq
    arrayBufferId!: WebGLBuffer | null;
    // 783 obf: bootstrap.bii._fum
    indexBufferData: ArrayBuffer | null;
    // 783 obf: bootstrap.bii._fuo
    field_1222!: number;
    // 783 obf: bootstrap.bii._fvp
    indexBufferId!: WebGLBuffer | null;
    // 783 obf: bootstrap.bii._bni
    field_1403: boolean;
    // 783 obf: bootstrap.bii._wgb
    field_3115: number;
    // 783 obf: bootstrap.bii._boc
    arrayBufferDataShort!: Int16Array;
    // 783 obf: bootstrap.bii._wgw
    field_3116!: Uint16Array;
    // 783 obf: bootstrap.bii._wgd
    field_3117: number;
    // 783 obf: bootstrap.bii._bns
    field_1259!: Record<string, unknown>;
    // 783 obf: bootstrap.bii._wge
    field_3118: Float32Array;
    // 783 obf: bootstrap.bgw._esd
    method_50!: typeof RenderResource.prototype.method_50;
    // 783 obf: bootstrap.bgw._fqh
    method_53!: typeof RenderResource.prototype.method_53;
    // 783 obf: bootstrap.bgw._juq
    method_65!: typeof RenderResource.prototype.method_65;
    // 783 obf: bootstrap.bgw._jus
    method_66!: typeof RenderResource.prototype.method_66;
    // 783 obf: bootstrap.bgw._juu
    method_67!: typeof RenderResource.prototype.method_67;
    // 783 obf: bootstrap.bgw._ege
    method_52!: typeof RenderResource.prototype.method_52;
    // 783 obf: bootstrap.bgw._jum
    field_81: number | undefined;
    // 783 obf: bootstrap.bgw._juo
    field_82!: number;
    // 783 obf: bootstrap.bgw._fpn
    field_83!: number;
    // 783 obf: bootstrap.bgw._jup
    field_84!: boolean;

    // 783 obf: bootstrap.bii.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._kur
        waterPatch?: unknown;
        // 783 obf: bootstrap._kut
        method_2714?: unknown;
        // 783 obf: bootstrap._bh
        field_159?: unknown;
        // 783 obf: bootstrap._bnm
        textureAtlasesInfo?: unknown;
        // 783 obf: bootstrap._jnw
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

        this.field_1402 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_3109 = false;
        this.textureAtlasesInfo = null;
        this.field_3110 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_1403 = false;
        this.field_3115 = 0;

        this.field_3117 = 0;
        this.field_1259 = {};
        this.method_1(arg0);
        this.field_3118 = mat3_.create();
        (BrowserRuntime.method_16 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_60
        );
    }

    // 783 obf: bootstrap.bii._bg
    method_1(arg0: {
        // 783 obf: bootstrap._kur
        waterPatch?: unknown;
        // 783 obf: bootstrap._kut
        method_2714?: unknown;
        // 783 obf: bootstrap._bh
        field_159?: unknown;
        // 783 obf: bootstrap._bnm
        textureAtlasesInfo?: unknown;
        // 783 obf: bootstrap._jnw
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_2714 !== undefined) {
            this.field_159 = arg0.field_159 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_925: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1581: number;
                field_1582: number;
                method_1004: () => void;
                field_1178: unknown;
                method_1005: () => void;
                method_1096: () => void;
                method_1097: (arg0: number) => void;
                method_713: () => void;
            };
            this.waterPatch = arg0.waterPatch as {
                diffuseMaterialId: number;
                florMaterial2: number;
                blendDuration: number;
                foamMaterialId: number;
                blendMaskMaterialId: number;
                blendMaskSpeed: unknown;
                secondaryDiffuseMaterialId: number;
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
            this.diffuseMaterialId = MaterialManager.method_901(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_901(this.waterPatch.florMaterial2);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_901(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_901(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_2714 = arg0.method_2714;
            this.method_2715();
            this.method_2719();
        } else if (arg0.field_159 !== undefined && arg0.serializedModel !== undefined) {
            this.field_159 = arg0.field_159 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_925: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1581: number;
                field_1582: number;
                method_1004: () => void;
                field_1178: unknown;
                method_1005: () => void;
                method_1096: () => void;
                method_1097: (arg0: number) => void;
                method_713: () => void;
            };
            this.hasVisibleSurface = arg0.serializedModel.hasVisibleSurface as boolean;
            this.waterPatch = arg0.serializedModel.waterPatch as {
                diffuseMaterialId: number;
                florMaterial2: number;
                blendDuration: number;
                foamMaterialId: number;
                blendMaskMaterialId: number;
                blendMaskSpeed: unknown;
                secondaryDiffuseMaterialId: number;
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
            this.diffuseMaterialId = MaterialManager.method_901(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_901(this.waterPatch.secondaryDiffuseMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_901(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_901(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_3109 = true;
            this.method_2715();
            this.method_184();
        } else {
            throw new Error('1823 ');
        }
    }

    // 783 obf: bootstrap.bii._wgf
    method_2715(): void {
        this.field_3108 = [
            this.waterPatch.flowX * TextureAtlasSettings.field_1028,
            this.waterPatch.flowZ * TextureAtlasSettings.field_1028
        ];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.method_1063() as TextureAtlas;
            if (this.diffuseMaterialId.method_879() && TextureManager.method_173()) {
                var1 = this.textureAtlasesInfo!.method_1064() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId.method_822() !== -1) {
                    this.field_3110 = true;
                }
                this.field_3111 = new Float32Array([
                    this.diffuseMaterialId.getSize() * TextureAtlasSettings.field_1028,
                    var1.method_813(this.diffuseMaterialId.method_822()),
                    var1.method_813(this.diffuseMaterialId.method_824()),
                    this.waterPatch.materialScale / TextureAtlasSettings.field_1028
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined) {
            let var2 = this.textureAtlasesInfo!.method_1063() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId.method_879() && TextureManager.method_173()) {
                var2 = this.textureAtlasesInfo!.method_1064() as TextureAtlas;
            }
            if (var2 !== undefined) {
                if (this.secondaryDiffuseMaterialId.method_822() !== -1) {
                    this.field_3110 = true;
                }
                this.field_3112 = new Float32Array([
                    this.secondaryDiffuseMaterialId.getSize() * TextureAtlasSettings.field_1028,
                    var2.method_813(this.secondaryDiffuseMaterialId.method_822()),
                    var2.method_813(this.secondaryDiffuseMaterialId.method_824()),
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.field_1028
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.method_1063() as TextureAtlas;
            if (this.foamMaterialId.method_879() && TextureManager.method_173()) {
                var3 = this.textureAtlasesInfo!.method_1064() as TextureAtlas;
            }
            if (var3 !== undefined) {
                this.field_3113 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.field_1028,
                    var3.method_813(this.foamMaterialId.method_822()),
                    var3.method_813(this.foamMaterialId.method_824()),
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.field_1028
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var4 = this.textureAtlasesInfo!.method_1063() as TextureAtlas;
            if (this.blendMaskMaterialId.method_879() && TextureManager.method_173()) {
                var4 = this.textureAtlasesInfo!.method_1064() as TextureAtlas;
            }
            if (var4 !== undefined) {
                this.field_3114 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.field_1028,
                    var4.method_813(this.blendMaskMaterialId.method_822()),
                    var4.method_813(this.blendMaskMaterialId.method_824()),
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.field_1028
                ]);
            }
        }
    }

    // 783 obf: bootstrap.bii._wgn
    method_2713(): unknown {
        return this.waterPatch;
    }

    // 783 obf: bootstrap.bii._wgo
    method_2716(): boolean {
        return this.field_3109;
    }

    // 783 obf: bootstrap.bii._wgq
    method_2717(arg0: number, arg1: number): number {
        const var1 = this.method_2723(arg0, arg1);
        this.method_2724(var1);
        const var2 = (this.method_2714 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 783 obf: bootstrap.bii._wgs
    method_2718(arg0: number, arg1: number): number {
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

    // 783 obf: bootstrap.bii._wgu
    method_2719(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.method_1059([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_2621 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_2622 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_2621 * this.field_2622 * field_5699);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_2621 * this.field_2622 * 2 * 3 * 2);
        this.field_3116 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_2621; ++var1) {
                for (let var2 = 0; var2 < this.field_2622; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_2717(var1, var2) >= 0);
                    }
                    this.method_2722(var1, var2);
                    if (var1 < this.field_2621 - 1 && var2 < this.field_2622 - 1) {
                        this.field_3116[this.faceCount * 3 + 0] = var1 * this.field_2622 + var2;
                        this.field_3116[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2622 + var2;
                        this.field_3116[this.faceCount * 3 + 2] = var1 * this.field_2622 + var2 + 1;
                        this.faceCount++;
                        this.field_3116[this.faceCount * 3 + 0] = (var1 + 1) * this.field_2622 + var2;
                        this.field_3116[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2622 + var2 + 1;
                        this.field_3116[this.faceCount * 3 + 2] = var1 * this.field_2622 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_2621 * this.field_2622 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_2621 * this.field_2622);
            for (let var6 = 0; var6 < this.field_2621; ++var6) {
                for (let var7 = 0; var7 < this.field_2622; ++var7) {
                    const var8 = this.method_2717(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_2718(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_2622 + var7] = !var10;
                    var4[var6 * this.field_2622 + var7] = field_5698;
                }
            }
            this.method_2720(var4, var5, 0, this.field_2621, 0, this.field_2622);
        }
        if (this.field_159 !== undefined) {
            this.method_184();
        }
        this.field_3109 = true;
    }

    // 783 obf: bootstrap.bii._wgy
    method_2720(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_2621) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_2622) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_2622 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_2721(arg0, arg2, arg4);
                this.method_2721(arg0, arg3, arg4);
                this.method_2721(arg0, arg2, arg5);
                this.method_2721(arg0, arg3, arg5);
                this.field_3116[this.faceCount * 3 + 0] = arg0[arg2 * this.field_2622 + arg4];
                this.field_3116[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2622 + arg4];
                this.field_3116[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2622 + arg5];
                this.faceCount++;
                this.field_3116[this.faceCount * 3 + 0] = arg0[arg3 * this.field_2622 + arg4];
                this.field_3116[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2622 + arg5];
                this.field_3116[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2622 + arg5];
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

    // 783 obf: bootstrap.bii._wha
    method_2721(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_2622 + arg2] === field_5698) {
            arg0[arg1 * this.field_2622 + arg2] = this.field_3115 / field_5699;
            this.method_2722(arg1, arg2);
        }
    }

    // 783 obf: bootstrap.bii._bpu
    method_2722(arg0: number, arg1: number): void {
        const var1 = this.method_2723(arg0, arg1);
        let var2 = this.method_2724(var1, field_5692);
        this.arrayBufferDataShort[this.field_3115 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] = var1[1];
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] =
            var2[1] - (this.method_2714 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3115 += 2;
        const var3 = this.method_2718(arg0, arg1);
        var2 = this.method_2723(arg0, arg1 + 1);
        this.method_2724(var2);
        this.arrayBufferDataShort[this.field_3115 / 2] = var2[1];
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] =
            var2[1] - (this.method_2714 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3115 += 2;
        var2 = this.method_2723(arg0 + 1, arg1);
        this.method_2724(var2);
        this.arrayBufferDataShort[this.field_3115 / 2] = var2[1];
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] =
            var2[1] - (this.method_2714 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3115 += 2;
        var2 = this.method_2723(arg0, arg1 - 1);
        this.method_2724(var2);
        this.arrayBufferDataShort[this.field_3115 / 2] = var2[1];
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] =
            var2[1] - (this.method_2714 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3115 += 2;
        var2 = this.method_2723(arg0 - 1, arg1);
        this.method_2724(var2);
        this.arrayBufferDataShort[this.field_3115 / 2] = var2[1];
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] =
            var2[1] - (this.method_2714 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3115 += 2;
        this.arrayBufferDataShort[this.field_3115 / 2] = var3;
        this.field_3115 += 2;
        this.field_3115 += 2;
    }

    // 783 obf: bootstrap.bii._whc
    method_2723(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_5691[0] = arg0 * this.waterPatch.gridSize - var1;
        field_5691[2] = arg1 * this.waterPatch.gridSize - var2;
        field_5691[1] = 0;
        return field_5691;
    }

    // 783 obf: bootstrap.bii._whd
    method_2724(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.method_594(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 783 obf: bootstrap.bii._bpy
    method_184(): void {
        this.field_1221 = this.arrayBufferData!.byteLength;
        this.field_1222 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_159.gl.createBuffer();
        this.field_159.gl.bindBuffer(this.field_159.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_159.gl.bufferData(this.field_159.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_159.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_159.gl.createBuffer();
        this.field_159.gl.bindBuffer(this.field_159.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_159.gl.bufferData(this.field_159.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_159.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_1403 = true;
    }

    // 783 obf: bootstrap.bii._il
    method_1009(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    method_1009(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3109 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_884, method_4597);
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_642(EffectId.field_368);
        const var4 = var3.method_1034();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_1244: unknown }).field_1244 = var3;
        (var1 as { field_3107: unknown }).field_3107 = var4;
        (var1 as { field_1251: unknown }).field_1251 = arg1;
        (var1 as { field_842: unknown }).field_842 = arg2;
        (var1 as { field_1248: unknown }).field_1248 = arg3;
        (var1 as { field_1249: unknown }).field_1249 = arg4;
        (var1 as { field_1250: unknown }).field_1250 = arg5;
        arg0.append(var1);
    }

    // 783 obf: bootstrap.bii._bre
    method_1120(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_159.gl;
        if (!this.field_3109) {
            this.method_2719();
        }
        if (!this.field_3109) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_1051(EffectId.field_370);
        const var4 = var2!.method_707(EffectId.field_370);
        const var5 = var2!.method_707(EffectId.field_369);
        const var6 = var2!.method_939();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_943()) {
            return;
        }
        this.field_159.setBlendState(true);
        field_5697.method_388();
        field_5697.enable(EffectType.field_396);
        field_5697.enable(EffectType.field_397);
        field_5697.enable(EffectType.field_400);
        if (this.field_3110) {
            field_5697.enable(EffectType.field_426);
        }
        if (this.textureAtlasesInfo!.method_1069()) {
            field_5697.enable(EffectType.field_401);
        }
        if (var2!.method_1051(EffectId.field_382)) {
            field_5697.enable(EffectType.field_382);
        }
        if (var2!.method_1051(EffectId.field_371)) {
            field_5697.enable(EffectType.field_405);
        }
        if (var2!.method_1051(EffectId.field_370)) {
            field_5697.enable(EffectType.field_151);
            const var7 = var2!.method_642(EffectId.field_370);
            ShadowQuality.method_977(field_5697, var7.method_989());
        }
        if (ReflectionManager.method_939() && var6) {
            field_5697.enable(EffectType.field_416);
            field_5697.enable(EffectType.field_417);
        }
        field_5697.enable(EffectType.field_407);
        const var8 = ShaderManager.method_682(ShaderType.field_884.id, field_5697);
        const var9 = var8.method_646();
        const var10 = this.field_159.method_925();
        let var11 = this.field_1259[String(var9)];
        ShaderManager.method_695(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_1259[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.method_660(ShaderElement.field_348.id));
                var1.enableVertexAttribArray(var8.method_660(ShaderElement.field_360.id));
                var1.enableVertexAttribArray(var8.method_660(ShaderElement.field_361.id));
                var1.enableVertexAttribArray(var8.method_660(ShaderElement.field_362.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.method_660(ShaderElement.field_348.id), 4, var1.SHORT, false, field_5699, 0);
            var1.vertexAttribPointer(var8.method_660(ShaderElement.field_360.id), 4, var1.SHORT, false, field_5699, 8);
            var1.vertexAttribPointer(var8.method_660(ShaderElement.field_361.id), 4, var1.SHORT, false, field_5699, 16);
            var1.vertexAttribPointer(var8.method_660(ShaderElement.field_362.id), 1, var1.SHORT, false, field_5699, 24);
        }
        (arg1.method_1098 as ((arg0: typeof var8) => void) & typeof arg1.method_1098)(var8);
        var8.method_664(ShaderElement.field_231, arg2);
        quat4.method_610(this.waterPatch.rotation, this.field_3118);
        var8.method_664(ShaderElement.field_235, this.field_3118);
        var8.method_664(ShaderElement.field_341, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.field_400)) {
            (
                TextureAtlasManager.method_1062 as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.method_1062
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_395) || var9.isEnabled(EffectType.field_396)) {
            var2!.method_1006(var8);
            if (var9.isEnabled(EffectType.field_397)) {
                var8.method_664(ShaderElement.field_240, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.method_664(ShaderElement.field_316, arg4);
        } else {
            var8.method_664(ShaderElement.field_316, field_5690);
        }
        if (var9.isEnabled(EffectType.field_151)) {
            const var12 = var2!.method_642(EffectId.field_370);
            var8.method_664(ShaderElement.field_252, var12.method_995());
            var12.method_998(var8);
        }
        if (var9.isEnabled(EffectType.field_416)) {
            const var13 = ReflectionManager.method_926();
            const var14 = ReflectionManager.method_927();
            field_5696[0] = var13 / this.field_159.field_1581 / var13;
            field_5696[1] = var14 / this.field_159.field_1582 / var14;
            var8.method_664(ShaderElement.field_294, field_5696);
            (ReflectionManager.method_945 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_945)(var8);
            (ReflectionManager.method_946 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_946)(var8);
        }
        if (var9.isEnabled(EffectType.field_382)) {
            var2!.method_1052(EffectId.field_382, var8);
        }
        if (var9.isEnabled(EffectType.field_407)) {
            var2!.method_1052(EffectId.field_150, var8);
        }
        if (var9.isEnabled(EffectType.field_405)) {
            var2!.method_1052(EffectId.field_371, var8);
        }
        var8.method_664(ShaderElement.field_312, arg0);
        var8.method_664(ShaderElement.field_317, this.field_3108);
        var8.method_664(ShaderElement.field_318, this.waterPatch.waveAmplitude);
        var8.method_664(ShaderElement.field_329, this.waterPatch.wavelength / (Math.PI * 2));
        var8.method_664(ShaderElement.field_319, this.waterPatch.baseRgba / 256);
        var8.method_664(ShaderElement.field_320, this.waterPatch.gridSize);
        var8.method_664(ShaderElement.field_324, this.waterPatch.edgeFadeDistance);
        var8.method_664(ShaderElement.field_325, this.waterPatch.opacityDepth);
        var8.method_664(ShaderElement.field_330, this.waterPatch.waveDepth);
        var8.method_664(ShaderElement.field_326, this.waterPatch.foamDepth);
        var8.method_664(ShaderElement.field_327, this.foamRgba);
        if (var9.isEnabled(EffectType.field_416) || var9.isEnabled(EffectType.field_417)) {
            var8.method_664(ShaderElement.field_331, this.waterPatch.normalStrength);
        } else {
            var8.method_664(ShaderElement.field_332, this.waterPatch.normalStrength);
        }
        var8.method_664(ShaderElement.field_339, this.waterPatch.heightOffset);
        var8.method_664(ShaderElement.field_337, this.waterPatch.specularShininess);
        var8.method_664(ShaderElement.field_338, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.field_416)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_929() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.method_664(ShaderElement.field_340, var15 * ReflectionManager.method_931());
        }
        var8.method_664(ShaderElement.field_328, this.waterPatch.reflectionStrength);
        var8.method_664(ShaderElement.field_333, this.waterPatch.fresnelBias);
        var8.method_664(ShaderElement.field_334, this.method_2725(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.method_664(ShaderElement.field_296, this.waterColour);
        var8.method_664(ShaderElement.field_297, this.waterPatch.colourEndDistance);
        var8.method_664(ShaderElement.field_298, this.waterPatch.colourStartDistance);
        if (this.field_3111 !== undefined) {
            var8.method_664(ShaderElement.field_321, this.field_3111);
        }
        if (this.field_3112 !== undefined) {
            var8.method_664(ShaderElement.field_322, this.field_3112);
        }
        if (this.field_3113 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_3113[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.method_664(ShaderElement.field_323, this.field_3113);
        }
        if (this.field_3114 !== undefined) {
            var8.method_664(ShaderElement.field_335, this.field_3114);
        }
        var8.method_664(ShaderElement.field_234, this.waterPatch.flowRotation);
        this.field_159.method_1004();
        var1.drawElements(this.field_159.field_1178 as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_159.method_1005();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_159.method_1096();
        this.field_159.method_1097(this.faceCount);
        this.field_159.method_713();
    }

    // 783 obf: bootstrap.bii._whi
    method_2725(arg0: number): number {
        if (this.blendDuration === 0 || this.secondaryDiffuseMaterialId === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 783 obf: bootstrap.bii._bcp
    serialize(): {
        hasVisibleSurface: number | boolean;
        waterPatch: {
            diffuseMaterialId: number;
            florMaterial2: number;
            blendDuration: number;
            foamMaterialId: number;
            blendMaskMaterialId: number;
            blendMaskSpeed: unknown;
            secondaryDiffuseMaterialId: number;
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

    // 783 obf: bootstrap.bii._it
    method_68(): void {
        if (this.field_159 !== undefined) {
            const var1 = this.field_159.method_925();
            if (var1 !== undefined) {
                for (const var2 in this.field_1259) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_1259[var2]);
                }
                this.field_1259 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.method_68();
        }
        if (this.field_1403) {
            this.field_159.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_159.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 783 obf: bootstrap.bii._bnu
    method_51(): number {
        if (this.field_1403) {
            let var1 = 0;
            var1 += this.field_1221;
            var1 += this.field_1222;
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
// 783 obf: bootstrap.bii.m
class WaterPatchRendererMInstanceImpl {
    // 783 obf: bootstrap.bii.m._bpz
    shaderTypeID: number;
    // 783 obf: bootstrap.bii.m._bzf
    patchData: { method_1120: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 783 obf: bootstrap.bii.m._bqb
    field_1244: { method_1036: (arg0: undefined) => void } | undefined;
    // 783 obf: bootstrap.bii.m._whe
    field_3107: undefined;
    // 783 obf: bootstrap.bii.m._uyg
    field_1251: undefined;
    // 783 obf: bootstrap.bii.m._bqd
    field_842: undefined;
    // 783 obf: bootstrap.bii.m._bqf
    field_1248: undefined;
    // 783 obf: bootstrap.bii.m._bqh
    field_1249: undefined;
    // 783 obf: bootstrap.bii.m._bqj
    field_1250: undefined;
    // 783 obf: bootstrap.bzt._duc
    field_912: unknown;
    // 783 obf: bootstrap.bzt._brb
    drawEyeDepth!: number;
    // 783 obf: bootstrap.bzt._fwb
    field_1197!: boolean;
    // 783 obf: bootstrap.bzt._oex
    field_1198!: number;
    // 783 obf: bootstrap.bzt._fwc
    field_1199!: boolean;

    // 783 obf: bootstrap.bii.m.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: WaterPatchRendererMInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_884.id;
        this.patchData = undefined;
        this.field_1244 = undefined;
        this.field_3107 = undefined;
        this.field_1251 = undefined;
        this.field_842 = undefined;
        this.field_1248 = undefined;
        this.field_1249 = undefined;
        this.field_1250 = undefined;
    }

    // 783 obf: bootstrap.bii.m._bbq
    execute(): void {
        this.field_1244!.method_1036(this.field_3107);
        this.patchData!.method_1120(this.field_1251, this.field_842, this.field_1248, this.field_1249, this.field_1250);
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

// 783 obf: bootstrap.bii.f
const method_4597 = () => {
    return new WaterPatchRendererMInstanceImpl();
};

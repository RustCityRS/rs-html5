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

// 855 obf: bootstrap.cb.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// Candidate method: _bqd = addVertex
// Candidate method: _bqg = uploadState
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.cb.m
const field_5830 = new Float32Array(4);
// 855 obf: bootstrap.cb.k
const field_5831 = vec3.create();
// 855 obf: bootstrap.cb.c
const field_5832 = vec3.create();
// 855 obf: bootstrap.cb.b
const field_5833 = mat3_.create();
// 855 obf: bootstrap.cb.a
const field_5834 = mat4.create();
// 855 obf: bootstrap.cb.d
const field_5835 = quat4.create();
// 855 obf: bootstrap.cb.e
const field_5836 = new Float32Array(2);
// 855 obf: bootstrap.cb.o
const field_5837 = new EffectList();
// 855 obf: bootstrap.cb.j
const field_5838 = Math.pow(2, 16) - 1;
// 855 obf: bootstrap.cb.i
let field_5839 = 0;
field_5839 += 8;
field_5839 += 8;
field_5839 += 8;
field_5839 += 2;
field_5839 += 2;
// 855 obf: bootstrap.cb
export class WaterPatchRenderer {
    // 855 obf: bootstrap.cb._bi
    field_129!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_788: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        field_1104: number;
        field_1105: number;
        method_555: () => void;
        field_887: unknown;
        method_556: () => void;
        method_789: () => void;
        method_790: (arg0: number) => void;
        method_431: () => void;
    };
    // 855 obf: bootstrap.cb._yal
    hasVisibleSurface: boolean | number;
    // 855 obf: bootstrap.cb._liq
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
    // 855 obf: bootstrap.cb._lis
    method_2519: unknown;
    // 855 obf: bootstrap.cb._bnk
    field_1042: null;
    // 855 obf: bootstrap.cb._hwk
    locationWidth: unknown;
    // 855 obf: bootstrap.cb._hwm
    locationLength: unknown;
    // 855 obf: bootstrap.cb._xfw
    field_2275!: number;
    // 855 obf: bootstrap.cb._xfy
    field_2276!: number;
    // 855 obf: bootstrap.cb._fde
    foamRgba: Float32Array;
    // 855 obf: bootstrap.cb._fdm
    waterColour: Float32Array;
    // 855 obf: bootstrap.cb._yax
    field_2797!: number[];
    // 855 obf: bootstrap.cb._fdu
    diffuseMaterialId!: Material;
    // 855 obf: bootstrap.cb._fdw
    normalMaterialId!: Material;
    // 855 obf: bootstrap.cb._fdz
    secondaryDiffuseMaterialId!: Material;
    // 855 obf: bootstrap.cb._feb
    secondaryNormalMaterialId!: Material;
    // 855 obf: bootstrap.cb._fed
    blendDuration!: number;
    // 855 obf: bootstrap.cb._fef
    foamMaterialId!: Material;
    // 855 obf: bootstrap.cb._fei
    blendMaskMaterialId!: Material;
    // 855 obf: bootstrap.cb._fel
    blendMaskSpeed: unknown;
    // 855 obf: bootstrap.cb._yan
    field_2798: boolean;
    // 855 obf: bootstrap.cb._bns
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 855 obf: bootstrap.cb._yao
    field_2799: boolean;
    // 855 obf: bootstrap.cb._yaz
    field_2800!: Float32Array;
    // 855 obf: bootstrap.cb._ybb
    field_2801!: Float32Array;
    // 855 obf: bootstrap.cb._ybc
    field_2802!: Float32Array;
    // 855 obf: bootstrap.cb._ybd
    field_2803!: Float32Array;
    // 855 obf: bootstrap.cb._bnq
    faceCount: number;
    // 855 obf: bootstrap.cb._bnu
    arrayBufferData: ArrayBuffer | null;
    // 855 obf: bootstrap.cb._bnv
    field_885!: number;
    // 855 obf: bootstrap.cb._bnx
    arrayBufferId!: WebGLBuffer | null;
    // 855 obf: bootstrap.cb._fyx
    indexBufferData: ArrayBuffer | null;
    // 855 obf: bootstrap.cb._fyz
    field_886!: number;
    // 855 obf: bootstrap.cb._fzz
    indexBufferId!: WebGLBuffer | null;
    // 855 obf: bootstrap.cb._bno
    field_1043: boolean;
    // 855 obf: bootstrap.cb._yaq
    field_2804: number;
    // 855 obf: bootstrap.cb._bof
    arrayBufferDataShort!: Int16Array;
    // 855 obf: bootstrap.cb._ybm
    field_2805!: Uint16Array;
    // 855 obf: bootstrap.cb._yas
    field_2806: number;
    // 855 obf: bootstrap.cb._bnz
    field_898!: Record<string, unknown>;
    // 855 obf: bootstrap.cb._yau
    field_2807: Float32Array;
    // 855 obf: bootstrap.bhq._etz
    method_86!: typeof RenderResource.prototype.method_86;
    // 855 obf: bootstrap.bhq._fuk
    method_89!: typeof RenderResource.prototype.method_89;
    // 855 obf: bootstrap.bhq._kfo
    method_90!: typeof RenderResource.prototype.method_90;
    // 855 obf: bootstrap.bhq._kfp
    method_91!: typeof RenderResource.prototype.method_91;
    // 855 obf: bootstrap.bhq._kfr
    method_92!: typeof RenderResource.prototype.method_92;
    // 855 obf: bootstrap.bhq._eib
    method_88!: typeof RenderResource.prototype.method_88;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126!: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127!: number;
    // 855 obf: bootstrap.bhq._kfn
    field_128!: boolean;

    // 855 obf: bootstrap.cb.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._liq
        waterPatch?: unknown;
        // 855 obf: bootstrap._lis
        method_2519?: unknown;
        // 855 obf: bootstrap._bi
        field_129?: unknown;
        // 855 obf: bootstrap._bns
        textureAtlasesInfo?: unknown;
        // 855 obf: bootstrap._jys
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

        this.field_1042 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_2798 = false;
        this.textureAtlasesInfo = null;
        this.field_2799 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_1043 = false;
        this.field_2804 = 0;

        this.field_2806 = 0;
        this.field_898 = {};
        this.method_1(arg0);
        this.field_2807 = mat3_.create();
        (BrowserRuntime.method_16 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_113
        );
    }

    // 855 obf: bootstrap.cb._bg
    method_1(arg0: {
        // 855 obf: bootstrap._liq
        waterPatch?: unknown;
        // 855 obf: bootstrap._lis
        method_2519?: unknown;
        // 855 obf: bootstrap._bi
        field_129?: unknown;
        // 855 obf: bootstrap._bns
        textureAtlasesInfo?: unknown;
        // 855 obf: bootstrap._jys
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_2519 !== undefined) {
            this.field_129 = arg0.field_129 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_788: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1104: number;
                field_1105: number;
                method_555: () => void;
                field_887: unknown;
                method_556: () => void;
                method_789: () => void;
                method_790: (arg0: number) => void;
                method_431: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_177(this.waterPatch.diffuseMaterialId);
            this.normalMaterialId = MaterialManager.method_177(this.waterPatch.normalMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_177(this.waterPatch.secondaryDiffuseMaterialId);
            this.secondaryNormalMaterialId = MaterialManager.method_177(this.waterPatch.secondaryNormalMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_177(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_177(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_2519 = arg0.method_2519;
            this.method_2520();
            this.method_2525();
        } else if (arg0.field_129 !== undefined && arg0.serializedModel !== undefined) {
            this.field_129 = arg0.field_129 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_788: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1104: number;
                field_1105: number;
                method_555: () => void;
                field_887: unknown;
                method_556: () => void;
                method_789: () => void;
                method_790: (arg0: number) => void;
                method_431: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_177(this.waterPatch.diffuseMaterialId);
            this.normalMaterialId = MaterialManager.method_177(this.waterPatch.normalMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_177(this.waterPatch.secondaryDiffuseMaterialId);
            this.secondaryNormalMaterialId = MaterialManager.method_177(this.waterPatch.secondaryNormalMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_177(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_177(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_2798 = true;
            this.method_2520();
            this.method_105();
        } else {
            throw new Error('1752 ');
        }
    }

    // 855 obf: bootstrap.cb._yav
    method_2520(): void {
        this.field_2797 = [this.waterPatch.flowX * TextureAtlasSettings.field_85, this.waterPatch.flowZ * TextureAtlasSettings.field_85];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined || this.normalMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.method_768() as TextureAtlas;
            if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_66() && TextureManager.method_94()) {
                var1 = this.textureAtlasesInfo!.method_769() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId !== undefined && this.diffuseMaterialId.method_26()) {
                    this.field_2799 = true;
                }
                const var2 = this.diffuseMaterialId !== undefined ? this.diffuseMaterialId.getSize() : this.normalMaterialId.getSize();
                this.field_2800 = new Float32Array([
                    var2 * TextureAtlasSettings.field_85,
                    this.diffuseMaterialId !== undefined ? var1.method_192(this.diffuseMaterialId.getID()) : -1,
                    this.normalMaterialId !== undefined ? var1.method_192(this.normalMaterialId.getID()) : -1,
                    this.waterPatch.materialScale / TextureAtlasSettings.field_85
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined || this.secondaryNormalMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.method_768() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_66() && TextureManager.method_94()) {
                var3 = this.textureAtlasesInfo!.method_769() as TextureAtlas;
            }
            if (var3 !== undefined) {
                if (this.secondaryDiffuseMaterialId !== undefined && this.secondaryDiffuseMaterialId.method_26()) {
                    this.field_2799 = true;
                }
                const var4 =
                    this.diffuseMaterialId !== undefined
                        ? this.secondaryDiffuseMaterialId.getSize()
                        : this.secondaryNormalMaterialId.getSize();
                this.field_2801 = new Float32Array([
                    var4 * TextureAtlasSettings.field_85,
                    this.secondaryDiffuseMaterialId !== undefined ? var3.method_192(this.secondaryDiffuseMaterialId.getID()) : -1,
                    this.secondaryNormalMaterialId !== undefined ? var3.method_192(this.secondaryNormalMaterialId.getID()) : -1,
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.field_85
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var5 = this.textureAtlasesInfo!.method_768() as TextureAtlas;
            if (this.foamMaterialId.method_66() && TextureManager.method_94()) {
                var5 = this.textureAtlasesInfo!.method_769() as TextureAtlas;
            }
            if (var5 !== undefined) {
                this.field_2802 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.field_85,
                    var5.method_192(this.foamMaterialId.getID()),
                    -1,
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.field_85
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var6 = this.textureAtlasesInfo!.method_768() as TextureAtlas;
            if (this.blendMaskMaterialId.method_66() && TextureManager.method_94()) {
                var6 = this.textureAtlasesInfo!.method_769() as TextureAtlas;
            }
            if (var6 !== undefined) {
                this.field_2803 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.field_85,
                    var6.method_192(this.blendMaskMaterialId.getID()),
                    -1,
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.field_85
                ]);
            }
        }
    }

    // 855 obf: bootstrap.cb._ybe
    method_2521(): unknown {
        return this.waterPatch;
    }

    // 855 obf: bootstrap.cb._ybg
    method_2522(): boolean {
        return this.field_2798;
    }

    // 855 obf: bootstrap.cb._ybh
    method_2523(arg0: number, arg1: number): number {
        const var1 = this.method_2529(arg0, arg1);
        this.method_2530(var1);
        const var2 = (this.method_2519 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 855 obf: bootstrap.cb._ybj
    method_2524(arg0: number, arg1: number): number {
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

    // 855 obf: bootstrap.cb._ybk
    method_2525(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.method_764([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.normalMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.secondaryNormalMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_2275 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_2276 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_2275 * this.field_2276 * field_5839);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_2275 * this.field_2276 * 2 * 3 * 2);
        this.field_2805 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_2275; ++var1) {
                for (let var2 = 0; var2 < this.field_2276; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_2523(var1, var2) >= 0);
                    }
                    this.method_2528(var1, var2);
                    if (var1 < this.field_2275 - 1 && var2 < this.field_2276 - 1) {
                        this.field_2805[this.faceCount * 3 + 0] = var1 * this.field_2276 + var2;
                        this.field_2805[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2276 + var2;
                        this.field_2805[this.faceCount * 3 + 2] = var1 * this.field_2276 + var2 + 1;
                        this.faceCount++;
                        this.field_2805[this.faceCount * 3 + 0] = (var1 + 1) * this.field_2276 + var2;
                        this.field_2805[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2276 + var2 + 1;
                        this.field_2805[this.faceCount * 3 + 2] = var1 * this.field_2276 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_2275 * this.field_2276 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_2275 * this.field_2276);
            for (let var6 = 0; var6 < this.field_2275; ++var6) {
                for (let var7 = 0; var7 < this.field_2276; ++var7) {
                    const var8 = this.method_2523(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_2524(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_2276 + var7] = !var10;
                    var4[var6 * this.field_2276 + var7] = field_5838;
                }
            }
            this.method_2526(var4, var5, 0, this.field_2275, 0, this.field_2276);
        }
        if (this.field_129 !== undefined) {
            this.method_105();
        }
        this.field_2798 = true;
    }

    // 855 obf: bootstrap.cb._ybn
    method_2526(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_2275) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_2276) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_2276 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_2527(arg0, arg2, arg4);
                this.method_2527(arg0, arg3, arg4);
                this.method_2527(arg0, arg2, arg5);
                this.method_2527(arg0, arg3, arg5);
                this.field_2805[this.faceCount * 3 + 0] = arg0[arg2 * this.field_2276 + arg4];
                this.field_2805[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2276 + arg4];
                this.field_2805[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2276 + arg5];
                this.faceCount++;
                this.field_2805[this.faceCount * 3 + 0] = arg0[arg3 * this.field_2276 + arg4];
                this.field_2805[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2276 + arg5];
                this.field_2805[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2276 + arg5];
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

    // 855 obf: bootstrap.cb._ybo
    method_2527(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_2276 + arg2] === field_5838) {
            arg0[arg1 * this.field_2276 + arg2] = this.field_2804 / field_5839;
            this.method_2528(arg1, arg2);
        }
    }

    // 855 obf: bootstrap.cb._bqd
    method_2528(arg0: number, arg1: number): void {
        const var1 = this.method_2529(arg0, arg1);
        let var2 = this.method_2530(var1, field_5832);
        this.arrayBufferDataShort[this.field_2804 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] = var1[1];
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] =
            var2[1] - (this.method_2519 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_2804 += 2;
        const var3 = this.method_2524(arg0, arg1);
        var2 = this.method_2529(arg0, arg1 + 1);
        this.method_2530(var2);
        this.arrayBufferDataShort[this.field_2804 / 2] = var2[1];
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] =
            var2[1] - (this.method_2519 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_2804 += 2;
        var2 = this.method_2529(arg0 + 1, arg1);
        this.method_2530(var2);
        this.arrayBufferDataShort[this.field_2804 / 2] = var2[1];
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] =
            var2[1] - (this.method_2519 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_2804 += 2;
        var2 = this.method_2529(arg0, arg1 - 1);
        this.method_2530(var2);
        this.arrayBufferDataShort[this.field_2804 / 2] = var2[1];
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] =
            var2[1] - (this.method_2519 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_2804 += 2;
        var2 = this.method_2529(arg0 - 1, arg1);
        this.method_2530(var2);
        this.arrayBufferDataShort[this.field_2804 / 2] = var2[1];
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] =
            var2[1] - (this.method_2519 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_2804 += 2;
        this.arrayBufferDataShort[this.field_2804 / 2] = var3;
        this.field_2804 += 2;
        this.field_2804 += 2;
    }

    // 855 obf: bootstrap.cb._ybr
    method_2529(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_5831[0] = arg0 * this.waterPatch.gridSize - var1;
        field_5831[2] = arg1 * this.waterPatch.gridSize - var2;
        field_5831[1] = 0;
        return field_5831;
    }

    // 855 obf: bootstrap.cb._ybt
    method_2530(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.method_322(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 855 obf: bootstrap.cb._bqg
    method_105(): void {
        this.field_885 = this.arrayBufferData!.byteLength;
        this.field_886 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_129.gl.createBuffer();
        this.field_129.gl.bindBuffer(this.field_129.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_129.gl.bufferData(this.field_129.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_129.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_129.gl.createBuffer();
        this.field_129.gl.bindBuffer(this.field_129.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_129.gl.bufferData(this.field_129.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_129.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_1043 = true;
    }

    // 855 obf: bootstrap.cb._it
    method_561(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    method_561(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_2798 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_701, method_4754);
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_557(EffectId.field_741);
        const var4 = var3.method_598();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_889: unknown }).field_889 = var3;
        (var1 as { field_2796: unknown }).field_2796 = var4;
        (var1 as { field_1027: unknown }).field_1027 = arg1;
        (var1 as { field_738: unknown }).field_738 = arg2;
        (var1 as { field_891: unknown }).field_891 = arg3;
        (var1 as { field_1026: unknown }).field_1026 = arg4;
        (var1 as { field_892: unknown }).field_892 = arg5;
        arg0.append(var1);
    }

    // 855 obf: bootstrap.cb._bro
    method_485(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_129.gl;
        if (!this.field_2798) {
            this.method_2525();
        }
        if (!this.field_2798) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_618(EffectId.field_742);
        const var4 = var2!.method_379(EffectId.field_742);
        const var5 = var2!.method_379(EffectId.field_628);
        const var6 = var2!.method_613();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_910()) {
            return;
        }
        this.field_129.setBlendState(true);
        field_5837.method_380();
        field_5837.enable(EffectType.field_622);
        field_5837.enable(EffectType.field_623);
        field_5837.enable(EffectType.field_626);
        if (this.field_2799) {
            field_5837.enable(EffectType.field_656);
        }
        if (this.textureAtlasesInfo!.method_774()) {
            field_5837.enable(EffectType.field_627);
        }
        if (var2!.method_618(EffectId.field_650)) {
            field_5837.enable(EffectType.field_650);
        }
        if (var2!.method_618(EffectId.field_743)) {
            field_5837.enable(EffectType.field_632);
        }
        if (var2!.method_618(EffectId.field_742)) {
            field_5837.enable(EffectType.field_103);
            const var7 = var2!.method_557(EffectId.field_742);
            ShadowQuality.method_511(field_5837, var7.method_525());
        }
        if (ReflectionManager.method_613() && var6) {
            field_5837.enable(EffectType.field_644);
            field_5837.enable(EffectType.field_645);
        }
        field_5837.enable(EffectType.field_635);
        const var8 = ShaderManager.method_391(ShaderType.field_701.id, field_5837);
        const var9 = var8.method_395();
        const var10 = this.field_129.method_788();
        let var11 = this.field_898[String(var9)];
        ShaderManager.method_425(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_898[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.method_409(ShaderElement.field_290.id));
                var1.enableVertexAttribArray(var8.method_409(ShaderElement.field_302.id));
                var1.enableVertexAttribArray(var8.method_409(ShaderElement.field_303.id));
                var1.enableVertexAttribArray(var8.method_409(ShaderElement.field_304.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.method_409(ShaderElement.field_290.id), 4, var1.SHORT, false, field_5839, 0);
            var1.vertexAttribPointer(var8.method_409(ShaderElement.field_302.id), 4, var1.SHORT, false, field_5839, 8);
            var1.vertexAttribPointer(var8.method_409(ShaderElement.field_303.id), 4, var1.SHORT, false, field_5839, 16);
            var1.vertexAttribPointer(var8.method_409(ShaderElement.field_304.id), 1, var1.SHORT, false, field_5839, 24);
        }
        (arg1.method_810 as ((arg0: typeof var8) => void) & typeof arg1.method_810)(var8);
        var8.method_413(ShaderElement.field_173, arg2);
        quat4.method_338(this.waterPatch.rotation, this.field_2807);
        var8.method_413(ShaderElement.field_177, this.field_2807);
        var8.method_413(ShaderElement.field_283, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.field_626)) {
            (
                TextureAtlasManager.method_767 as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.method_767
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_621) || var9.isEnabled(EffectType.field_622)) {
            var2!.method_558(var8);
            if (var9.isEnabled(EffectType.field_623)) {
                var8.method_413(ShaderElement.field_182, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.method_413(ShaderElement.field_258, arg4);
        } else {
            var8.method_413(ShaderElement.field_258, field_5830);
        }
        if (var9.isEnabled(EffectType.field_103)) {
            const var12 = var2!.method_557(EffectId.field_742);
            var8.method_413(ShaderElement.field_194, var12.method_531());
            var12.method_534(var8);
        }
        if (var9.isEnabled(EffectType.field_644)) {
            const var13 = ReflectionManager.method_896();
            const var14 = ReflectionManager.method_897();
            field_5836[0] = var13 / this.field_129.field_1104 / var13;
            field_5836[1] = var14 / this.field_129.field_1105 / var14;
            var8.method_413(ShaderElement.field_236, field_5836);
            (ReflectionManager.method_912 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_912)(var8);
            (ReflectionManager.method_913 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_913)(var8);
        }
        if (var9.isEnabled(EffectType.field_650)) {
            var2!.method_619(EffectId.field_650, var8);
        }
        if (var9.isEnabled(EffectType.field_635)) {
            var2!.method_619(EffectId.field_102, var8);
        }
        if (var9.isEnabled(EffectType.field_632)) {
            var2!.method_619(EffectId.field_743, var8);
        }
        var8.method_413(ShaderElement.field_254, arg0);
        var8.method_413(ShaderElement.field_259, this.field_2797);
        var8.method_413(ShaderElement.field_260, this.waterPatch.waveAmplitude);
        var8.method_413(ShaderElement.field_271, this.waterPatch.wavelength / (Math.PI * 2));
        var8.method_413(ShaderElement.field_261, this.waterPatch.baseRgba / 256);
        var8.method_413(ShaderElement.field_262, this.waterPatch.gridSize);
        var8.method_413(ShaderElement.field_266, this.waterPatch.edgeFadeDistance);
        var8.method_413(ShaderElement.field_267, this.waterPatch.opacityDepth);
        var8.method_413(ShaderElement.field_272, this.waterPatch.waveDepth);
        var8.method_413(ShaderElement.field_268, this.waterPatch.foamDepth);
        var8.method_413(ShaderElement.field_269, this.foamRgba);
        if (var9.isEnabled(EffectType.field_644) || var9.isEnabled(EffectType.field_645)) {
            var8.method_413(ShaderElement.field_273, this.waterPatch.normalStrength);
        } else {
            var8.method_413(ShaderElement.field_274, this.waterPatch.normalStrength);
        }
        var8.method_413(ShaderElement.field_281, this.waterPatch.heightOffset);
        var8.method_413(ShaderElement.field_279, this.waterPatch.specularShininess);
        var8.method_413(ShaderElement.field_280, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.field_644)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_899() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.method_413(ShaderElement.field_282, var15 * ReflectionManager.method_901());
        }
        var8.method_413(ShaderElement.field_270, this.waterPatch.reflectionStrength);
        var8.method_413(ShaderElement.field_275, this.waterPatch.fresnelBias);
        var8.method_413(ShaderElement.field_276, this.method_2531(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.method_413(ShaderElement.field_238, this.waterColour);
        var8.method_413(ShaderElement.field_239, this.waterPatch.colourEndDistance);
        var8.method_413(ShaderElement.field_240, this.waterPatch.colourStartDistance);
        if (this.field_2800 !== undefined) {
            var8.method_413(ShaderElement.field_263, this.field_2800);
        }
        if (this.field_2801 !== undefined) {
            var8.method_413(ShaderElement.field_264, this.field_2801);
        }
        if (this.field_2802 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_2802[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.method_413(ShaderElement.field_265, this.field_2802);
        }
        if (this.field_2803 !== undefined) {
            var8.method_413(ShaderElement.field_277, this.field_2803);
        }
        var8.method_413(ShaderElement.field_176, this.waterPatch.flowRotation);
        this.field_129.method_555();
        var1.drawElements(this.field_129.field_887 as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_129.method_556();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_129.method_789();
        this.field_129.method_790(this.faceCount);
        this.field_129.method_431();
    }

    // 855 obf: bootstrap.cb._ybz
    method_2531(arg0: number): number;
    method_2531(this: WaterPatchRenderer, arg0: number): number {
        if (this.blendDuration === 0 || (this as WaterPatchRenderer & { flowMaterial2: unknown }).flowMaterial2 === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 855 obf: bootstrap.cb._bcq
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

    // 855 obf: bootstrap.cb._jd
    method_93(): void {
        if (this.field_129 !== undefined) {
            const var1 = this.field_129.method_788();
            if (var1 !== undefined) {
                for (const var2 in this.field_898) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_898[var2]);
                }
                this.field_898 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.method_93();
        }
        if (this.field_1043) {
            this.field_129.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_129.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 855 obf: bootstrap.cb._boa
    method_87(): number {
        if (this.field_1043) {
            let var1 = 0;
            var1 += this.field_885;
            var1 += this.field_886;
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
// 855 obf: bootstrap.cb.n
class WaterPatchRendererNInstanceImpl {
    // 855 obf: bootstrap.cb.n._bqi
    shaderTypeID: number;
    // 855 obf: bootstrap.cb.n._bze
    patchData: { method_485: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 855 obf: bootstrap.cb.n._bql
    field_889: { method_600: (arg0: undefined) => void } | undefined;
    // 855 obf: bootstrap.cb.n._ybu
    field_2796: undefined;
    // 855 obf: bootstrap.cb.n._wnl
    field_1027: undefined;
    // 855 obf: bootstrap.cb.n._bqo
    field_738: undefined;
    // 855 obf: bootstrap.cb.n._bqq
    field_891: undefined;
    // 855 obf: bootstrap.cb.n._bqs
    field_1026: undefined;
    // 855 obf: bootstrap.cb.n._bqu
    field_892: undefined;
    // 855 obf: bootstrap.ij._dub
    field_749: unknown;
    // 855 obf: bootstrap.ij._brl
    drawEyeDepth!: number;
    // 855 obf: bootstrap.ij._gaj
    field_811!: boolean;
    // 855 obf: bootstrap.ij._paw
    field_812!: number;
    // 855 obf: bootstrap.ij._gak
    field_813!: boolean;

    // 855 obf: bootstrap.cb.n.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_701.id;
        this.patchData = undefined;
        this.field_889 = undefined;
        this.field_2796 = undefined;
        this.field_1027 = undefined;
        this.field_738 = undefined;
        this.field_891 = undefined;
        this.field_1026 = undefined;
        this.field_892 = undefined;
    }

    // 855 obf: bootstrap.cb.n._bbz
    execute(): void {
        this.field_889!.method_600(this.field_2796);
        this.patchData!.method_485(this.field_1027, this.field_738, this.field_891, this.field_1026, this.field_892);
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

// 855 obf: bootstrap.cb.g
const method_4754 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

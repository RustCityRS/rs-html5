import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { class_145 } from '../../../unidentified/class_145';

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

// 789 obf: bootstrap.bef.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// Candidate method: _bqa = addVertex
// Candidate method: _bqg = uploadState
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.bef.k
const field_6080 = new Float32Array(4);
// 789 obf: bootstrap.bef.j
const field_6081 = vec3.create();
// 789 obf: bootstrap.bef.c
const field_6082 = vec3.create();
// 789 obf: bootstrap.bef.b
const field_6083 = mat3_.create();
// 789 obf: bootstrap.bef.a
const field_6084 = mat4.create();
// 789 obf: bootstrap.bef.e
const field_6085 = quat4.create();
// 789 obf: bootstrap.bef.f
const field_6086 = new Float32Array(2);
// 789 obf: bootstrap.bef.d
const field_6087 = new EffectList();
// 789 obf: bootstrap.bef.i
const field_6088 = Math.pow(2, 16) - 1;
// 789 obf: bootstrap.bef.m
let field_6089 = 0;
field_6089 += 8;
field_6089 += 8;
field_6089 += 8;
field_6089 += 2;
field_6089 += 2;
// 789 obf: bootstrap.bef
export class WaterPatchRenderer {
    // 789 obf: bootstrap.bef._bj
    field_259!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_787: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        field_1360: number;
        field_1361: number;
        method_641: () => void;
        field_854: unknown;
        method_642: () => void;
        method_865: () => void;
        method_866: (arg0: number) => void;
        method_511: () => void;
    };
    // 789 obf: bootstrap.bef._wth
    hasVisibleSurface: boolean | number;
    // 789 obf: bootstrap.bef._kyz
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
    // 789 obf: bootstrap.bef._kzb
    method_3262: unknown;
    // 789 obf: bootstrap.bef._bne
    field_1086: null;
    // 789 obf: bootstrap.bef._hoa
    locationWidth: unknown;
    // 789 obf: bootstrap.bef._hoc
    locationLength: unknown;
    // 789 obf: bootstrap.bef._wan
    field_3141!: number;
    // 789 obf: bootstrap.bef._wap
    field_3142!: number;
    // 789 obf: bootstrap.bef._fdf
    foamRgba: Float32Array;
    // 789 obf: bootstrap.bef._fdp
    waterColour: Float32Array;
    // 789 obf: bootstrap.bef._wts
    field_3598!: number[];
    // 789 obf: bootstrap.bef._fdw
    diffuseMaterialId!: class_145;
    // 789 obf: bootstrap.bef._fdy
    secondaryDiffuseMaterialId!: class_145;
    // 789 obf: bootstrap.bef._feb
    blendDuration!: number;
    // 789 obf: bootstrap.bef._fed
    foamMaterialId!: class_145;
    // 789 obf: bootstrap.bef._feg
    blendMaskMaterialId!: class_145;
    // 789 obf: bootstrap.bef._fei
    blendMaskSpeed: unknown;
    // 789 obf: bootstrap.bef._wti
    field_3599: boolean;
    // 789 obf: bootstrap.bef._bnm
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 789 obf: bootstrap.bef._wtk
    field_3600: boolean;
    // 789 obf: bootstrap.bef._wtt
    field_3601!: Float32Array;
    // 789 obf: bootstrap.bef._wtv
    field_3602!: Float32Array;
    // 789 obf: bootstrap.bef._wtx
    field_3603!: Float32Array;
    // 789 obf: bootstrap.bef._wty
    field_3604!: Float32Array;
    // 789 obf: bootstrap.bef._bnk
    faceCount: number;
    // 789 obf: bootstrap.bef._bno
    arrayBufferData: ArrayBuffer | null;
    // 789 obf: bootstrap.bef._bnq
    field_883!: number;
    // 789 obf: bootstrap.bef._bnr
    arrayBufferId!: WebGLBuffer | null;
    // 789 obf: bootstrap.bef._fxo
    indexBufferData: ArrayBuffer | null;
    // 789 obf: bootstrap.bef._fxq
    field_884!: number;
    // 789 obf: bootstrap.bef._fys
    indexBufferId!: WebGLBuffer | null;
    // 789 obf: bootstrap.bef._bnj
    field_1087: boolean;
    // 789 obf: bootstrap.bef._wtm
    field_3605: number;
    // 789 obf: bootstrap.bef._bob
    arrayBufferDataShort!: Int16Array;
    // 789 obf: bootstrap.bef._wug
    field_3606!: Uint16Array;
    // 789 obf: bootstrap.bef._wtn
    field_3607: number;
    // 789 obf: bootstrap.bef._bns
    field_895!: Record<string, unknown>;
    // 789 obf: bootstrap.bef._wto
    field_3608: Float32Array;
    // 789 obf: bootstrap.bim._eun
    method_162!: typeof RenderResource.prototype.method_162;
    // 789 obf: bootstrap.bim._fsu
    method_165!: typeof RenderResource.prototype.method_165;
    // 789 obf: bootstrap.bim._jxe
    method_166!: typeof RenderResource.prototype.method_166;
    // 789 obf: bootstrap.bim._jxf
    method_167!: typeof RenderResource.prototype.method_167;
    // 789 obf: bootstrap.bim._jxh
    method_168!: typeof RenderResource.prototype.method_168;
    // 789 obf: bootstrap.bim._eiq
    method_164!: typeof RenderResource.prototype.method_164;
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234!: number;
    // 789 obf: bootstrap.bim._frx
    field_235!: number;
    // 789 obf: bootstrap.bim._jxc
    field_236!: boolean;

    // 789 obf: bootstrap.bef.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._kyz
        waterPatch?: unknown;
        // 789 obf: bootstrap._kzb
        method_3262?: unknown;
        // 789 obf: bootstrap._bj
        field_259?: unknown;
        // 789 obf: bootstrap._bnm
        textureAtlasesInfo?: unknown;
        // 789 obf: bootstrap._jqj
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

        this.field_1086 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_3599 = false;
        this.textureAtlasesInfo = null;
        this.field_3600 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_1087 = false;
        this.field_3605 = 0;

        this.field_3607 = 0;
        this.field_895 = {};
        this.method_27(arg0);
        this.field_3608 = mat3_.create();
        (BrowserRuntime.method_36 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_221
        );
    }

    // 789 obf: bootstrap.bef._bi
    method_27(arg0: {
        // 789 obf: bootstrap._kyz
        waterPatch?: unknown;
        // 789 obf: bootstrap._kzb
        method_3262?: unknown;
        // 789 obf: bootstrap._bj
        field_259?: unknown;
        // 789 obf: bootstrap._bnm
        textureAtlasesInfo?: unknown;
        // 789 obf: bootstrap._jqj
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_3262 !== undefined) {
            this.field_259 = arg0.field_259 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_787: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1360: number;
                field_1361: number;
                method_641: () => void;
                field_854: unknown;
                method_642: () => void;
                method_865: () => void;
                method_866: (arg0: number) => void;
                method_511: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_141(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_141(this.waterPatch.florMaterial2);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_141(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_141(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_3262 = arg0.method_3262;
            this.method_3263();
            this.method_3267();
        } else if (arg0.field_259 !== undefined && arg0.serializedModel !== undefined) {
            this.field_259 = arg0.field_259 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_787: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1360: number;
                field_1361: number;
                method_641: () => void;
                field_854: unknown;
                method_642: () => void;
                method_865: () => void;
                method_866: (arg0: number) => void;
                method_511: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_141(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_141(this.waterPatch.secondaryDiffuseMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_141(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_141(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_3599 = true;
            this.method_3263();
            this.method_182();
        } else {
            throw new Error('1364 ');
        }
    }

    // 789 obf: bootstrap.bef._wtq
    method_3263(): void {
        this.field_3598 = [this.waterPatch.flowX * TextureAtlasSettings.field_214, this.waterPatch.flowZ * TextureAtlasSettings.field_214];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.method_553() as TextureAtlas;
            if (this.diffuseMaterialId.method_120() && TextureManager.method_171()) {
                var1 = this.textureAtlasesInfo!.method_554() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId.method_49() !== -1) {
                    this.field_3600 = true;
                }
                this.field_3601 = new Float32Array([
                    this.diffuseMaterialId.getSize() * TextureAtlasSettings.field_214,
                    var1.method_200(this.diffuseMaterialId.method_49()),
                    var1.method_200(this.diffuseMaterialId.method_52()),
                    this.waterPatch.materialScale / TextureAtlasSettings.field_214
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined) {
            let var2 = this.textureAtlasesInfo!.method_553() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId.method_120() && TextureManager.method_171()) {
                var2 = this.textureAtlasesInfo!.method_554() as TextureAtlas;
            }
            if (var2 !== undefined) {
                if (this.secondaryDiffuseMaterialId.method_49() !== -1) {
                    this.field_3600 = true;
                }
                this.field_3602 = new Float32Array([
                    this.secondaryDiffuseMaterialId.getSize() * TextureAtlasSettings.field_214,
                    var2.method_200(this.secondaryDiffuseMaterialId.method_49()),
                    var2.method_200(this.secondaryDiffuseMaterialId.method_52()),
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.field_214
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.method_553() as TextureAtlas;
            if (this.foamMaterialId.method_120() && TextureManager.method_171()) {
                var3 = this.textureAtlasesInfo!.method_554() as TextureAtlas;
            }
            if (var3 !== undefined) {
                this.field_3603 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.field_214,
                    var3.method_200(this.foamMaterialId.method_49()),
                    var3.method_200(this.foamMaterialId.method_52()),
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.field_214
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var4 = this.textureAtlasesInfo!.method_553() as TextureAtlas;
            if (this.blendMaskMaterialId.method_120() && TextureManager.method_171()) {
                var4 = this.textureAtlasesInfo!.method_554() as TextureAtlas;
            }
            if (var4 !== undefined) {
                this.field_3604 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.field_214,
                    var4.method_200(this.blendMaskMaterialId.method_49()),
                    var4.method_200(this.blendMaskMaterialId.method_52()),
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.field_214
                ]);
            }
        }
    }

    // 789 obf: bootstrap.bef._wtz
    method_3168(): unknown {
        return this.waterPatch;
    }

    // 789 obf: bootstrap.bef._wua
    method_3264(): boolean {
        return this.field_3599;
    }

    // 789 obf: bootstrap.bef._wuc
    method_3265(arg0: number, arg1: number): number {
        const var1 = this.method_3270(arg0, arg1);
        this.method_3271(var1);
        const var2 = (this.method_3262 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 789 obf: bootstrap.bef._wud
    method_3266(arg0: number, arg1: number): number {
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

    // 789 obf: bootstrap.bef._wue
    method_3267(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.method_549([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_3141 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_3142 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_3141 * this.field_3142 * field_6089);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_3141 * this.field_3142 * 2 * 3 * 2);
        this.field_3606 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_3141; ++var1) {
                for (let var2 = 0; var2 < this.field_3142; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_3265(var1, var2) >= 0);
                    }
                    this.method_2042(var1, var2);
                    if (var1 < this.field_3141 - 1 && var2 < this.field_3142 - 1) {
                        this.field_3606[this.faceCount * 3 + 0] = var1 * this.field_3142 + var2;
                        this.field_3606[this.faceCount * 3 + 1] = (var1 + 1) * this.field_3142 + var2;
                        this.field_3606[this.faceCount * 3 + 2] = var1 * this.field_3142 + var2 + 1;
                        this.faceCount++;
                        this.field_3606[this.faceCount * 3 + 0] = (var1 + 1) * this.field_3142 + var2;
                        this.field_3606[this.faceCount * 3 + 1] = (var1 + 1) * this.field_3142 + var2 + 1;
                        this.field_3606[this.faceCount * 3 + 2] = var1 * this.field_3142 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_3141 * this.field_3142 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_3141 * this.field_3142);
            for (let var6 = 0; var6 < this.field_3141; ++var6) {
                for (let var7 = 0; var7 < this.field_3142; ++var7) {
                    const var8 = this.method_3265(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_3266(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_3142 + var7] = !var10;
                    var4[var6 * this.field_3142 + var7] = field_6088;
                }
            }
            this.method_3268(var4, var5, 0, this.field_3141, 0, this.field_3142);
        }
        if (this.field_259 !== undefined) {
            this.method_182();
        }
        this.field_3599 = true;
    }

    // 789 obf: bootstrap.bef._wuh
    method_3268(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_3141) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_3142) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_3142 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_3269(arg0, arg2, arg4);
                this.method_3269(arg0, arg3, arg4);
                this.method_3269(arg0, arg2, arg5);
                this.method_3269(arg0, arg3, arg5);
                this.field_3606[this.faceCount * 3 + 0] = arg0[arg2 * this.field_3142 + arg4];
                this.field_3606[this.faceCount * 3 + 1] = arg0[arg3 * this.field_3142 + arg4];
                this.field_3606[this.faceCount * 3 + 2] = arg0[arg2 * this.field_3142 + arg5];
                this.faceCount++;
                this.field_3606[this.faceCount * 3 + 0] = arg0[arg3 * this.field_3142 + arg4];
                this.field_3606[this.faceCount * 3 + 1] = arg0[arg3 * this.field_3142 + arg5];
                this.field_3606[this.faceCount * 3 + 2] = arg0[arg2 * this.field_3142 + arg5];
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

    // 789 obf: bootstrap.bef._wui
    method_3269(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_3142 + arg2] === field_6088) {
            arg0[arg1 * this.field_3142 + arg2] = this.field_3605 / field_6089;
            this.method_2042(arg1, arg2);
        }
    }

    // 789 obf: bootstrap.bef._bqa
    method_2042(arg0: number, arg1: number): void {
        const var1 = this.method_3270(arg0, arg1);
        let var2 = this.method_3271(var1, field_6082);
        this.arrayBufferDataShort[this.field_3605 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] = var1[1];
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] =
            var2[1] - (this.method_3262 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3605 += 2;
        const var3 = this.method_3266(arg0, arg1);
        var2 = this.method_3270(arg0, arg1 + 1);
        this.method_3271(var2);
        this.arrayBufferDataShort[this.field_3605 / 2] = var2[1];
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] =
            var2[1] - (this.method_3262 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3605 += 2;
        var2 = this.method_3270(arg0 + 1, arg1);
        this.method_3271(var2);
        this.arrayBufferDataShort[this.field_3605 / 2] = var2[1];
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] =
            var2[1] - (this.method_3262 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3605 += 2;
        var2 = this.method_3270(arg0, arg1 - 1);
        this.method_3271(var2);
        this.arrayBufferDataShort[this.field_3605 / 2] = var2[1];
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] =
            var2[1] - (this.method_3262 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3605 += 2;
        var2 = this.method_3270(arg0 - 1, arg1);
        this.method_3271(var2);
        this.arrayBufferDataShort[this.field_3605 / 2] = var2[1];
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] =
            var2[1] - (this.method_3262 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3605 += 2;
        this.arrayBufferDataShort[this.field_3605 / 2] = var3;
        this.field_3605 += 2;
        this.field_3605 += 2;
    }

    // 789 obf: bootstrap.bef._wuk
    method_3270(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_6081[0] = arg0 * this.waterPatch.gridSize - var1;
        field_6081[2] = arg1 * this.waterPatch.gridSize - var2;
        field_6081[1] = 0;
        return field_6081;
    }

    // 789 obf: bootstrap.bef._wul
    method_3271(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.method_414(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 789 obf: bootstrap.bef._bqg
    method_182(): void {
        this.field_883 = this.arrayBufferData!.byteLength;
        this.field_884 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_259.gl.createBuffer();
        this.field_259.gl.bindBuffer(this.field_259.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_259.gl.bufferData(this.field_259.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_259.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_259.gl.createBuffer();
        this.field_259.gl.bindBuffer(this.field_259.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_259.gl.bufferData(this.field_259.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_259.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_1087 = true;
    }

    // 789 obf: bootstrap.bef._ir
    method_647(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    method_647(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3599 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_666, method_4767);
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_643(EffectId.field_540);
        const var4 = var3.method_629();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_886: unknown }).field_886 = var3;
        (var1 as { field_3597: unknown }).field_3597 = var4;
        (var1 as { field_1071: unknown }).field_1071 = arg1;
        (var1 as { field_699: unknown }).field_699 = arg2;
        (var1 as { field_888: unknown }).field_888 = arg3;
        (var1 as { field_1070: unknown }).field_1070 = arg4;
        (var1 as { field_889: unknown }).field_889 = arg5;
        arg0.append(var1);
    }

    // 789 obf: bootstrap.bef._brn
    method_870(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_259.gl;
        if (!this.field_3599) {
            this.method_3267();
        }
        if (!this.field_3599) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_711(EffectId.field_542);
        const var4 = var2!.method_459(EffectId.field_542);
        const var5 = var2!.method_459(EffectId.field_541);
        const var6 = var2!.method_708();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_802()) {
            return;
        }
        this.field_259.setBlendState(true);
        field_6087.method_444();
        field_6087.enable(EffectType.field_593);
        field_6087.enable(EffectType.field_594);
        field_6087.enable(EffectType.field_597);
        if (this.field_3600) {
            field_6087.enable(EffectType.field_623);
        }
        if (this.textureAtlasesInfo!.method_559()) {
            field_6087.enable(EffectType.field_598);
        }
        if (var2!.method_711(EffectId.field_553)) {
            field_6087.enable(EffectType.field_553);
        }
        if (var2!.method_711(EffectId.field_543)) {
            field_6087.enable(EffectType.field_602);
        }
        if (var2!.method_711(EffectId.field_542)) {
            field_6087.enable(EffectType.field_251);
            const var7 = var2!.method_643(EffectId.field_542);
            ShadowQuality.method_590(field_6087, var7.method_604());
        }
        if (ReflectionManager.method_708() && var6) {
            field_6087.enable(EffectType.field_613);
            field_6087.enable(EffectType.field_614);
        }
        field_6087.enable(EffectType.field_604);
        const var8 = ShaderManager.getShader(ShaderType.field_666.id, field_6087);
        const var9 = var8.method_476();
        const var10 = this.field_259.method_787();
        let var11 = this.field_895[String(var9)];
        ShaderManager.method_507(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_895[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.method_490(ShaderElement.field_459.id));
                var1.enableVertexAttribArray(var8.method_490(ShaderElement.field_471.id));
                var1.enableVertexAttribArray(var8.method_490(ShaderElement.field_472.id));
                var1.enableVertexAttribArray(var8.method_490(ShaderElement.field_473.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.method_490(ShaderElement.field_459.id), 4, var1.SHORT, false, field_6089, 0);
            var1.vertexAttribPointer(var8.method_490(ShaderElement.field_471.id), 4, var1.SHORT, false, field_6089, 8);
            var1.vertexAttribPointer(var8.method_490(ShaderElement.field_472.id), 4, var1.SHORT, false, field_6089, 16);
            var1.vertexAttribPointer(var8.method_490(ShaderElement.field_473.id), 1, var1.SHORT, false, field_6089, 24);
        }
        (arg1.method_887 as ((arg0: typeof var8) => void) & typeof arg1.method_887)(var8);
        var8.method_494(ShaderElement.field_342, arg2);
        quat4.method_417(this.waterPatch.rotation, this.field_3608);
        var8.method_494(ShaderElement.field_346, this.field_3608);
        var8.method_494(ShaderElement.field_452, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.field_597)) {
            (
                TextureAtlasManager.method_552 as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.method_552
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_592) || var9.isEnabled(EffectType.field_593)) {
            var2!.method_644(var8);
            if (var9.isEnabled(EffectType.field_594)) {
                var8.method_494(ShaderElement.field_351, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.method_494(ShaderElement.field_427, arg4);
        } else {
            var8.method_494(ShaderElement.field_427, field_6080);
        }
        if (var9.isEnabled(EffectType.field_251)) {
            const var12 = var2!.method_643(EffectId.field_542);
            var8.method_494(ShaderElement.field_363, var12.method_611());
            var12.method_614(var8);
        }
        if (var9.isEnabled(EffectType.field_613)) {
            const var13 = ReflectionManager.method_788();
            const var14 = ReflectionManager.method_789();
            field_6086[0] = var13 / this.field_259.field_1360 / var13;
            field_6086[1] = var14 / this.field_259.field_1361 / var14;
            var8.method_494(ShaderElement.field_405, field_6086);
            (ReflectionManager.method_804 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_804)(var8);
            (ReflectionManager.method_805 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_805)(var8);
        }
        if (var9.isEnabled(EffectType.field_553)) {
            var2!.method_712(EffectId.field_553, var8);
        }
        if (var9.isEnabled(EffectType.field_604)) {
            var2!.method_712(EffectId.field_250, var8);
        }
        if (var9.isEnabled(EffectType.field_602)) {
            var2!.method_712(EffectId.field_543, var8);
        }
        var8.method_494(ShaderElement.field_423, arg0);
        var8.method_494(ShaderElement.field_428, this.field_3598);
        var8.method_494(ShaderElement.field_429, this.waterPatch.waveAmplitude);
        var8.method_494(ShaderElement.field_440, this.waterPatch.wavelength / (Math.PI * 2));
        var8.method_494(ShaderElement.field_430, this.waterPatch.baseRgba / 256);
        var8.method_494(ShaderElement.field_431, this.waterPatch.gridSize);
        var8.method_494(ShaderElement.field_435, this.waterPatch.edgeFadeDistance);
        var8.method_494(ShaderElement.field_436, this.waterPatch.opacityDepth);
        var8.method_494(ShaderElement.field_441, this.waterPatch.waveDepth);
        var8.method_494(ShaderElement.field_437, this.waterPatch.foamDepth);
        var8.method_494(ShaderElement.field_438, this.foamRgba);
        if (var9.isEnabled(EffectType.field_613) || var9.isEnabled(EffectType.field_614)) {
            var8.method_494(ShaderElement.field_442, this.waterPatch.normalStrength);
        } else {
            var8.method_494(ShaderElement.field_443, this.waterPatch.normalStrength);
        }
        var8.method_494(ShaderElement.field_450, this.waterPatch.heightOffset);
        var8.method_494(ShaderElement.field_448, this.waterPatch.specularShininess);
        var8.method_494(ShaderElement.field_449, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.field_613)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_791() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.method_494(ShaderElement.field_451, var15 * ReflectionManager.method_793());
        }
        var8.method_494(ShaderElement.field_439, this.waterPatch.reflectionStrength);
        var8.method_494(ShaderElement.field_444, this.waterPatch.fresnelBias);
        var8.method_494(ShaderElement.field_445, this.method_3272(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.method_494(ShaderElement.field_407, this.waterColour);
        var8.method_494(ShaderElement.field_408, this.waterPatch.colourEndDistance);
        var8.method_494(ShaderElement.field_409, this.waterPatch.colourStartDistance);
        if (this.field_3601 !== undefined) {
            var8.method_494(ShaderElement.field_432, this.field_3601);
        }
        if (this.field_3602 !== undefined) {
            var8.method_494(ShaderElement.field_433, this.field_3602);
        }
        if (this.field_3603 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_3603[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.method_494(ShaderElement.field_434, this.field_3603);
        }
        if (this.field_3604 !== undefined) {
            var8.method_494(ShaderElement.field_446, this.field_3604);
        }
        var8.method_494(ShaderElement.field_345, this.waterPatch.flowRotation);
        this.field_259.method_641();
        var1.drawElements(this.field_259.field_854 as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_259.method_642();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_259.method_865();
        this.field_259.method_866(this.faceCount);
        this.field_259.method_511();
    }

    // 789 obf: bootstrap.bef._wur
    method_3272(arg0: number): number {
        if (this.blendDuration === 0 || this.secondaryDiffuseMaterialId === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 789 obf: bootstrap.bef._bch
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

    // 789 obf: bootstrap.bef._jc
    method_135(): void {
        if (this.field_259 !== undefined) {
            const var1 = this.field_259.method_787();
            if (var1 !== undefined) {
                for (const var2 in this.field_895) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_895[var2]);
                }
                this.field_895 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.method_135();
        }
        if (this.field_1087) {
            this.field_259.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_259.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 789 obf: bootstrap.bef._bnu
    method_163(): number {
        if (this.field_1087) {
            let var1 = 0;
            var1 += this.field_883;
            var1 += this.field_884;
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
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 789 obf: bootstrap.bef.n
class WaterPatchRendererNInstanceImpl {
    // 789 obf: bootstrap.bef.n._bqh
    shaderTypeID: number;
    // 789 obf: bootstrap.bef.n._bzu
    patchData: { method_870: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 789 obf: bootstrap.bef.n._bql
    field_886: { method_631: (arg0: undefined) => void } | undefined;
    // 789 obf: bootstrap.bef.n._wum
    field_3597: undefined;
    // 789 obf: bootstrap.bef.n._vkr
    field_1071: undefined;
    // 789 obf: bootstrap.bef.n._bqo
    field_699: undefined;
    // 789 obf: bootstrap.bef.n._bqp
    field_888: undefined;
    // 789 obf: bootstrap.bef.n._bqq
    field_1070: undefined;
    // 789 obf: bootstrap.bef.n._bqr
    field_889: undefined;
    // 789 obf: bootstrap.bqf._dvk
    field_703: unknown;
    // 789 obf: bootstrap.bqf._brj
    drawEyeDepth!: number;
    // 789 obf: bootstrap.bqf._fzd
    field_737!: boolean;
    // 789 obf: bootstrap.bqf._olo
    field_738!: number;
    // 789 obf: bootstrap.bqf._fzf
    field_739!: boolean;

    // 789 obf: bootstrap.bef.n.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_666.id;
        this.patchData = undefined;
        this.field_886 = undefined;
        this.field_3597 = undefined;
        this.field_1071 = undefined;
        this.field_699 = undefined;
        this.field_888 = undefined;
        this.field_1070 = undefined;
        this.field_889 = undefined;
    }

    // 789 obf: bootstrap.bef.n._bbn
    execute(): void {
        this.field_886!.method_631(this.field_3597);
        this.patchData!.method_870(this.field_1071, this.field_699, this.field_888, this.field_1070, this.field_889);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: bootstrap.bef.g
const method_4767 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

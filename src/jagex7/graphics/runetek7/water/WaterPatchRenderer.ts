import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { class_149 } from '../../../unidentified/class_149';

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

// 822 obf: bootstrap.bce.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// Candidate method: _bqc = addVertex
// Candidate method: _bqh = uploadState
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bce.m
const field_6520 = new Float32Array(4);
// 822 obf: bootstrap.bce.j
const field_6521 = vec3.create();
// 822 obf: bootstrap.bce.c
const field_6522 = vec3.create();
// 822 obf: bootstrap.bce.b
const field_6523 = mat3_.create();
// 822 obf: bootstrap.bce.a
const field_6524 = mat4.create();
// 822 obf: bootstrap.bce.d
const field_6525 = quat4.create();
// 822 obf: bootstrap.bce.e
const field_6526 = new Float32Array(2);
// 822 obf: bootstrap.bce.o
const field_6527 = new EffectList();
// 822 obf: bootstrap.bce.i
const field_6528 = Math.pow(2, 16) - 1;
// 822 obf: bootstrap.bce.k
let field_6529 = 0;
field_6529 += 8;
field_6529 += 8;
field_6529 += 8;
field_6529 += 2;
field_6529 += 2;
// 822 obf: bootstrap.bce
export class WaterPatchRenderer {
    // 822 obf: bootstrap.bce._bi
    field_236!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_595: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        field_1282: number;
        field_1283: number;
        method_327: () => void;
        field_696: unknown;
        method_328: () => void;
        method_596: () => void;
        method_597: (arg0: number) => void;
        method_329: () => void;
    };
    // 822 obf: bootstrap.bce._xli
    hasVisibleSurface: boolean | number;
    // 822 obf: bootstrap.bce._ldm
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
    // 822 obf: bootstrap.bce._ldn
    method_3765: unknown;
    // 822 obf: bootstrap.bce._bnk
    field_994: null;
    // 822 obf: bootstrap.bce._hrt
    locationWidth: unknown;
    // 822 obf: bootstrap.bce._hrv
    locationLength: unknown;
    // 822 obf: bootstrap.bce._wqv
    field_2155!: number;
    // 822 obf: bootstrap.bce._wqw
    field_2156!: number;
    // 822 obf: bootstrap.bce._fgm
    foamRgba: Float32Array;
    // 822 obf: bootstrap.bce._fgv
    waterColour: Float32Array;
    // 822 obf: bootstrap.bce._xlr
    field_3964!: number[];
    // 822 obf: bootstrap.bce._fhc
    diffuseMaterialId!: class_149;
    // 822 obf: bootstrap.bce._fhg
    secondaryDiffuseMaterialId!: class_149;
    // 822 obf: bootstrap.bce._fhi
    blendDuration!: number;
    // 822 obf: bootstrap.bce._fhk
    foamMaterialId!: class_149;
    // 822 obf: bootstrap.bce._fhn
    blendMaskMaterialId!: class_149;
    // 822 obf: bootstrap.bce._fhq
    blendMaskSpeed: unknown;
    // 822 obf: bootstrap.bce._xlk
    field_3965: boolean;
    // 822 obf: bootstrap.bce._bnr
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 822 obf: bootstrap.bce._xll
    field_3966: boolean;
    // 822 obf: bootstrap.bce._xlt
    field_3967!: Float32Array;
    // 822 obf: bootstrap.bce._xlu
    field_3968!: Float32Array;
    // 822 obf: bootstrap.bce._xlw
    field_3969!: Float32Array;
    // 822 obf: bootstrap.bce._xly
    field_3970!: Float32Array;
    // 822 obf: bootstrap.bce._bnq
    faceCount: number;
    // 822 obf: bootstrap.bce._bns
    arrayBufferData: ArrayBuffer | null;
    // 822 obf: bootstrap.bce._bnu
    field_694!: number;
    // 822 obf: bootstrap.bce._bnv
    arrayBufferId!: WebGLBuffer | null;
    // 822 obf: bootstrap.bce._gai
    indexBufferData: ArrayBuffer | null;
    // 822 obf: bootstrap.bce._gaj
    field_695!: number;
    // 822 obf: bootstrap.bce._gbk
    indexBufferId!: WebGLBuffer | null;
    // 822 obf: bootstrap.bce._bno
    field_995: boolean;
    // 822 obf: bootstrap.bce._xlm
    field_3971: number;
    // 822 obf: bootstrap.bce._bog
    arrayBufferDataShort!: Int16Array;
    // 822 obf: bootstrap.bce._xmf
    field_3972!: Uint16Array;
    // 822 obf: bootstrap.bce._xlo
    field_3973: number;
    // 822 obf: bootstrap.bce._bnw
    field_707!: Record<string, unknown>;
    // 822 obf: bootstrap.bce._xlp
    field_3974: Float32Array;
    // 822 obf: bootstrap.bud._exp
    method_126!: typeof RenderResource.prototype.method_126;
    // 822 obf: bootstrap.bud._fwc
    method_129!: typeof RenderResource.prototype.method_129;
    // 822 obf: bootstrap.bud._kbw
    method_155!: typeof RenderResource.prototype.method_155;
    // 822 obf: bootstrap.bud._kby
    method_156!: typeof RenderResource.prototype.method_156;
    // 822 obf: bootstrap.bud._kbz
    method_157!: typeof RenderResource.prototype.method_157;
    // 822 obf: bootstrap.bud._elj
    method_128!: typeof RenderResource.prototype.method_128;
    // 822 obf: bootstrap.bud._kbr
    field_232: number | undefined;
    // 822 obf: bootstrap.bud._kbt
    field_233!: number;
    // 822 obf: bootstrap.bud._fvf
    field_234!: number;
    // 822 obf: bootstrap.bud._kbu
    field_235!: boolean;

    // 822 obf: bootstrap.bce.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._ldm
        waterPatch?: unknown;
        // 822 obf: bootstrap._ldn
        method_3765?: unknown;
        // 822 obf: bootstrap._bi
        field_236?: unknown;
        // 822 obf: bootstrap._bnr
        textureAtlasesInfo?: unknown;
        // 822 obf: bootstrap._jvb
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

        this.field_994 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_3965 = false;
        this.textureAtlasesInfo = null;
        this.field_3966 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_995 = false;
        this.field_3971 = 0;

        this.field_3973 = 0;
        this.field_707 = {};
        this.method_1(arg0);
        this.field_3974 = mat3_.create();
        (BrowserRuntime.method_16 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_159
        );
    }

    // 822 obf: bootstrap.bce._bg
    method_1(arg0: {
        // 822 obf: bootstrap._ldm
        waterPatch?: unknown;
        // 822 obf: bootstrap._ldn
        method_3765?: unknown;
        // 822 obf: bootstrap._bi
        field_236?: unknown;
        // 822 obf: bootstrap._bnr
        textureAtlasesInfo?: unknown;
        // 822 obf: bootstrap._jvb
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_3765 !== undefined) {
            this.field_236 = arg0.field_236 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_595: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1282: number;
                field_1283: number;
                method_327: () => void;
                field_696: unknown;
                method_328: () => void;
                method_596: () => void;
                method_597: (arg0: number) => void;
                method_329: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_195(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_195(this.waterPatch.florMaterial2);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_195(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_195(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_3765 = arg0.method_3765;
            this.method_3766();
            this.method_3770();
        } else if (arg0.field_236 !== undefined && arg0.serializedModel !== undefined) {
            this.field_236 = arg0.field_236 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_595: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1282: number;
                field_1283: number;
                method_327: () => void;
                field_696: unknown;
                method_328: () => void;
                method_596: () => void;
                method_597: (arg0: number) => void;
                method_329: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_195(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_195(this.waterPatch.secondaryDiffuseMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_195(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_195(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_3965 = true;
            this.method_3766();
            this.method_169();
        } else {
            throw new Error('1682 ');
        }
    }

    // 822 obf: bootstrap.bce._xlq
    method_3766(): void {
        this.field_3964 = [this.waterPatch.flowX * TextureAtlasSettings.field_207, this.waterPatch.flowZ * TextureAtlasSettings.field_207];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.method_207() as TextureAtlas;
            if (this.diffuseMaterialId.method_106() && TextureManager.method_158()) {
                var1 = this.textureAtlasesInfo!.method_208() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId.method_48() !== -1) {
                    this.field_3966 = true;
                }
                this.field_3967 = new Float32Array([
                    this.diffuseMaterialId.getSize() * TextureAtlasSettings.field_207,
                    var1.method_184(this.diffuseMaterialId.method_48()),
                    var1.method_184(this.diffuseMaterialId.method_50()),
                    this.waterPatch.materialScale / TextureAtlasSettings.field_207
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined) {
            let var2 = this.textureAtlasesInfo!.method_207() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId.method_106() && TextureManager.method_158()) {
                var2 = this.textureAtlasesInfo!.method_208() as TextureAtlas;
            }
            if (var2 !== undefined) {
                if (this.secondaryDiffuseMaterialId.method_48() !== -1) {
                    this.field_3966 = true;
                }
                this.field_3968 = new Float32Array([
                    this.secondaryDiffuseMaterialId.getSize() * TextureAtlasSettings.field_207,
                    var2.method_184(this.secondaryDiffuseMaterialId.method_48()),
                    var2.method_184(this.secondaryDiffuseMaterialId.method_50()),
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.field_207
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.method_207() as TextureAtlas;
            if (this.foamMaterialId.method_106() && TextureManager.method_158()) {
                var3 = this.textureAtlasesInfo!.method_208() as TextureAtlas;
            }
            if (var3 !== undefined) {
                this.field_3969 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.field_207,
                    var3.method_184(this.foamMaterialId.method_48()),
                    var3.method_184(this.foamMaterialId.method_50()),
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.field_207
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var4 = this.textureAtlasesInfo!.method_207() as TextureAtlas;
            if (this.blendMaskMaterialId.method_106() && TextureManager.method_158()) {
                var4 = this.textureAtlasesInfo!.method_208() as TextureAtlas;
            }
            if (var4 !== undefined) {
                this.field_3970 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.field_207,
                    var4.method_184(this.blendMaskMaterialId.method_48()),
                    var4.method_184(this.blendMaskMaterialId.method_50()),
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.field_207
                ]);
            }
        }
    }

    // 822 obf: bootstrap.bce._xlz
    method_2926(): unknown {
        return this.waterPatch;
    }

    // 822 obf: bootstrap.bce._xma
    method_3767(): boolean {
        return this.field_3965;
    }

    // 822 obf: bootstrap.bce._xmb
    method_3768(arg0: number, arg1: number): number {
        const var1 = this.method_3773(arg0, arg1);
        this.method_3774(var1);
        const var2 = (this.method_3765 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 822 obf: bootstrap.bce._xmd
    method_3769(arg0: number, arg1: number): number {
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

    // 822 obf: bootstrap.bce._xme
    method_3770(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.method_202([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_2155 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_2156 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_2155 * this.field_2156 * field_6529);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_2155 * this.field_2156 * 2 * 3 * 2);
        this.field_3972 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_2155; ++var1) {
                for (let var2 = 0; var2 < this.field_2156; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_3768(var1, var2) >= 0);
                    }
                    this.method_3571(var1, var2);
                    if (var1 < this.field_2155 - 1 && var2 < this.field_2156 - 1) {
                        this.field_3972[this.faceCount * 3 + 0] = var1 * this.field_2156 + var2;
                        this.field_3972[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2156 + var2;
                        this.field_3972[this.faceCount * 3 + 2] = var1 * this.field_2156 + var2 + 1;
                        this.faceCount++;
                        this.field_3972[this.faceCount * 3 + 0] = (var1 + 1) * this.field_2156 + var2;
                        this.field_3972[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2156 + var2 + 1;
                        this.field_3972[this.faceCount * 3 + 2] = var1 * this.field_2156 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_2155 * this.field_2156 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_2155 * this.field_2156);
            for (let var6 = 0; var6 < this.field_2155; ++var6) {
                for (let var7 = 0; var7 < this.field_2156; ++var7) {
                    const var8 = this.method_3768(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_3769(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_2156 + var7] = !var10;
                    var4[var6 * this.field_2156 + var7] = field_6528;
                }
            }
            this.method_3771(var4, var5, 0, this.field_2155, 0, this.field_2156);
        }
        if (this.field_236 !== undefined) {
            this.method_169();
        }
        this.field_3965 = true;
    }

    // 822 obf: bootstrap.bce._xmh
    method_3771(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_2155) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_2156) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_2156 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_3772(arg0, arg2, arg4);
                this.method_3772(arg0, arg3, arg4);
                this.method_3772(arg0, arg2, arg5);
                this.method_3772(arg0, arg3, arg5);
                this.field_3972[this.faceCount * 3 + 0] = arg0[arg2 * this.field_2156 + arg4];
                this.field_3972[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2156 + arg4];
                this.field_3972[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2156 + arg5];
                this.faceCount++;
                this.field_3972[this.faceCount * 3 + 0] = arg0[arg3 * this.field_2156 + arg4];
                this.field_3972[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2156 + arg5];
                this.field_3972[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2156 + arg5];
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

    // 822 obf: bootstrap.bce._xmj
    method_3772(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_2156 + arg2] === field_6528) {
            arg0[arg1 * this.field_2156 + arg2] = this.field_3971 / field_6529;
            this.method_3571(arg1, arg2);
        }
    }

    // 822 obf: bootstrap.bce._bqc
    method_3571(arg0: number, arg1: number): void {
        const var1 = this.method_3773(arg0, arg1);
        let var2 = this.method_3774(var1, field_6522);
        this.arrayBufferDataShort[this.field_3971 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] = var1[1];
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] =
            var2[1] - (this.method_3765 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3971 += 2;
        const var3 = this.method_3769(arg0, arg1);
        var2 = this.method_3773(arg0, arg1 + 1);
        this.method_3774(var2);
        this.arrayBufferDataShort[this.field_3971 / 2] = var2[1];
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] =
            var2[1] - (this.method_3765 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3971 += 2;
        var2 = this.method_3773(arg0 + 1, arg1);
        this.method_3774(var2);
        this.arrayBufferDataShort[this.field_3971 / 2] = var2[1];
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] =
            var2[1] - (this.method_3765 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3971 += 2;
        var2 = this.method_3773(arg0, arg1 - 1);
        this.method_3774(var2);
        this.arrayBufferDataShort[this.field_3971 / 2] = var2[1];
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] =
            var2[1] - (this.method_3765 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3971 += 2;
        var2 = this.method_3773(arg0 - 1, arg1);
        this.method_3774(var2);
        this.arrayBufferDataShort[this.field_3971 / 2] = var2[1];
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] =
            var2[1] - (this.method_3765 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3971 += 2;
        this.arrayBufferDataShort[this.field_3971 / 2] = var3;
        this.field_3971 += 2;
        this.field_3971 += 2;
    }

    // 822 obf: bootstrap.bce._xmm
    method_3773(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_6521[0] = arg0 * this.waterPatch.gridSize - var1;
        field_6521[2] = arg1 * this.waterPatch.gridSize - var2;
        field_6521[1] = 0;
        return field_6521;
    }

    // 822 obf: bootstrap.bce._xmn
    method_3774(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.method_243(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 822 obf: bootstrap.bce._bqh
    method_169(): void {
        this.field_694 = this.arrayBufferData!.byteLength;
        this.field_695 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_236.gl.createBuffer();
        this.field_236.gl.bindBuffer(this.field_236.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_236.gl.bufferData(this.field_236.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_236.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_236.gl.createBuffer();
        this.field_236.gl.bindBuffer(this.field_236.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_236.gl.bufferData(this.field_236.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_236.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_995 = true;
    }

    // 822 obf: bootstrap.bce._jd
    method_334(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    method_334(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3965 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_443, method_5027);
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_212(EffectId.field_383);
        const var4 = var3.method_520();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_698: unknown }).field_698 = var3;
        (var1 as { field_3963: unknown }).field_3963 = var4;
        (var1 as { field_820: unknown }).field_820 = arg1;
        (var1 as { field_495: unknown }).field_495 = arg2;
        (var1 as { field_700: unknown }).field_700 = arg3;
        (var1 as { field_819: unknown }).field_819 = arg4;
        (var1 as { field_701: unknown }).field_701 = arg5;
        arg0.append(var1);
    }

    // 822 obf: bootstrap.bce._brp
    method_601(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_236.gl;
        if (!this.field_3965) {
            this.method_3770();
        }
        if (!this.field_3965) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_538(EffectId.field_384);
        const var4 = var2!.method_285(EffectId.field_384);
        const var5 = var2!.method_285(EffectId.field_127);
        const var6 = var2!.method_535();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_716()) {
            return;
        }
        this.field_236.setBlendState(true);
        field_6527.method_33();
        field_6527.enable(EffectType.field_120);
        field_6527.enable(EffectType.field_121);
        field_6527.enable(EffectType.field_124);
        if (this.field_3966) {
            field_6527.enable(EffectType.field_155);
        }
        if (this.textureAtlasesInfo!.method_577()) {
            field_6527.enable(EffectType.field_125);
        }
        if (var2!.method_538(EffectId.field_149)) {
            field_6527.enable(EffectType.field_149);
        }
        if (var2!.method_538(EffectId.field_385)) {
            field_6527.enable(EffectType.field_131);
        }
        if (var2!.method_538(EffectId.field_384)) {
            field_6527.enable(EffectType.field_126);
            const var7 = var2!.method_212(EffectId.field_384);
            ShadowQuality.method_412(field_6527, var7.method_426());
        }
        if (ReflectionManager.method_535() && var6) {
            field_6527.enable(EffectType.field_143);
            field_6527.enable(EffectType.field_144);
        }
        field_6527.enable(EffectType.field_134);
        const var8 = ShaderManager.getShader(ShaderType.field_443.id, field_6527);
        const var9 = var8.method_198();
        const var10 = this.field_236.method_595();
        let var11 = this.field_707[String(var9)];
        ShaderManager.method_324(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_707[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.method_312(ShaderElement.field_362.id));
                var1.enableVertexAttribArray(var8.method_312(ShaderElement.field_374.id));
                var1.enableVertexAttribArray(var8.method_312(ShaderElement.field_375.id));
                var1.enableVertexAttribArray(var8.method_312(ShaderElement.field_376.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.method_312(ShaderElement.field_362.id), 4, var1.SHORT, false, field_6529, 0);
            var1.vertexAttribPointer(var8.method_312(ShaderElement.field_374.id), 4, var1.SHORT, false, field_6529, 8);
            var1.vertexAttribPointer(var8.method_312(ShaderElement.field_375.id), 4, var1.SHORT, false, field_6529, 16);
            var1.vertexAttribPointer(var8.method_312(ShaderElement.field_376.id), 1, var1.SHORT, false, field_6529, 24);
        }
        (arg1.method_618 as ((arg0: typeof var8) => void) & typeof arg1.method_618)(var8);
        var8.method_197(ShaderElement.field_245, arg2);
        quat4.method_246(this.waterPatch.rotation, this.field_3974);
        var8.method_197(ShaderElement.field_249, this.field_3974);
        var8.method_197(ShaderElement.field_355, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.field_124)) {
            (
                TextureAtlasManager.method_206 as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.method_206
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_119) || var9.isEnabled(EffectType.field_120)) {
            var2!.method_331(var8);
            if (var9.isEnabled(EffectType.field_121)) {
                var8.method_197(ShaderElement.field_254, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.method_197(ShaderElement.field_330, arg4);
        } else {
            var8.method_197(ShaderElement.field_330, field_6520);
        }
        if (var9.isEnabled(EffectType.field_126)) {
            const var12 = var2!.method_212(EffectId.field_384);
            var8.method_197(ShaderElement.field_266, var12.method_432());
            var12.method_435(var8);
        }
        if (var9.isEnabled(EffectType.field_143)) {
            const var13 = ReflectionManager.method_702();
            const var14 = ReflectionManager.method_703();
            field_6526[0] = var13 / this.field_236.field_1282 / var13;
            field_6526[1] = var14 / this.field_236.field_1283 / var14;
            var8.method_197(ShaderElement.field_308, field_6526);
            (ReflectionManager.method_718 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_718)(var8);
            (ReflectionManager.method_719 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_719)(var8);
        }
        if (var9.isEnabled(EffectType.field_149)) {
            var2!.method_539(EffectId.field_149, var8);
        }
        if (var9.isEnabled(EffectType.field_134)) {
            var2!.method_539(EffectId.field_224, var8);
        }
        if (var9.isEnabled(EffectType.field_131)) {
            var2!.method_539(EffectId.field_385, var8);
        }
        var8.method_197(ShaderElement.field_326, arg0);
        var8.method_197(ShaderElement.field_331, this.field_3964);
        var8.method_197(ShaderElement.field_332, this.waterPatch.waveAmplitude);
        var8.method_197(ShaderElement.field_343, this.waterPatch.wavelength / (Math.PI * 2));
        var8.method_197(ShaderElement.field_333, this.waterPatch.baseRgba / 256);
        var8.method_197(ShaderElement.field_334, this.waterPatch.gridSize);
        var8.method_197(ShaderElement.field_338, this.waterPatch.edgeFadeDistance);
        var8.method_197(ShaderElement.field_339, this.waterPatch.opacityDepth);
        var8.method_197(ShaderElement.field_344, this.waterPatch.waveDepth);
        var8.method_197(ShaderElement.field_340, this.waterPatch.foamDepth);
        var8.method_197(ShaderElement.field_341, this.foamRgba);
        if (var9.isEnabled(EffectType.field_143) || var9.isEnabled(EffectType.field_144)) {
            var8.method_197(ShaderElement.field_345, this.waterPatch.normalStrength);
        } else {
            var8.method_197(ShaderElement.field_346, this.waterPatch.normalStrength);
        }
        var8.method_197(ShaderElement.field_353, this.waterPatch.heightOffset);
        var8.method_197(ShaderElement.field_351, this.waterPatch.specularShininess);
        var8.method_197(ShaderElement.field_352, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.field_143)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_705() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.method_197(ShaderElement.field_354, var15 * ReflectionManager.method_707());
        }
        var8.method_197(ShaderElement.field_342, this.waterPatch.reflectionStrength);
        var8.method_197(ShaderElement.field_347, this.waterPatch.fresnelBias);
        var8.method_197(ShaderElement.field_348, this.method_3775(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.method_197(ShaderElement.field_310, this.waterColour);
        var8.method_197(ShaderElement.field_311, this.waterPatch.colourEndDistance);
        var8.method_197(ShaderElement.field_312, this.waterPatch.colourStartDistance);
        if (this.field_3967 !== undefined) {
            var8.method_197(ShaderElement.field_335, this.field_3967);
        }
        if (this.field_3968 !== undefined) {
            var8.method_197(ShaderElement.field_336, this.field_3968);
        }
        if (this.field_3969 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_3969[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.method_197(ShaderElement.field_337, this.field_3969);
        }
        if (this.field_3970 !== undefined) {
            var8.method_197(ShaderElement.field_349, this.field_3970);
        }
        var8.method_197(ShaderElement.field_248, this.waterPatch.flowRotation);
        this.field_236.method_327();
        var1.drawElements(this.field_236.field_696 as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_236.method_328();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_236.method_596();
        this.field_236.method_597(this.faceCount);
        this.field_236.method_329();
    }

    // 822 obf: bootstrap.bce._xmt
    method_3775(arg0: number): number {
        if (this.blendDuration === 0 || this.secondaryDiffuseMaterialId === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 822 obf: bootstrap.bce._bdd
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

    // 822 obf: bootstrap.bce._jk
    method_150(): void {
        if (this.field_236 !== undefined) {
            const var1 = this.field_236.method_595();
            if (var1 !== undefined) {
                for (const var2 in this.field_707) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_707[var2]);
                }
                this.field_707 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.method_150();
        }
        if (this.field_995) {
            this.field_236.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_236.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 822 obf: bootstrap.bce._bny
    method_127(): number {
        if (this.field_995) {
            let var1 = 0;
            var1 += this.field_694;
            var1 += this.field_695;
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
// 822 obf: bootstrap.bce.n
class WaterPatchRendererNInstanceImpl {
    // 822 obf: bootstrap.bce.n._bqi
    shaderTypeID: number;
    // 822 obf: bootstrap.bce.n._bzu
    patchData: { method_601: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 822 obf: bootstrap.bce.n._bql
    field_698: { method_522: (arg0: undefined) => void } | undefined;
    // 822 obf: bootstrap.bce.n._xmp
    field_3963: undefined;
    // 822 obf: bootstrap.bce.n._vzx
    field_820: undefined;
    // 822 obf: bootstrap.bce.n._bqo
    field_495: undefined;
    // 822 obf: bootstrap.bce.n._bqq
    field_700: undefined;
    // 822 obf: bootstrap.bce.n._bqs
    field_819: undefined;
    // 822 obf: bootstrap.bce.n._bqu
    field_701: undefined;
    // 822 obf: bootstrap.nf._dxe
    field_480: unknown;
    // 822 obf: bootstrap.nf._brl
    drawEyeDepth!: number;
    // 822 obf: bootstrap.nf._gbt
    field_482!: boolean;
    // 822 obf: bootstrap.nf._osy
    field_483!: number;
    // 822 obf: bootstrap.nf._gbu
    field_484!: boolean;

    // 822 obf: bootstrap.bce.n.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_443.id;
        this.patchData = undefined;
        this.field_698 = undefined;
        this.field_3963 = undefined;
        this.field_820 = undefined;
        this.field_495 = undefined;
        this.field_700 = undefined;
        this.field_819 = undefined;
        this.field_701 = undefined;
    }

    // 822 obf: bootstrap.bce.n._bcg
    execute(): void {
        this.field_698!.method_522(this.field_3963);
        this.patchData!.method_601(this.field_820, this.field_495, this.field_700, this.field_819, this.field_701);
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

// 822 obf: bootstrap.bce.g
const method_5027 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

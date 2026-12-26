import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { class_103 } from '../../../unidentified/class_103';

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

// 780 obf: bootstrap.vj.n
type WaterPatchRendererNInstance = WaterPatchRendererNInstanceImpl;

// Candidate method: _bpx = addVertex
// Candidate method: _bqa = uploadState
// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.vj.m
const field_6044 = new Float32Array(4);
// 780 obf: bootstrap.vj.j
const field_6045 = vec3.create();
// 780 obf: bootstrap.vj.d
const field_6046 = vec3.create();
// 780 obf: bootstrap.vj.c
const field_6047 = mat3_.create();
// 780 obf: bootstrap.vj.a
const field_6048 = mat4.create();
// 780 obf: bootstrap.vj.e
const field_6049 = quat4.create();
// 780 obf: bootstrap.vj.f
const field_6050 = new Float32Array(2);
// 780 obf: bootstrap.vj.b
const field_6051 = new EffectList();
// 780 obf: bootstrap.vj.i
const field_6052 = Math.pow(2, 16) - 1;
// 780 obf: bootstrap.vj.k
let field_6053 = 0;
field_6053 += 8;
field_6053 += 8;
field_6053 += 8;
field_6053 += 2;
field_6053 += 2;
// 780 obf: bootstrap.vj
export class WaterPatchRenderer {
    // 780 obf: bootstrap.vj._bk
    field_266!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_934: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        field_1265: number;
        field_1266: number;
        method_701: () => void;
        field_1068: unknown;
        method_702: () => void;
        method_986: () => void;
        method_987: (arg0: number) => void;
        method_571: () => void;
    };
    // 780 obf: bootstrap.vj._wfe
    hasVisibleSurface: boolean | number;
    // 780 obf: bootstrap.vj._kvf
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
    // 780 obf: bootstrap.vj._kvg
    method_3373: unknown;
    // 780 obf: bootstrap.vj._bnp
    field_1145: null;
    // 780 obf: bootstrap.vj._hly
    locationWidth: unknown;
    // 780 obf: bootstrap.vj._hlz
    locationLength: unknown;
    // 780 obf: bootstrap.vj._vlq
    field_2617!: number;
    // 780 obf: bootstrap.vj._vlr
    field_2618!: number;
    // 780 obf: bootstrap.vj._fbf
    foamRgba: Float32Array;
    // 780 obf: bootstrap.vj._fbn
    waterColour: Float32Array;
    // 780 obf: bootstrap.vj._wfr
    field_3727!: number[];
    // 780 obf: bootstrap.vj._fbw
    diffuseMaterialId!: class_103;
    // 780 obf: bootstrap.vj._fby
    secondaryDiffuseMaterialId!: class_103;
    // 780 obf: bootstrap.vj._fcb
    blendDuration!: number;
    // 780 obf: bootstrap.vj._fcc
    foamMaterialId!: class_103;
    // 780 obf: bootstrap.vj._fcf
    blendMaskMaterialId!: class_103;
    // 780 obf: bootstrap.vj._fch
    blendMaskSpeed: unknown;
    // 780 obf: bootstrap.vj._wfg
    field_3728: boolean;
    // 780 obf: bootstrap.vj._bnw
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 780 obf: bootstrap.vj._wfi
    field_3729: boolean;
    // 780 obf: bootstrap.vj._wft
    field_3730!: Float32Array;
    // 780 obf: bootstrap.vj._wfu
    field_3731!: Float32Array;
    // 780 obf: bootstrap.vj._wfv
    field_3732!: Float32Array;
    // 780 obf: bootstrap.vj._wfw
    field_3733!: Float32Array;
    // 780 obf: bootstrap.vj._bnv
    faceCount: number;
    // 780 obf: bootstrap.vj._bny
    arrayBufferData: ArrayBuffer | null;
    // 780 obf: bootstrap.vj._boa
    field_1084!: number;
    // 780 obf: bootstrap.vj._bob
    arrayBufferId!: WebGLBuffer | null;
    // 780 obf: bootstrap.vj._fuy
    indexBufferData: ArrayBuffer | null;
    // 780 obf: bootstrap.vj._fva
    field_1085!: number;
    // 780 obf: bootstrap.vj._fwd
    indexBufferId!: WebGLBuffer | null;
    // 780 obf: bootstrap.vj._bnt
    field_1146: boolean;
    // 780 obf: bootstrap.vj._wfk
    field_3734: number;
    // 780 obf: bootstrap.vj._bok
    arrayBufferDataShort!: Int16Array;
    // 780 obf: bootstrap.vj._wgg
    field_3735!: Uint16Array;
    // 780 obf: bootstrap.vj._wfm
    field_3736: number;
    // 780 obf: bootstrap.vj._bod
    field_1120!: Record<string, unknown>;
    // 780 obf: bootstrap.vj._wfn
    field_3737: Float32Array;
    // 780 obf: bootstrap.bzj._ess
    method_601!: typeof RenderResource.prototype.method_601;
    // 780 obf: bootstrap.bzj._fql
    method_604!: typeof RenderResource.prototype.method_604;
    // 780 obf: bootstrap.bzj._juh
    method_574!: typeof RenderResource.prototype.method_574;
    // 780 obf: bootstrap.bzj._juj
    method_582!: typeof RenderResource.prototype.method_582;
    // 780 obf: bootstrap.bzj._juk
    method_606!: typeof RenderResource.prototype.method_606;
    // 780 obf: bootstrap.bzj._egq
    method_603!: typeof RenderResource.prototype.method_603;
    // 780 obf: bootstrap.bzj._jub
    field_853: number | undefined;
    // 780 obf: bootstrap.bzj._jud
    field_854!: number;
    // 780 obf: bootstrap.bzj._fpm
    field_855!: number;
    // 780 obf: bootstrap.bzj._juf
    field_856!: boolean;

    // 780 obf: bootstrap.vj.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._kvf
        waterPatch?: unknown;
        // 780 obf: bootstrap._kvg
        method_3373?: unknown;
        // 780 obf: bootstrap._bk
        field_266?: unknown;
        // 780 obf: bootstrap._bnw
        textureAtlasesInfo?: unknown;
        // 780 obf: bootstrap._jnt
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

        this.field_1145 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_3728 = false;
        this.textureAtlasesInfo = null;
        this.field_3729 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_1146 = false;
        this.field_3734 = 0;

        this.field_3736 = 0;
        this.field_1120 = {};
        this.method_7(arg0);
        this.field_3737 = mat3_.create();
        (BrowserRuntime.method_16 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_834
        );
    }

    // 780 obf: bootstrap.vj._bi
    method_7(arg0: {
        // 780 obf: bootstrap._kvf
        waterPatch?: unknown;
        // 780 obf: bootstrap._kvg
        method_3373?: unknown;
        // 780 obf: bootstrap._bk
        field_266?: unknown;
        // 780 obf: bootstrap._bnw
        textureAtlasesInfo?: unknown;
        // 780 obf: bootstrap._jnt
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_3373 !== undefined) {
            this.field_266 = arg0.field_266 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_934: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1265: number;
                field_1266: number;
                method_701: () => void;
                field_1068: unknown;
                method_702: () => void;
                method_986: () => void;
                method_987: (arg0: number) => void;
                method_571: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_801(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_801(this.waterPatch.florMaterial2);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_801(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_801(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_3373 = arg0.method_3373;
            this.method_3374();
            this.method_3379();
        } else if (arg0.field_266 !== undefined && arg0.serializedModel !== undefined) {
            this.field_266 = arg0.field_266 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_934: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1265: number;
                field_1266: number;
                method_701: () => void;
                field_1068: unknown;
                method_702: () => void;
                method_986: () => void;
                method_987: (arg0: number) => void;
                method_571: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_801(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_801(this.waterPatch.secondaryDiffuseMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_801(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_801(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_3728 = true;
            this.method_3374();
            this.method_617();
        } else {
            throw new Error('1538 ');
        }
    }

    // 780 obf: bootstrap.vj._wfp
    method_3374(): void {
        this.field_3727 = [this.waterPatch.flowX * TextureAtlasSettings.field_919, this.waterPatch.flowZ * TextureAtlasSettings.field_919];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.method_969() as TextureAtlas;
            if (this.diffuseMaterialId.method_822() && TextureManager.method_608()) {
                var1 = this.textureAtlasesInfo!.method_970() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId.method_71() !== -1) {
                    this.field_3729 = true;
                }
                this.field_3730 = new Float32Array([
                    this.diffuseMaterialId.getSize() * TextureAtlasSettings.field_919,
                    var1.method_754(this.diffuseMaterialId.method_71()),
                    var1.method_754(this.diffuseMaterialId.method_74()),
                    this.waterPatch.materialScale / TextureAtlasSettings.field_919
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined) {
            let var2 = this.textureAtlasesInfo!.method_969() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId.method_822() && TextureManager.method_608()) {
                var2 = this.textureAtlasesInfo!.method_970() as TextureAtlas;
            }
            if (var2 !== undefined) {
                if (this.secondaryDiffuseMaterialId.method_71() !== -1) {
                    this.field_3729 = true;
                }
                this.field_3731 = new Float32Array([
                    this.secondaryDiffuseMaterialId.getSize() * TextureAtlasSettings.field_919,
                    var2.method_754(this.secondaryDiffuseMaterialId.method_71()),
                    var2.method_754(this.secondaryDiffuseMaterialId.method_74()),
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.field_919
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.method_969() as TextureAtlas;
            if (this.foamMaterialId.method_822() && TextureManager.method_608()) {
                var3 = this.textureAtlasesInfo!.method_970() as TextureAtlas;
            }
            if (var3 !== undefined) {
                this.field_3732 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.field_919,
                    var3.method_754(this.foamMaterialId.method_71()),
                    var3.method_754(this.foamMaterialId.method_74()),
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.field_919
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var4 = this.textureAtlasesInfo!.method_969() as TextureAtlas;
            if (this.blendMaskMaterialId.method_822() && TextureManager.method_608()) {
                var4 = this.textureAtlasesInfo!.method_970() as TextureAtlas;
            }
            if (var4 !== undefined) {
                this.field_3733 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.field_919,
                    var4.method_754(this.blendMaskMaterialId.method_71()),
                    var4.method_754(this.blendMaskMaterialId.method_74()),
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.field_919
                ]);
            }
        }
    }

    // 780 obf: bootstrap.vj._wfy
    method_3375(): unknown {
        return this.waterPatch;
    }

    // 780 obf: bootstrap.vj._wga
    method_3376(): boolean {
        return this.field_3728;
    }

    // 780 obf: bootstrap.vj._wgc
    method_3377(arg0: number, arg1: number): number {
        const var1 = this.method_3383(arg0, arg1);
        this.method_3384(var1);
        const var2 = (this.method_3373 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 780 obf: bootstrap.vj._wgd
    method_3378(arg0: number, arg1: number): number {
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

    // 780 obf: bootstrap.vj._wgf
    method_3379(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.method_965([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_2617 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_2618 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_2617 * this.field_2618 * field_6053);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_2617 * this.field_2618 * 2 * 3 * 2);
        this.field_3735 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_2617; ++var1) {
                for (let var2 = 0; var2 < this.field_2618; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_3377(var1, var2) >= 0);
                    }
                    this.method_3382(var1, var2);
                    if (var1 < this.field_2617 - 1 && var2 < this.field_2618 - 1) {
                        this.field_3735[this.faceCount * 3 + 0] = var1 * this.field_2618 + var2;
                        this.field_3735[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2618 + var2;
                        this.field_3735[this.faceCount * 3 + 2] = var1 * this.field_2618 + var2 + 1;
                        this.faceCount++;
                        this.field_3735[this.faceCount * 3 + 0] = (var1 + 1) * this.field_2618 + var2;
                        this.field_3735[this.faceCount * 3 + 1] = (var1 + 1) * this.field_2618 + var2 + 1;
                        this.field_3735[this.faceCount * 3 + 2] = var1 * this.field_2618 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_2617 * this.field_2618 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_2617 * this.field_2618);
            for (let var6 = 0; var6 < this.field_2617; ++var6) {
                for (let var7 = 0; var7 < this.field_2618; ++var7) {
                    const var8 = this.method_3377(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_3378(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_2618 + var7] = !var10;
                    var4[var6 * this.field_2618 + var7] = field_6052;
                }
            }
            this.method_3380(var4, var5, 0, this.field_2617, 0, this.field_2618);
        }
        if (this.field_266 !== undefined) {
            this.method_617();
        }
        this.field_3728 = true;
    }

    // 780 obf: bootstrap.vj._wgi
    method_3380(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_2617) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_2618) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_2618 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_3381(arg0, arg2, arg4);
                this.method_3381(arg0, arg3, arg4);
                this.method_3381(arg0, arg2, arg5);
                this.method_3381(arg0, arg3, arg5);
                this.field_3735[this.faceCount * 3 + 0] = arg0[arg2 * this.field_2618 + arg4];
                this.field_3735[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2618 + arg4];
                this.field_3735[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2618 + arg5];
                this.faceCount++;
                this.field_3735[this.faceCount * 3 + 0] = arg0[arg3 * this.field_2618 + arg4];
                this.field_3735[this.faceCount * 3 + 1] = arg0[arg3 * this.field_2618 + arg5];
                this.field_3735[this.faceCount * 3 + 2] = arg0[arg2 * this.field_2618 + arg5];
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

    // 780 obf: bootstrap.vj._wgj
    method_3381(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_2618 + arg2] === field_6052) {
            arg0[arg1 * this.field_2618 + arg2] = this.field_3734 / field_6053;
            this.method_3382(arg1, arg2);
        }
    }

    // 780 obf: bootstrap.vj._bpx
    method_3382(arg0: number, arg1: number): void {
        const var1 = this.method_3383(arg0, arg1);
        let var2 = this.method_3384(var1, field_6046);
        this.arrayBufferDataShort[this.field_3734 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] = var1[1];
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] =
            var2[1] - (this.method_3373 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3734 += 2;
        const var3 = this.method_3378(arg0, arg1);
        var2 = this.method_3383(arg0, arg1 + 1);
        this.method_3384(var2);
        this.arrayBufferDataShort[this.field_3734 / 2] = var2[1];
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] =
            var2[1] - (this.method_3373 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3734 += 2;
        var2 = this.method_3383(arg0 + 1, arg1);
        this.method_3384(var2);
        this.arrayBufferDataShort[this.field_3734 / 2] = var2[1];
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] =
            var2[1] - (this.method_3373 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3734 += 2;
        var2 = this.method_3383(arg0, arg1 - 1);
        this.method_3384(var2);
        this.arrayBufferDataShort[this.field_3734 / 2] = var2[1];
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] =
            var2[1] - (this.method_3373 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3734 += 2;
        var2 = this.method_3383(arg0 - 1, arg1);
        this.method_3384(var2);
        this.arrayBufferDataShort[this.field_3734 / 2] = var2[1];
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] =
            var2[1] - (this.method_3373 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3734 += 2;
        this.arrayBufferDataShort[this.field_3734 / 2] = var3;
        this.field_3734 += 2;
        this.field_3734 += 2;
    }

    // 780 obf: bootstrap.vj._wgm
    method_3383(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_6045[0] = arg0 * this.waterPatch.gridSize - var1;
        field_6045[2] = arg1 * this.waterPatch.gridSize - var2;
        field_6045[1] = 0;
        return field_6045;
    }

    // 780 obf: bootstrap.vj._wgo
    method_3384(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.method_38(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 780 obf: bootstrap.vj._bqa
    method_617(): void {
        this.field_1084 = this.arrayBufferData!.byteLength;
        this.field_1085 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_266.gl.createBuffer();
        this.field_266.gl.bindBuffer(this.field_266.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_266.gl.bufferData(this.field_266.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_266.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_266.gl.createBuffer();
        this.field_266.gl.bindBuffer(this.field_266.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_266.gl.bufferData(this.field_266.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_266.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_1146 = true;
    }

    // 780 obf: bootstrap.vj._ih
    method_707(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    method_707(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3728 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_514, method_4723);
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_703(EffectId.field_384);
        const var4 = var3.method_648();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_1105: unknown }).field_1105 = var3;
        (var1 as { field_3726: unknown }).field_3726 = var4;
        (var1 as { field_1112: unknown }).field_1112 = arg1;
        (var1 as { field_280: unknown }).field_280 = arg2;
        (var1 as { field_1109: unknown }).field_1109 = arg3;
        (var1 as { field_1110: unknown }).field_1110 = arg4;
        (var1 as { field_1111: unknown }).field_1111 = arg5;
        arg0.append(var1);
    }

    // 780 obf: bootstrap.vj._brk
    method_768(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_266.gl;
        if (!this.field_3728) {
            this.method_3379();
        }
        if (!this.field_3728) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_735(EffectId.field_385);
        const var4 = var2!.method_178(EffectId.field_385);
        const var5 = var2!.method_178(EffectId.field_291);
        const var6 = var2!.method_732();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_949()) {
            return;
        }
        this.field_266.setBlendState(true);
        field_6051.method_179();
        field_6051.enable(EffectType.field_284);
        field_6051.enable(EffectType.field_285);
        field_6051.enable(EffectType.field_288);
        if (this.field_3729) {
            field_6051.enable(EffectType.field_318);
        }
        if (this.textureAtlasesInfo!.method_975()) {
            field_6051.enable(EffectType.field_289);
        }
        if (var2!.method_735(EffectId.field_313)) {
            field_6051.enable(EffectType.field_313);
        }
        if (var2!.method_735(EffectId.field_386)) {
            field_6051.enable(EffectType.field_295);
        }
        if (var2!.method_735(EffectId.field_385)) {
            field_6051.enable(EffectType.field_290);
            const var7 = var2!.method_703(EffectId.field_385);
            ShadowQuality.method_605(field_6051, var7.method_664());
        }
        if (ReflectionManager.method_732() && var6) {
            field_6051.enable(EffectType.field_307);
            field_6051.enable(EffectType.field_308);
        }
        field_6051.enable(EffectType.field_298);
        const var8 = ShaderManager.method_555(ShaderType.field_514.id, field_6051);
        const var9 = var8.method_137();
        const var10 = this.field_266.method_934();
        let var11 = this.field_1120[String(var9)];
        ShaderManager.method_564(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_1120[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.method_151(ShaderElement.field_182.id));
                var1.enableVertexAttribArray(var8.method_151(ShaderElement.field_194.id));
                var1.enableVertexAttribArray(var8.method_151(ShaderElement.field_195.id));
                var1.enableVertexAttribArray(var8.method_151(ShaderElement.field_196.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.method_151(ShaderElement.field_182.id), 4, var1.SHORT, false, field_6053, 0);
            var1.vertexAttribPointer(var8.method_151(ShaderElement.field_194.id), 4, var1.SHORT, false, field_6053, 8);
            var1.vertexAttribPointer(var8.method_151(ShaderElement.field_195.id), 4, var1.SHORT, false, field_6053, 16);
            var1.vertexAttribPointer(var8.method_151(ShaderElement.field_196.id), 1, var1.SHORT, false, field_6053, 24);
        }
        (arg1.method_988 as ((arg0: typeof var8) => void) & typeof arg1.method_988)(var8);
        var8.method_155(ShaderElement.field_65, arg2);
        quat4.method_41(this.waterPatch.rotation, this.field_3737);
        var8.method_155(ShaderElement.field_69, this.field_3737);
        var8.method_155(ShaderElement.field_175, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.field_288)) {
            (
                TextureAtlasManager.method_968 as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.method_968
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_283) || var9.isEnabled(EffectType.field_284)) {
            var2!.method_704(var8);
            if (var9.isEnabled(EffectType.field_285)) {
                var8.method_155(ShaderElement.field_74, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.method_155(ShaderElement.field_150, arg4);
        } else {
            var8.method_155(ShaderElement.field_150, field_6044);
        }
        if (var9.isEnabled(EffectType.field_290)) {
            const var12 = var2!.method_703(EffectId.field_385);
            var8.method_155(ShaderElement.field_86, var12.method_671());
            var12.method_674(var8);
        }
        if (var9.isEnabled(EffectType.field_307)) {
            const var13 = ReflectionManager.method_935();
            const var14 = ReflectionManager.method_936();
            field_6050[0] = var13 / this.field_266.field_1265 / var13;
            field_6050[1] = var14 / this.field_266.field_1266 / var14;
            var8.method_155(ShaderElement.field_128, field_6050);
            (ReflectionManager.method_951 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_951)(var8);
            (ReflectionManager.method_952 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_952)(var8);
        }
        if (var9.isEnabled(EffectType.field_313)) {
            var2!.method_736(EffectId.field_313, var8);
        }
        if (var9.isEnabled(EffectType.field_298)) {
            var2!.method_736(EffectId.field_387, var8);
        }
        if (var9.isEnabled(EffectType.field_295)) {
            var2!.method_736(EffectId.field_386, var8);
        }
        var8.method_155(ShaderElement.field_146, arg0);
        var8.method_155(ShaderElement.field_151, this.field_3727);
        var8.method_155(ShaderElement.field_152, this.waterPatch.waveAmplitude);
        var8.method_155(ShaderElement.field_163, this.waterPatch.wavelength / (Math.PI * 2));
        var8.method_155(ShaderElement.field_153, this.waterPatch.baseRgba / 256);
        var8.method_155(ShaderElement.field_154, this.waterPatch.gridSize);
        var8.method_155(ShaderElement.field_158, this.waterPatch.edgeFadeDistance);
        var8.method_155(ShaderElement.field_159, this.waterPatch.opacityDepth);
        var8.method_155(ShaderElement.field_164, this.waterPatch.waveDepth);
        var8.method_155(ShaderElement.field_160, this.waterPatch.foamDepth);
        var8.method_155(ShaderElement.field_161, this.foamRgba);
        if (var9.isEnabled(EffectType.field_307) || var9.isEnabled(EffectType.field_308)) {
            var8.method_155(ShaderElement.field_165, this.waterPatch.normalStrength);
        } else {
            var8.method_155(ShaderElement.field_166, this.waterPatch.normalStrength);
        }
        var8.method_155(ShaderElement.field_173, this.waterPatch.heightOffset);
        var8.method_155(ShaderElement.field_171, this.waterPatch.specularShininess);
        var8.method_155(ShaderElement.field_172, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.field_307)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_938() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.method_155(ShaderElement.field_174, var15 * ReflectionManager.method_940());
        }
        var8.method_155(ShaderElement.field_162, this.waterPatch.reflectionStrength);
        var8.method_155(ShaderElement.field_167, this.waterPatch.fresnelBias);
        var8.method_155(ShaderElement.field_168, this.method_3385(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.method_155(ShaderElement.field_130, this.waterColour);
        var8.method_155(ShaderElement.field_131, this.waterPatch.colourEndDistance);
        var8.method_155(ShaderElement.field_132, this.waterPatch.colourStartDistance);
        if (this.field_3730 !== undefined) {
            var8.method_155(ShaderElement.field_155, this.field_3730);
        }
        if (this.field_3731 !== undefined) {
            var8.method_155(ShaderElement.field_156, this.field_3731);
        }
        if (this.field_3732 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_3732[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.method_155(ShaderElement.field_157, this.field_3732);
        }
        if (this.field_3733 !== undefined) {
            var8.method_155(ShaderElement.field_169, this.field_3733);
        }
        var8.method_155(ShaderElement.field_68, this.waterPatch.flowRotation);
        this.field_266.method_701();
        var1.drawElements(this.field_266.field_1068 as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_266.method_702();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_266.method_986();
        this.field_266.method_987(this.faceCount);
        this.field_266.method_571();
    }

    // 780 obf: bootstrap.vj._wgw
    method_3385(arg0: number): number {
        if (this.blendDuration === 0 || this.secondaryDiffuseMaterialId === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 780 obf: bootstrap.vj._bcy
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

    // 780 obf: bootstrap.vj._iq
    method_607(): void {
        if (this.field_266 !== undefined) {
            const var1 = this.field_266.method_934();
            if (var1 !== undefined) {
                for (const var2 in this.field_1120) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_1120[var2]);
                }
                this.field_1120 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.method_607();
        }
        if (this.field_1146) {
            this.field_266.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_266.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 780 obf: bootstrap.vj._bof
    method_602(): number {
        if (this.field_1146) {
            let var1 = 0;
            var1 += this.field_1084;
            var1 += this.field_1085;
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 780 obf: bootstrap.vj.n
class WaterPatchRendererNInstanceImpl {
    // 780 obf: bootstrap.vj.n._bqb
    shaderTypeID: number;
    // 780 obf: bootstrap.vj.n._bzl
    patchData: { method_768: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 780 obf: bootstrap.vj.n._bqf
    field_1105: { method_650: (arg0: undefined) => void } | undefined;
    // 780 obf: bootstrap.vj.n._wgq
    field_3726: undefined;
    // 780 obf: bootstrap.vj.n._uwy
    field_1112: undefined;
    // 780 obf: bootstrap.vj.n._bqh
    field_280: undefined;
    // 780 obf: bootstrap.vj.n._bqj
    field_1109: undefined;
    // 780 obf: bootstrap.vj.n._bql
    field_1110: undefined;
    // 780 obf: bootstrap.vj.n._bqm
    field_1111: undefined;
    // 780 obf: bootstrap.gi._duw
    field_793: unknown;
    // 780 obf: bootstrap.gi._brh
    drawEyeDepth!: number;
    // 780 obf: bootstrap.gi._fwm
    field_909!: boolean;
    // 780 obf: bootstrap.gi._ofu
    field_910!: number;
    // 780 obf: bootstrap.gi._fwn
    field_911!: boolean;

    // 780 obf: bootstrap.vj.n.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: WaterPatchRendererNInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_514.id;
        this.patchData = undefined;
        this.field_1105 = undefined;
        this.field_3726 = undefined;
        this.field_1112 = undefined;
        this.field_280 = undefined;
        this.field_1109 = undefined;
        this.field_1110 = undefined;
        this.field_1111 = undefined;
    }

    // 780 obf: bootstrap.vj.n._bce
    execute(): void {
        this.field_1105!.method_650(this.field_3726);
        this.patchData!.method_768(this.field_1112, this.field_280, this.field_1109, this.field_1110, this.field_1111);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: bootstrap.vj.g
const method_4723 = () => {
    return new WaterPatchRendererNInstanceImpl();
};

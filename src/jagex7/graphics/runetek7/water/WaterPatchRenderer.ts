import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { class_55 } from '../../../unidentified/class_55';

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

// 831 obf: bootstrap.sd.o
type WaterPatchRendererOInstance = WaterPatchRendererOInstanceImpl;

// Candidate method: _bqz = addVertex
// Candidate method: _bre = uploadState
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.sd.n
const field_5985 = new Float32Array(4);
// 831 obf: bootstrap.sd.m
const field_5986 = vec3.create();
// 831 obf: bootstrap.sd.d
const field_5987 = vec3.create();
// 831 obf: bootstrap.sd.b
const field_5988 = mat3_.create();
// 831 obf: bootstrap.sd.a
const field_5989 = mat4.create();
// 831 obf: bootstrap.sd.e
const field_5990 = quat4.create();
// 831 obf: bootstrap.sd.g
const field_5991 = new Float32Array(2);
// 831 obf: bootstrap.sd.i
const field_5992 = new EffectList();
// 831 obf: bootstrap.sd.k
const field_5993 = Math.pow(2, 16) - 1;
// 831 obf: bootstrap.sd.c
let field_5994 = 0;
field_5994 += 8;
field_5994 += 8;
field_5994 += 8;
field_5994 += 2;
field_5994 += 2;
// 831 obf: bootstrap.sd
export class WaterPatchRenderer {
    // 831 obf: bootstrap.sd._bh
    field_936!: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_840: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
        field_1540: number;
        field_1541: number;
        method_564: () => void;
        field_1348: unknown;
        method_565: () => void;
        method_841: () => void;
        method_842: (arg0: number) => void;
        method_484: () => void;
    };
    // 831 obf: bootstrap.sd._xwa
    hasVisibleSurface: boolean | number;
    // 831 obf: bootstrap.sd._ljs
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
    // 831 obf: bootstrap.sd._lju
    method_2576: unknown;
    // 831 obf: bootstrap.sd._bom
    field_1128: null;
    // 831 obf: bootstrap.sd._hxt
    locationWidth: unknown;
    // 831 obf: bootstrap.sd._hxv
    locationLength: unknown;
    // 831 obf: bootstrap.sd._xbz
    field_3044!: number;
    // 831 obf: bootstrap.sd._xcb
    field_3045!: number;
    // 831 obf: bootstrap.sd._fhb
    foamRgba: Float32Array;
    // 831 obf: bootstrap.sd._fhk
    waterColour: Float32Array;
    // 831 obf: bootstrap.sd._xwk
    field_3046!: number[];
    // 831 obf: bootstrap.sd._fht
    diffuseMaterialId!: class_55;
    // 831 obf: bootstrap.sd._fhw
    secondaryDiffuseMaterialId!: class_55;
    // 831 obf: bootstrap.sd._fhy
    blendDuration!: number;
    // 831 obf: bootstrap.sd._fia
    foamMaterialId!: class_55;
    // 831 obf: bootstrap.sd._fie
    blendMaskMaterialId!: class_55;
    // 831 obf: bootstrap.sd._fih
    blendMaskSpeed: unknown;
    // 831 obf: bootstrap.sd._xwc
    field_3047: boolean;
    // 831 obf: bootstrap.sd._bot
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined;
    // 831 obf: bootstrap.sd._xwd
    field_3048: boolean;
    // 831 obf: bootstrap.sd._xwl
    field_3049!: Float32Array;
    // 831 obf: bootstrap.sd._xwm
    field_3050!: Float32Array;
    // 831 obf: bootstrap.sd._xwn
    field_3051!: Float32Array;
    // 831 obf: bootstrap.sd._xwo
    field_3052!: Float32Array;
    // 831 obf: bootstrap.sd._bor
    faceCount: number;
    // 831 obf: bootstrap.sd._bou
    arrayBufferData: ArrayBuffer | null;
    // 831 obf: bootstrap.sd._bov
    field_1346!: number;
    // 831 obf: bootstrap.sd._box
    arrayBufferId!: WebGLBuffer | null;
    // 831 obf: bootstrap.sd._gbi
    indexBufferData: ArrayBuffer | null;
    // 831 obf: bootstrap.sd._gbk
    field_1347!: number;
    // 831 obf: bootstrap.sd._gch
    indexBufferId!: WebGLBuffer | null;
    // 831 obf: bootstrap.sd._boq
    field_1510: boolean;
    // 831 obf: bootstrap.sd._xwe
    field_3053: number;
    // 831 obf: bootstrap.sd._bpj
    arrayBufferDataShort!: Int16Array;
    // 831 obf: bootstrap.sd._xwy
    field_3054!: Uint16Array;
    // 831 obf: bootstrap.sd._xwg
    field_3055: number;
    // 831 obf: bootstrap.sd._boy
    field_1359!: Record<string, unknown>;
    // 831 obf: bootstrap.sd._xwh
    field_3056: Float32Array;
    // 831 obf: bootstrap.cad._eyf
    method_178!: typeof RenderResource.prototype.method_178;
    // 831 obf: bootstrap.cad._fxa
    method_181!: typeof RenderResource.prototype.method_181;
    // 831 obf: bootstrap.cad._khq
    method_417!: typeof RenderResource.prototype.method_417;
    // 831 obf: bootstrap.cad._khr
    method_418!: typeof RenderResource.prototype.method_418;
    // 831 obf: bootstrap.cad._khs
    method_419!: typeof RenderResource.prototype.method_419;
    // 831 obf: bootstrap.cad._elq
    method_180!: typeof RenderResource.prototype.method_180;
    // 831 obf: bootstrap.cad._khl
    field_1018: number | undefined;
    // 831 obf: bootstrap.cad._khm
    field_1019!: number;
    // 831 obf: bootstrap.cad._fwc
    field_1020!: number;
    // 831 obf: bootstrap.cad._kho
    field_1021!: boolean;

    // 831 obf: bootstrap.sd.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._ljs
        waterPatch?: unknown;
        // 831 obf: bootstrap._lju
        method_2576?: unknown;
        // 831 obf: bootstrap._bh
        field_936?: unknown;
        // 831 obf: bootstrap._bot
        textureAtlasesInfo?: unknown;
        // 831 obf: bootstrap._kat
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

        this.field_1128 = null;

        this.foamRgba = new Float32Array(4);
        this.waterColour = new Float32Array(3);

        this.field_3047 = false;
        this.textureAtlasesInfo = null;
        this.field_3048 = false;

        this.faceCount = 0;
        this.arrayBufferData = null;

        this.indexBufferData = null;

        this.field_1510 = false;
        this.field_3053 = 0;

        this.field_3055 = 0;
        this.field_1359 = {};
        this.method_21(arg0);
        this.field_3056 = mat3_.create();
        (BrowserRuntime.method_36 as (arg0: WaterPatchRenderer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_860
        );
    }

    // 831 obf: bootstrap.sd._bg
    method_21(arg0: {
        // 831 obf: bootstrap._ljs
        waterPatch?: unknown;
        // 831 obf: bootstrap._lju
        method_2576?: unknown;
        // 831 obf: bootstrap._bh
        field_936?: unknown;
        // 831 obf: bootstrap._bot
        textureAtlasesInfo?: unknown;
        // 831 obf: bootstrap._kat
        serializedModel?: {
            hasVisibleSurface: unknown;
            waterPatch: unknown;
            faceCount: number;
            arrayBufferData: ArrayBuffer;
            indexBufferData: ArrayBuffer;
            textureAtlasesInfo: unknown;
        };
    }): void {
        if (arg0.waterPatch !== undefined && arg0.method_2576 !== undefined) {
            this.field_936 = arg0.field_936 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_840: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1540: number;
                field_1541: number;
                method_564: () => void;
                field_1348: unknown;
                method_565: () => void;
                method_841: () => void;
                method_842: (arg0: number) => void;
                method_484: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_756(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_756(this.waterPatch.florMaterial2);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_756(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_756(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.method_2576 = arg0.method_2576;
            this.method_2577();
            this.method_2582();
        } else if (arg0.field_936 !== undefined && arg0.serializedModel !== undefined) {
            this.field_936 = arg0.field_936 as {
                gl: WebGLRenderingContext;
                setBlendState: (arg0: boolean) => void;
                method_840: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
                field_1540: number;
                field_1541: number;
                method_564: () => void;
                field_1348: unknown;
                method_565: () => void;
                method_841: () => void;
                method_842: (arg0: number) => void;
                method_484: () => void;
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
            this.diffuseMaterialId = MaterialManager.method_756(this.waterPatch.diffuseMaterialId);
            this.secondaryDiffuseMaterialId = MaterialManager.method_756(this.waterPatch.secondaryDiffuseMaterialId);
            this.blendDuration = this.waterPatch.blendDuration;
            this.foamMaterialId = MaterialManager.method_756(this.waterPatch.foamMaterialId);
            this.blendMaskMaterialId = MaterialManager.method_756(this.waterPatch.blendMaskMaterialId);
            this.blendMaskSpeed = this.waterPatch.blendMaskSpeed;
            this.field_3047 = true;
            this.method_2577();
            this.method_446();
        } else {
            throw new Error('944 ');
        }
    }

    // 831 obf: bootstrap.sd._xwj
    method_2577(): void {
        this.field_3046 = [this.waterPatch.flowX * TextureAtlasSettings.field_892, this.waterPatch.flowZ * TextureAtlasSettings.field_892];
        this.foamRgba[0] = (this.waterPatch.foamRgba >> 24) & 255;
        this.foamRgba[1] = (this.waterPatch.foamRgba >> 16) & 255;
        this.foamRgba[2] = (this.waterPatch.foamRgba >> 8) & 255;
        this.foamRgba[3] = this.waterPatch.foamRgba & 255;
        if (this.diffuseMaterialId !== undefined) {
            let var1 = this.textureAtlasesInfo!.method_824() as TextureAtlas;
            if (this.diffuseMaterialId.method_744() && TextureManager.method_435()) {
                var1 = this.textureAtlasesInfo!.method_825() as TextureAtlas;
            }
            if (var1 !== undefined) {
                if (this.diffuseMaterialId.method_678() !== -1) {
                    this.field_3048 = true;
                }
                this.field_3049 = new Float32Array([
                    this.diffuseMaterialId.getSize() * TextureAtlasSettings.field_892,
                    var1.method_771(this.diffuseMaterialId.method_678()),
                    var1.method_771(this.diffuseMaterialId.method_681()),
                    this.waterPatch.materialScale / TextureAtlasSettings.field_892
                ]);
            }
        }
        if (this.secondaryDiffuseMaterialId !== undefined) {
            let var2 = this.textureAtlasesInfo!.method_824() as TextureAtlas;
            if (this.secondaryDiffuseMaterialId.method_744() && TextureManager.method_435()) {
                var2 = this.textureAtlasesInfo!.method_825() as TextureAtlas;
            }
            if (var2 !== undefined) {
                if (this.secondaryDiffuseMaterialId.method_678() !== -1) {
                    this.field_3048 = true;
                }
                this.field_3050 = new Float32Array([
                    this.secondaryDiffuseMaterialId.getSize() * TextureAtlasSettings.field_892,
                    var2.method_771(this.secondaryDiffuseMaterialId.method_678()),
                    var2.method_771(this.secondaryDiffuseMaterialId.method_681()),
                    this.waterPatch.secondaryMaterialScale / TextureAtlasSettings.field_892
                ]);
            }
        }
        if (this.foamMaterialId !== undefined) {
            let var3 = this.textureAtlasesInfo!.method_824() as TextureAtlas;
            if (this.foamMaterialId.method_744() && TextureManager.method_435()) {
                var3 = this.textureAtlasesInfo!.method_825() as TextureAtlas;
            }
            if (var3 !== undefined) {
                this.field_3051 = new Float32Array([
                    this.foamMaterialId.getSize() * TextureAtlasSettings.field_892,
                    var3.method_771(this.foamMaterialId.method_678()),
                    var3.method_771(this.foamMaterialId.method_681()),
                    1 / this.waterPatch.foamMaterialScale / TextureAtlasSettings.field_892
                ]);
            }
        }
        if (this.blendMaskMaterialId !== undefined) {
            let var4 = this.textureAtlasesInfo!.method_824() as TextureAtlas;
            if (this.blendMaskMaterialId.method_744() && TextureManager.method_435()) {
                var4 = this.textureAtlasesInfo!.method_825() as TextureAtlas;
            }
            if (var4 !== undefined) {
                this.field_3052 = new Float32Array([
                    this.blendMaskMaterialId.getSize() * TextureAtlasSettings.field_892,
                    var4.method_771(this.blendMaskMaterialId.method_678()),
                    var4.method_771(this.blendMaskMaterialId.method_681()),
                    this.waterPatch.blendMaskScale / TextureAtlasSettings.field_892
                ]);
            }
        }
    }

    // 831 obf: bootstrap.sd._xwq
    method_2578(): unknown {
        return this.waterPatch;
    }

    // 831 obf: bootstrap.sd._xwr
    method_2579(): boolean {
        return this.field_3047;
    }

    // 831 obf: bootstrap.sd._xws
    method_2580(arg0: number, arg1: number): number {
        const var1 = this.method_2586(arg0, arg1);
        this.method_2587(var1);
        const var2 = (this.method_2576 as (arg0: number, arg1: number) => unknown)(var1[0], var1[2]);
        return var1[1] + this.waterPatch.heightOffset - (var2 as number);
    }

    // 831 obf: bootstrap.sd._xwu
    method_2581(arg0: number, arg1: number): number {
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

    // 831 obf: bootstrap.sd._xww
    method_2582(): void {
        if (this.textureAtlasesInfo === null) {
            this.textureAtlasesInfo = TextureAtlasManager.method_820([
                this.waterPatch.diffuseMaterialId,
                this.waterPatch.secondaryDiffuseMaterialId,
                this.waterPatch.foamMaterialId,
                this.waterPatch.blendMaskMaterialId
            ]) as TextureAtlasesInfo | null | undefined;
        }
        this.field_3044 = Math.floor(this.waterPatch.width / this.waterPatch.gridSize) + 2;
        this.field_3045 = Math.floor(this.waterPatch.length / this.waterPatch.gridSize) + 2;
        this.arrayBufferData = new ArrayBuffer(this.field_3044 * this.field_3045 * field_5994);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.indexBufferData = new ArrayBuffer(this.field_3044 * this.field_3045 * 2 * 3 * 2);
        this.field_3054 = new Uint16Array(this.indexBufferData);
        this.hasVisibleSurface = false;
        if (this.waterPatch.waveAmplitude !== 0) {
            for (let var1 = 0; var1 < this.field_3044; ++var1) {
                for (let var2 = 0; var2 < this.field_3045; ++var2) {
                    if (!this.hasVisibleSurface) {
                        this.hasVisibleSurface = +this.hasVisibleSurface | +(this.method_2580(var1, var2) >= 0);
                    }
                    this.method_2585(var1, var2);
                    if (var1 < this.field_3044 - 1 && var2 < this.field_3045 - 1) {
                        this.field_3054[this.faceCount * 3 + 0] = var1 * this.field_3045 + var2;
                        this.field_3054[this.faceCount * 3 + 1] = (var1 + 1) * this.field_3045 + var2;
                        this.field_3054[this.faceCount * 3 + 2] = var1 * this.field_3045 + var2 + 1;
                        this.faceCount++;
                        this.field_3054[this.faceCount * 3 + 0] = (var1 + 1) * this.field_3045 + var2;
                        this.field_3054[this.faceCount * 3 + 1] = (var1 + 1) * this.field_3045 + var2 + 1;
                        this.field_3054[this.faceCount * 3 + 2] = var1 * this.field_3045 + var2 + 1;
                        this.faceCount++;
                    }
                }
            }
        } else {
            const var3 = new ArrayBuffer(this.field_3044 * this.field_3045 * 2);
            const var4 = new Uint16Array(var3);
            const var5 = new ArrayBuffer(this.field_3044 * this.field_3045);
            for (let var6 = 0; var6 < this.field_3044; ++var6) {
                for (let var7 = 0; var7 < this.field_3045; ++var7) {
                    const var8 = this.method_2580(var6, var7);
                    this.hasVisibleSurface = +this.hasVisibleSurface | +(var8 >= 0);
                    const var9 = this.method_2581(var6, var7);
                    const var10 = var8 < 0 || var8 <= this.waterPatch.opacityDepth * 8 || var9 <= this.waterPatch.edgeFadeDistance * 1.5;
                    (var5 as typeof var5 & boolean[])[var6 * this.field_3045 + var7] = !var10;
                    var4[var6 * this.field_3045 + var7] = field_5993;
                }
            }
            this.method_2583(var4, var5, 0, this.field_3044, 0, this.field_3045);
        }
        if (this.field_936 !== undefined) {
            this.method_446();
        }
        this.field_3047 = true;
    }

    // 831 obf: bootstrap.sd._xxa
    method_2583(arg0: Uint16Array, arg1: ArrayBuffer, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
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
                    if (var6 <= 0 || var6 >= this.field_3044) {
                        var1 = false;
                        continue;
                    }
                    for (let var7 = arg4; var7 <= arg5; var7++) {
                        if (var7 <= 0 || var7 >= this.field_3045) {
                            var1 = false;
                            break;
                        }
                        if (!(arg1 as typeof arg1 & unknown[])[var6 * this.field_3045 + var7]) {
                            var1 = false;
                            break;
                        }
                    }
                }
            } else {
                var1 = var4 === 1 && var5 === 1;
            }
            if (var1) {
                this.method_2584(arg0, arg2, arg4);
                this.method_2584(arg0, arg3, arg4);
                this.method_2584(arg0, arg2, arg5);
                this.method_2584(arg0, arg3, arg5);
                this.field_3054[this.faceCount * 3 + 0] = arg0[arg2 * this.field_3045 + arg4];
                this.field_3054[this.faceCount * 3 + 1] = arg0[arg3 * this.field_3045 + arg4];
                this.field_3054[this.faceCount * 3 + 2] = arg0[arg2 * this.field_3045 + arg5];
                this.faceCount++;
                this.field_3054[this.faceCount * 3 + 0] = arg0[arg3 * this.field_3045 + arg4];
                this.field_3054[this.faceCount * 3 + 1] = arg0[arg3 * this.field_3045 + arg5];
                this.field_3054[this.faceCount * 3 + 2] = arg0[arg2 * this.field_3045 + arg5];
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

    // 831 obf: bootstrap.sd._xxc
    method_2584(arg0: Uint16Array, arg1: number, arg2: number): void {
        if (arg0[arg1 * this.field_3045 + arg2] === field_5993) {
            arg0[arg1 * this.field_3045 + arg2] = this.field_3053 / field_5994;
            this.method_2585(arg1, arg2);
        }
    }

    // 831 obf: bootstrap.sd._bqz
    method_2585(arg0: number, arg1: number): void {
        const var1 = this.method_2586(arg0, arg1);
        let var2 = this.method_2587(var1, field_5987);
        this.arrayBufferDataShort[this.field_3053 / 2] = Math.round(var1[0] / this.waterPatch.gridSize);
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] = var1[1];
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] = Math.round(var1[2] / this.waterPatch.gridSize);
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] =
            var2[1] - (this.method_2576 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3053 += 2;
        const var3 = this.method_2581(arg0, arg1);
        var2 = this.method_2586(arg0, arg1 + 1);
        this.method_2587(var2);
        this.arrayBufferDataShort[this.field_3053 / 2] = var2[1];
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] =
            var2[1] - (this.method_2576 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3053 += 2;
        var2 = this.method_2586(arg0 + 1, arg1);
        this.method_2587(var2);
        this.arrayBufferDataShort[this.field_3053 / 2] = var2[1];
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] =
            var2[1] - (this.method_2576 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3053 += 2;
        var2 = this.method_2586(arg0, arg1 - 1);
        this.method_2587(var2);
        this.arrayBufferDataShort[this.field_3053 / 2] = var2[1];
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] =
            var2[1] - (this.method_2576 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3053 += 2;
        var2 = this.method_2586(arg0 - 1, arg1);
        this.method_2587(var2);
        this.arrayBufferDataShort[this.field_3053 / 2] = var2[1];
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] =
            var2[1] - (this.method_2576 as (arg0: number, arg1: number) => number)(var2[0], var2[2]);
        this.field_3053 += 2;
        this.arrayBufferDataShort[this.field_3053 / 2] = var3;
        this.field_3053 += 2;
        this.field_3053 += 2;
    }

    // 831 obf: bootstrap.sd._xxe
    method_2586(arg0: number, arg1: number): Float32Array {
        let var1 = this.waterPatch.width / 2;
        var1 = Math.floor(var1 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        let var2 = this.waterPatch.length / 2;
        var2 = Math.floor(var2 / this.waterPatch.gridSize) * this.waterPatch.gridSize;
        field_5986[0] = arg0 * this.waterPatch.gridSize - var1;
        field_5986[2] = arg1 * this.waterPatch.gridSize - var2;
        field_5986[1] = 0;
        return field_5986;
    }

    // 831 obf: bootstrap.sd._xxf
    method_2587(arg0: Float32Array, arg1?: Float32Array): Float32Array {
        if (arg1 === undefined) {
            arg1 = arg0;
        }
        quat4.method_368(this.waterPatch.rotation, arg0, arg1);
        arg1[1] += this.waterPatch.patchOrigin[1];
        return arg1;
    }

    // 831 obf: bootstrap.sd._bre
    method_446(): void {
        this.field_1346 = this.arrayBufferData!.byteLength;
        this.field_1347 = this.indexBufferData!.byteLength;
        this.arrayBufferId = this.field_936.gl.createBuffer();
        this.field_936.gl.bindBuffer(this.field_936.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.field_936.gl.bufferData(this.field_936.gl.ARRAY_BUFFER, this.arrayBufferData, this.field_936.gl.STATIC_DRAW);
        this.arrayBufferData = null;
        this.indexBufferId = this.field_936.gl.createBuffer();
        this.field_936.gl.bindBuffer(this.field_936.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        this.field_936.gl.bufferData(this.field_936.gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, this.field_936.gl.STATIC_DRAW);
        this.indexBufferData = null;
        this.field_1510 = true;
    }

    // 831 obf: bootstrap.sd._it
    method_569(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): undefined;
    method_569(
        this: WaterPatchRenderer,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3047 && !this.hasVisibleSurface) {
            return;
        }
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_978, method_4774);
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_144(EffectId.field_643);
        const var4 = var3.method_503();
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { patchData: WaterPatchRenderer }).patchData = this;
        (var1 as { field_1350: unknown }).field_1350 = var3;
        (var1 as { field_3043: unknown }).field_3043 = var4;
        (var1 as { field_1434: unknown }).field_1434 = arg1;
        (var1 as { field_1015: unknown }).field_1015 = arg2;
        (var1 as { field_1352: unknown }).field_1352 = arg3;
        (var1 as { field_1433: unknown }).field_1433 = arg4;
        (var1 as { field_1353: unknown }).field_1353 = arg5;
        arg0.append(var1);
    }

    // 831 obf: bootstrap.sd._bsm
    method_844(arg0: number, arg1: ViewTransforms, arg2: unknown, arg3?: unknown, arg4?: unknown): undefined {
        const var1 = this.field_936.gl;
        if (!this.field_3047) {
            this.method_2582();
        }
        if (!this.field_3047) {
            return;
        }
        if (!this.hasVisibleSurface) {
            return;
        }
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_602(EffectId.field_645);
        const var4 = var2!.method_356(EffectId.field_645);
        const var5 = var2!.method_356(EffectId.field_644);
        const var6 = var2!.method_597();
        if (var4) {
            return;
        }
        if (var5) {
            return;
        }
        if (ReflectionManager.method_914()) {
            return;
        }
        this.field_936.setBlendState(true);
        field_5992.method_154();
        field_5992.enable(EffectType.field_662);
        field_5992.enable(EffectType.field_663);
        field_5992.enable(EffectType.field_666);
        if (this.field_3048) {
            field_5992.enable(EffectType.field_693);
        }
        if (this.textureAtlasesInfo!.method_830()) {
            field_5992.enable(EffectType.field_667);
        }
        if (var2!.method_602(EffectId.field_658)) {
            field_5992.enable(EffectType.field_658);
        }
        if (var2!.method_602(EffectId.field_646)) {
            field_5992.enable(EffectType.field_672);
        }
        if (var2!.method_602(EffectId.field_645)) {
            field_5992.enable(EffectType.field_668);
            const var7 = var2!.method_144(EffectId.field_645);
            ShadowQuality.method_516(field_5992, var7.method_533());
        }
        if (ReflectionManager.method_597() && var6) {
            field_5992.enable(EffectType.field_683);
            field_5992.enable(EffectType.field_684);
        }
        field_5992.enable(EffectType.field_674);
        const var8 = ShaderManager.method_394(ShaderType.field_978.id, field_5992);
        const var9 = var8.method_398();
        const var10 = this.field_936.method_840();
        let var11 = this.field_1359[String(var9)];
        ShaderManager.method_431(var8, var10 === undefined || var11 === undefined);
        if (var11 !== undefined) {
            var10.bindVertexArrayOES(var11);
        } else {
            if (var10 !== undefined) {
                var11 = this.field_1359[String(var9)] = var10.createVertexArrayOES();
                var10.bindVertexArrayOES(var11);
                var1.enableVertexAttribArray(var8.method_412(ShaderElement.field_827.id));
                var1.enableVertexAttribArray(var8.method_412(ShaderElement.field_839.id));
                var1.enableVertexAttribArray(var8.method_412(ShaderElement.field_840.id));
                var1.enableVertexAttribArray(var8.method_412(ShaderElement.field_841.id));
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var8.method_412(ShaderElement.field_827.id), 4, var1.SHORT, false, field_5994, 0);
            var1.vertexAttribPointer(var8.method_412(ShaderElement.field_839.id), 4, var1.SHORT, false, field_5994, 8);
            var1.vertexAttribPointer(var8.method_412(ShaderElement.field_840.id), 4, var1.SHORT, false, field_5994, 16);
            var1.vertexAttribPointer(var8.method_412(ShaderElement.field_841.id), 1, var1.SHORT, false, field_5994, 24);
        }
        (arg1.method_861 as ((arg0: typeof var8) => void) & typeof arg1.method_861)(var8);
        var8.method_364(ShaderElement.field_710, arg2);
        quat4.method_370(this.waterPatch.rotation, this.field_3056);
        var8.method_364(ShaderElement.field_714, this.field_3056);
        var8.method_364(ShaderElement.field_820, this.waterPatch.patchOrigin[1]);
        if (var9.isEnabled(EffectType.field_666)) {
            (
                TextureAtlasManager.method_823 as ((arg0: TextureAtlasesInfo, arg1: typeof var8) => void) &
                    typeof TextureAtlasManager.method_823
            )(this.textureAtlasesInfo!, var8);
        }
        if (var9.isEnabled(EffectType.field_661) || var9.isEnabled(EffectType.field_662)) {
            var2!.method_566(var8);
            if (var9.isEnabled(EffectType.field_663)) {
                var8.method_364(ShaderElement.field_719, this.waterPatch.specularFactor);
            }
        }
        if (arg4 !== undefined) {
            var8.method_364(ShaderElement.field_795, arg4);
        } else {
            var8.method_364(ShaderElement.field_795, field_5985);
        }
        if (var9.isEnabled(EffectType.field_668)) {
            const var12 = var2!.method_144(EffectId.field_645);
            var8.method_364(ShaderElement.field_731, var12.method_539());
            var12.method_542(var8);
        }
        if (var9.isEnabled(EffectType.field_683)) {
            const var13 = ReflectionManager.method_900();
            const var14 = ReflectionManager.method_901();
            field_5991[0] = var13 / this.field_936.field_1540 / var13;
            field_5991[1] = var14 / this.field_936.field_1541 / var14;
            var8.method_364(ShaderElement.field_773, field_5991);
            (ReflectionManager.method_916 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_916)(var8);
            (ReflectionManager.method_917 as ((arg0: typeof var8) => void) & typeof ReflectionManager.method_917)(var8);
        }
        if (var9.isEnabled(EffectType.field_658)) {
            var2!.method_603(EffectId.field_658, var8);
        }
        if (var9.isEnabled(EffectType.field_674)) {
            var2!.method_603(EffectId.field_647, var8);
        }
        if (var9.isEnabled(EffectType.field_672)) {
            var2!.method_603(EffectId.field_646, var8);
        }
        var8.method_364(ShaderElement.field_791, arg0);
        var8.method_364(ShaderElement.field_796, this.field_3046);
        var8.method_364(ShaderElement.field_797, this.waterPatch.waveAmplitude);
        var8.method_364(ShaderElement.field_808, this.waterPatch.wavelength / (Math.PI * 2));
        var8.method_364(ShaderElement.field_798, this.waterPatch.baseRgba / 256);
        var8.method_364(ShaderElement.field_799, this.waterPatch.gridSize);
        var8.method_364(ShaderElement.field_803, this.waterPatch.edgeFadeDistance);
        var8.method_364(ShaderElement.field_804, this.waterPatch.opacityDepth);
        var8.method_364(ShaderElement.field_809, this.waterPatch.waveDepth);
        var8.method_364(ShaderElement.field_805, this.waterPatch.foamDepth);
        var8.method_364(ShaderElement.field_806, this.foamRgba);
        if (var9.isEnabled(EffectType.field_683) || var9.isEnabled(EffectType.field_684)) {
            var8.method_364(ShaderElement.field_810, this.waterPatch.normalStrength);
        } else {
            var8.method_364(ShaderElement.field_811, this.waterPatch.normalStrength);
        }
        var8.method_364(ShaderElement.field_818, this.waterPatch.heightOffset);
        var8.method_364(ShaderElement.field_816, this.waterPatch.specularShininess);
        var8.method_364(ShaderElement.field_817, this.waterPatch.sunColour);
        if (var9.isEnabled(EffectType.field_683)) {
            let var15 = 1 - Math.abs(ReflectionManager.method_903() - this.waterPatch.patchOrigin[1]) / 256;
            if (var15 < 0) {
                var15 = 0;
            } else if (var15 > 0) {
                var15 = 1;
            }

            var8.method_364(ShaderElement.field_819, var15 * ReflectionManager.method_905());
        }
        var8.method_364(ShaderElement.field_807, this.waterPatch.reflectionStrength);
        var8.method_364(ShaderElement.field_812, this.waterPatch.fresnelBias);
        var8.method_364(ShaderElement.field_813, this.method_2588(arg0));
        this.waterColour[0] = ((this.waterPatch.waterColour >> 16) & 255) / 255;
        this.waterColour[1] = ((this.waterPatch.waterColour >> 8) & 255) / 255;
        this.waterColour[2] = (this.waterPatch.waterColour & 255) / 255;
        var8.method_364(ShaderElement.field_775, this.waterColour);
        var8.method_364(ShaderElement.field_776, this.waterPatch.colourEndDistance);
        var8.method_364(ShaderElement.field_777, this.waterPatch.colourStartDistance);
        if (this.field_3049 !== undefined) {
            var8.method_364(ShaderElement.field_800, this.field_3049);
        }
        if (this.field_3050 !== undefined) {
            var8.method_364(ShaderElement.field_801, this.field_3050);
        }
        if (this.field_3051 !== undefined) {
            if (this.waterPatch.foamMaterialScale !== 0) {
                this.field_3051[3] = 1 / this.waterPatch.foamMaterialScale;
            }
            var8.method_364(ShaderElement.field_802, this.field_3051);
        }
        if (this.field_3052 !== undefined) {
            var8.method_364(ShaderElement.field_814, this.field_3052);
        }
        var8.method_364(ShaderElement.field_713, this.waterPatch.flowRotation);
        this.field_936.method_564();
        var1.drawElements(this.field_936.field_1348 as number, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
        this.field_936.method_565();
        if (var10 !== undefined) {
            var10.bindVertexArrayOES(null);
        }
        this.field_936.method_841();
        this.field_936.method_842(this.faceCount);
        this.field_936.method_484();
    }

    // 831 obf: bootstrap.sd._xxl
    method_2588(arg0: number): number {
        if (this.blendDuration === 0 || this.secondaryDiffuseMaterialId === undefined) {
            return 0;
        }
        let var1 = arg0 % (2 * this.blendDuration);
        if (var1 > this.blendDuration) {
            var1 = 2 * this.blendDuration - var1;
        }
        return var1 / this.blendDuration;
    }

    // 831 obf: bootstrap.sd._bdo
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

    // 831 obf: bootstrap.sd._je
    method_420(): void {
        if (this.field_936 !== undefined) {
            const var1 = this.field_936.method_840();
            if (var1 !== undefined) {
                for (const var2 in this.field_1359) {
                    (var1 as typeof var1 & { deleteVertexArrayOES: (arg0: unknown) => void }).deleteVertexArrayOES(this.field_1359[var2]);
                }
                this.field_1359 = {};
            }
        }
        if (this.textureAtlasesInfo !== null) {
            this.textureAtlasesInfo!.method_420();
        }
        if (this.field_1510) {
            this.field_936.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = null;
            this.field_936.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = null;
        } else {
            this.arrayBufferData = null;
            this.indexBufferData = null;
        }
    }

    // 831 obf: bootstrap.sd._bpa
    method_179(): number {
        if (this.field_1510) {
            let var1 = 0;
            var1 += this.field_1346;
            var1 += this.field_1347;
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
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 831 obf: bootstrap.sd.o
class WaterPatchRendererOInstanceImpl {
    // 831 obf: bootstrap.sd.o._brf
    shaderTypeID: number;
    // 831 obf: bootstrap.sd.o._cal
    patchData: { method_844: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: undefined) => void } | undefined;
    // 831 obf: bootstrap.sd.o._brj
    field_1350: { method_505: (arg0: undefined) => void } | undefined;
    // 831 obf: bootstrap.sd.o._xxh
    field_3043: undefined;
    // 831 obf: bootstrap.sd.o._wka
    field_1434: undefined;
    // 831 obf: bootstrap.sd.o._brm
    field_1015: undefined;
    // 831 obf: bootstrap.sd.o._brn
    field_1352: undefined;
    // 831 obf: bootstrap.sd.o._bro
    field_1433: undefined;
    // 831 obf: bootstrap.sd.o._brp
    field_1353: undefined;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth!: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105!: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106!: number;
    // 831 obf: bootstrap.bor._gct
    field_1107!: boolean;

    // 831 obf: bootstrap.sd.o.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: WaterPatchRendererOInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_978.id;
        this.patchData = undefined;
        this.field_1350 = undefined;
        this.field_3043 = undefined;
        this.field_1434 = undefined;
        this.field_1015 = undefined;
        this.field_1352 = undefined;
        this.field_1433 = undefined;
        this.field_1353 = undefined;
    }

    // 831 obf: bootstrap.sd.o._bcq
    execute(): void {
        this.field_1350!.method_505(this.field_3043);
        this.patchData!.method_844(this.field_1434, this.field_1015, this.field_1352, this.field_1433, this.field_1353);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.sd.h
const method_4774 = () => {
    return new WaterPatchRendererOInstanceImpl();
};

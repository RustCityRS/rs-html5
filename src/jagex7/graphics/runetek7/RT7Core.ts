import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ShaderHistory } from './materials/shaders/ShaderHistory';
import { mat4 } from '../../glMatrix/mat4';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import { Texture2D } from '../../hal/render/textures/Texture2D';
import { RenderResourceTracker } from './RenderResourceTracker';
import { AnimationManager } from './animation/AnimationManager';
import { EffectListPool } from './effects/EffectListPool';
import { EffectManager } from './effects/EffectManager';
import { GUIManager } from './gui/GUIManager';
import { MaterialManager } from './materials/MaterialManager';
import { ShaderElement } from './materials/shaders/ShaderElement';
import { ShaderManager } from './materials/shaders/ShaderManager';
import { ShaderType } from './materials/shaders/ShaderType';
import { TextureManager } from './materials/textures/TextureManager';
import { TextureUnits } from './materials/textures/TextureUnits';
import { BillboardManager } from './model/billboards/BillboardManager';
import { ParticleManager } from './particles/ParticleManager';
import { ReflectionManager } from './reflection/ReflectionManager';
import { DrawCommandPool } from './renderer/DrawCommandPool';
import { ScreenQuad } from './renderer/ScreenQuad';

// 858 obf: bootstrap.ec.d
let method_3326: (arg0: {
    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.ec.ae
let method_3327: (arg0?: unknown) => void;
// 858 obf: bootstrap.ec.T
let method_3328: () => void;
// 858 obf: bootstrap.ec.P
let method_3329: () => void;
// 858 obf: bootstrap.ec.M
let method_3330: () => void;
// 858 obf: bootstrap.ec.J
let method_3331: () => void;
// 858 obf: bootstrap.ec.x
let method_3332: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 858 obf: bootstrap.ec.S
let method_3333: () => void;
// 858 obf: bootstrap.ec.ab
let method_3334: () => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.ec.aa
let field_3426 = null;
// 858 obf: bootstrap.ec.R
let field_3427 = undefined;
// 858 obf: bootstrap.ec.O
let field_3428 = undefined;
// 858 obf: bootstrap.ec.N
let field_3429 = undefined;
// 858 obf: bootstrap.ec.L
let field_3430 = undefined;
// 858 obf: bootstrap.ec.K
let field_3431 = undefined;
// 858 obf: bootstrap.ec.ao
let field_3432 = undefined;
// 858 obf: bootstrap.ec.an
let field_3433 = undefined;
// 858 obf: bootstrap.ec.am
let field_3434 = undefined;
// 858 obf: bootstrap.ec.H
let field_3435 = undefined;
// 858 obf: bootstrap.ec.F
let field_3436 = undefined;
// 858 obf: bootstrap.ec.B
let field_3437 = undefined;
// 858 obf: bootstrap.ec.A
let field_3438 = -1;
// 858 obf: bootstrap.ec.z
let field_3439 = -1;
// 858 obf: bootstrap.ec.aF
let field_3440: {
    // 858 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 858 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 858 obf: bootstrap.ec.aw
let field_3441: {
    // 858 obf: bootstrap.getContext
    getContext: (
        arg0: string,
        arg1: {
            alpha: boolean;
            depth: boolean;
            stencil: boolean;
            antialias: boolean;
            premultipliedAlpha: boolean;
            preserveDrawingBuffer: boolean;
        }
    ) => WebGLRenderingContext | null;
    // 858 obf: bootstrap.width
    width: number;
    // 858 obf: bootstrap.height
    height: number;

    // 858 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 858 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 858 obf: bootstrap.ec.at
let field_3442: WebGLRenderingContext | null = null;
// 858 obf: bootstrap.ec.af
let field_3443 = false;
// 858 obf: bootstrap.ec.ah
let field_3444: {
    // 858 obf: bootstrap.data
    data: {
        extensions: {
            OES_vertex_array_object: unknown;
            OES_element_index_uint: unknown;
            OES_texture_float: unknown;
            OES_texture_float_linear: unknown;
            WEBGL_color_buffer_float: unknown;
            WEBKIT_WEBGL_depth_texture: unknown;
            WEBGL_depth_texture: unknown;
            WEBGL_lose_context: unknown;
        };
        params: { maxTextureSize: number; anisotropyMax: number };
    };
    // 858 obf: bootstrap.supported
    supported: unknown;
};
// 858 obf: bootstrap.ec.aJ
let field_3445: OES_vertex_array_object | null | undefined = undefined;

// 858 obf: bootstrap.ec.E
const field_3446 = undefined;

// 858 obf: bootstrap.ec.aj
const method_3338 = (): number => {
    if (field_3474 !== -1) {
        return field_3474;
    }
    return field_3441!.width;
};

// 858 obf: bootstrap.ec.ai
const method_3339 = (): number => {
    if (field_3475 !== -1) {
        return field_3475;
    }
    return field_3441!.height;
};

// 858 obf: bootstrap.ec.aH
// 858 obf: bootstrap.ec
export class RT7Core {
    private constructor() {}

    // 858 obf: bootstrap.ec._mfj
    static method_994(): boolean {
        return field_3444.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 858 obf: bootstrap.ec._mfk
    static getOESVaoExt(): OES_vertex_array_object | null | undefined {
        return field_3445;
    }

    // 858 obf: bootstrap.ec._mfl
    static isElementIndexUintSupported(): boolean {
        return field_3444.data.extensions.OES_element_index_uint !== undefined;
    }

    // 858 obf: bootstrap.ec._mfm
    static isTextureFloatSupported(): boolean {
        return (
            field_3444.data.extensions.OES_texture_float !== undefined && field_3444.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 858 obf: bootstrap.ec._mfo
    static isColourBufferFloatSupported(): boolean {
        return RT7Core.#method_3335() && field_3444.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 858 obf: bootstrap.ec.aB
    // 858 obf: bootstrap.ec._mfp
    static isDepthTextureSupported(): boolean {
        return (
            field_3444.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_3444.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 858 obf: bootstrap.ec._mfr
    static getTextureAnistropicFilter(): boolean {
        return RT7Core.#field_3448 !== null;
    }

    // 858 obf: bootstrap.ec._mft
    static method_161(): number {
        return RT7Core.#field_3449;
    }

    // 858 obf: bootstrap.ec._mfv
    static getMaxAnistropy(): number {
        return RT7Core.#field_3450;
    }

    // 858 obf: bootstrap.ec._mfx
    static getMaxAnisotropy(): number {
        return RT7Core.#field_3451;
    }

    // 858 obf: bootstrap.ec._mfy
    static method_995(arg0: number): void {
        RT7Core.#field_3451 = Math.max(RT7Core.#field_3449, Math.min(RT7Core.#field_3450, arg0));
        method_3334();
    }

    // 858 obf: bootstrap.ec._mfz
    static method_159(): boolean {
        return RT7Core.#field_3452;
    }

    // 858 obf: bootstrap.ec._mga
    static method_996(arg0: boolean): void {
        RT7Core.#field_3452 = arg0;
        method_3334();
    }

    // 858 obf: bootstrap.ec._mgc
    static method_160(): unknown {
        return RT7Core.#field_3448;
    }

    // 858 obf: bootstrap.ec._mgd
    static method_997(): boolean {
        return field_3444.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 858 obf: bootstrap.ec._mge
    static method_998(): void {
        if (RT7Core.#field_3453 !== undefined) {
            RT7Core.#field_3453.method_998();
        } else {
            throw new Error('1336 ');
        }
    }

    // 858 obf: bootstrap.ec._mgf
    static method_999(): void {
        if (RT7Core.#field_3453 !== undefined) {
            RT7Core.#field_3453.method_999();
        } else {
            throw new Error('1337 ');
        }
    }

    // 858 obf: bootstrap.ec._mgg
    static getMaxTextureSize(): number {
        return field_3444.data.params.maxTextureSize;
    }

    // 858 obf: bootstrap.ec._mgi
    static viewportX: number = -1;

    // 858 obf: bootstrap.ec._mgk
    static viewportY: number = -1;

    // 858 obf: bootstrap.ec.viewportWidth
    static viewportWidth: number = -1;

    // 858 obf: bootstrap.ec.viewportHeight
    static viewportHeight: number = -1;

    // 858 obf: bootstrap.ec._mgl
    static cliprectLeft: number = -1;

    // 858 obf: bootstrap.ec._mgm
    static clipRectTop: number = -1;

    // 858 obf: bootstrap.ec._mgn
    static clipRectRight: number = -1;

    // 858 obf: bootstrap.ec._mgp
    static clipRectBottom: number = -1;

    // 858 obf: bootstrap.ec._mgr
    static clipRectWidth: number = -1;

    // 858 obf: bootstrap.ec._mgs
    static clipRectHeight: number = -1;

    // 858 obf: bootstrap.ec._mgt
    static polygonMode: number = 0;

    // 858 obf: bootstrap.ec.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.polygonMode = arg0 ? field_3442!.LINE_STRIP : field_3442!.TRIANGLES;
    }

    // 858 obf: bootstrap.ec._mgv
    static isWireframe(): boolean {
        return RT7Core.polygonMode === field_3442!.LINE_STRIP;
    }

    // 858 obf: bootstrap.ec._mgx
    static field_1022: boolean = false;

    // 858 obf: bootstrap.ec._mgz
    static method_1000(arg0: boolean): void {
        RT7Core.field_1022 = arg0;
    }

    // 858 obf: bootstrap.ec._mhb
    static method_560(): boolean {
        return RT7Core.field_1022;
    }

    // 858 obf: bootstrap.ec._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._cqr
        texturesDiffusePngJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._cqs
        texturesHdrPngJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._cqt
        modelsJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._cqu
        spritesJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._cqv
        basesJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._mhc
        field_1019: unknown;
        // 858 obf: bootstrap._mhd
        field_601: unknown;
        // 858 obf: bootstrap._mhe
        field_602: unknown;
        // 858 obf: bootstrap._cqy
        materialsJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._cra
        configBillboardJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._crd
        configParticleJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._crf
        field_544: number;
        // 858 obf: bootstrap._crg
        field_545: number;
        // 858 obf: bootstrap._crm
        field_1020: unknown;
        // 858 obf: bootstrap._cqq
        field_1021: boolean;
        // 858 obf: bootstrap.antialias
        antialias: boolean;
        // 858 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 858 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 858 mapped synthetic member
        supersampling: boolean | undefined;
        // 858 obf: bootstrap._crh
        field_341: boolean;
        // 858 obf: bootstrap._cri
        field_342: ShaderHistory;
        // 858 obf: bootstrap._crk
        field_343: unknown;
    }): void {
        field_3426 = arg0.js5ResourceProvider;
        field_3427 = arg0.texturesDiffusePngJs5;
        field_3428 = arg0.texturesHdrPngJs5;
        field_3429 = arg0.modelsJs5;
        field_3430 = arg0.spritesJs5;
        field_3431 = arg0.basesJs5;
        field_3432 = arg0.field_1019;
        field_3433 = arg0.field_601;
        field_3434 = arg0.field_602;
        field_3435 = arg0.materialsJs5;
        field_3436 = arg0.configBillboardJs5;
        field_3437 = arg0.configParticleJs5;
        field_3438 = arg0.field_544;
        field_3439 = arg0.field_545;
        RT7Core.#field_3454 = arg0.field_1020 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1021) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_3444 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 858 obf: bootstrap.data
                    data: {
                        extensions: {
                            OES_vertex_array_object: unknown;
                            OES_element_index_uint: unknown;
                            OES_texture_float: unknown;
                            OES_texture_float_linear: unknown;
                            WEBGL_color_buffer_float: unknown;
                            WEBKIT_WEBGL_depth_texture: unknown;
                            WEBGL_depth_texture: unknown;
                            WEBGL_lose_context: unknown;
                        };
                        params: { maxTextureSize: number; anisotropyMax: number };
                    };
                    // 858 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_3444.supported) {
            throw new Error('1338 ');
        }
        field_3440 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_3441 as
            | {
                  // 858 obf: bootstrap.getContext
                  getContext: (
                      arg0: string,
                      arg1: {
                          alpha: boolean;
                          depth: boolean;
                          stencil: boolean;
                          antialias: boolean;
                          premultipliedAlpha: boolean;
                          preserveDrawingBuffer: boolean;
                      }
                  ) => WebGLRenderingContext | null;
                  // 858 obf: bootstrap.width
                  width: number;
                  // 858 obf: bootstrap.height
                  height: number;

                  // 858 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 858 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_3442 = field_3441!.getContext('webgl', var1) || field_3441!.getContext('experimental-webgl', var1);
        field_3441!.width = field_3440!.offsetWidth;
        field_3441!.height = field_3440!.offsetHeight;
        RT7Core.gl = field_3442;
        const viewportLimits = field_3442!.getParameter(field_3442!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_3442!.getParameter(field_3442!.MAX_TEXTURE_SIZE),
            field_3442!.getParameter(field_3442!.MAX_RENDERBUFFER_SIZE),
            viewportLimits[0],
            viewportLimits[1]
        );
        const supersampling = arg0.supersampling;
        RT7Core.getSceneScale = (width: number, height: number, antialiasing: unknown): number => {
            if (!(supersampling ?? antialiasing) || width <= 0 || height <= 0) {
                return 1;
            }
            return 2 * Math.max(width, height) <= targetLimit && width * height * 4 <= 4096 * 4096 ? 2 : 1;
        };
        field_3441!.addEventListener('webglcontextlost', method_3326);
        field_3441!.addEventListener('webglcontextrestored', method_3327);
        RT7Core.setViewport(0, 0, field_3441!.width, field_3441!.height);
        field_3445 = field_3442!.getExtension('OES_vertex_array_object');
        if (field_3445 === null) {
            field_3445 = undefined;
        }
        field_3442!.getExtension('OES_element_index_uint');
        field_3442!.getExtension('OES_texture_float');
        field_3442!.getExtension('OES_texture_float_linear');
        field_3442!.getExtension('WEBGL_color_buffer_float');
        field_3442!.getExtension('OES_standard_derivatives');
        field_3442!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_3442!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_3453 as
            | {
                  // 858 obf: bootstrap._mge
                  method_998: () => void;

                  // 858 obf: bootstrap._mgf
                  method_999: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_3442!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_3453 === null) {
            RT7Core.#field_3453 = undefined;
        }
        if (field_3444.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_3450 = field_3444.data.params.anisotropyMax;
            RT7Core.#field_3448 =
                field_3442!.getExtension('EXT_texture_filter_anisotropic') ||
                field_3442!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_3442!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_3450 > 1) {
                RT7Core.#field_3452 = true;
                RT7Core.#field_3449 = Math.min(RT7Core.#field_3449, RT7Core.#field_3450);
            } else {
                RT7Core.#field_3452 = false;
            }
        }
        field_3477 = new ScreenQuad(this);
        RenderResourceTracker.method_7();
        (
            ShaderManager.method_7 as ((arg0: {
                field_33: typeof RT7Core;
                field_341: boolean;
                field_342: unknown;
                field_343: unknown;
            }) => void) &
                typeof ShaderManager.method_7
        )({
            field_33: RT7Core,
            field_341: arg0.field_341,
            field_342: arg0.field_342,
            field_343: arg0.field_343
        });
        DrawCommandPool.method_7();
        EffectListPool.method_7();
        (
            MaterialManager.method_7 as ((arg0: { js5ResourceProvider: unknown; materialsJs5: unknown }) => void) &
                typeof MaterialManager.method_7
        )({
            js5ResourceProvider: field_3426,
            materialsJs5: field_3435
        });
        (
            TextureManager as typeof TextureManager & {
                method_7: (arg0: {
                    field_33: typeof RT7Core;
                    js5ResourceProvider: unknown;
                    texturesDiffusePngJs5: unknown;
                    texturesHdrPngJs5: unknown;
                    spritesJs5: unknown;
                }) => void;
            }
        ).method_7({
            field_33: RT7Core,
            js5ResourceProvider: field_3426,
            texturesDiffusePngJs5: field_3427,
            texturesHdrPngJs5: field_3428,
            spritesJs5: field_3430
        });
        (
            ParticleManager.method_7 as ((arg0: {
                js5ResourceProvider: unknown;
                configParticleJs5: unknown;
                field_544: number;
                field_545: number;
            }) => void) &
                typeof ParticleManager.method_7
        )({
            js5ResourceProvider: field_3426,
            configParticleJs5: field_3437,
            field_544: field_3438,
            field_545: field_3439
        });
        (
            BillboardManager.method_7 as ((arg0: { js5ResourceProvider: unknown; configBillboardJs5: unknown }) => void) &
                typeof BillboardManager.method_7
        )({
            js5ResourceProvider: field_3426,
            configBillboardJs5: field_3436
        });
        EffectManager.method_7({
            field_33: RT7Core,
            js5ResourceProvider: field_3426
        });
        (GUIManager.method_7 as ((arg0: { field_33: typeof RT7Core; textureManager: {} }) => void) & typeof GUIManager.method_7)({
            field_33: RT7Core,
            textureManager: TextureManager
        });
        RT7Core.field_930 = GUIManager;
        (
            AnimationManager.method_7 as ((arg0: { js5ResourceProvider: unknown; field_601: unknown; field_602: unknown }) => void) &
                typeof AnimationManager.method_7
        )({
            js5ResourceProvider: field_3426,
            field_601: field_3433,
            field_602: field_3434
        });
        (ReflectionManager.method_7 as ((arg0: { field_33: typeof RT7Core }) => void) & typeof ReflectionManager.method_7)({
            field_33: RT7Core
        });
        RT7Core.polygonMode = field_3442!.TRIANGLES;
        field_3442!.enable(field_3442!.CULL_FACE);
        field_3442!.cullFace(field_3442!.BACK);
        field_3442!.depthMask(false);
        field_3442!.disable(field_3442!.DEPTH_TEST);
        RT7Core.#field_3459 = false;
        RT7Core.#field_3460 = false;
        this.method_996(false);
        method_3333();
    }

    // 858 obf: bootstrap.ec._jvz
    static resetPool(): void {
        DrawCommandPool.resetPool();
        EffectListPool.resetPool();
        ShaderManager.resetPool();
    }

    // 858 obf: bootstrap.ec._rv
    static mainLogic(): void {
        RenderResourceTracker.service();
        if (field_3441!.width !== field_3440!.offsetWidth) {
            field_3441!.width = field_3440!.offsetWidth;
        }
        if (field_3441!.height !== field_3440!.offsetHeight) {
            field_3441!.height = field_3440!.offsetHeight;
        }
        ShaderManager.mainLogic();
        MaterialManager.mainLogic();
        TextureManager.mainLogic();
        ParticleManager.mainLogic();
        BillboardManager.mainLogic();
    }

    // 858 obf: bootstrap.ec._il
    static mainDraw(): void {
        DrawCommandPool.method_415();
        EffectListPool.clearPool();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 858 obf: bootstrap.ec._mhh
    static method_1001(): void {
        field_3461 = 0;
        field_3462 = 0;
        field_3463 = 0;
        field_3464 = 0;
        field_3465 = 0;
        field_3466 = 0;
        field_3467 = 0;
        field_3468 = 0;
        field_3469 = 0;
        field_3470 = 0;
        field_3471 = 0;
        field_3472 = 0;
        field_3473 = 0;
    }

    // 858 obf: bootstrap.ec._mhj
    static method_1002(): void {
        if (field_3443) {
            if (RT7Core.#field_3454 !== undefined) {
                RT7Core.#field_3454();
            } else {
                throw new Error('1339 ');
            }
        }
    }

    // 858 obf: bootstrap.ec._mhk
    static readonly getCanvasWidth: () => number = method_3338;

    // 858 obf: bootstrap.ec._mhm
    static readonly getCanvasHeight: () => number = method_3339;

    // 858 obf: bootstrap.ec._mho
    static pushViewportClipping(): void {
        RT7Core.pushViewport();
        RT7Core.pushClipping();
    }

    // 858 obf: bootstrap.ec._mhq
    static popViewportClipping(): void {
        RT7Core.popClipping();
        RT7Core.popViewport();
    }

    // 858 obf: bootstrap.ec._mhr
    static getBlendState(): boolean {
        return RT7Core.#field_3455;
    }

    // 858 obf: bootstrap.ec._mht
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_3455 !== arg0) {
            if (arg0) {
                field_3442!.enable(field_3442!.BLEND);
                field_3442!.blendEquationSeparate(field_3442!.FUNC_ADD, field_3442!.FUNC_ADD);
                field_3442!.blendFuncSeparate(
                    field_3442!.SRC_ALPHA,
                    field_3442!.ONE_MINUS_SRC_ALPHA,
                    field_3442!.ONE,
                    field_3442!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_3442!.disable(field_3442!.BLEND);
            }
            RT7Core.#field_3455 = arg0;
        }
    }

    // 858 obf: bootstrap.ec._mhu
    static setViewport(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.viewportX = arg0;
        RT7Core.viewportY = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_3339() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 858 obf: bootstrap.ec._mhw
    static pushViewport(): void {
        RT7Core.#field_3456.push([RT7Core.viewportX, RT7Core.viewportY, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 858 obf: bootstrap.ec._mhx
    static popViewport(): void {
        const var1 = RT7Core.#field_3456.pop();
        RT7Core.setViewport(var1![0], var1![1], var1![2], var1![3]);
    }

    // 858 obf: bootstrap.ec._mhz
    static getViewportAspectRatio(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 858 obf: bootstrap.ec._mib
    static getViewportSize(): { width: number; height: number } {
        field_3478.width = RT7Core.viewportWidth;
        field_3478.height = RT7Core.viewportHeight;
        return field_3478;
    }

    // 858 obf: bootstrap.ec._mic
    static setClipping(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_3341(arg0, arg1, arg2, arg3, true);
    }

    // 858 obf: bootstrap.ec._mid
    static setSubClipping(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_3341(arg0, arg1, arg2, arg3, false);
    }

    // 858 obf: bootstrap.ec._mie
    static getClipping(arg0: number[]): void {
        arg0[0] = RT7Core.cliprectLeft;
        arg0[1] = RT7Core.clipRectTop;
        arg0[2] = RT7Core.clipRectRight;
        arg0[3] = RT7Core.clipRectBottom;
    }

    // 858 obf: bootstrap.ec.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.clipRectWidth / RT7Core.clipRectHeight;
    }

    // 858 obf: bootstrap.ec._mif
    static pushClipping(): void {
        RT7Core.#field_3458.push([RT7Core.cliprectLeft, RT7Core.clipRectTop, RT7Core.clipRectWidth, RT7Core.clipRectHeight]);
    }

    // 858 obf: bootstrap.ec._mih
    static popClipping(): void {
        const var1 = RT7Core.#field_3458.pop();
        method_3341(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 858 obf: bootstrap.ec._hoo
    static isClipped(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.cliprectLeft === -1) {
            return true;
        }
        if (arg0 > RT7Core.clipRectRight || arg2 < RT7Core.cliprectLeft || arg1 > RT7Core.clipRectBottom || arg3 < RT7Core.clipRectTop) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.ec.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_3457) {
            field_3442!.enable(field_3442!.SCISSOR_TEST);
            RT7Core.#field_3457 = true;
        }
        field_3442!.scissor(RT7Core.cliprectLeft, method_3339() - RT7Core.clipRectBottom, RT7Core.clipRectWidth, RT7Core.clipRectHeight);
    }

    // 858 obf: bootstrap.ec._mii
    static disableScissorTest(): void {
        if (RT7Core.#field_3457) {
            field_3442!.disable(field_3442!.SCISSOR_TEST);
            RT7Core.#field_3457 = false;
        }
    }

    // 858 obf: bootstrap.ec._mij
    static disableDepth(): void {
        method_3328();
        method_3330();
    }

    // 858 obf: bootstrap.ec._mil
    static enableDepth(): void {
        method_3329();
        method_3331();
    }

    // 858 obf: bootstrap.ec._mim
    static enableDepthTest(): void {
        if (!RT7Core.#field_3460) {
            RT7Core.#field_3460 = true;
            field_3442!.enable(field_3442!.DEPTH_TEST);
        }
    }

    // 858 obf: bootstrap.ec._mio
    static disableDepthTest(): void {
        if (RT7Core.#field_3460) {
            RT7Core.#field_3460 = false;
            field_3442!.disable(field_3442!.DEPTH_TEST);
        }
    }

    // 858 obf: bootstrap.ec._miq
    static enableDepthMask(): void {
        if (!RT7Core.#field_3459) {
            RT7Core.#field_3459 = true;
            field_3442!.depthMask(true);
        }
    }

    // 858 obf: bootstrap.ec._mis
    static disableDepthMask(): void {
        if (RT7Core.#field_3459) {
            RT7Core.#field_3459 = false;
            field_3442!.depthMask(false);
        }
    }

    // 858 obf: bootstrap.ec._miu
    static getDepthMask(): boolean {
        return RT7Core.#field_3459;
    }

    // 858 obf: bootstrap.ec._miw
    static setDepthMask(arg0: boolean): void {
        if (RT7Core.#field_3459 !== arg0) {
            RT7Core.#field_3459 = arg0;
            field_3442!.depthMask(arg0);
        }
    }

    // 858 obf: bootstrap.ec._mjd
    // 858 obf: bootstrap.ec.y
    static method_193(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_3336()) {
            throw new Error('1340 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_33: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1018: var1,
            hasDepthAttachment: arg2,
            hasStencilAttachment: arg3
        });
    }

    // 858 obf: bootstrap.ec._gbc
    // 858 obf: bootstrap.ec.ax
    static method_696(
        arg0: {
            // 858 obf: bootstrap._eii
            getColorTexture: () => Texture2D;
        },
        arg1: Framebuffer | null,
        arg2: unknown,
        arg3: number,
        arg4: number[],
        arg5: number[]
    ): void {
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        method_3332(arg0.getColorTexture(), arg1, arg2, arg3, arg4, arg5);
    }

    // 858 obf: bootstrap.ec.gl
    static gl: WebGLRenderingContext | null;

    // 858 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 858 obf: bootstrap.ec._mhf
    static field_930: typeof GUIManager;

    // 858 obf: bootstrap.ec._mjh
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 858 obf: bootstrap.ec.bindTexture
    static bindTexture: (
        arg0: {
            // 858 obf: bootstrap._gsi
            textureUnit: number;
            // 858 obf: bootstrap._gsq
            field_320?: boolean;
            // 858 obf: bootstrap._gsr
            primaryTextureUnit?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 858 obf: bootstrap.ec._mji
    static method_194: () => void;

    // 858 obf: bootstrap.ec._mjf
    static blitTextureToFramebuffer: (
        arg0: Texture2D,
        arg1: Framebuffer | null,
        arg2: unknown,
        arg3: number,
        arg4?: number[],
        arg5?: number[]
    ) => void;

    // 858 obf: bootstrap.ec._mjq
    static incrementTexBindsCount: () => void;

    // 858 obf: bootstrap.ec._mjj
    static method_561: () => void;

    // 858 obf: bootstrap.ec._mjk
    static method_1003: () => number;

    // 858 obf: bootstrap.ec._mjm
    static method_163: () => void;

    // 858 obf: bootstrap.ec._mjo
    static method_1004: () => number;

    // 858 obf: bootstrap.ec._mjs
    static getTexBindsCount: () => number;

    // 858 obf: bootstrap.ec._mju
    static incrementActiveBatchesCount: () => void;

    // 858 obf: bootstrap.ec._mjv
    static getActiveBatchesCount: () => number;

    // 858 obf: bootstrap.ec._mjx
    static incrementTotalBatchesCount: () => void;

    // 858 obf: bootstrap.ec._mjz
    static getTotalBatchesCount: () => number;

    // 858 obf: bootstrap.ec._mkb
    static incrementTrianglesCount: (arg0: number) => void;

    // 858 obf: bootstrap.ec._mkd
    static getTrianglesCount: () => number;

    // 858 obf: bootstrap.ec._mkf
    static method_821: (arg0: number) => void;

    // 858 obf: bootstrap.ec._mkg
    static method_508: () => number;

    // 858 obf: bootstrap.ec._mkh
    static method_822: () => void;

    // 858 obf: bootstrap.ec._mkj
    static method_1005: () => number;

    // 858 obf: bootstrap.ec._mkk
    static method_819: (arg0: number) => void;

    // 858 obf: bootstrap.ec._mkm
    static method_1006: () => number;

    // 858 obf: bootstrap.ec._mkn
    static method_818: () => void;

    // 858 obf: bootstrap.ec._mkp
    static method_1007: () => number;

    // 858 obf: bootstrap.ec._mkq
    static method_820: () => void;

    // 858 obf: bootstrap.ec._jrb
    static method_524: () => number;

    // 858 obf: bootstrap.ec._mai
    static method_500: () => number;

    // 858 obf: bootstrap.ec._mkr
    static incrementEnabledVAttAttrCount: () => void;

    // 858 obf: bootstrap.ec._mkt
    static incrementDisabledVAttAttrCount: () => void;

    // 858 obf: bootstrap.ec._mku
    static getEnabledVAttArrCount: () => number;

    // 858 obf: bootstrap.ec._mkv
    static getDisabledVAttArrCount: () => number;

    // 858 obf: bootstrap.ec._mkw
    static pushDebugEvent: (arg0: unknown) => void;

    // 858 obf: bootstrap.ec._mkx
    static clearDebugEvents: () => void;

    // 858 obf: bootstrap.ec._mkz
    static getDebugEvents: () => unknown[];

    // 858 obf: bootstrap.ec.aE
    static readonly #method_3335 = RT7Core.isTextureFloatSupported;

    // 858 obf: bootstrap.ec.aD
    static readonly #method_3336 = RT7Core.isColourBufferFloatSupported;

    // 858 obf: bootstrap.ec.ar
    static #field_3448: unknown = null;

    // 858 obf: bootstrap.ec.ay
    static #field_3449 = 1;

    // 858 obf: bootstrap.ec.b
    static #field_3450 = RT7Core.#field_3449;

    // 858 obf: bootstrap.ec.n
    static #field_3451 = RT7Core.#field_3449;

    // 858 obf: bootstrap.ec.m
    static #field_3452 = false;

    // 858 obf: bootstrap.ec.az
    static #field_3453:
        | {
              // 858 obf: bootstrap._mge
              method_998: () => void;

              // 858 obf: bootstrap._mgf
              method_999: () => void;
          }
        | undefined = undefined;

    // 858 obf: bootstrap.ec.u
    static #field_3454: (() => unknown) | undefined = undefined;

    // 858 obf: bootstrap.ec.Y
    static #field_3455 = false;

    // 858 obf: bootstrap.ec.ak
    static readonly #field_3456 = new Array<number[]>();

    // 858 obf: bootstrap.ec.aC
    static #field_3457 = false;

    // 858 obf: bootstrap.ec.s
    static readonly #field_3458 = new Array<number[]>();

    // 858 obf: bootstrap.ec.aA
    static #field_3459 = false;

    // 858 obf: bootstrap.ec.k
    static #field_3460 = false;
}
// 858 obf: bootstrap.ec.q
let field_3461 = 0;
// 858 obf: bootstrap.ec.a
let field_3462 = 0;
// 858 obf: bootstrap.ec.Q
let field_3463 = 0;
// 858 obf: bootstrap.ec.g
let field_3464 = 0;
// 858 obf: bootstrap.ec.r
let field_3465 = 0;
// 858 obf: bootstrap.ec.j
let field_3466 = 0;
// 858 obf: bootstrap.ec.o
let field_3467 = 0;
// 858 obf: bootstrap.ec.ad
let field_3468 = 0;
// 858 obf: bootstrap.ec.X
let field_3469 = 0;
// 858 obf: bootstrap.ec.aq
let field_3470 = 0;
// 858 obf: bootstrap.ec.D
let field_3471 = 0;
// 858 obf: bootstrap.ec.i
let field_3472 = 0;
// 858 obf: bootstrap.ec.ag
let field_3473 = 0;
// 858 obf: bootstrap.ec.t
let field_3474 = -1;
// 858 obf: bootstrap.ec.aG
let field_3475 = -1;
// 858 obf: bootstrap.ec.h
const field_3476 = mat4.create();
// 858 obf: bootstrap.ec.au
let field_3477: ScreenQuad | undefined = undefined;

// 858 obf: bootstrap.ec.d
method_3326 = (arg0): void => {
    arg0.preventDefault();
    field_3443 = true;
};

// 858 obf: bootstrap.ec.ae
method_3327 = (arg0?: unknown): void => {};

// 858 obf: bootstrap.ec.ac
const method_3340 = RT7Core.setViewport;

// 858 obf: bootstrap.ec.av
const field_3478 = {
    // 858 obf: bootstrap.ec.width
    width: 0,
    // 858 obf: bootstrap.ec.height
    height: 0
};

// 858 obf: bootstrap.ec.Z
const method_3341 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.cliprectLeft || arg1 !== RT7Core.clipRectTop || arg2 !== RT7Core.clipRectWidth || arg3 !== RT7Core.clipRectHeight) {
        if (arg4 || RT7Core.cliprectLeft === -1) {
            RT7Core.cliprectLeft = arg0;
            RT7Core.clipRectTop = arg1;
            RT7Core.clipRectRight = arg0 + arg2;
            RT7Core.clipRectBottom = arg1 + arg3;
        } else {
            RT7Core.cliprectLeft = Math.max(RT7Core.cliprectLeft, arg0);
            RT7Core.clipRectTop = Math.max(RT7Core.clipRectTop, arg1);
            RT7Core.clipRectRight = Math.min(RT7Core.clipRectRight, arg0 + arg2);
            RT7Core.clipRectBottom = Math.min(RT7Core.clipRectBottom, arg1 + arg3);
        }
        RT7Core.clipRectWidth = RT7Core.clipRectRight - RT7Core.cliprectLeft;
        RT7Core.clipRectHeight = RT7Core.clipRectBottom - RT7Core.clipRectTop;
    }
};

// 858 obf: bootstrap.ec.aI
const method_3342 = RT7Core.enableScissorTest;

// 858 obf: bootstrap.ec.W
const method_3343 = RT7Core.disableScissorTest;

// 858 obf: bootstrap.ec.V
const method_3344 = RT7Core.disableDepth;

// 858 obf: bootstrap.ec.U
const method_3345 = RT7Core.enableDepth;

// 858 obf: bootstrap.ec.T
method_3328 = RT7Core.enableDepthTest;

// 858 obf: bootstrap.ec.P
method_3329 = RT7Core.disableDepthTest;

// 858 obf: bootstrap.ec.M
method_3330 = RT7Core.enableDepthMask;

// 858 obf: bootstrap.ec.J
method_3331 = RT7Core.disableDepthMask;

// 858 obf: bootstrap.ec.I
const method_3346 = RT7Core.getDepthMask;

// 858 obf: bootstrap.ec.G
const method_3347 = RT7Core.setDepthMask;

// 858 obf: bootstrap.ec.x
method_3332 = (arg0: Texture2D, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.enableDepth();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_3338();
    const var4 = method_3339();
    if (arg5 !== undefined) {
        if (arg3 !== 1) {
            arg5[0] /= arg3;
            arg5[1] /= arg3;
            arg5[2] /= arg3;
            arg5[3] /= arg3;
        }
        arg5[1] = var4 - (arg5[1] + arg5[3]);
        if (arg4 !== undefined && (arg4[0] !== 0 || arg4[1] !== 0 || arg4[2] !== arg0.getWidth() || arg4[3] !== arg0.getHeight())) {
            arg4[1] = arg0.getHeight() - (arg4[1] + arg4[3]);
            const var5 = arg4[0] / arg0.getWidth();
            const var6 = arg4[1] / arg0.getHeight();
            const var7 = (arg4[0] + arg4[2]) / arg0.getWidth();
            const var8 = (arg4[1] + arg4[3]) / arg0.getHeight();
            field_3477!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_3477!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_3477!.set(0, 0, var1, var2);
    }
    field_3477!.bind();
    const var9 = ShaderManager.getShader(ShaderType.field_296.id, undefined);
    ShaderManager.bindShader(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_3476);
    const var10 = RT7Core.bindTexture(TextureUnits.field_325, arg0.getTextureId(), field_3442!.TEXTURE_2D);
    field_3442!.uniform1i(var9.method_175(ShaderElement.uColorTexture.id)!, var10);
    method_3340(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_175(ShaderElement.uProjectionMatrix.id)!, false, field_3476);
    RT7Core.gl!.vertexAttribPointer(var9.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.disableDepth();
    RT7Core.method_194();
};
// 858 obf: bootstrap.ec._mjf
RT7Core.blitTextureToFramebuffer = method_3332;

// 858 obf: bootstrap.ec.v
const method_3350 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_3474 = arg0.getWidth();
        field_3475 = arg0.getHeight();
        field_3442!.bindFramebuffer(field_3442!.FRAMEBUFFER, arg0.getFramebufferID()!);
    } else {
        field_3474 = field_3475 = -1;
        field_3442!.bindFramebuffer(field_3442!.FRAMEBUFFER, null);
    }
};
// 858 obf: bootstrap.ec._mjh
RT7Core.bindOnscreenFramebuffer = method_3350;
// 858 obf: bootstrap.ec.al
let field_3479: number | undefined = undefined;
// 858 obf: bootstrap.ec.e
const field_3480 = new Array<boolean | undefined>(TextureUnits.MAX_TEXTURE_UNITS);
// 858 obf: bootstrap.ec.C
const field_3481 = new Array<WebGLTexture | null>(TextureUnits.MAX_TEXTURE_UNITS);
// 858 obf: bootstrap.ec.c
const field_3482 = new Array<number>(TextureUnits.MAX_TEXTURE_UNITS);

// 858 obf: bootstrap.ec.S
method_3333 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.uploadState();
    for (let var2 = 0; var2 < TextureUnits.MAX_TEXTURE_UNITS; var2++) {
        field_3442!.activeTexture(field_3442!.TEXTURE0 + var2);
        field_3442!.bindTexture(field_3442!.TEXTURE_2D, var1.getTextureId());
    }
};

// 858 obf: bootstrap.ec.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 858 obf: bootstrap._gsi
        textureUnit: number;
        // 858 obf: bootstrap._gsq
        field_320?: boolean;
        // 858 obf: bootstrap._gsr
        primaryTextureUnit?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.textureUnit;
    if (field_3481[var1] === arg1 && field_3482[var1] === arg2) {
        if (arg1 === undefined) {
            field_3480[var1] = undefined;
        } else if (arg0.field_320 !== true) {
            field_3480[var1] = false;
        }

        if (field_3479 !== var1 && arg0.primaryTextureUnit) {
            field_3442!.activeTexture(field_3442!.TEXTURE0 + var1);
            field_3479 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.MAX_TEXTURE_UNITS; var2++) {
        if (field_3481[var2] === arg1 && field_3482[var2] === arg2) {
            if (arg1 === undefined) {
                field_3480[var2] = undefined;
            } else if (arg0.field_320 !== true) {
                field_3480[var2] = false;
            }

            if (field_3479 !== var2 && arg0.primaryTextureUnit) {
                field_3442!.activeTexture(field_3442!.TEXTURE0 + var2);
                field_3479 = var2;
            }
            return var2;
        }
    }
    if (field_3480[var1] === undefined) {
        field_3442!.activeTexture(field_3442!.TEXTURE0 + var1);
        field_3479 = var1;
        field_3442!.bindTexture(arg2, arg1);
        field_3481[var1] = arg1;
        field_3482[var1] = arg2;
        if (arg1 === undefined) {
            field_3480[var1] = undefined;
        } else if (arg0.field_320 !== true) {
            field_3480[var1] = false;
        }

        RT7Core.incrementTexBindsCount();
        return var1;
    }
    for (let var3: number = TextureUnits.field_318; var3 < TextureUnits.MAX_TEXTURE_UNITS; var3++) {
        if (field_3480[var3] === undefined) {
            field_3442!.activeTexture(field_3442!.TEXTURE0 + var3);
            field_3479 = var3;
            field_3442!.bindTexture(arg2, arg1);
            field_3481[var3] = arg1;
            field_3482[var3] = arg2;
            if (arg1 === undefined) {
                field_3480[var1] = undefined;
            } else if (arg0.field_320 !== true) {
                field_3480[var3] = false;
            }

            RT7Core.incrementTexBindsCount();
            return var3;
        }
    }
    throw new Error('1341 ');
};

// 858 obf: bootstrap.ec._mji
RT7Core.method_194 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.MAX_TEXTURE_UNITS; var1++) {
        field_3480[var1] = undefined;
    }
};

// 858 obf: bootstrap.ec.ab
method_3334 = (): void => {
    TextureManager.applyAnisotropicFilter();
};

// 858 obf: bootstrap.ec._mjj
RT7Core.method_561 = (): void => {
    field_3461++;
};

// 858 obf: bootstrap.ec._mjk
RT7Core.method_1003 = (): number => {
    return field_3461;
};

// 858 obf: bootstrap.ec._mjm
RT7Core.method_163 = (): void => {
    field_3462++;
};

// 858 obf: bootstrap.ec._mjo
RT7Core.method_1004 = (): number => {
    return field_3462;
};

// 858 obf: bootstrap.ec._mjq
RT7Core.incrementTexBindsCount = (): void => {
    field_3463++;
};

// 858 obf: bootstrap.ec._mjs
RT7Core.getTexBindsCount = (): number => {
    return field_3463;
};

// 858 obf: bootstrap.ec._mju
RT7Core.incrementActiveBatchesCount = (): void => {
    field_3464++;
};

// 858 obf: bootstrap.ec._mjv
RT7Core.getActiveBatchesCount = (): number => {
    return field_3464;
};

// 858 obf: bootstrap.ec._mjx
RT7Core.incrementTotalBatchesCount = (): void => {
    field_3465++;
};

// 858 obf: bootstrap.ec._mjz
RT7Core.getTotalBatchesCount = (): number => {
    return field_3465;
};

// 858 obf: bootstrap.ec._mkb
RT7Core.incrementTrianglesCount = (arg0: number): void => {
    field_3466 += arg0;
};

// 858 obf: bootstrap.ec._mkd
RT7Core.getTrianglesCount = (): number => {
    return field_3466;
};

// 858 obf: bootstrap.ec._mkf
RT7Core.method_821 = (arg0: number): void => {
    field_3467 += arg0;
};

// 858 obf: bootstrap.ec._mkg
RT7Core.method_508 = (): number => {
    return field_3467;
};

// 858 obf: bootstrap.ec._mkh
RT7Core.method_822 = (): void => {
    field_3468++;
};

// 858 obf: bootstrap.ec._mkj
RT7Core.method_1005 = (): number => {
    return field_3468;
};

// 858 obf: bootstrap.ec._mkk
RT7Core.method_819 = (arg0: number): void => {
    field_3469 += arg0;
};

// 858 obf: bootstrap.ec._mkm
RT7Core.method_1006 = (): number => {
    return field_3469;
};

// 858 obf: bootstrap.ec._mkn
RT7Core.method_818 = (): void => {
    field_3470++;
};

// 858 obf: bootstrap.ec._mkp
RT7Core.method_1007 = (): number => {
    return field_3470;
};

// 858 obf: bootstrap.ec._mkq
RT7Core.method_820 = (): void => {
    field_3471++;
};

// 858 obf: bootstrap.ec._jrb
RT7Core.method_524 = (): number => {
    return field_3471;
};

// 858 obf: bootstrap.ec._mai
RT7Core.method_500 = (): number => {
    return ParticleManager.method_500();
};

// 858 obf: bootstrap.ec._mkr
RT7Core.incrementEnabledVAttAttrCount = (): void => {
    field_3472++;
};

// 858 obf: bootstrap.ec._mkt
RT7Core.incrementDisabledVAttAttrCount = (): void => {
    field_3473++;
};

// 858 obf: bootstrap.ec._mku
RT7Core.getEnabledVAttArrCount = (): number => {
    return field_3472;
};

// 858 obf: bootstrap.ec._mkv
RT7Core.getDisabledVAttArrCount = (): number => {
    return field_3473;
};
// 858 obf: bootstrap.ec.ap
const field_3483 = new Array<unknown>(0);

// 858 obf: bootstrap.ec._mkw
RT7Core.pushDebugEvent = (arg0: unknown): void => {
    field_3483.push(arg0);
};

// 858 obf: bootstrap.ec._mkx
RT7Core.clearDebugEvents = (): void => {
    field_3483.length = 0;
};

// 858 obf: bootstrap.ec._mkz
RT7Core.getDebugEvents = () => {
    return field_3483;
};

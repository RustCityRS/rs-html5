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

// 789 obf: bootstrap.zg.f
let method_4469: (arg0: {
    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.zg.P
let method_4470: (arg0?: unknown) => void;
// 789 obf: bootstrap.zg.ax
let method_4471: () => void;
// 789 obf: bootstrap.zg.av
let method_4472: () => void;
// 789 obf: bootstrap.zg.au
let method_4473: () => void;
// 789 obf: bootstrap.zg.at
let method_4474: () => void;
// 789 obf: bootstrap.zg.am
let method_4475: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 789 obf: bootstrap.zg.D
let method_4476: () => void;
// 789 obf: bootstrap.zg.M
let method_4477: () => void;

// Candidate method: _lxm = setViewport
// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.zg.K
let field_5104 = null;
// 789 obf: bootstrap.zg.ab
let field_5105 = undefined;
// 789 obf: bootstrap.zg.Z
let field_5106 = undefined;
// 789 obf: bootstrap.zg.Y
let field_5107 = undefined;
// 789 obf: bootstrap.zg.W
let field_5108 = undefined;
// 789 obf: bootstrap.zg.V
let field_5109 = undefined;
// 789 obf: bootstrap.zg.h
let field_5110 = undefined;
// 789 obf: bootstrap.zg.S
let field_5111 = undefined;
// 789 obf: bootstrap.zg.R
let field_5112 = undefined;
// 789 obf: bootstrap.zg.Q
let field_5113 = undefined;
// 789 obf: bootstrap.zg.N
let field_5114 = undefined;
// 789 obf: bootstrap.zg.L
let field_5115 = undefined;
// 789 obf: bootstrap.zg.H
let field_5116 = -1;
// 789 obf: bootstrap.zg.G
let field_5117 = -1;
// 789 obf: bootstrap.zg.aD
let field_5118: {
    // 789 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 789 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 789 obf: bootstrap.zg.aj
let field_5119: {
    // 789 obf: bootstrap.getContext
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
    // 789 obf: bootstrap.width
    width: number;
    // 789 obf: bootstrap.height
    height: number;

    // 789 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 789 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 789 obf: bootstrap.zg.ag
let field_5120: WebGLRenderingContext | null = null;
// 789 obf: bootstrap.zg.T
let field_5121 = false;
// 789 obf: bootstrap.zg.X
let field_5122: {
    // 789 obf: bootstrap.data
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
    // 789 obf: bootstrap.supported
    supported: unknown;
};
// 789 obf: bootstrap.zg.aI
let field_5123: OES_vertex_array_object | null | undefined = undefined;

// 789 obf: bootstrap.zg.x
const field_5124 = undefined;

// 789 obf: bootstrap.zg.g
const method_4481 = (): number => {
    if (field_5152 !== -1) {
        return field_5152;
    }
    return field_5119!.width;
};

// 789 obf: bootstrap.zg.c
const method_4482 = (): number => {
    if (field_5153 !== -1) {
        return field_5153;
    }
    return field_5119!.height;
};

// 789 obf: bootstrap.zg.aF
// 789 obf: bootstrap.zg
export class RT7Core {
    private constructor() {}

    // 789 obf: bootstrap.zg._luz
    static method_1318(): boolean {
        return field_5122.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 789 obf: bootstrap.zg._lva
    static method_787(): OES_vertex_array_object | null | undefined {
        return field_5123;
    }

    // 789 obf: bootstrap.zg._lvb
    static method_1319(): boolean {
        return field_5122.data.extensions.OES_element_index_uint !== undefined;
    }

    // 789 obf: bootstrap.zg._lvd
    static method_171(): boolean {
        return (
            field_5122.data.extensions.OES_texture_float !== undefined && field_5122.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 789 obf: bootstrap.zg._lvf
    static method_1036(): boolean {
        return RT7Core.#method_4478() && field_5122.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 789 obf: bootstrap.zg.z
    // 789 obf: bootstrap.zg._lvh
    static method_592(): boolean {
        return (
            field_5122.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_5122.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 789 obf: bootstrap.zg._lvj
    static method_174(): boolean {
        return RT7Core.#field_5126 !== null;
    }

    // 789 obf: bootstrap.zg._lvl
    static method_176(): number {
        return RT7Core.#field_5127;
    }

    // 789 obf: bootstrap.zg._lvn
    static method_1320(): number {
        return RT7Core.#field_5128;
    }

    // 789 obf: bootstrap.zg._lvp
    static method_177(): number {
        return RT7Core.#field_5129;
    }

    // 789 obf: bootstrap.zg._lvq
    static method_1321(arg0: number): void {
        RT7Core.#field_5129 = Math.max(RT7Core.#field_5127, Math.min(RT7Core.#field_5128, arg0));
        method_4477();
    }

    // 789 obf: bootstrap.zg._lvs
    static method_173(): boolean {
        return RT7Core.#field_5130;
    }

    // 789 obf: bootstrap.zg._lvu
    static method_1322(arg0: boolean): void {
        RT7Core.#field_5130 = arg0;
        method_4477();
    }

    // 789 obf: bootstrap.zg._lvv
    static method_175(): unknown {
        return RT7Core.#field_5126;
    }

    // 789 obf: bootstrap.zg._lvx
    static method_1323(): boolean {
        return field_5122.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 789 obf: bootstrap.zg._lvz
    static method_1324(): void {
        if (RT7Core.#field_5131 !== undefined) {
            RT7Core.#field_5131.method_1324();
        } else {
            throw new Error('900 ');
        }
    }

    // 789 obf: bootstrap.zg._lwb
    static method_1325(): void {
        if (RT7Core.#field_5131 !== undefined) {
            RT7Core.#field_5131.method_1325();
        } else {
            throw new Error('901 ');
        }
    }

    // 789 obf: bootstrap.zg._lwc
    static method_1035(): number {
        return field_5122.data.params.maxTextureSize;
    }

    // 789 obf: bootstrap.zg._lwd
    static field_1354: number = -1;

    // 789 obf: bootstrap.zg._lwf
    static field_1355: number = -1;

    // 789 obf: bootstrap.zg.viewportWidth
    static viewportWidth: number = -1;

    // 789 obf: bootstrap.zg.viewportHeight
    static viewportHeight: number = -1;

    // 789 obf: bootstrap.zg._lwh
    static field_1356: number = -1;

    // 789 obf: bootstrap.zg._lwi
    static field_1357: number = -1;

    // 789 obf: bootstrap.zg._lwj
    static field_1358: number = -1;

    // 789 obf: bootstrap.zg._lwl
    static field_1359: number = -1;

    // 789 obf: bootstrap.zg._lwm
    static field_1360: number = -1;

    // 789 obf: bootstrap.zg._lwo
    static field_1361: number = -1;

    // 789 obf: bootstrap.zg._lwq
    static field_854: number = 0;

    // 789 obf: bootstrap.zg.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.field_854 = arg0 ? field_5120!.LINE_STRIP : field_5120!.TRIANGLES;
    }

    // 789 obf: bootstrap.zg._lws
    static method_1326(): boolean {
        return RT7Core.field_854 === field_5120!.LINE_STRIP;
    }

    // 789 obf: bootstrap.zg._lwt
    static field_1362: boolean = false;

    // 789 obf: bootstrap.zg._lwv
    static method_1327(arg0: boolean): void {
        RT7Core.field_1362 = arg0;
    }

    // 789 obf: bootstrap.zg._lwx
    static method_1012(): boolean {
        return RT7Core.field_1362;
    }

    // 789 obf: bootstrap.zg._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
        // 789 obf: bootstrap._cpl
        field_869: unknown;
        // 789 obf: bootstrap._cpn
        field_870: unknown;
        // 789 obf: bootstrap._cpo
        field_1349: unknown;
        // 789 obf: bootstrap._cpp
        field_871: unknown;
        // 789 obf: bootstrap._cpq
        field_1350: unknown;
        // 789 obf: bootstrap._lwy
        field_1351: unknown;
        // 789 obf: bootstrap._cpt
        field_1308: unknown;
        // 789 obf: bootstrap._cpv
        field_1309: unknown;
        // 789 obf: bootstrap._cpw
        field_212: unknown;
        // 789 obf: bootstrap._cpx
        field_935: unknown;
        // 789 obf: bootstrap._cpz
        field_1037: unknown;
        // 789 obf: bootstrap._cqb
        field_1038: number;
        // 789 obf: bootstrap._cqc
        field_1039: number;
        // 789 obf: bootstrap._cqi
        field_1352: unknown;
        // 789 obf: bootstrap._cpk
        field_1353: boolean;
        // 789 obf: bootstrap.antialias
        antialias: boolean;
        // 789 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 789 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 789 mapped synthetic member
        supersampling: unknown;
        // 789 obf: bootstrap._cqd
        field_706: boolean;
        // 789 obf: bootstrap._cqf
        field_707: unknown;
        // 789 obf: bootstrap._cqh
        field_708: unknown;
    }): void {
        field_5104 = arg0.js5ResourceProvider;
        field_5105 = arg0.field_869;
        field_5106 = arg0.field_870;
        field_5107 = arg0.field_1349;
        field_5108 = arg0.field_871;
        field_5109 = arg0.field_1350;
        field_5110 = arg0.field_1351;
        field_5111 = arg0.field_1308;
        field_5112 = arg0.field_1309;
        field_5113 = arg0.field_212;
        field_5114 = arg0.field_935;
        field_5115 = arg0.field_1037;
        field_5116 = arg0.field_1038;
        field_5117 = arg0.field_1039;
        RT7Core.#field_5132 = arg0.field_1352 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1353) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_5122 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 789 obf: bootstrap.data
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
                    // 789 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_5122.supported) {
            throw new Error('902 ');
        }
        field_5118 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_5119 as
            | {
                  // 789 obf: bootstrap.getContext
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
                  // 789 obf: bootstrap.width
                  width: number;
                  // 789 obf: bootstrap.height
                  height: number;

                  // 789 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 789 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_5120 = field_5119!.getContext('webgl', var1) || field_5119!.getContext('experimental-webgl', var1);
        field_5119!.width = field_5118!.offsetWidth;
        field_5119!.height = field_5118!.offsetHeight;
        RT7Core.gl = field_5120;
        const viewportLimits = field_5120!.getParameter(field_5120!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_5120!.getParameter(field_5120!.MAX_TEXTURE_SIZE),
            field_5120!.getParameter(field_5120!.MAX_RENDERBUFFER_SIZE),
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
        field_5119!.addEventListener('webglcontextlost', method_4469);
        field_5119!.addEventListener('webglcontextrestored', method_4470);
        RT7Core.method_248(0, 0, field_5119!.width, field_5119!.height);
        field_5123 = field_5120!.getExtension('OES_vertex_array_object');
        if (field_5123 === null) {
            field_5123 = undefined;
        }
        field_5120!.getExtension('OES_element_index_uint');
        field_5120!.getExtension('OES_texture_float');
        field_5120!.getExtension('OES_texture_float_linear');
        field_5120!.getExtension('WEBGL_color_buffer_float');
        field_5120!.getExtension('OES_standard_derivatives');
        field_5120!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_5120!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_5131 as
            | {
                  // 789 obf: bootstrap._lvz
                  method_1324: () => void;

                  // 789 obf: bootstrap._lwb
                  method_1325: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_5120!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_5131 === null) {
            RT7Core.#field_5131 = undefined;
        }
        if (field_5122.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_5128 = field_5122.data.params.anisotropyMax;
            RT7Core.#field_5126 =
                field_5120!.getExtension('EXT_texture_filter_anisotropic') ||
                field_5120!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_5120!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_5128 > 1) {
                RT7Core.#field_5130 = true;
                RT7Core.#field_5127 = Math.min(RT7Core.#field_5127, RT7Core.#field_5128);
            } else {
                RT7Core.#field_5130 = false;
            }
        }
        field_5155 = new ScreenQuad(this);
        RenderResourceTracker.method_27();
        (
            ShaderManager.method_27 as ((arg0: {
                field_259: typeof RT7Core;
                field_706: boolean;
                field_707: unknown;
                field_708: unknown;
            }) => void) &
                typeof ShaderManager.method_27
        )({
            field_259: RT7Core,
            field_706: arg0.field_706,
            field_707: arg0.field_707,
            field_708: arg0.field_708
        });
        DrawCommandPool.method_27();
        EffectListPool.method_27();
        (
            MaterialManager.method_27 as ((arg0: { js5ResourceProvider: unknown; field_212: unknown }) => void) &
                typeof MaterialManager.method_27
        )({
            js5ResourceProvider: field_5104,
            field_212: field_5113
        });
        (
            TextureManager.method_27 as ((arg0: {
                field_259: typeof RT7Core;
                js5ResourceProvider: unknown;
                field_869: unknown;
                field_870: unknown;
                field_871: unknown;
            }) => void) &
                typeof TextureManager.method_27
        )({
            field_259: RT7Core,
            js5ResourceProvider: field_5104,
            field_869: field_5105,
            field_870: field_5106,
            field_871: field_5108
        });
        (
            ParticleManager.method_27 as ((arg0: {
                js5ResourceProvider: unknown;
                field_1037: unknown;
                field_1038: number;
                field_1039: number;
            }) => void) &
                typeof ParticleManager.method_27
        )({
            js5ResourceProvider: field_5104,
            field_1037: field_5115,
            field_1038: field_5116,
            field_1039: field_5117
        });
        (
            BillboardManager.method_27 as ((arg0: { js5ResourceProvider: unknown; field_935: unknown }) => void) &
                typeof BillboardManager.method_27
        )({
            js5ResourceProvider: field_5104,
            field_935: field_5114
        });
        EffectManager.method_27({
            field_259: RT7Core,
            js5ResourceProvider: field_5104
        });
        (GUIManager.method_27 as ((arg0: unknown) => void) & typeof GUIManager.method_27)({
            field_259: RT7Core,
            field_264: TextureManager
        });
        RT7Core.field_928 = GUIManager;
        (
            AnimationManager.method_27 as ((arg0: { js5ResourceProvider: unknown; field_1308: unknown; field_1309: unknown }) => void) &
                typeof AnimationManager.method_27
        )({
            js5ResourceProvider: field_5104,
            field_1308: field_5111,
            field_1309: field_5112
        });
        (ReflectionManager.method_27 as ((arg0: { field_259: typeof RT7Core }) => void) & typeof ReflectionManager.method_27)({
            field_259: RT7Core
        });
        RT7Core.field_854 = field_5120!.TRIANGLES;
        field_5120!.enable(field_5120!.CULL_FACE);
        field_5120!.cullFace(field_5120!.BACK);
        field_5120!.depthMask(false);
        field_5120!.disable(field_5120!.DEPTH_TEST);
        RT7Core.#field_5137 = false;
        RT7Core.#field_5138 = false;
        this.method_1322(false);
        method_4476();
    }

    // 789 obf: bootstrap.zg._jnd
    static resetPool(): void {
        DrawCommandPool.resetPool();
        EffectListPool.resetPool();
        ShaderManager.resetPool();
    }

    // 789 obf: bootstrap.zg._rm
    static method_142(): void {
        RenderResourceTracker.method_138();
        if (field_5119!.width !== field_5118!.offsetWidth) {
            field_5119!.width = field_5118!.offsetWidth;
        }
        if (field_5119!.height !== field_5118!.offsetHeight) {
            field_5119!.height = field_5118!.offsetHeight;
        }
        ShaderManager.method_142();
        MaterialManager.method_142();
        TextureManager.method_142();
        ParticleManager.method_142();
        BillboardManager.method_142();
    }

    // 789 obf: bootstrap.zg._it
    static mainDraw(): void {
        DrawCommandPool.method_577();
        EffectListPool.method_578();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 789 obf: bootstrap.zg._lxb
    static method_1328(): void {
        field_5139 = 0;
        field_5140 = 0;
        field_5141 = 0;
        field_5142 = 0;
        field_5143 = 0;
        field_5144 = 0;
        field_5145 = 0;
        field_5146 = 0;
        field_5147 = 0;
        field_5148 = 0;
        field_5149 = 0;
        field_5150 = 0;
        field_5151 = 0;
    }

    // 789 obf: bootstrap.zg._lxc
    static method_1329(): void {
        if (field_5121) {
            if (RT7Core.#field_5132 !== undefined) {
                RT7Core.#field_5132();
            } else {
                throw new Error('903 ');
            }
        }
    }

    // 789 obf: bootstrap.zg._lxd
    static readonly getCanvasWidth: () => number = method_4481;

    // 789 obf: bootstrap.zg._lxf
    static readonly getCanvasHeight: () => number = method_4482;

    // 789 obf: bootstrap.zg._lxg
    static method_927(): void {
        RT7Core.method_1330();
        RT7Core.method_191();
    }

    // 789 obf: bootstrap.zg._lxi
    static method_928(): void {
        RT7Core.method_192();
        RT7Core.method_1331();
    }

    // 789 obf: bootstrap.zg._lxk
    static method_871(): boolean {
        return RT7Core.#field_5133;
    }

    // 789 obf: bootstrap.zg._lxl
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_5133 !== arg0) {
            if (arg0) {
                field_5120!.enable(field_5120!.BLEND);
                field_5120!.blendEquationSeparate(field_5120!.FUNC_ADD, field_5120!.FUNC_ADD);
                field_5120!.blendFuncSeparate(
                    field_5120!.SRC_ALPHA,
                    field_5120!.ONE_MINUS_SRC_ALPHA,
                    field_5120!.ONE,
                    field_5120!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_5120!.disable(field_5120!.BLEND);
            }
            RT7Core.#field_5133 = arg0;
        }
    }

    // 789 obf: bootstrap.zg._lxm
    static method_248(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.field_1354 = arg0;
        RT7Core.field_1355 = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_4482() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 789 obf: bootstrap.zg._lxo
    static method_1330(): void {
        RT7Core.#field_5134.push([RT7Core.field_1354, RT7Core.field_1355, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 789 obf: bootstrap.zg._lxq
    static method_1331(): void {
        const var1 = RT7Core.#field_5134.pop();
        RT7Core.method_248(var1![0], var1![1], var1![2], var1![3]);
    }

    // 789 obf: bootstrap.zg._lxr
    static method_1332(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 789 obf: bootstrap.zg._lxs
    static method_978(): { width: number; height: number } {
        field_5156.width = RT7Core.viewportWidth;
        field_5156.height = RT7Core.viewportHeight;
        return field_5156;
    }

    // 789 obf: bootstrap.zg._lxt
    static method_193(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4484(arg0, arg1, arg2, arg3, true);
    }

    // 789 obf: bootstrap.zg._lxv
    static method_1333(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4484(arg0, arg1, arg2, arg3, false);
    }

    // 789 obf: bootstrap.zg._lxw
    static method_1204(arg0: number[]): void {
        arg0[0] = RT7Core.field_1356;
        arg0[1] = RT7Core.field_1357;
        arg0[2] = RT7Core.field_1358;
        arg0[3] = RT7Core.field_1359;
    }

    // 789 obf: bootstrap.zg.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.field_1360 / RT7Core.field_1361;
    }

    // 789 obf: bootstrap.zg._lxy
    static method_191(): void {
        RT7Core.#field_5136.push([RT7Core.field_1356, RT7Core.field_1357, RT7Core.field_1360, RT7Core.field_1361]);
    }

    // 789 obf: bootstrap.zg._lya
    static method_192(): void {
        const var1 = RT7Core.#field_5136.pop();
        method_4484(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 789 obf: bootstrap.zg._hkv
    static method_1203(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.field_1356 === -1) {
            return true;
        }
        if (arg0 > RT7Core.field_1358 || arg2 < RT7Core.field_1356 || arg1 > RT7Core.field_1359 || arg3 < RT7Core.field_1357) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.zg.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_5135) {
            field_5120!.enable(field_5120!.SCISSOR_TEST);
            RT7Core.#field_5135 = true;
        }
        field_5120!.scissor(RT7Core.field_1356, method_4482() - RT7Core.field_1359, RT7Core.field_1360, RT7Core.field_1361);
    }

    // 789 obf: bootstrap.zg._lyb
    static method_194(): void {
        if (RT7Core.#field_5135) {
            field_5120!.disable(field_5120!.SCISSOR_TEST);
            RT7Core.#field_5135 = false;
        }
    }

    // 789 obf: bootstrap.zg._lyc
    static method_512(): void {
        method_4471();
        method_4473();
    }

    // 789 obf: bootstrap.zg._lyd
    static method_510(): void {
        method_4472();
        method_4474();
    }

    // 789 obf: bootstrap.zg._lye
    static method_1334(): void {
        if (!RT7Core.#field_5138) {
            RT7Core.#field_5138 = true;
            field_5120!.enable(field_5120!.DEPTH_TEST);
        }
    }

    // 789 obf: bootstrap.zg._lyf
    static method_1335(): void {
        if (RT7Core.#field_5138) {
            RT7Core.#field_5138 = false;
            field_5120!.disable(field_5120!.DEPTH_TEST);
        }
    }

    // 789 obf: bootstrap.zg._lyg
    static method_642(): void {
        if (!RT7Core.#field_5137) {
            RT7Core.#field_5137 = true;
            field_5120!.depthMask(true);
        }
    }

    // 789 obf: bootstrap.zg._lyh
    static method_641(): void {
        if (RT7Core.#field_5137) {
            RT7Core.#field_5137 = false;
            field_5120!.depthMask(false);
        }
    }

    // 789 obf: bootstrap.zg._lyj
    static method_872(): boolean {
        return RT7Core.#field_5137;
    }

    // 789 obf: bootstrap.zg._lyl
    static method_873(arg0: boolean): void {
        if (RT7Core.#field_5137 !== arg0) {
            RT7Core.#field_5137 = arg0;
            field_5120!.depthMask(arg0);
        }
    }

    // 789 obf: bootstrap.zg._lyp
    // 789 obf: bootstrap.zg.an
    static method_188(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_4479()) {
            throw new Error('904 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_259: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1348: var1,
            field_1343: arg2,
            field_1344: arg3
        });
    }

    // 789 obf: bootstrap.zg._gau
    // 789 obf: bootstrap.zg.aq
    static method_1336(
        arg0: {
            // 789 obf: bootstrap._eii
            method_518: () => Texture2D;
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
        method_4475(arg0.method_518(), arg1, arg2, arg3, arg4, arg5);
    }

    // 789 obf: bootstrap.zg.gl
    static gl: WebGLRenderingContext | null;

    // 789 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 789 obf: bootstrap.zg._lxa
    static field_928: typeof GUIManager;

    // 789 obf: bootstrap.zg._lyt
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 789 obf: bootstrap.zg.bindTexture
    static bindTexture: (
        arg0: {
            // 789 obf: bootstrap._gpm
            field_240: number;
            // 789 obf: bootstrap._gps
            field_244?: boolean;
            // 789 obf: bootstrap._gpt
            field_245?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 789 obf: bootstrap.zg._lyv
    static method_511: () => void;

    // 789 obf: bootstrap.zg._lyr
    static method_190: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;

    // 789 obf: bootstrap.zg._lzb
    static method_1337: () => void;

    // 789 obf: bootstrap.zg._lyx
    static method_1013: () => void;

    // 789 obf: bootstrap.zg._lyy
    static method_1338: () => number;

    // 789 obf: bootstrap.zg._lyz
    static method_475: () => void;

    // 789 obf: bootstrap.zg._lza
    static method_1339: () => number;

    // 789 obf: bootstrap.zg._lzc
    static method_1340: () => number;

    // 789 obf: bootstrap.zg._lze
    static method_865: () => void;

    // 789 obf: bootstrap.zg._lzg
    static method_1341: () => number;

    // 789 obf: bootstrap.zg._lzh
    static method_1205: () => void;

    // 789 obf: bootstrap.zg._lzj
    static method_1342: () => number;

    // 789 obf: bootstrap.zg._lzk
    static method_866: (arg0: number) => void;

    // 789 obf: bootstrap.zg._lzm
    static method_1343: () => number;

    // 789 obf: bootstrap.zg._lzo
    static method_1344: (arg0: number) => void;

    // 789 obf: bootstrap.zg._lzp
    static method_972: () => number;

    // 789 obf: bootstrap.zg._lzr
    static method_1345: () => void;

    // 789 obf: bootstrap.zg._lzs
    static method_1346: () => number;

    // 789 obf: bootstrap.zg._lzt
    static method_1347: (arg0: number) => void;

    // 789 obf: bootstrap.zg._lzu
    static method_1348: () => number;

    // 789 obf: bootstrap.zg._lzw
    static method_1349: () => void;

    // 789 obf: bootstrap.zg._lzy
    static method_1350: () => number;

    // 789 obf: bootstrap.zg._maa
    static method_1351: () => void;

    // 789 obf: bootstrap.zg._jih
    static method_410: () => number;

    // 789 obf: bootstrap.zg._lqh
    static method_964: () => number;

    // 789 obf: bootstrap.zg._mab
    static method_501: () => void;

    // 789 obf: bootstrap.zg._mac
    static method_500: () => void;

    // 789 obf: bootstrap.zg._mae
    static method_1352: () => number;

    // 789 obf: bootstrap.zg._mah
    static method_1353: () => number;

    // 789 obf: bootstrap.zg._maj
    static method_1354: (arg0: unknown) => void;

    // 789 obf: bootstrap.zg._mak
    static method_1355: () => void;

    // 789 obf: bootstrap.zg._mam
    static method_1356: () => unknown[];

    // 789 obf: bootstrap.zg.B
    static readonly #method_4478 = RT7Core.method_171;

    // 789 obf: bootstrap.zg.A
    static readonly #method_4479 = RT7Core.method_1036;

    // 789 obf: bootstrap.zg.af
    static #field_5126: unknown = null;

    // 789 obf: bootstrap.zg.ak
    static #field_5127 = 1;

    // 789 obf: bootstrap.zg.d
    static #field_5128 = RT7Core.#field_5127;

    // 789 obf: bootstrap.zg.q
    static #field_5129 = RT7Core.#field_5127;

    // 789 obf: bootstrap.zg.o
    static #field_5130 = false;

    // 789 obf: bootstrap.zg.ao
    static #field_5131:
        | {
              // 789 obf: bootstrap._lvz
              method_1324: () => void;

              // 789 obf: bootstrap._lwb
              method_1325: () => void;
          }
        | undefined = undefined;

    // 789 obf: bootstrap.zg.E
    static #field_5132: (() => unknown) | undefined = undefined;

    // 789 obf: bootstrap.zg.I
    static #field_5133 = false;

    // 789 obf: bootstrap.zg.aa
    static readonly #field_5134 = new Array<number[]>();

    // 789 obf: bootstrap.zg.aw
    static #field_5135 = false;

    // 789 obf: bootstrap.zg.s
    static readonly #field_5136 = new Array<number[]>();

    // 789 obf: bootstrap.zg.aC
    static #field_5137 = false;

    // 789 obf: bootstrap.zg.n
    static #field_5138 = false;
}
// 789 obf: bootstrap.zg.y
let field_5139 = 0;
// 789 obf: bootstrap.zg.b
let field_5140 = 0;
// 789 obf: bootstrap.zg.C
let field_5141 = 0;
// 789 obf: bootstrap.zg.aH
let field_5142 = 0;
// 789 obf: bootstrap.zg.r
let field_5143 = 0;
// 789 obf: bootstrap.zg.m
let field_5144 = 0;
// 789 obf: bootstrap.zg.aB
let field_5145 = 0;
// 789 obf: bootstrap.zg.O
let field_5146 = 0;
// 789 obf: bootstrap.zg.F
let field_5147 = 0;
// 789 obf: bootstrap.zg.ae
let field_5148 = 0;
// 789 obf: bootstrap.zg.v
let field_5149 = 0;
// 789 obf: bootstrap.zg.k
let field_5150 = 0;
// 789 obf: bootstrap.zg.U
let field_5151 = 0;
// 789 obf: bootstrap.zg.t
let field_5152 = -1;
// 789 obf: bootstrap.zg.aE
let field_5153 = -1;
// 789 obf: bootstrap.zg.j
const field_5154 = mat4.create();
// 789 obf: bootstrap.zg.ah
let field_5155: ScreenQuad | undefined = undefined;

// 789 obf: bootstrap.zg.f
method_4469 = (arg0): void => {
    arg0.preventDefault();
    field_5121 = true;
};

// 789 obf: bootstrap.zg.P
method_4470 = (arg0?: unknown): void => {};

// 789 obf: bootstrap.zg.a
const method_4483 = RT7Core.method_248;

// 789 obf: bootstrap.zg.ai
const field_5156 = {
    // 789 obf: bootstrap.zg.width
    width: 0,
    // 789 obf: bootstrap.zg.height
    height: 0
};

// 789 obf: bootstrap.zg.J
const method_4484 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.field_1356 || arg1 !== RT7Core.field_1357 || arg2 !== RT7Core.field_1360 || arg3 !== RT7Core.field_1361) {
        if (arg4 || RT7Core.field_1356 === -1) {
            RT7Core.field_1356 = arg0;
            RT7Core.field_1357 = arg1;
            RT7Core.field_1358 = arg0 + arg2;
            RT7Core.field_1359 = arg1 + arg3;
        } else {
            RT7Core.field_1356 = Math.max(RT7Core.field_1356, arg0);
            RT7Core.field_1357 = Math.max(RT7Core.field_1357, arg1);
            RT7Core.field_1358 = Math.min(RT7Core.field_1358, arg0 + arg2);
            RT7Core.field_1359 = Math.min(RT7Core.field_1359, arg1 + arg3);
        }
        RT7Core.field_1360 = RT7Core.field_1358 - RT7Core.field_1356;
        RT7Core.field_1361 = RT7Core.field_1359 - RT7Core.field_1357;
    }
};

// 789 obf: bootstrap.zg.aG
const method_4485 = RT7Core.enableScissorTest;

// 789 obf: bootstrap.zg.aA
const method_4486 = RT7Core.method_194;

// 789 obf: bootstrap.zg.az
const method_4487 = RT7Core.method_512;

// 789 obf: bootstrap.zg.ay
const method_4488 = RT7Core.method_510;

// 789 obf: bootstrap.zg.ax
method_4471 = RT7Core.method_1334;

// 789 obf: bootstrap.zg.av
method_4472 = RT7Core.method_1335;

// 789 obf: bootstrap.zg.au
method_4473 = RT7Core.method_642;

// 789 obf: bootstrap.zg.at
method_4474 = RT7Core.method_641;

// 789 obf: bootstrap.zg.ar
const method_4489 = RT7Core.method_872;

// 789 obf: bootstrap.zg.ap
const method_4490 = RT7Core.method_873;

// 789 obf: bootstrap.zg.am
method_4475 = (arg0, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.method_510();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_4481();
    const var4 = method_4482();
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
            field_5155!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_5155!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_5155!.set(0, 0, var1, var2);
    }
    field_5155!.bind();
    const var9 = ShaderManager.getShader(ShaderType.field_668.id, undefined);
    ShaderManager.method_507(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_5154);
    const var10 = RT7Core.bindTexture(TextureUnits.field_252, arg0.method_178(), field_5120!.TEXTURE_2D);
    field_5120!.uniform1i(var9.method_488(ShaderElement.field_387.id)!, var10);
    method_4483(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_488(ShaderElement.field_340.id)!, false, field_5154);
    RT7Core.gl!.vertexAttribPointer(var9.method_490(ShaderElement.field_459.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.method_490(ShaderElement.field_466.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.method_512();
    RT7Core.method_511();
};
// 789 obf: bootstrap.zg._lyr
RT7Core.method_190 = method_4475;

// 789 obf: bootstrap.zg.al
const method_4493 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_5152 = arg0.getWidth();
        field_5153 = arg0.getHeight();
        field_5120!.bindFramebuffer(field_5120!.FRAMEBUFFER, arg0.method_247()!);
    } else {
        field_5152 = field_5153 = -1;
        field_5120!.bindFramebuffer(field_5120!.FRAMEBUFFER, null);
    }
};
// 789 obf: bootstrap.zg._lyt
RT7Core.bindOnscreenFramebuffer = method_4493;
// 789 obf: bootstrap.zg.ac
let field_5157: number | undefined = undefined;
// 789 obf: bootstrap.zg.i
const field_5158 = new Array<boolean | undefined>(TextureUnits.field_237);
// 789 obf: bootstrap.zg.u
const field_5159 = new Array<WebGLTexture | null>(TextureUnits.field_237);
// 789 obf: bootstrap.zg.e
const field_5160 = new Array<number>(TextureUnits.field_237);

// 789 obf: bootstrap.zg.D
method_4476 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.method_182();
    for (let var2 = 0; var2 < TextureUnits.field_237; var2++) {
        field_5120!.activeTexture(field_5120!.TEXTURE0 + var2);
        field_5120!.bindTexture(field_5120!.TEXTURE_2D, var1.method_178());
    }
};

// 789 obf: bootstrap.zg.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 789 obf: bootstrap._gpm
        field_240: number;
        // 789 obf: bootstrap._gps
        field_244?: boolean;
        // 789 obf: bootstrap._gpt
        field_245?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.field_240;
    if (field_5159[var1] === arg1 && field_5160[var1] === arg2) {
        if (arg1 === undefined) {
            field_5158[var1] = undefined;
        } else if (arg0.field_244 !== true) {
            field_5158[var1] = false;
        }

        if (field_5157 !== var1 && arg0.field_245) {
            field_5120!.activeTexture(field_5120!.TEXTURE0 + var1);
            field_5157 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.field_237; var2++) {
        if (field_5159[var2] === arg1 && field_5160[var2] === arg2) {
            if (arg1 === undefined) {
                field_5158[var2] = undefined;
            } else if (arg0.field_244 !== true) {
                field_5158[var2] = false;
            }

            if (field_5157 !== var2 && arg0.field_245) {
                field_5120!.activeTexture(field_5120!.TEXTURE0 + var2);
                field_5157 = var2;
            }
            return var2;
        }
    }
    if (field_5158[var1] === undefined) {
        field_5120!.activeTexture(field_5120!.TEXTURE0 + var1);
        field_5157 = var1;
        field_5120!.bindTexture(arg2, arg1);
        field_5159[var1] = arg1;
        field_5160[var1] = arg2;
        if (arg1 === undefined) {
            field_5158[var1] = undefined;
        } else if (arg0.field_244 !== true) {
            field_5158[var1] = false;
        }

        RT7Core.method_1337();
        return var1;
    }
    for (let var3: number = TextureUnits.field_238; var3 < TextureUnits.field_237; var3++) {
        if (field_5158[var3] === undefined) {
            field_5120!.activeTexture(field_5120!.TEXTURE0 + var3);
            field_5157 = var3;
            field_5120!.bindTexture(arg2, arg1);
            field_5159[var3] = arg1;
            field_5160[var3] = arg2;
            if (arg1 === undefined) {
                field_5158[var1] = undefined;
            } else if (arg0.field_244 !== true) {
                field_5158[var3] = false;
            }

            RT7Core.method_1337();
            return var3;
        }
    }
    throw new Error('905 ');
};

// 789 obf: bootstrap.zg._lyv
RT7Core.method_511 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.field_237; var1++) {
        field_5158[var1] = undefined;
    }
};

// 789 obf: bootstrap.zg.M
method_4477 = (): void => {
    TextureManager.method_208();
};

// 789 obf: bootstrap.zg._lyx
RT7Core.method_1013 = (): void => {
    field_5139++;
};

// 789 obf: bootstrap.zg._lyy
RT7Core.method_1338 = (): number => {
    return field_5139;
};

// 789 obf: bootstrap.zg._lyz
RT7Core.method_475 = (): void => {
    field_5140++;
};

// 789 obf: bootstrap.zg._lza
RT7Core.method_1339 = (): number => {
    return field_5140;
};

// 789 obf: bootstrap.zg._lzb
RT7Core.method_1337 = (): void => {
    field_5141++;
};

// 789 obf: bootstrap.zg._lzc
RT7Core.method_1340 = (): number => {
    return field_5141;
};

// 789 obf: bootstrap.zg._lze
RT7Core.method_865 = (): void => {
    field_5142++;
};

// 789 obf: bootstrap.zg._lzg
RT7Core.method_1341 = (): number => {
    return field_5142;
};

// 789 obf: bootstrap.zg._lzh
RT7Core.method_1205 = (): void => {
    field_5143++;
};

// 789 obf: bootstrap.zg._lzj
RT7Core.method_1342 = (): number => {
    return field_5143;
};

// 789 obf: bootstrap.zg._lzk
RT7Core.method_866 = (arg0: number): void => {
    field_5144 += arg0;
};

// 789 obf: bootstrap.zg._lzm
RT7Core.method_1343 = (): number => {
    return field_5144;
};

// 789 obf: bootstrap.zg._lzo
RT7Core.method_1344 = (arg0: number): void => {
    field_5145 += arg0;
};

// 789 obf: bootstrap.zg._lzp
RT7Core.method_972 = (): number => {
    return field_5145;
};

// 789 obf: bootstrap.zg._lzr
RT7Core.method_1345 = (): void => {
    field_5146++;
};

// 789 obf: bootstrap.zg._lzs
RT7Core.method_1346 = (): number => {
    return field_5146;
};

// 789 obf: bootstrap.zg._lzt
RT7Core.method_1347 = (arg0: number): void => {
    field_5147 += arg0;
};

// 789 obf: bootstrap.zg._lzu
RT7Core.method_1348 = (): number => {
    return field_5147;
};

// 789 obf: bootstrap.zg._lzw
RT7Core.method_1349 = (): void => {
    field_5148++;
};

// 789 obf: bootstrap.zg._lzy
RT7Core.method_1350 = (): number => {
    return field_5148;
};

// 789 obf: bootstrap.zg._maa
RT7Core.method_1351 = (): void => {
    field_5149++;
};

// 789 obf: bootstrap.zg._jih
RT7Core.method_410 = (): number => {
    return field_5149;
};

// 789 obf: bootstrap.zg._lqh
RT7Core.method_964 = (): number => {
    return ParticleManager.method_964();
};

// 789 obf: bootstrap.zg._mab
RT7Core.method_501 = (): void => {
    field_5150++;
};

// 789 obf: bootstrap.zg._mac
RT7Core.method_500 = (): void => {
    field_5151++;
};

// 789 obf: bootstrap.zg._mae
RT7Core.method_1352 = (): number => {
    return field_5150;
};

// 789 obf: bootstrap.zg._mah
RT7Core.method_1353 = (): number => {
    return field_5151;
};
// 789 obf: bootstrap.zg.ad
const field_5161 = new Array<unknown>(0);

// 789 obf: bootstrap.zg._maj
RT7Core.method_1354 = (arg0: unknown): void => {
    field_5161.push(arg0);
};

// 789 obf: bootstrap.zg._mak
RT7Core.method_1355 = (): void => {
    field_5161.length = 0;
};

// 789 obf: bootstrap.zg._mam
RT7Core.method_1356 = () => {
    return field_5161;
};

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

// 822 obf: bootstrap.sb.e
let method_4523: (arg0: {
    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.sb.ai
let method_4524: (arg0?: unknown) => void;
// 822 obf: bootstrap.sb.t
let method_4525: () => void;
// 822 obf: bootstrap.sb.s
let method_4526: () => void;
// 822 obf: bootstrap.sb.r
let method_4527: () => void;
// 822 obf: bootstrap.sb.q
let method_4528: () => void;
// 822 obf: bootstrap.sb.g
let method_4529: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 822 obf: bootstrap.sb.Q
let method_4530: () => void;
// 822 obf: bootstrap.sb.ag
let method_4531: () => void;

// Candidate method: _mdc = setViewport
// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.sb.af
let field_5114 = null;
// 822 obf: bootstrap.sb.ac
let field_5115 = undefined;
// 822 obf: bootstrap.sb.ab
let field_5116 = undefined;
// 822 obf: bootstrap.sb.aa
let field_5117 = undefined;
// 822 obf: bootstrap.sb.Z
let field_5118 = undefined;
// 822 obf: bootstrap.sb.X
let field_5119 = undefined;
// 822 obf: bootstrap.sb.M
let field_5120 = undefined;
// 822 obf: bootstrap.sb.W
let field_5121 = undefined;
// 822 obf: bootstrap.sb.U
let field_5122 = undefined;
// 822 obf: bootstrap.sb.T
let field_5123 = undefined;
// 822 obf: bootstrap.sb.S
let field_5124 = undefined;
// 822 obf: bootstrap.sb.R
let field_5125 = undefined;
// 822 obf: bootstrap.sb.P
let field_5126 = -1;
// 822 obf: bootstrap.sb.N
let field_5127 = -1;
// 822 obf: bootstrap.sb.aF
let field_5128: {
    // 822 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 822 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 822 obf: bootstrap.sb.aA
let field_5129: {
    // 822 obf: bootstrap.getContext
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
    // 822 obf: bootstrap.width
    width: number;
    // 822 obf: bootstrap.height
    height: number;

    // 822 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 822 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 822 obf: bootstrap.sb.at
let field_5130: WebGLRenderingContext | null = null;
// 822 obf: bootstrap.sb.aj
let field_5131 = false;
// 822 obf: bootstrap.sb.al
let field_5132: {
    // 822 obf: bootstrap.data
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
    // 822 obf: bootstrap.supported
    supported: unknown;
};
// 822 obf: bootstrap.sb.aJ
let field_5133: OES_vertex_array_object | null | undefined = undefined;

// 822 obf: bootstrap.sb.I
const field_5134 = undefined;

// 822 obf: bootstrap.sb.K
const method_4535 = (): number => {
    if (field_5162 !== -1) {
        return field_5162;
    }
    return field_5129!.width;
};

// 822 obf: bootstrap.sb.J
const method_4536 = (): number => {
    if (field_5163 !== -1) {
        return field_5163;
    }
    return field_5129!.height;
};

// 822 obf: bootstrap.sb.aH
// 822 obf: bootstrap.sb
export class RT7Core {
    private constructor() {}

    // 822 obf: bootstrap.sb._maj
    static method_1245(): boolean {
        return field_5132.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 822 obf: bootstrap.sb._mak
    static method_595(): OES_vertex_array_object | null | undefined {
        return field_5133;
    }

    // 822 obf: bootstrap.sb._mam
    static method_1246(): boolean {
        return field_5132.data.extensions.OES_element_index_uint !== undefined;
    }

    // 822 obf: bootstrap.sb._mao
    static method_158(): boolean {
        return (
            field_5132.data.extensions.OES_texture_float !== undefined && field_5132.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 822 obf: bootstrap.sb._mar
    static method_1016(): boolean {
        return RT7Core.#method_4532() && field_5132.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 822 obf: bootstrap.sb.aq
    // 822 obf: bootstrap.sb._mav
    static method_414(): boolean {
        return (
            field_5132.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_5132.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 822 obf: bootstrap.sb._maw
    static method_161(): boolean {
        return RT7Core.#field_5136 !== null;
    }

    // 822 obf: bootstrap.sb._maz
    static method_163(): number {
        return RT7Core.#field_5137;
    }

    // 822 obf: bootstrap.sb._mba
    static method_1247(): number {
        return RT7Core.#field_5138;
    }

    // 822 obf: bootstrap.sb._mbc
    static method_164(): number {
        return RT7Core.#field_5139;
    }

    // 822 obf: bootstrap.sb._mbe
    static method_1248(arg0: number): void {
        RT7Core.#field_5139 = Math.max(RT7Core.#field_5137, Math.min(RT7Core.#field_5138, arg0));
        method_4531();
    }

    // 822 obf: bootstrap.sb._mbf
    static method_160(): boolean {
        return RT7Core.#field_5140;
    }

    // 822 obf: bootstrap.sb._mbg
    static method_1249(arg0: boolean): void {
        RT7Core.#field_5140 = arg0;
        method_4531();
    }

    // 822 obf: bootstrap.sb._mbi
    static method_162(): unknown {
        return RT7Core.#field_5136;
    }

    // 822 obf: bootstrap.sb._mbj
    static method_1250(): boolean {
        return field_5132.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 822 obf: bootstrap.sb._mbk
    static method_1251(): void {
        if (RT7Core.#field_5141 !== undefined) {
            RT7Core.#field_5141.method_1251();
        } else {
            throw new Error('1208 ');
        }
    }

    // 822 obf: bootstrap.sb._mbm
    static method_1252(): void {
        if (RT7Core.#field_5141 !== undefined) {
            RT7Core.#field_5141.method_1252();
        } else {
            throw new Error('1209 ');
        }
    }

    // 822 obf: bootstrap.sb._mbo
    static method_1015(): number {
        return field_5132.data.params.maxTextureSize;
    }

    // 822 obf: bootstrap.sb._mbp
    static field_1276: number = -1;

    // 822 obf: bootstrap.sb._mbr
    static field_1277: number = -1;

    // 822 obf: bootstrap.sb.viewportWidth
    static viewportWidth: number = -1;

    // 822 obf: bootstrap.sb.viewportHeight
    static viewportHeight: number = -1;

    // 822 obf: bootstrap.sb._mbt
    static field_1278: number = -1;

    // 822 obf: bootstrap.sb._mbu
    static field_1279: number = -1;

    // 822 obf: bootstrap.sb._mbw
    static field_1280: number = -1;

    // 822 obf: bootstrap.sb._mby
    static field_1281: number = -1;

    // 822 obf: bootstrap.sb._mca
    static field_1282: number = -1;

    // 822 obf: bootstrap.sb._mcb
    static field_1283: number = -1;

    // 822 obf: bootstrap.sb._mcd
    static field_696: number = 0;

    // 822 obf: bootstrap.sb.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.field_696 = arg0 ? field_5130!.LINE_STRIP : field_5130!.TRIANGLES;
    }

    // 822 obf: bootstrap.sb._mcf
    static method_1253(): boolean {
        return RT7Core.field_696 === field_5130!.LINE_STRIP;
    }

    // 822 obf: bootstrap.sb._mch
    static field_1284: boolean = false;

    // 822 obf: bootstrap.sb._mcj
    static method_1254(arg0: boolean): void {
        RT7Core.field_1284 = arg0;
    }

    // 822 obf: bootstrap.sb._mcl
    static method_946(): boolean {
        return RT7Core.field_1284;
    }

    // 822 obf: bootstrap.sb._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 822 obf: bootstrap._cqc
        field_680: unknown;
        // 822 obf: bootstrap._cqd
        field_681: unknown;
        // 822 obf: bootstrap._cqe
        field_1271: unknown;
        // 822 obf: bootstrap._cqg
        field_682: unknown;
        // 822 obf: bootstrap._cqh
        field_1272: unknown;
        // 822 obf: bootstrap._mcn
        field_1273: unknown;
        // 822 obf: bootstrap._cqk
        field_1269: unknown;
        // 822 obf: bootstrap._cqm
        field_1270: unknown;
        // 822 obf: bootstrap._cqn
        field_242: unknown;
        // 822 obf: bootstrap._cqp
        field_872: unknown;
        // 822 obf: bootstrap._cqq
        field_973: unknown;
        // 822 obf: bootstrap._cqr
        field_974: number;
        // 822 obf: bootstrap._cqt
        field_975: number;
        // 822 obf: bootstrap._cqy
        field_1274: unknown;
        // 822 obf: bootstrap._cqa
        field_1275: boolean;
        // 822 obf: bootstrap.antialias
        antialias: boolean;
        // 822 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 822 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 822 mapped synthetic member
        supersampling: unknown;
        // 822 obf: bootstrap._cqu
        field_498: boolean;
        // 822 obf: bootstrap._cqv
        field_499: unknown;
        // 822 obf: bootstrap._cqx
        field_500: unknown;
    }): void {
        field_5114 = arg0.js5ResourceProvider;
        field_5115 = arg0.field_680;
        field_5116 = arg0.field_681;
        field_5117 = arg0.field_1271;
        field_5118 = arg0.field_682;
        field_5119 = arg0.field_1272;
        field_5120 = arg0.field_1273;
        field_5121 = arg0.field_1269;
        field_5122 = arg0.field_1270;
        field_5123 = arg0.field_242;
        field_5124 = arg0.field_872;
        field_5125 = arg0.field_973;
        field_5126 = arg0.field_974;
        field_5127 = arg0.field_975;
        RT7Core.#field_5142 = arg0.field_1274 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1275) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_5132 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 822 obf: bootstrap.data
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
                    // 822 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_5132.supported) {
            throw new Error('1210 ');
        }
        field_5128 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_5129 as
            | {
                  // 822 obf: bootstrap.getContext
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
                  // 822 obf: bootstrap.width
                  width: number;
                  // 822 obf: bootstrap.height
                  height: number;

                  // 822 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 822 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_5130 = field_5129!.getContext('webgl', var1) || field_5129!.getContext('experimental-webgl', var1);
        field_5129!.width = field_5128!.offsetWidth;
        field_5129!.height = field_5128!.offsetHeight;
        RT7Core.gl = field_5130;
        const viewportLimits = field_5130!.getParameter(field_5130!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_5130!.getParameter(field_5130!.MAX_TEXTURE_SIZE),
            field_5130!.getParameter(field_5130!.MAX_RENDERBUFFER_SIZE),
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
        field_5129!.addEventListener('webglcontextlost', method_4523);
        field_5129!.addEventListener('webglcontextrestored', method_4524);
        RT7Core.method_380(0, 0, field_5129!.width, field_5129!.height);
        field_5133 = field_5130!.getExtension('OES_vertex_array_object');
        if (field_5133 === null) {
            field_5133 = undefined;
        }
        field_5130!.getExtension('OES_element_index_uint');
        field_5130!.getExtension('OES_texture_float');
        field_5130!.getExtension('OES_texture_float_linear');
        field_5130!.getExtension('WEBGL_color_buffer_float');
        field_5130!.getExtension('OES_standard_derivatives');
        field_5130!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_5130!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_5141 as
            | {
                  // 822 obf: bootstrap._mbk
                  method_1251: () => void;

                  // 822 obf: bootstrap._mbm
                  method_1252: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_5130!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_5141 === null) {
            RT7Core.#field_5141 = undefined;
        }
        if (field_5132.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_5138 = field_5132.data.params.anisotropyMax;
            RT7Core.#field_5136 =
                field_5130!.getExtension('EXT_texture_filter_anisotropic') ||
                field_5130!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_5130!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_5138 > 1) {
                RT7Core.#field_5140 = true;
                RT7Core.#field_5137 = Math.min(RT7Core.#field_5137, RT7Core.#field_5138);
            } else {
                RT7Core.#field_5140 = false;
            }
        }
        field_5165 = new ScreenQuad(this);
        RenderResourceTracker.method_1();
        (
            ShaderManager.method_1 as ((arg0: {
                field_236: typeof RT7Core;
                field_498: boolean;
                field_499: unknown;
                field_500: unknown;
            }) => void) &
                typeof ShaderManager.method_1
        )({
            field_236: RT7Core,
            field_498: arg0.field_498,
            field_499: arg0.field_499,
            field_500: arg0.field_500
        });
        DrawCommandPool.method_1();
        EffectListPool.method_1();
        (
            MaterialManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_242: unknown }) => void) &
                typeof MaterialManager.method_1
        )({
            js5ResourceProvider: field_5114,
            field_242: field_5123
        });
        (
            TextureManager.method_1 as ((arg0: {
                field_236: typeof RT7Core;
                js5ResourceProvider: unknown;
                field_680: unknown;
                field_681: unknown;
                field_682: unknown;
            }) => void) &
                typeof TextureManager.method_1
        )({
            field_236: RT7Core,
            js5ResourceProvider: field_5114,
            field_680: field_5115,
            field_681: field_5116,
            field_682: field_5118
        });
        (
            ParticleManager.method_1 as ((arg0: {
                js5ResourceProvider: unknown;
                field_973: unknown;
                field_974: number;
                field_975: number;
            }) => void) &
                typeof ParticleManager.method_1
        )({
            js5ResourceProvider: field_5114,
            field_973: field_5125,
            field_974: field_5126,
            field_975: field_5127
        });
        (
            BillboardManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_872: unknown }) => void) &
                typeof BillboardManager.method_1
        )({
            js5ResourceProvider: field_5114,
            field_872: field_5124
        });
        EffectManager.method_1({
            field_236: RT7Core,
            js5ResourceProvider: field_5114
        });
        (GUIManager.method_1 as ((arg0: unknown) => void) & typeof GUIManager.method_1)({
            field_236: RT7Core,
            field_241: TextureManager
        });
        RT7Core.field_844 = GUIManager;
        (
            AnimationManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_1269: unknown; field_1270: unknown }) => void) &
                typeof AnimationManager.method_1
        )({
            js5ResourceProvider: field_5114,
            field_1269: field_5121,
            field_1270: field_5122
        });
        (ReflectionManager.method_1 as ((arg0: { field_236: typeof RT7Core }) => void) & typeof ReflectionManager.method_1)({
            field_236: RT7Core
        });
        RT7Core.field_696 = field_5130!.TRIANGLES;
        field_5130!.enable(field_5130!.CULL_FACE);
        field_5130!.cullFace(field_5130!.BACK);
        field_5130!.depthMask(false);
        field_5130!.disable(field_5130!.DEPTH_TEST);
        RT7Core.#field_5147 = false;
        RT7Core.#field_5148 = false;
        this.method_1249(false);
        method_4530();
    }

    // 822 obf: bootstrap.sb._jrx
    static resetPool(): void {
        DrawCommandPool.resetPool();
        EffectListPool.resetPool();
        ShaderManager.resetPool();
    }

    // 822 obf: bootstrap.sb._rt
    static method_196(): void {
        RenderResourceTracker.service();
        if (field_5129!.width !== field_5128!.offsetWidth) {
            field_5129!.width = field_5128!.offsetWidth;
        }
        if (field_5129!.height !== field_5128!.offsetHeight) {
            field_5129!.height = field_5128!.offsetHeight;
        }
        ShaderManager.method_196();
        MaterialManager.method_196();
        TextureManager.method_196();
        ParticleManager.method_196();
        BillboardManager.method_196();
    }

    // 822 obf: bootstrap.sb._jf
    static mainDraw(): void {
        DrawCommandPool.method_296();
        EffectListPool.method_297();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 822 obf: bootstrap.sb._mcq
    static method_1255(): void {
        field_5149 = 0;
        field_5150 = 0;
        field_5151 = 0;
        field_5152 = 0;
        field_5153 = 0;
        field_5154 = 0;
        field_5155 = 0;
        field_5156 = 0;
        field_5157 = 0;
        field_5158 = 0;
        field_5159 = 0;
        field_5160 = 0;
        field_5161 = 0;
    }

    // 822 obf: bootstrap.sb._mcs
    static method_1256(): void {
        if (field_5131) {
            if (RT7Core.#field_5142 !== undefined) {
                RT7Core.#field_5142();
            } else {
                throw new Error('1211 ');
            }
        }
    }

    // 822 obf: bootstrap.sb._mcu
    static readonly getCanvasWidth: () => number = method_4535;

    // 822 obf: bootstrap.sb._mcv
    static readonly getCanvasHeight: () => number = method_4536;

    // 822 obf: bootstrap.sb._mcx
    static method_786(): void {
        RT7Core.method_1257();
        RT7Core.method_176();
    }

    // 822 obf: bootstrap.sb._mcz
    static method_787(): void {
        RT7Core.method_177();
        RT7Core.method_1258();
    }

    // 822 obf: bootstrap.sb._mda
    static method_602(): boolean {
        return RT7Core.#field_5143;
    }

    // 822 obf: bootstrap.sb._mdb
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_5143 !== arg0) {
            if (arg0) {
                field_5130!.enable(field_5130!.BLEND);
                field_5130!.blendEquationSeparate(field_5130!.FUNC_ADD, field_5130!.FUNC_ADD);
                field_5130!.blendFuncSeparate(
                    field_5130!.SRC_ALPHA,
                    field_5130!.ONE_MINUS_SRC_ALPHA,
                    field_5130!.ONE,
                    field_5130!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_5130!.disable(field_5130!.BLEND);
            }
            RT7Core.#field_5143 = arg0;
        }
    }

    // 822 obf: bootstrap.sb._mdc
    static method_380(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.field_1276 = arg0;
        RT7Core.field_1277 = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_4536() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 822 obf: bootstrap.sb._mde
    static method_1257(): void {
        RT7Core.#field_5144.push([RT7Core.field_1276, RT7Core.field_1277, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 822 obf: bootstrap.sb._mdf
    static method_1258(): void {
        const var1 = RT7Core.#field_5144.pop();
        RT7Core.method_380(var1![0], var1![1], var1![2], var1![3]);
    }

    // 822 obf: bootstrap.sb._mdh
    static method_1259(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 822 obf: bootstrap.sb._mdj
    static method_740(): { width: number; height: number } {
        field_5166.width = RT7Core.viewportWidth;
        field_5166.height = RT7Core.viewportHeight;
        return field_5166;
    }

    // 822 obf: bootstrap.sb._mdk
    static method_178(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4538(arg0, arg1, arg2, arg3, true);
    }

    // 822 obf: bootstrap.sb._mdm
    static method_1260(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4538(arg0, arg1, arg2, arg3, false);
    }

    // 822 obf: bootstrap.sb._mdo
    static method_1219(arg0: number[]): void {
        arg0[0] = RT7Core.field_1278;
        arg0[1] = RT7Core.field_1279;
        arg0[2] = RT7Core.field_1280;
        arg0[3] = RT7Core.field_1281;
    }

    // 822 obf: bootstrap.sb.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.field_1282 / RT7Core.field_1283;
    }

    // 822 obf: bootstrap.sb._mdp
    static method_176(): void {
        RT7Core.#field_5146.push([RT7Core.field_1278, RT7Core.field_1279, RT7Core.field_1282, RT7Core.field_1283]);
    }

    // 822 obf: bootstrap.sb._mdr
    static method_177(): void {
        const var1 = RT7Core.#field_5146.pop();
        method_4538(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 822 obf: bootstrap.sb._hon
    static method_1218(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.field_1278 === -1) {
            return true;
        }
        if (arg0 > RT7Core.field_1280 || arg2 < RT7Core.field_1278 || arg1 > RT7Core.field_1281 || arg3 < RT7Core.field_1279) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.sb.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_5145) {
            field_5130!.enable(field_5130!.SCISSOR_TEST);
            RT7Core.#field_5145 = true;
        }
        field_5130!.scissor(RT7Core.field_1278, method_4536() - RT7Core.field_1281, RT7Core.field_1282, RT7Core.field_1283);
    }

    // 822 obf: bootstrap.sb._mds
    static method_179(): void {
        if (RT7Core.#field_5145) {
            field_5130!.disable(field_5130!.SCISSOR_TEST);
            RT7Core.#field_5145 = false;
        }
    }

    // 822 obf: bootstrap.sb._mdt
    static method_382(): void {
        method_4525();
        method_4527();
    }

    // 822 obf: bootstrap.sb._mdv
    static method_381(): void {
        method_4526();
        method_4528();
    }

    // 822 obf: bootstrap.sb._mdw
    static method_1261(): void {
        if (!RT7Core.#field_5148) {
            RT7Core.#field_5148 = true;
            field_5130!.enable(field_5130!.DEPTH_TEST);
        }
    }

    // 822 obf: bootstrap.sb._mdx
    static method_1262(): void {
        if (RT7Core.#field_5148) {
            RT7Core.#field_5148 = false;
            field_5130!.disable(field_5130!.DEPTH_TEST);
        }
    }

    // 822 obf: bootstrap.sb._mdy
    static method_328(): void {
        if (!RT7Core.#field_5147) {
            RT7Core.#field_5147 = true;
            field_5130!.depthMask(true);
        }
    }

    // 822 obf: bootstrap.sb._mdz
    static method_327(): void {
        if (RT7Core.#field_5147) {
            RT7Core.#field_5147 = false;
            field_5130!.depthMask(false);
        }
    }

    // 822 obf: bootstrap.sb._meb
    static method_603(): boolean {
        return RT7Core.#field_5147;
    }

    // 822 obf: bootstrap.sb._mec
    static method_604(arg0: boolean): void {
        if (RT7Core.#field_5147 !== arg0) {
            RT7Core.#field_5147 = arg0;
            field_5130!.depthMask(arg0);
        }
    }

    // 822 obf: bootstrap.sb._mei
    // 822 obf: bootstrap.sb.h
    static method_173(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_4533()) {
            throw new Error('1212 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_236: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1265: var1,
            field_1259: arg2,
            field_1260: arg3
        });
    }

    // 822 obf: bootstrap.sb._gdh
    // 822 obf: bootstrap.sb.V
    static method_1263(
        arg0: {
            // 822 obf: bootstrap._eky
            method_379: () => Texture2D;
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
        method_4529(arg0.method_379(), arg1, arg2, arg3, arg4, arg5);
    }

    // 822 obf: bootstrap.sb.gl
    static gl: WebGLRenderingContext | null;

    // 822 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 822 obf: bootstrap.sb._mcp
    static field_844: typeof GUIManager;

    // 822 obf: bootstrap.sb._meo
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 822 obf: bootstrap.sb.bindTexture
    static bindTexture: (
        arg0: {
            // 822 obf: bootstrap._gtq
            field_214: number;
            // 822 obf: bootstrap._gtu
            field_218?: boolean;
            // 822 obf: bootstrap._gtv
            field_219?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 822 obf: bootstrap.sb._mep
    static method_329: () => void;

    // 822 obf: bootstrap.sb._mek
    static method_175: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;

    // 822 obf: bootstrap.sb._mex
    static method_1264: () => void;

    // 822 obf: bootstrap.sb._meq
    static method_947: () => void;

    // 822 obf: bootstrap.sb._met
    static method_1265: () => number;

    // 822 obf: bootstrap.sb._meu
    static method_298: () => void;

    // 822 obf: bootstrap.sb._mew
    static method_1266: () => number;

    // 822 obf: bootstrap.sb._mey
    static method_1267: () => number;

    // 822 obf: bootstrap.sb._mfa
    static method_596: () => void;

    // 822 obf: bootstrap.sb._mfc
    static method_1268: () => number;

    // 822 obf: bootstrap.sb._mfe
    static method_1220: () => void;

    // 822 obf: bootstrap.sb._mff
    static method_1269: () => number;

    // 822 obf: bootstrap.sb._mfg
    static method_597: (arg0: number) => void;

    // 822 obf: bootstrap.sb._mfh
    static method_1270: () => number;

    // 822 obf: bootstrap.sb._mfj
    static method_1193: (arg0: number) => void;

    // 822 obf: bootstrap.sb._mfk
    static method_925: () => number;

    // 822 obf: bootstrap.sb._mfm
    static method_1194: () => void;

    // 822 obf: bootstrap.sb._mfn
    static method_1271: () => number;

    // 822 obf: bootstrap.sb._mfp
    static method_1191: (arg0: number) => void;

    // 822 obf: bootstrap.sb._mfq
    static method_1272: () => number;

    // 822 obf: bootstrap.sb._mfs
    static method_1190: () => void;

    // 822 obf: bootstrap.sb._mft
    static method_1273: () => number;

    // 822 obf: bootstrap.sb._mfv
    static method_1192: () => void;

    // 822 obf: bootstrap.sb._jnh
    static method_913: () => number;

    // 822 obf: bootstrap.sb._lvm
    static method_917: () => number;

    // 822 obf: bootstrap.sb._mfx
    static method_318: () => void;

    // 822 obf: bootstrap.sb._mfz
    static method_317: () => void;

    // 822 obf: bootstrap.sb._mga
    static method_1274: () => number;

    // 822 obf: bootstrap.sb._mgc
    static method_1275: () => number;

    // 822 obf: bootstrap.sb._mgd
    static method_1276: (arg0: unknown) => void;

    // 822 obf: bootstrap.sb._mge
    static method_1277: () => void;

    // 822 obf: bootstrap.sb._mgg
    static method_1278: () => unknown[];

    // 822 obf: bootstrap.sb.ay
    static readonly #method_4532 = RT7Core.method_158;

    // 822 obf: bootstrap.sb.au
    static readonly #method_4533 = RT7Core.method_1016;

    // 822 obf: bootstrap.sb.ar
    static #field_5136: unknown = null;

    // 822 obf: bootstrap.sb.aB
    static #field_5137 = 1;

    // 822 obf: bootstrap.sb.b
    static #field_5138 = RT7Core.#field_5137;

    // 822 obf: bootstrap.sb.B
    static #field_5139 = RT7Core.#field_5137;

    // 822 obf: bootstrap.sb.A
    static #field_5140 = false;

    // 822 obf: bootstrap.sb.aC
    static #field_5141:
        | {
              // 822 obf: bootstrap._mbk
              method_1251: () => void;

              // 822 obf: bootstrap._mbm
              method_1252: () => void;
          }
        | undefined = undefined;

    // 822 obf: bootstrap.sb.L
    static #field_5142: (() => unknown) | undefined = undefined;

    // 822 obf: bootstrap.sb.ad
    static #field_5143 = false;

    // 822 obf: bootstrap.sb.am
    static readonly #field_5144 = new Array<number[]>();

    // 822 obf: bootstrap.sb.aE
    static #field_5145 = false;

    // 822 obf: bootstrap.sb.D
    static readonly #field_5146 = new Array<number[]>();

    // 822 obf: bootstrap.sb.ax
    static #field_5147 = false;

    // 822 obf: bootstrap.sb.z
    static #field_5148 = false;
}
// 822 obf: bootstrap.sb.k
let field_5149 = 0;
// 822 obf: bootstrap.sb.a
let field_5150 = 0;
// 822 obf: bootstrap.sb.O
let field_5151 = 0;
// 822 obf: bootstrap.sb.aw
let field_5152 = 0;
// 822 obf: bootstrap.sb.C
let field_5153 = 0;
// 822 obf: bootstrap.sb.x
let field_5154 = 0;
// 822 obf: bootstrap.sb.aD
let field_5155 = 0;
// 822 obf: bootstrap.sb.ah
let field_5156 = 0;
// 822 obf: bootstrap.sb.Y
let field_5157 = 0;
// 822 obf: bootstrap.sb.ap
let field_5158 = 0;
// 822 obf: bootstrap.sb.H
let field_5159 = 0;
// 822 obf: bootstrap.sb.o
let field_5160 = 0;
// 822 obf: bootstrap.sb.ak
let field_5161 = 0;
// 822 obf: bootstrap.sb.E
let field_5162 = -1;
// 822 obf: bootstrap.sb.aG
let field_5163 = -1;
// 822 obf: bootstrap.sb.n
const field_5164 = mat4.create();
// 822 obf: bootstrap.sb.av
let field_5165: ScreenQuad | undefined = undefined;

// 822 obf: bootstrap.sb.e
method_4523 = (arg0): void => {
    arg0.preventDefault();
    field_5131 = true;
};

// 822 obf: bootstrap.sb.ai
method_4524 = (arg0?: unknown): void => {};

// 822 obf: bootstrap.sb.F
const method_4537 = RT7Core.method_380;

// 822 obf: bootstrap.sb.az
const field_5166 = {
    // 822 obf: bootstrap.sb.width
    width: 0,
    // 822 obf: bootstrap.sb.height
    height: 0
};

// 822 obf: bootstrap.sb.ae
const method_4538 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.field_1278 || arg1 !== RT7Core.field_1279 || arg2 !== RT7Core.field_1282 || arg3 !== RT7Core.field_1283) {
        if (arg4 || RT7Core.field_1278 === -1) {
            RT7Core.field_1278 = arg0;
            RT7Core.field_1279 = arg1;
            RT7Core.field_1280 = arg0 + arg2;
            RT7Core.field_1281 = arg1 + arg3;
        } else {
            RT7Core.field_1278 = Math.max(RT7Core.field_1278, arg0);
            RT7Core.field_1279 = Math.max(RT7Core.field_1279, arg1);
            RT7Core.field_1280 = Math.min(RT7Core.field_1280, arg0 + arg2);
            RT7Core.field_1281 = Math.min(RT7Core.field_1281, arg1 + arg3);
        }
        RT7Core.field_1282 = RT7Core.field_1280 - RT7Core.field_1278;
        RT7Core.field_1283 = RT7Core.field_1281 - RT7Core.field_1279;
    }
};

// 822 obf: bootstrap.sb.aI
const method_4539 = RT7Core.enableScissorTest;

// 822 obf: bootstrap.sb.y
const method_4540 = RT7Core.method_179;

// 822 obf: bootstrap.sb.v
const method_4541 = RT7Core.method_382;

// 822 obf: bootstrap.sb.u
const method_4542 = RT7Core.method_381;

// 822 obf: bootstrap.sb.t
method_4525 = RT7Core.method_1261;

// 822 obf: bootstrap.sb.s
method_4526 = RT7Core.method_1262;

// 822 obf: bootstrap.sb.r
method_4527 = RT7Core.method_328;

// 822 obf: bootstrap.sb.q
method_4528 = RT7Core.method_327;

// 822 obf: bootstrap.sb.j
const method_4543 = RT7Core.method_603;

// 822 obf: bootstrap.sb.i
const method_4544 = RT7Core.method_604;

// 822 obf: bootstrap.sb.g
method_4529 = (arg0, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.method_381();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_4535();
    const var4 = method_4536();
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
            field_5165!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_5165!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_5165!.set(0, 0, var1, var2);
    }
    field_5165!.bind();
    const var9 = ShaderManager.getShader(ShaderType.field_457.id, undefined);
    ShaderManager.method_324(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_5164);
    const var10 = RT7Core.bindTexture(TextureUnits.field_225, arg0.method_165(), field_5130!.TEXTURE_2D);
    field_5130!.uniform1i(var9.method_310(ShaderElement.field_290.id)!, var10);
    method_4537(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_310(ShaderElement.field_243.id)!, false, field_5164);
    RT7Core.gl!.vertexAttribPointer(var9.method_312(ShaderElement.field_362.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.method_312(ShaderElement.field_369.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.method_382();
    RT7Core.method_329();
};
// 822 obf: bootstrap.sb._mek
RT7Core.method_175 = method_4529;

// 822 obf: bootstrap.sb.d
const method_4547 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_5162 = arg0.getWidth();
        field_5163 = arg0.getHeight();
        field_5130!.bindFramebuffer(field_5130!.FRAMEBUFFER, arg0.method_553()!);
    } else {
        field_5162 = field_5163 = -1;
        field_5130!.bindFramebuffer(field_5130!.FRAMEBUFFER, null);
    }
};
// 822 obf: bootstrap.sb._meo
RT7Core.bindOnscreenFramebuffer = method_4547;
// 822 obf: bootstrap.sb.an
let field_5167: number | undefined = undefined;
// 822 obf: bootstrap.sb.m
const field_5168 = new Array<boolean | undefined>(TextureUnits.field_211);
// 822 obf: bootstrap.sb.G
const field_5169 = new Array<WebGLTexture | null>(TextureUnits.field_211);
// 822 obf: bootstrap.sb.c
const field_5170 = new Array<number>(TextureUnits.field_211);

// 822 obf: bootstrap.sb.Q
method_4530 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.method_169();
    for (let var2 = 0; var2 < TextureUnits.field_211; var2++) {
        field_5130!.activeTexture(field_5130!.TEXTURE0 + var2);
        field_5130!.bindTexture(field_5130!.TEXTURE_2D, var1.method_165());
    }
};

// 822 obf: bootstrap.sb.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 822 obf: bootstrap._gtq
        field_214: number;
        // 822 obf: bootstrap._gtu
        field_218?: boolean;
        // 822 obf: bootstrap._gtv
        field_219?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.field_214;
    if (field_5169[var1] === arg1 && field_5170[var1] === arg2) {
        if (arg1 === undefined) {
            field_5168[var1] = undefined;
        } else if (arg0.field_218 !== true) {
            field_5168[var1] = false;
        }

        if (field_5167 !== var1 && arg0.field_219) {
            field_5130!.activeTexture(field_5130!.TEXTURE0 + var1);
            field_5167 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.field_211; var2++) {
        if (field_5169[var2] === arg1 && field_5170[var2] === arg2) {
            if (arg1 === undefined) {
                field_5168[var2] = undefined;
            } else if (arg0.field_218 !== true) {
                field_5168[var2] = false;
            }

            if (field_5167 !== var2 && arg0.field_219) {
                field_5130!.activeTexture(field_5130!.TEXTURE0 + var2);
                field_5167 = var2;
            }
            return var2;
        }
    }
    if (field_5168[var1] === undefined) {
        field_5130!.activeTexture(field_5130!.TEXTURE0 + var1);
        field_5167 = var1;
        field_5130!.bindTexture(arg2, arg1);
        field_5169[var1] = arg1;
        field_5170[var1] = arg2;
        if (arg1 === undefined) {
            field_5168[var1] = undefined;
        } else if (arg0.field_218 !== true) {
            field_5168[var1] = false;
        }

        RT7Core.method_1264();
        return var1;
    }
    for (let var3: number = TextureUnits.field_212; var3 < TextureUnits.field_211; var3++) {
        if (field_5168[var3] === undefined) {
            field_5130!.activeTexture(field_5130!.TEXTURE0 + var3);
            field_5167 = var3;
            field_5130!.bindTexture(arg2, arg1);
            field_5169[var3] = arg1;
            field_5170[var3] = arg2;
            if (arg1 === undefined) {
                field_5168[var1] = undefined;
            } else if (arg0.field_218 !== true) {
                field_5168[var3] = false;
            }

            RT7Core.method_1264();
            return var3;
        }
    }
    throw new Error('1213 ');
};

// 822 obf: bootstrap.sb._mep
RT7Core.method_329 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.field_211; var1++) {
        field_5168[var1] = undefined;
    }
};

// 822 obf: bootstrap.sb.ag
method_4531 = (): void => {
    TextureManager.method_192();
};

// 822 obf: bootstrap.sb._meq
RT7Core.method_947 = (): void => {
    field_5149++;
};

// 822 obf: bootstrap.sb._met
RT7Core.method_1265 = (): number => {
    return field_5149;
};

// 822 obf: bootstrap.sb._meu
RT7Core.method_298 = (): void => {
    field_5150++;
};

// 822 obf: bootstrap.sb._mew
RT7Core.method_1266 = (): number => {
    return field_5150;
};

// 822 obf: bootstrap.sb._mex
RT7Core.method_1264 = (): void => {
    field_5151++;
};

// 822 obf: bootstrap.sb._mey
RT7Core.method_1267 = (): number => {
    return field_5151;
};

// 822 obf: bootstrap.sb._mfa
RT7Core.method_596 = (): void => {
    field_5152++;
};

// 822 obf: bootstrap.sb._mfc
RT7Core.method_1268 = (): number => {
    return field_5152;
};

// 822 obf: bootstrap.sb._mfe
RT7Core.method_1220 = (): void => {
    field_5153++;
};

// 822 obf: bootstrap.sb._mff
RT7Core.method_1269 = (): number => {
    return field_5153;
};

// 822 obf: bootstrap.sb._mfg
RT7Core.method_597 = (arg0: number): void => {
    field_5154 += arg0;
};

// 822 obf: bootstrap.sb._mfh
RT7Core.method_1270 = (): number => {
    return field_5154;
};

// 822 obf: bootstrap.sb._mfj
RT7Core.method_1193 = (arg0: number): void => {
    field_5155 += arg0;
};

// 822 obf: bootstrap.sb._mfk
RT7Core.method_925 = (): number => {
    return field_5155;
};

// 822 obf: bootstrap.sb._mfm
RT7Core.method_1194 = (): void => {
    field_5156++;
};

// 822 obf: bootstrap.sb._mfn
RT7Core.method_1271 = (): number => {
    return field_5156;
};

// 822 obf: bootstrap.sb._mfp
RT7Core.method_1191 = (arg0: number): void => {
    field_5157 += arg0;
};

// 822 obf: bootstrap.sb._mfq
RT7Core.method_1272 = (): number => {
    return field_5157;
};

// 822 obf: bootstrap.sb._mfs
RT7Core.method_1190 = (): void => {
    field_5158++;
};

// 822 obf: bootstrap.sb._mft
RT7Core.method_1273 = (): number => {
    return field_5158;
};

// 822 obf: bootstrap.sb._mfv
RT7Core.method_1192 = (): void => {
    field_5159++;
};

// 822 obf: bootstrap.sb._jnh
RT7Core.method_913 = (): number => {
    return field_5159;
};

// 822 obf: bootstrap.sb._lvm
RT7Core.method_917 = (): number => {
    return ParticleManager.method_917();
};

// 822 obf: bootstrap.sb._mfx
RT7Core.method_318 = (): void => {
    field_5160++;
};

// 822 obf: bootstrap.sb._mfz
RT7Core.method_317 = (): void => {
    field_5161++;
};

// 822 obf: bootstrap.sb._mga
RT7Core.method_1274 = (): number => {
    return field_5160;
};

// 822 obf: bootstrap.sb._mgc
RT7Core.method_1275 = (): number => {
    return field_5161;
};
// 822 obf: bootstrap.sb.ao
const field_5171 = new Array<unknown>(0);

// 822 obf: bootstrap.sb._mgd
RT7Core.method_1276 = (arg0: unknown): void => {
    field_5171.push(arg0);
};

// 822 obf: bootstrap.sb._mge
RT7Core.method_1277 = (): void => {
    field_5171.length = 0;
};

// 822 obf: bootstrap.sb._mgg
RT7Core.method_1278 = () => {
    return field_5171;
};

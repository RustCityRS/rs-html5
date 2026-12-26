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

// 780 obf: bootstrap.tk.d
let method_4328: (arg0: {
    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.tk.K
let method_4329: (arg0?: unknown) => void;
// 780 obf: bootstrap.tk.ad
let method_4330: () => void;
// 780 obf: bootstrap.tk.ab
let method_4331: () => void;
// 780 obf: bootstrap.tk.Y
let method_4332: () => void;
// 780 obf: bootstrap.tk.W
let method_4333: () => void;
// 780 obf: bootstrap.tk.E
let method_4334: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 780 obf: bootstrap.tk.z
let method_4335: () => void;
// 780 obf: bootstrap.tk.I
let method_4336: () => void;

// Candidate method: _ltd = setViewport
// Candidate method: _rn = mainLogic

// 780 obf: bootstrap.tk.C
let field_4945 = null;
// 780 obf: bootstrap.tk.au
let field_4946 = undefined;
// 780 obf: bootstrap.tk.ar
let field_4947 = undefined;
// 780 obf: bootstrap.tk.aq
let field_4948 = undefined;
// 780 obf: bootstrap.tk.ap
let field_4949 = undefined;
// 780 obf: bootstrap.tk.al
let field_4950 = undefined;
// 780 obf: bootstrap.tk.aA
let field_4951 = undefined;
// 780 obf: bootstrap.tk.ag
let field_4952 = undefined;
// 780 obf: bootstrap.tk.ae
let field_4953 = undefined;
// 780 obf: bootstrap.tk.ac
let field_4954 = undefined;
// 780 obf: bootstrap.tk.aa
let field_4955 = undefined;
// 780 obf: bootstrap.tk.V
let field_4956 = undefined;
// 780 obf: bootstrap.tk.T
let field_4957 = -1;
// 780 obf: bootstrap.tk.S
let field_4958 = -1;
// 780 obf: bootstrap.tk.aD
let field_4959: {
    // 780 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 780 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 780 obf: bootstrap.tk.aw
let field_4960: {
    // 780 obf: bootstrap.getContext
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
    // 780 obf: bootstrap.width
    width: number;
    // 780 obf: bootstrap.height
    height: number;

    // 780 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 780 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 780 obf: bootstrap.tk.an
let field_4961: WebGLRenderingContext | null = null;
// 780 obf: bootstrap.tk.O
let field_4962 = false;
// 780 obf: bootstrap.tk.R
let field_4963: {
    // 780 obf: bootstrap.data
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
    // 780 obf: bootstrap.supported
    supported: unknown;
};
// 780 obf: bootstrap.tk.aH
let field_4964: OES_vertex_array_object | null | undefined = undefined;

// 780 obf: bootstrap.tk.v
const field_4965 = undefined;

// 780 obf: bootstrap.tk.ay
const method_4340 = (): number => {
    if (field_4993 !== -1) {
        return field_4993;
    }
    return field_4960!.width;
};

// 780 obf: bootstrap.tk.ax
const method_4341 = (): number => {
    if (field_4994 !== -1) {
        return field_4994;
    }
    return field_4960!.height;
};

// 780 obf: bootstrap.tk.aF
// 780 obf: bootstrap.tk
export class RT7Core {
    private constructor() {}

    // 780 obf: bootstrap.tk._lqp
    static method_1266(): boolean {
        return field_4963.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 780 obf: bootstrap.tk._lqq
    static method_934(): OES_vertex_array_object | null | undefined {
        return field_4964;
    }

    // 780 obf: bootstrap.tk._lqs
    static method_1267(): boolean {
        return field_4963.data.extensions.OES_element_index_uint !== undefined;
    }

    // 780 obf: bootstrap.tk._lqt
    static method_608(): boolean {
        return (
            field_4963.data.extensions.OES_texture_float !== undefined && field_4963.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 780 obf: bootstrap.tk._lqv
    static method_1268(): boolean {
        return RT7Core.#method_4337() && field_4963.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 780 obf: bootstrap.tk.e
    // 780 obf: bootstrap.tk._lqx
    static method_628(): boolean {
        return (
            field_4963.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_4963.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 780 obf: bootstrap.tk._lqy
    static method_134(): boolean {
        return RT7Core.#field_4967 !== null;
    }

    // 780 obf: bootstrap.tk._lra
    static method_612(): number {
        return RT7Core.#field_4968;
    }

    // 780 obf: bootstrap.tk._lrc
    static method_1269(): number {
        return RT7Core.#field_4969;
    }

    // 780 obf: bootstrap.tk._lre
    static method_613(): number {
        return RT7Core.#field_4970;
    }

    // 780 obf: bootstrap.tk._lrg
    static method_1270(arg0: number): void {
        RT7Core.#field_4970 = Math.max(RT7Core.#field_4968, Math.min(RT7Core.#field_4969, arg0));
        method_4336();
    }

    // 780 obf: bootstrap.tk._lrh
    static method_610(): boolean {
        return RT7Core.#field_4971;
    }

    // 780 obf: bootstrap.tk._lrj
    static method_1271(arg0: boolean): void {
        RT7Core.#field_4971 = arg0;
        method_4336();
    }

    // 780 obf: bootstrap.tk._lrl
    static method_611(): unknown {
        return RT7Core.#field_4967;
    }

    // 780 obf: bootstrap.tk._lrm
    static method_1272(): boolean {
        return field_4963.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 780 obf: bootstrap.tk._lro
    static method_1273(): void {
        if (RT7Core.#field_4972 !== undefined) {
            RT7Core.#field_4972.method_1273();
        } else {
            throw new Error('1085 ');
        }
    }

    // 780 obf: bootstrap.tk._lrr
    static method_1274(): void {
        if (RT7Core.#field_4972 !== undefined) {
            RT7Core.#field_4972.method_1274();
        } else {
            throw new Error('1086 ');
        }
    }

    // 780 obf: bootstrap.tk._lrs
    static method_1103(): number {
        return field_4963.data.params.maxTextureSize;
    }

    // 780 obf: bootstrap.tk._lrt
    static field_1259: number = -1;

    // 780 obf: bootstrap.tk._lrv
    static field_1260: number = -1;

    // 780 obf: bootstrap.tk.viewportWidth
    static viewportWidth: number = -1;

    // 780 obf: bootstrap.tk.viewportHeight
    static viewportHeight: number = -1;

    // 780 obf: bootstrap.tk._lrw
    static field_1261: number = -1;

    // 780 obf: bootstrap.tk._lry
    static field_1262: number = -1;

    // 780 obf: bootstrap.tk._lsa
    static field_1263: number = -1;

    // 780 obf: bootstrap.tk._lsb
    static field_1264: number = -1;

    // 780 obf: bootstrap.tk._lsc
    static field_1265: number = -1;

    // 780 obf: bootstrap.tk._lse
    static field_1266: number = -1;

    // 780 obf: bootstrap.tk._lsg
    static field_1068: number = 0;

    // 780 obf: bootstrap.tk.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.field_1068 = arg0 ? field_4961!.LINE_STRIP : field_4961!.TRIANGLES;
    }

    // 780 obf: bootstrap.tk._lsh
    static method_1275(): boolean {
        return RT7Core.field_1068 === field_4961!.LINE_STRIP;
    }

    // 780 obf: bootstrap.tk._lsj
    static field_1267: boolean = false;

    // 780 obf: bootstrap.tk._lsk
    static method_1276(arg0: boolean): void {
        RT7Core.field_1267 = arg0;
    }

    // 780 obf: bootstrap.tk._lsl
    static method_1064(): boolean {
        return RT7Core.field_1267;
    }

    // 780 obf: bootstrap.tk._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
        // 780 obf: bootstrap._cou
        field_1073: unknown;
        // 780 obf: bootstrap._cow
        field_1074: unknown;
        // 780 obf: bootstrap._cox
        field_1254: unknown;
        // 780 obf: bootstrap._coz
        field_1075: unknown;
        // 780 obf: bootstrap._cpa
        field_1255: unknown;
        // 780 obf: bootstrap._lsn
        field_1256: unknown;
        // 780 obf: bootstrap._cpd
        field_1252: unknown;
        // 780 obf: bootstrap._cpf
        field_1253: unknown;
        // 780 obf: bootstrap._cph
        field_1006: unknown;
        // 780 obf: bootstrap._cpj
        field_1041: unknown;
        // 780 obf: bootstrap._cpl
        field_1017: unknown;
        // 780 obf: bootstrap._cpm
        field_1018: number;
        // 780 obf: bootstrap._cpo
        field_1019: number;
        // 780 obf: bootstrap._cpu
        field_1257: unknown;
        // 780 obf: bootstrap._cot
        field_1258: boolean;
        // 780 obf: bootstrap.antialias
        antialias: boolean;
        // 780 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 780 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 780 mapped synthetic member
        supersampling: unknown;
        // 780 obf: bootstrap._cpp
        field_817: boolean;
        // 780 obf: bootstrap._cpq
        field_818: unknown;
        // 780 obf: bootstrap._cps
        field_819: unknown;
    }): void {
        field_4945 = arg0.js5ResourceProvider;
        field_4946 = arg0.field_1073;
        field_4947 = arg0.field_1074;
        field_4948 = arg0.field_1254;
        field_4949 = arg0.field_1075;
        field_4950 = arg0.field_1255;
        field_4951 = arg0.field_1256;
        field_4952 = arg0.field_1252;
        field_4953 = arg0.field_1253;
        field_4954 = arg0.field_1006;
        field_4955 = arg0.field_1041;
        field_4956 = arg0.field_1017;
        field_4957 = arg0.field_1018;
        field_4958 = arg0.field_1019;
        RT7Core.#field_4973 = arg0.field_1257 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1258) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_4963 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 780 obf: bootstrap.data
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
                    // 780 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_4963.supported) {
            throw new Error('1087 ');
        }
        field_4959 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_4960 as
            | {
                  // 780 obf: bootstrap.getContext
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
                  // 780 obf: bootstrap.width
                  width: number;
                  // 780 obf: bootstrap.height
                  height: number;

                  // 780 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 780 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_4961 = field_4960!.getContext('webgl', var1) || field_4960!.getContext('experimental-webgl', var1);
        field_4960!.width = field_4959!.offsetWidth;
        field_4960!.height = field_4959!.offsetHeight;
        RT7Core.gl = field_4961;
        const viewportLimits = field_4961!.getParameter(field_4961!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_4961!.getParameter(field_4961!.MAX_TEXTURE_SIZE),
            field_4961!.getParameter(field_4961!.MAX_RENDERBUFFER_SIZE),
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
        field_4960!.addEventListener('webglcontextlost', method_4328);
        field_4960!.addEventListener('webglcontextrestored', method_4329);
        RT7Core.method_572(0, 0, field_4960!.width, field_4960!.height);
        field_4964 = field_4961!.getExtension('OES_vertex_array_object');
        if (field_4964 === null) {
            field_4964 = undefined;
        }
        field_4961!.getExtension('OES_element_index_uint');
        field_4961!.getExtension('OES_texture_float');
        field_4961!.getExtension('OES_texture_float_linear');
        field_4961!.getExtension('WEBGL_color_buffer_float');
        field_4961!.getExtension('OES_standard_derivatives');
        field_4961!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_4961!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_4972 as
            | {
                  // 780 obf: bootstrap._lro
                  method_1273: () => void;

                  // 780 obf: bootstrap._lrr
                  method_1274: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_4961!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_4972 === null) {
            RT7Core.#field_4972 = undefined;
        }
        if (field_4963.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_4969 = field_4963.data.params.anisotropyMax;
            RT7Core.#field_4967 =
                field_4961!.getExtension('EXT_texture_filter_anisotropic') ||
                field_4961!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_4961!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_4969 > 1) {
                RT7Core.#field_4971 = true;
                RT7Core.#field_4968 = Math.min(RT7Core.#field_4968, RT7Core.#field_4969);
            } else {
                RT7Core.#field_4971 = false;
            }
        }
        field_4996 = new ScreenQuad(this);
        RenderResourceTracker.method_7();
        (
            ShaderManager.method_7 as ((arg0: {
                field_266: typeof RT7Core;
                field_817: boolean;
                field_818: unknown;
                field_819: unknown;
            }) => void) &
                typeof ShaderManager.method_7
        )({
            field_266: RT7Core,
            field_817: arg0.field_817,
            field_818: arg0.field_818,
            field_819: arg0.field_819
        });
        DrawCommandPool.method_7();
        EffectListPool.method_7();
        (
            MaterialManager.method_7 as ((arg0: { js5ResourceProvider: unknown; field_1006: unknown }) => void) &
                typeof MaterialManager.method_7
        )({
            js5ResourceProvider: field_4945,
            field_1006: field_4954
        });
        (
            TextureManager.method_7 as ((arg0: {
                field_266: typeof RT7Core;
                js5ResourceProvider: unknown;
                field_1073: unknown;
                field_1074: unknown;
                field_1075: unknown;
            }) => void) &
                typeof TextureManager.method_7
        )({
            field_266: RT7Core,
            js5ResourceProvider: field_4945,
            field_1073: field_4946,
            field_1074: field_4947,
            field_1075: field_4949
        });
        (
            ParticleManager.method_7 as ((arg0: {
                js5ResourceProvider: unknown;
                field_1017: unknown;
                field_1018: number;
                field_1019: number;
            }) => void) &
                typeof ParticleManager.method_7
        )({
            js5ResourceProvider: field_4945,
            field_1017: field_4956,
            field_1018: field_4957,
            field_1019: field_4958
        });
        (
            BillboardManager.method_7 as ((arg0: { js5ResourceProvider: unknown; field_1041: unknown }) => void) &
                typeof BillboardManager.method_7
        )({
            js5ResourceProvider: field_4945,
            field_1041: field_4955
        });
        EffectManager.method_7({
            field_266: RT7Core,
            js5ResourceProvider: field_4945
        });
        (GUIManager.method_7 as ((arg0: unknown) => void) & typeof GUIManager.method_7)({
            field_266: RT7Core,
            field_926: TextureManager
        });
        RT7Core.field_927 = GUIManager;
        (
            AnimationManager.method_7 as ((arg0: { js5ResourceProvider: unknown; field_1252: unknown; field_1253: unknown }) => void) &
                typeof AnimationManager.method_7
        )({
            js5ResourceProvider: field_4945,
            field_1252: field_4952,
            field_1253: field_4953
        });
        (ReflectionManager.method_7 as ((arg0: { field_266: typeof RT7Core }) => void) & typeof ReflectionManager.method_7)({
            field_266: RT7Core
        });
        RT7Core.field_1068 = field_4961!.TRIANGLES;
        field_4961!.enable(field_4961!.CULL_FACE);
        field_4961!.cullFace(field_4961!.BACK);
        field_4961!.depthMask(false);
        field_4961!.disable(field_4961!.DEPTH_TEST);
        RT7Core.#field_4978 = false;
        RT7Core.#field_4979 = false;
        this.method_1271(false);
        method_4335();
    }

    // 780 obf: bootstrap.tk._jkr
    static method_258(): void {
        DrawCommandPool.method_258();
        EffectListPool.method_258();
        ShaderManager.method_258();
    }

    // 780 obf: bootstrap.tk._rn
    static method_567(): void {
        RenderResourceTracker.method_452();
        if (field_4960!.width !== field_4959!.offsetWidth) {
            field_4960!.width = field_4959!.offsetWidth;
        }
        if (field_4960!.height !== field_4959!.offsetHeight) {
            field_4960!.height = field_4959!.offsetHeight;
        }
        ShaderManager.method_567();
        MaterialManager.method_567();
        TextureManager.method_567();
        ParticleManager.method_567();
        BillboardManager.method_567();
    }

    // 780 obf: bootstrap.tk._ij
    static mainDraw(): void {
        DrawCommandPool.method_588();
        EffectListPool.method_259();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 780 obf: bootstrap.tk._lsq
    static method_1277(): void {
        field_4980 = 0;
        field_4981 = 0;
        field_4982 = 0;
        field_4983 = 0;
        field_4984 = 0;
        field_4985 = 0;
        field_4986 = 0;
        field_4987 = 0;
        field_4988 = 0;
        field_4989 = 0;
        field_4990 = 0;
        field_4991 = 0;
        field_4992 = 0;
    }

    // 780 obf: bootstrap.tk._lss
    static method_1278(): void {
        if (field_4962) {
            if (RT7Core.#field_4973 !== undefined) {
                RT7Core.#field_4973();
            } else {
                throw new Error('1088 ');
            }
        }
    }

    // 780 obf: bootstrap.tk._lst
    static readonly getCanvasWidth: () => number = method_4340;

    // 780 obf: bootstrap.tk._lsv
    static readonly getCanvasHeight: () => number = method_4341;

    // 780 obf: bootstrap.tk._lsx
    static method_769(): void {
        RT7Core.method_1279();
        RT7Core.method_748();
    }

    // 780 obf: bootstrap.tk._lsz
    static method_770(): void {
        RT7Core.method_749();
        RT7Core.method_1280();
    }

    // 780 obf: bootstrap.tk._ltb
    static method_1039(): boolean {
        return RT7Core.#field_4974;
    }

    // 780 obf: bootstrap.tk._ltc
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_4974 !== arg0) {
            if (arg0) {
                field_4961!.enable(field_4961!.BLEND);
                field_4961!.blendEquationSeparate(field_4961!.FUNC_ADD, field_4961!.FUNC_ADD);
                field_4961!.blendFuncSeparate(
                    field_4961!.SRC_ALPHA,
                    field_4961!.ONE_MINUS_SRC_ALPHA,
                    field_4961!.ONE,
                    field_4961!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_4961!.disable(field_4961!.BLEND);
            }
            RT7Core.#field_4974 = arg0;
        }
    }

    // 780 obf: bootstrap.tk._ltd
    static method_572(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.field_1259 = arg0;
        RT7Core.field_1260 = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_4341() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 780 obf: bootstrap.tk._lte
    static method_1279(): void {
        RT7Core.#field_4975.push([RT7Core.field_1259, RT7Core.field_1260, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 780 obf: bootstrap.tk._ltf
    static method_1280(): void {
        const var1 = RT7Core.#field_4975.pop();
        RT7Core.method_572(var1![0], var1![1], var1![2], var1![3]);
    }

    // 780 obf: bootstrap.tk._ltg
    static method_1281(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 780 obf: bootstrap.tk._lth
    static method_985(): { width: number; height: number } {
        field_4997.width = RT7Core.viewportWidth;
        field_4997.height = RT7Core.viewportHeight;
        return field_4997;
    }

    // 780 obf: bootstrap.tk._lti
    static method_750(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4343(arg0, arg1, arg2, arg3, true);
    }

    // 780 obf: bootstrap.tk._ltj
    static method_1282(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4343(arg0, arg1, arg2, arg3, false);
    }

    // 780 obf: bootstrap.tk._ltk
    static method_1230(arg0: number[]): void {
        arg0[0] = RT7Core.field_1261;
        arg0[1] = RT7Core.field_1262;
        arg0[2] = RT7Core.field_1263;
        arg0[3] = RT7Core.field_1264;
    }

    // 780 obf: bootstrap.tk.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.field_1265 / RT7Core.field_1266;
    }

    // 780 obf: bootstrap.tk._ltl
    static method_748(): void {
        RT7Core.#field_4977.push([RT7Core.field_1261, RT7Core.field_1262, RT7Core.field_1265, RT7Core.field_1266]);
    }

    // 780 obf: bootstrap.tk._ltn
    static method_749(): void {
        const var1 = RT7Core.#field_4977.pop();
        method_4343(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 780 obf: bootstrap.tk._hiw
    static method_1229(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.field_1261 === -1) {
            return true;
        }
        if (arg0 > RT7Core.field_1263 || arg2 < RT7Core.field_1261 || arg1 > RT7Core.field_1264 || arg3 < RT7Core.field_1262) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.tk.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_4976) {
            field_4961!.enable(field_4961!.SCISSOR_TEST);
            RT7Core.#field_4976 = true;
        }
        field_4961!.scissor(RT7Core.field_1261, method_4341() - RT7Core.field_1264, RT7Core.field_1265, RT7Core.field_1266);
    }

    // 780 obf: bootstrap.tk._ltp
    static method_652(): void {
        if (RT7Core.#field_4976) {
            field_4961!.disable(field_4961!.SCISSOR_TEST);
            RT7Core.#field_4976 = false;
        }
    }

    // 780 obf: bootstrap.tk._ltq
    static method_570(): void {
        method_4330();
        method_4332();
    }

    // 780 obf: bootstrap.tk._ltr
    static method_569(): void {
        method_4331();
        method_4333();
    }

    // 780 obf: bootstrap.tk._ltt
    static method_1283(): void {
        if (!RT7Core.#field_4979) {
            RT7Core.#field_4979 = true;
            field_4961!.enable(field_4961!.DEPTH_TEST);
        }
    }

    // 780 obf: bootstrap.tk._ltv
    static method_1284(): void {
        if (RT7Core.#field_4979) {
            RT7Core.#field_4979 = false;
            field_4961!.disable(field_4961!.DEPTH_TEST);
        }
    }

    // 780 obf: bootstrap.tk._ltx
    static method_702(): void {
        if (!RT7Core.#field_4978) {
            RT7Core.#field_4978 = true;
            field_4961!.depthMask(true);
        }
    }

    // 780 obf: bootstrap.tk._lty
    static method_701(): void {
        if (RT7Core.#field_4978) {
            RT7Core.#field_4978 = false;
            field_4961!.depthMask(false);
        }
    }

    // 780 obf: bootstrap.tk._lua
    static method_1040(): boolean {
        return RT7Core.#field_4978;
    }

    // 780 obf: bootstrap.tk._luc
    static method_1041(arg0: boolean): void {
        if (RT7Core.#field_4978 !== arg0) {
            RT7Core.#field_4978 = arg0;
            field_4961!.depthMask(arg0);
        }
    }

    // 780 obf: bootstrap.tk._luh
    // 780 obf: bootstrap.tk.H
    static method_568(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_4338()) {
            throw new Error('1089 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_266: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1251: var1,
            field_1211: arg2,
            field_1212: arg3
        });
    }

    // 780 obf: bootstrap.tk._luj
    // 780 obf: bootstrap.tk.G
    static method_1285(
        arg0: {
            // 780 obf: bootstrap._egh
            method_575: () => Texture2D;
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
        method_4334(arg0.method_575(), arg1, arg2, arg3, arg4, arg5);
    }

    // 780 obf: bootstrap.tk.gl
    static gl: WebGLRenderingContext | null;

    // 780 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 780 obf: bootstrap.tk._lsp
    static field_927: typeof GUIManager;

    // 780 obf: bootstrap.tk._lum
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 780 obf: bootstrap.tk.bindTexture
    static bindTexture: (
        arg0: {
            // 780 obf: bootstrap._gmr
            field_799: number;
            // 780 obf: bootstrap._gmy
            field_803?: boolean;
            // 780 obf: bootstrap._gna
            field_804?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 780 obf: bootstrap.tk._lun
    static method_571: () => void;

    // 780 obf: bootstrap.tk._luk
    static method_747: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;

    // 780 obf: bootstrap.tk._luu
    static method_1286: () => void;

    // 780 obf: bootstrap.tk._luo
    static method_1065: () => void;

    // 780 obf: bootstrap.tk._luq
    static method_1287: () => number;

    // 780 obf: bootstrap.tk._lus
    static method_136: () => void;

    // 780 obf: bootstrap.tk._lut
    static method_1288: () => number;

    // 780 obf: bootstrap.tk._luw
    static method_1289: () => number;

    // 780 obf: bootstrap.tk._luy
    static method_986: () => void;

    // 780 obf: bootstrap.tk._lva
    static method_1290: () => number;

    // 780 obf: bootstrap.tk._lvc
    static method_1231: () => void;

    // 780 obf: bootstrap.tk._lve
    static method_1291: () => number;

    // 780 obf: bootstrap.tk._lvf
    static method_987: (arg0: number) => void;

    // 780 obf: bootstrap.tk._lvh
    static method_1292: () => number;

    // 780 obf: bootstrap.tk._lvj
    static method_1293: (arg0: number) => void;

    // 780 obf: bootstrap.tk._lvk
    static method_858: () => number;

    // 780 obf: bootstrap.tk._lvm
    static method_1294: () => void;

    // 780 obf: bootstrap.tk._lvn
    static method_1295: () => number;

    // 780 obf: bootstrap.tk._lvp
    static method_1296: (arg0: number) => void;

    // 780 obf: bootstrap.tk._lvr
    static method_1297: () => number;

    // 780 obf: bootstrap.tk._lvs
    static method_1298: () => void;

    // 780 obf: bootstrap.tk._lvu
    static method_1299: () => number;

    // 780 obf: bootstrap.tk._lvw
    static method_1300: () => void;

    // 780 obf: bootstrap.tk._jgo
    static method_886: () => number;

    // 780 obf: bootstrap.tk._llm
    static method_850: () => number;

    // 780 obf: bootstrap.tk._lvy
    static method_558: () => void;

    // 780 obf: bootstrap.tk._lwa
    static method_557: () => void;

    // 780 obf: bootstrap.tk._lwc
    static method_1301: () => number;

    // 780 obf: bootstrap.tk._lwe
    static method_1302: () => number;

    // 780 obf: bootstrap.tk._lwg
    static method_1303: (arg0: unknown) => void;

    // 780 obf: bootstrap.tk._lwh
    static method_1304: () => void;

    // 780 obf: bootstrap.tk._lwi
    static method_1305: () => unknown[];

    // 780 obf: bootstrap.tk.g
    static readonly #method_4337 = RT7Core.method_608;

    // 780 obf: bootstrap.tk.f
    static readonly #method_4338 = RT7Core.method_1268;

    // 780 obf: bootstrap.tk.am
    static #field_4967: unknown = null;

    // 780 obf: bootstrap.tk.az
    static #field_4968 = 1;

    // 780 obf: bootstrap.tk.b
    static #field_4969 = RT7Core.#field_4968;

    // 780 obf: bootstrap.tk.o
    static #field_4970 = RT7Core.#field_4968;

    // 780 obf: bootstrap.tk.n
    static #field_4971 = false;

    // 780 obf: bootstrap.tk.aB
    static #field_4972:
        | {
              // 780 obf: bootstrap._lro
              method_1273: () => void;

              // 780 obf: bootstrap._lrr
              method_1274: () => void;
          }
        | undefined = undefined;

    // 780 obf: bootstrap.tk.N
    static #field_4973: (() => unknown) | undefined = undefined;

    // 780 obf: bootstrap.tk.B
    static #field_4974 = false;

    // 780 obf: bootstrap.tk.U
    static readonly #field_4975 = new Array<number[]>();

    // 780 obf: bootstrap.tk.aC
    static #field_4976 = false;

    // 780 obf: bootstrap.tk.q
    static readonly #field_4977 = new Array<number[]>();

    // 780 obf: bootstrap.tk.x
    static #field_4978 = false;

    // 780 obf: bootstrap.tk.m
    static #field_4979 = false;
}
// 780 obf: bootstrap.tk.s
let field_4980 = 0;
// 780 obf: bootstrap.tk.a
let field_4981 = 0;
// 780 obf: bootstrap.tk.y
let field_4982 = 0;
// 780 obf: bootstrap.tk.Z
let field_4983 = 0;
// 780 obf: bootstrap.tk.p
let field_4984 = 0;
// 780 obf: bootstrap.tk.k
let field_4985 = 0;
// 780 obf: bootstrap.tk.L
let field_4986 = 0;
// 780 obf: bootstrap.tk.J
let field_4987 = 0;
// 780 obf: bootstrap.tk.A
let field_4988 = 0;
// 780 obf: bootstrap.tk.aj
let field_4989 = 0;
// 780 obf: bootstrap.tk.u
let field_4990 = 0;
// 780 obf: bootstrap.tk.j
let field_4991 = 0;
// 780 obf: bootstrap.tk.P
let field_4992 = 0;
// 780 obf: bootstrap.tk.r
let field_4993 = -1;
// 780 obf: bootstrap.tk.aE
let field_4994 = -1;
// 780 obf: bootstrap.tk.i
const field_4995 = mat4.create();
// 780 obf: bootstrap.tk.ao
let field_4996: ScreenQuad | undefined = undefined;

// 780 obf: bootstrap.tk.d
method_4328 = (arg0): void => {
    arg0.preventDefault();
    field_4962 = true;
};

// 780 obf: bootstrap.tk.K
method_4329 = (arg0?: unknown): void => {};

// 780 obf: bootstrap.tk.at
const method_4342 = RT7Core.method_572;

// 780 obf: bootstrap.tk.av
const field_4997 = {
    // 780 obf: bootstrap.tk.width
    width: 0,
    // 780 obf: bootstrap.tk.height
    height: 0
};

// 780 obf: bootstrap.tk.F
const method_4343 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.field_1261 || arg1 !== RT7Core.field_1262 || arg2 !== RT7Core.field_1265 || arg3 !== RT7Core.field_1266) {
        if (arg4 || RT7Core.field_1261 === -1) {
            RT7Core.field_1261 = arg0;
            RT7Core.field_1262 = arg1;
            RT7Core.field_1263 = arg0 + arg2;
            RT7Core.field_1264 = arg1 + arg3;
        } else {
            RT7Core.field_1261 = Math.max(RT7Core.field_1261, arg0);
            RT7Core.field_1262 = Math.max(RT7Core.field_1262, arg1);
            RT7Core.field_1263 = Math.min(RT7Core.field_1263, arg0 + arg2);
            RT7Core.field_1264 = Math.min(RT7Core.field_1264, arg1 + arg3);
        }
        RT7Core.field_1265 = RT7Core.field_1263 - RT7Core.field_1261;
        RT7Core.field_1266 = RT7Core.field_1264 - RT7Core.field_1262;
    }
};

// 780 obf: bootstrap.tk.aG
const method_4344 = RT7Core.enableScissorTest;

// 780 obf: bootstrap.tk.ak
const method_4345 = RT7Core.method_652;

// 780 obf: bootstrap.tk.ah
const method_4346 = RT7Core.method_570;

// 780 obf: bootstrap.tk.af
const method_4347 = RT7Core.method_569;

// 780 obf: bootstrap.tk.ad
method_4330 = RT7Core.method_1283;

// 780 obf: bootstrap.tk.ab
method_4331 = RT7Core.method_1284;

// 780 obf: bootstrap.tk.Y
method_4332 = RT7Core.method_702;

// 780 obf: bootstrap.tk.W
method_4333 = RT7Core.method_701;

// 780 obf: bootstrap.tk.Q
const method_4348 = RT7Core.method_1040;

// 780 obf: bootstrap.tk.M
const method_4349 = RT7Core.method_1041;

// 780 obf: bootstrap.tk.E
method_4334 = (arg0, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.method_569();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_4340();
    const var4 = method_4341();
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
            field_4996!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_4996!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_4996!.set(0, 0, var1, var2);
    }
    field_4996!.bind();
    const var9 = ShaderManager.method_555(ShaderType.field_774.id, undefined);
    ShaderManager.method_564(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_4995);
    const var10 = RT7Core.bindTexture(TextureUnits.field_808, arg0.method_573(), field_4961!.TEXTURE_2D);
    field_4961!.uniform1i(var9.method_149(ShaderElement.field_110.id)!, var10);
    method_4342(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_149(ShaderElement.field_63.id)!, false, field_4995);
    RT7Core.gl!.vertexAttribPointer(var9.method_151(ShaderElement.field_182.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.method_151(ShaderElement.field_189.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.method_570();
    RT7Core.method_571();
};
// 780 obf: bootstrap.tk._luk
RT7Core.method_747 = method_4334;

// 780 obf: bootstrap.tk.D
const method_4352 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_4993 = arg0.getWidth();
        field_4994 = arg0.getHeight();
        field_4961!.bindFramebuffer(field_4961!.FRAMEBUFFER, arg0.method_916()!);
    } else {
        field_4993 = field_4994 = -1;
        field_4961!.bindFramebuffer(field_4961!.FRAMEBUFFER, null);
    }
};
// 780 obf: bootstrap.tk._lum
RT7Core.bindOnscreenFramebuffer = method_4352;
// 780 obf: bootstrap.tk.X
let field_4998: number | undefined = undefined;
// 780 obf: bootstrap.tk.h
const field_4999 = new Array<boolean | undefined>(TextureUnits.field_796);
// 780 obf: bootstrap.tk.t
const field_5000 = new Array<WebGLTexture | null>(TextureUnits.field_796);
// 780 obf: bootstrap.tk.c
const field_5001 = new Array<number>(TextureUnits.field_796);

// 780 obf: bootstrap.tk.z
method_4335 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.method_617();
    for (let var2 = 0; var2 < TextureUnits.field_796; var2++) {
        field_4961!.activeTexture(field_4961!.TEXTURE0 + var2);
        field_4961!.bindTexture(field_4961!.TEXTURE_2D, var1.method_573());
    }
};

// 780 obf: bootstrap.tk.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 780 obf: bootstrap._gmr
        field_799: number;
        // 780 obf: bootstrap._gmy
        field_803?: boolean;
        // 780 obf: bootstrap._gna
        field_804?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.field_799;
    if (field_5000[var1] === arg1 && field_5001[var1] === arg2) {
        if (arg1 === undefined) {
            field_4999[var1] = undefined;
        } else if (arg0.field_803 !== true) {
            field_4999[var1] = false;
        }

        if (field_4998 !== var1 && arg0.field_804) {
            field_4961!.activeTexture(field_4961!.TEXTURE0 + var1);
            field_4998 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.field_796; var2++) {
        if (field_5000[var2] === arg1 && field_5001[var2] === arg2) {
            if (arg1 === undefined) {
                field_4999[var2] = undefined;
            } else if (arg0.field_803 !== true) {
                field_4999[var2] = false;
            }

            if (field_4998 !== var2 && arg0.field_804) {
                field_4961!.activeTexture(field_4961!.TEXTURE0 + var2);
                field_4998 = var2;
            }
            return var2;
        }
    }
    if (field_4999[var1] === undefined) {
        field_4961!.activeTexture(field_4961!.TEXTURE0 + var1);
        field_4998 = var1;
        field_4961!.bindTexture(arg2, arg1);
        field_5000[var1] = arg1;
        field_5001[var1] = arg2;
        if (arg1 === undefined) {
            field_4999[var1] = undefined;
        } else if (arg0.field_803 !== true) {
            field_4999[var1] = false;
        }

        RT7Core.method_1286();
        return var1;
    }
    for (let var3: number = TextureUnits.field_797; var3 < TextureUnits.field_796; var3++) {
        if (field_4999[var3] === undefined) {
            field_4961!.activeTexture(field_4961!.TEXTURE0 + var3);
            field_4998 = var3;
            field_4961!.bindTexture(arg2, arg1);
            field_5000[var3] = arg1;
            field_5001[var3] = arg2;
            if (arg1 === undefined) {
                field_4999[var1] = undefined;
            } else if (arg0.field_803 !== true) {
                field_4999[var3] = false;
            }

            RT7Core.method_1286();
            return var3;
        }
    }
    throw new Error('1090 ');
};

// 780 obf: bootstrap.tk._lun
RT7Core.method_571 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.field_796; var1++) {
        field_4999[var1] = undefined;
    }
};

// 780 obf: bootstrap.tk.I
method_4336 = (): void => {
    TextureManager.method_763();
};

// 780 obf: bootstrap.tk._luo
RT7Core.method_1065 = (): void => {
    field_4980++;
};

// 780 obf: bootstrap.tk._luq
RT7Core.method_1287 = (): number => {
    return field_4980;
};

// 780 obf: bootstrap.tk._lus
RT7Core.method_136 = (): void => {
    field_4981++;
};

// 780 obf: bootstrap.tk._lut
RT7Core.method_1288 = (): number => {
    return field_4981;
};

// 780 obf: bootstrap.tk._luu
RT7Core.method_1286 = (): void => {
    field_4982++;
};

// 780 obf: bootstrap.tk._luw
RT7Core.method_1289 = (): number => {
    return field_4982;
};

// 780 obf: bootstrap.tk._luy
RT7Core.method_986 = (): void => {
    field_4983++;
};

// 780 obf: bootstrap.tk._lva
RT7Core.method_1290 = (): number => {
    return field_4983;
};

// 780 obf: bootstrap.tk._lvc
RT7Core.method_1231 = (): void => {
    field_4984++;
};

// 780 obf: bootstrap.tk._lve
RT7Core.method_1291 = (): number => {
    return field_4984;
};

// 780 obf: bootstrap.tk._lvf
RT7Core.method_987 = (arg0: number): void => {
    field_4985 += arg0;
};

// 780 obf: bootstrap.tk._lvh
RT7Core.method_1292 = (): number => {
    return field_4985;
};

// 780 obf: bootstrap.tk._lvj
RT7Core.method_1293 = (arg0: number): void => {
    field_4986 += arg0;
};

// 780 obf: bootstrap.tk._lvk
RT7Core.method_858 = (): number => {
    return field_4986;
};

// 780 obf: bootstrap.tk._lvm
RT7Core.method_1294 = (): void => {
    field_4987++;
};

// 780 obf: bootstrap.tk._lvn
RT7Core.method_1295 = (): number => {
    return field_4987;
};

// 780 obf: bootstrap.tk._lvp
RT7Core.method_1296 = (arg0: number): void => {
    field_4988 += arg0;
};

// 780 obf: bootstrap.tk._lvr
RT7Core.method_1297 = (): number => {
    return field_4988;
};

// 780 obf: bootstrap.tk._lvs
RT7Core.method_1298 = (): void => {
    field_4989++;
};

// 780 obf: bootstrap.tk._lvu
RT7Core.method_1299 = (): number => {
    return field_4989;
};

// 780 obf: bootstrap.tk._lvw
RT7Core.method_1300 = (): void => {
    field_4990++;
};

// 780 obf: bootstrap.tk._jgo
RT7Core.method_886 = (): number => {
    return field_4990;
};

// 780 obf: bootstrap.tk._llm
RT7Core.method_850 = (): number => {
    return ParticleManager.method_850();
};

// 780 obf: bootstrap.tk._lvy
RT7Core.method_558 = (): void => {
    field_4991++;
};

// 780 obf: bootstrap.tk._lwa
RT7Core.method_557 = (): void => {
    field_4992++;
};

// 780 obf: bootstrap.tk._lwc
RT7Core.method_1301 = (): number => {
    return field_4991;
};

// 780 obf: bootstrap.tk._lwe
RT7Core.method_1302 = (): number => {
    return field_4992;
};
// 780 obf: bootstrap.tk.ai
const field_5002 = new Array<unknown>(0);

// 780 obf: bootstrap.tk._lwg
RT7Core.method_1303 = (arg0: unknown): void => {
    field_5002.push(arg0);
};

// 780 obf: bootstrap.tk._lwh
RT7Core.method_1304 = (): void => {
    field_5002.length = 0;
};

// 780 obf: bootstrap.tk._lwi
RT7Core.method_1305 = () => {
    return field_5002;
};

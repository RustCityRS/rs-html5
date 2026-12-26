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

// 855 obf: bootstrap.mn.e
let method_4423: (arg0: {
    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.mn.ae
let method_4424: (arg0?: unknown) => void;
// 855 obf: bootstrap.mn.F
let method_4425: () => void;
// 855 obf: bootstrap.mn.B
let method_4426: () => void;
// 855 obf: bootstrap.mn.A
let method_4427: () => void;
// 855 obf: bootstrap.mn.z
let method_4428: () => void;
// 855 obf: bootstrap.mn.r
let method_4429: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 855 obf: bootstrap.mn.K
let method_4430: () => void;
// 855 obf: bootstrap.mn.Z
let method_4431: () => void;

// Candidate method: _mie = setViewport
// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.mn.W
let field_4921 = null;
// 855 obf: bootstrap.mn.af
let field_4922 = undefined;
// 855 obf: bootstrap.mn.ac
let field_4923 = undefined;
// 855 obf: bootstrap.mn.aa
let field_4924 = undefined;
// 855 obf: bootstrap.mn.X
let field_4925 = undefined;
// 855 obf: bootstrap.mn.T
let field_4926 = undefined;
// 855 obf: bootstrap.mn.al
let field_4927 = undefined;
// 855 obf: bootstrap.mn.aj
let field_4928 = undefined;
// 855 obf: bootstrap.mn.ai
let field_4929 = undefined;
// 855 obf: bootstrap.mn.S
let field_4930 = undefined;
// 855 obf: bootstrap.mn.R
let field_4931 = undefined;
// 855 obf: bootstrap.mn.Q
let field_4932 = undefined;
// 855 obf: bootstrap.mn.N
let field_4933 = -1;
// 855 obf: bootstrap.mn.M
let field_4934 = -1;
// 855 obf: bootstrap.mn.aF
let field_4935: {
    // 855 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 855 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 855 obf: bootstrap.mn.aw
let field_4936: {
    // 855 obf: bootstrap.getContext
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
    // 855 obf: bootstrap.width
    width: number;
    // 855 obf: bootstrap.height
    height: number;

    // 855 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 855 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 855 obf: bootstrap.mn.ar
let field_4937: WebGLRenderingContext | null = null;
// 855 obf: bootstrap.mn.ag
let field_4938 = false;
// 855 obf: bootstrap.mn.ak
let field_4939: {
    // 855 obf: bootstrap.data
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
    // 855 obf: bootstrap.supported
    supported: unknown;
};
// 855 obf: bootstrap.mn.aJ
let field_4940: OES_vertex_array_object | null | undefined = undefined;

// 855 obf: bootstrap.mn.E
const field_4941 = undefined;

// 855 obf: bootstrap.mn.ab
const method_4435 = (): number => {
    if (field_4969 !== -1) {
        return field_4969;
    }
    return field_4936!.width;
};

// 855 obf: bootstrap.mn.Y
const method_4436 = (): number => {
    if (field_4970 !== -1) {
        return field_4970;
    }
    return field_4936!.height;
};

// 855 obf: bootstrap.mn.aH
// 855 obf: bootstrap.mn
export class RT7Core {
    private constructor() {}

    // 855 obf: bootstrap.mn._mfs
    static method_1069(): boolean {
        return field_4939.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 855 obf: bootstrap.mn._mfu
    static method_788(): OES_vertex_array_object | null | undefined {
        return field_4940;
    }

    // 855 obf: bootstrap.mn._mfw
    static method_1070(): boolean {
        return field_4939.data.extensions.OES_element_index_uint !== undefined;
    }

    // 855 obf: bootstrap.mn._mfy
    static method_94(): boolean {
        return (
            field_4939.data.extensions.OES_texture_float !== undefined && field_4939.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 855 obf: bootstrap.mn._mga
    static method_1071(): boolean {
        return RT7Core.#method_4432() && field_4939.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 855 obf: bootstrap.mn.ax
    // 855 obf: bootstrap.mn._mgb
    static method_513(): boolean {
        return (
            field_4939.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_4939.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 855 obf: bootstrap.mn._mgd
    static method_97(): boolean {
        return RT7Core.#field_4943 !== null;
    }

    // 855 obf: bootstrap.mn._mgf
    static method_99(): number {
        return RT7Core.#field_4944;
    }

    // 855 obf: bootstrap.mn._mgh
    static method_1072(): number {
        return RT7Core.#field_4945;
    }

    // 855 obf: bootstrap.mn._mgi
    static method_100(): number {
        return RT7Core.#field_4946;
    }

    // 855 obf: bootstrap.mn._mgj
    static method_1073(arg0: number): void {
        RT7Core.#field_4946 = Math.max(RT7Core.#field_4944, Math.min(RT7Core.#field_4945, arg0));
        method_4431();
    }

    // 855 obf: bootstrap.mn._mgl
    static method_96(): boolean {
        return RT7Core.#field_4947;
    }

    // 855 obf: bootstrap.mn._mgm
    static method_1074(arg0: boolean): void {
        RT7Core.#field_4947 = arg0;
        method_4431();
    }

    // 855 obf: bootstrap.mn._mgn
    static method_98(): unknown {
        return RT7Core.#field_4943;
    }

    // 855 obf: bootstrap.mn._mgo
    static method_1075(): boolean {
        return field_4939.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 855 obf: bootstrap.mn._mgp
    static method_1076(): void {
        if (RT7Core.#field_4948 !== undefined) {
            RT7Core.#field_4948.method_1076();
        } else {
            throw new Error('1263 ');
        }
    }

    // 855 obf: bootstrap.mn._mgr
    static method_1077(): void {
        if (RT7Core.#field_4948 !== undefined) {
            RT7Core.#field_4948.method_1077();
        } else {
            throw new Error('1264 ');
        }
    }

    // 855 obf: bootstrap.mn._mgt
    static method_1078(): number {
        return field_4939.data.params.maxTextureSize;
    }

    // 855 obf: bootstrap.mn._mgu
    static field_1098: number = -1;

    // 855 obf: bootstrap.mn._mgv
    static field_1099: number = -1;

    // 855 obf: bootstrap.mn.viewportWidth
    static viewportWidth: number = -1;

    // 855 obf: bootstrap.mn.viewportHeight
    static viewportHeight: number = -1;

    // 855 obf: bootstrap.mn._mgw
    static field_1100: number = -1;

    // 855 obf: bootstrap.mn._mgy
    static field_1101: number = -1;

    // 855 obf: bootstrap.mn._mgz
    static field_1102: number = -1;

    // 855 obf: bootstrap.mn._mhb
    static field_1103: number = -1;

    // 855 obf: bootstrap.mn._mhc
    static field_1104: number = -1;

    // 855 obf: bootstrap.mn._mhe
    static field_1105: number = -1;

    // 855 obf: bootstrap.mn._mhf
    static field_887: number = 0;

    // 855 obf: bootstrap.mn.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.field_887 = arg0 ? field_4937!.LINE_STRIP : field_4937!.TRIANGLES;
    }

    // 855 obf: bootstrap.mn._mhg
    static method_1079(): boolean {
        return RT7Core.field_887 === field_4937!.LINE_STRIP;
    }

    // 855 obf: bootstrap.mn._mhh
    static field_1106: boolean = false;

    // 855 obf: bootstrap.mn._mhi
    static method_1080(arg0: boolean): void {
        RT7Core.field_1106 = arg0;
    }

    // 855 obf: bootstrap.mn._mhk
    static method_983(): boolean {
        return RT7Core.field_1106;
    }

    // 855 obf: bootstrap.mn._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 855 obf: bootstrap._cpv
        field_872: unknown;
        // 855 obf: bootstrap._cpx
        field_873: unknown;
        // 855 obf: bootstrap._cpy
        field_1093: unknown;
        // 855 obf: bootstrap._cpz
        field_874: unknown;
        // 855 obf: bootstrap._cqb
        field_1094: unknown;
        // 855 obf: bootstrap._mhm
        field_1095: unknown;
        // 855 obf: bootstrap._mhn
        field_1091: unknown;
        // 855 obf: bootstrap._mho
        field_1092: unknown;
        // 855 obf: bootstrap._cqd
        field_388: unknown;
        // 855 obf: bootstrap._cqf
        field_859: unknown;
        // 855 obf: bootstrap._cqg
        field_991: unknown;
        // 855 obf: bootstrap._cqi
        field_992: number;
        // 855 obf: bootstrap._cqk
        field_993: number;
        // 855 obf: bootstrap._cqp
        field_1096: unknown;
        // 855 obf: bootstrap._cpt
        field_1097: boolean;
        // 855 obf: bootstrap.antialias
        antialias: boolean;
        // 855 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 855 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 855 mapped synthetic member
        supersampling: unknown;
        // 855 obf: bootstrap._cql
        field_750: boolean;
        // 855 obf: bootstrap._cqn
        field_751: unknown;
        // 855 obf: bootstrap._cqo
        field_752: unknown;
    }): void {
        field_4921 = arg0.js5ResourceProvider;
        field_4922 = arg0.field_872;
        field_4923 = arg0.field_873;
        field_4924 = arg0.field_1093;
        field_4925 = arg0.field_874;
        field_4926 = arg0.field_1094;
        field_4927 = arg0.field_1095;
        field_4928 = arg0.field_1091;
        field_4929 = arg0.field_1092;
        field_4930 = arg0.field_388;
        field_4931 = arg0.field_859;
        field_4932 = arg0.field_991;
        field_4933 = arg0.field_992;
        field_4934 = arg0.field_993;
        RT7Core.#field_4949 = arg0.field_1096 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1097) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_4939 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 855 obf: bootstrap.data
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
                    // 855 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_4939.supported) {
            throw new Error('1265 ');
        }
        field_4935 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_4936 as
            | {
                  // 855 obf: bootstrap.getContext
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
                  // 855 obf: bootstrap.width
                  width: number;
                  // 855 obf: bootstrap.height
                  height: number;

                  // 855 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 855 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_4937 = field_4936!.getContext('webgl', var1) || field_4936!.getContext('experimental-webgl', var1);
        field_4936!.width = field_4935!.offsetWidth;
        field_4936!.height = field_4935!.offsetHeight;
        RT7Core.gl = field_4937;
        const viewportLimits = field_4937!.getParameter(field_4937!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_4937!.getParameter(field_4937!.MAX_TEXTURE_SIZE),
            field_4937!.getParameter(field_4937!.MAX_RENDERBUFFER_SIZE),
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
        field_4936!.addEventListener('webglcontextlost', method_4423);
        field_4936!.addEventListener('webglcontextrestored', method_4424);
        RT7Core.method_203(0, 0, field_4936!.width, field_4936!.height);
        field_4940 = field_4937!.getExtension('OES_vertex_array_object');
        if (field_4940 === null) {
            field_4940 = undefined;
        }
        field_4937!.getExtension('OES_element_index_uint');
        field_4937!.getExtension('OES_texture_float');
        field_4937!.getExtension('OES_texture_float_linear');
        field_4937!.getExtension('WEBGL_color_buffer_float');
        field_4937!.getExtension('OES_standard_derivatives');
        field_4937!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_4937!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_4948 as
            | {
                  // 855 obf: bootstrap._mgp
                  method_1076: () => void;

                  // 855 obf: bootstrap._mgr
                  method_1077: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_4937!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_4948 === null) {
            RT7Core.#field_4948 = undefined;
        }
        if (field_4939.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_4945 = field_4939.data.params.anisotropyMax;
            RT7Core.#field_4943 =
                field_4937!.getExtension('EXT_texture_filter_anisotropic') ||
                field_4937!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_4937!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_4945 > 1) {
                RT7Core.#field_4947 = true;
                RT7Core.#field_4944 = Math.min(RT7Core.#field_4944, RT7Core.#field_4945);
            } else {
                RT7Core.#field_4947 = false;
            }
        }
        field_4972 = new ScreenQuad(this);
        RenderResourceTracker.method_1();
        (
            ShaderManager.method_1 as ((arg0: {
                field_129: typeof RT7Core;
                field_750: boolean;
                field_751: unknown;
                field_752: unknown;
            }) => void) &
                typeof ShaderManager.method_1
        )({
            field_129: RT7Core,
            field_750: arg0.field_750,
            field_751: arg0.field_751,
            field_752: arg0.field_752
        });
        DrawCommandPool.method_1();
        EffectListPool.method_1();
        (
            MaterialManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_388: unknown }) => void) &
                typeof MaterialManager.method_1
        )({
            js5ResourceProvider: field_4921,
            field_388: field_4930
        });
        (
            TextureManager as typeof TextureManager & {
                method_1: (arg0: {
                    field_129: typeof RT7Core;
                    js5ResourceProvider: unknown;
                    field_872: unknown;
                    field_873: unknown;
                    field_874: unknown;
                }) => void;
            }
        ).method_1({
            field_129: RT7Core,
            js5ResourceProvider: field_4921,
            field_872: field_4922,
            field_873: field_4923,
            field_874: field_4925
        });
        (
            ParticleManager.method_1 as ((arg0: {
                js5ResourceProvider: unknown;
                field_991: unknown;
                field_992: number;
                field_993: number;
            }) => void) &
                typeof ParticleManager.method_1
        )({
            js5ResourceProvider: field_4921,
            field_991: field_4932,
            field_992: field_4933,
            field_993: field_4934
        });
        (
            BillboardManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_859: unknown }) => void) &
                typeof BillboardManager.method_1
        )({
            js5ResourceProvider: field_4921,
            field_859: field_4931
        });
        EffectManager.method_1({
            field_129: RT7Core,
            js5ResourceProvider: field_4921
        });
        (GUIManager.method_1 as ((arg0: { field_129: typeof RT7Core; field_135: {} }) => void) & typeof GUIManager.method_1)({
            field_129: RT7Core,
            field_135: TextureManager
        });
        RT7Core.field_1107 = GUIManager;
        (
            AnimationManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_1091: unknown; field_1092: unknown }) => void) &
                typeof AnimationManager.method_1
        )({
            js5ResourceProvider: field_4921,
            field_1091: field_4928,
            field_1092: field_4929
        });
        (ReflectionManager.method_1 as ((arg0: { field_129: typeof RT7Core }) => void) & typeof ReflectionManager.method_1)({
            field_129: RT7Core
        });
        RT7Core.field_887 = field_4937!.TRIANGLES;
        field_4937!.enable(field_4937!.CULL_FACE);
        field_4937!.cullFace(field_4937!.BACK);
        field_4937!.depthMask(false);
        field_4937!.disable(field_4937!.DEPTH_TEST);
        RT7Core.#field_4954 = false;
        RT7Core.#field_4955 = false;
        this.method_1074(false);
        method_4430();
    }

    // 855 obf: bootstrap.mn._jvq
    static resetPool(): void {
        DrawCommandPool.resetPool();
        EffectListPool.resetPool();
        ShaderManager.resetPool();
    }

    // 855 obf: bootstrap.mn._rw
    static method_124(): void {
        RenderResourceTracker.service();
        if (field_4936!.width !== field_4935!.offsetWidth) {
            field_4936!.width = field_4935!.offsetWidth;
        }
        if (field_4936!.height !== field_4935!.offsetHeight) {
            field_4936!.height = field_4935!.offsetHeight;
        }
        ShaderManager.method_124();
        MaterialManager.method_124();
        TextureManager.method_124();
        ParticleManager.method_124();
        BillboardManager.method_124();
    }

    // 855 obf: bootstrap.mn._iu
    static mainDraw(): void {
        DrawCommandPool.method_553();
        EffectListPool.method_554();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 855 obf: bootstrap.mn._mhr
    static method_1081(): void {
        field_4956 = 0;
        field_4957 = 0;
        field_4958 = 0;
        field_4959 = 0;
        field_4960 = 0;
        field_4961 = 0;
        field_4962 = 0;
        field_4963 = 0;
        field_4964 = 0;
        field_4965 = 0;
        field_4966 = 0;
        field_4967 = 0;
        field_4968 = 0;
    }

    // 855 obf: bootstrap.mn._mht
    static method_1082(): void {
        if (field_4938) {
            if (RT7Core.#field_4949 !== undefined) {
                RT7Core.#field_4949();
            } else {
                throw new Error('1266 ');
            }
        }
    }

    // 855 obf: bootstrap.mn._mhv
    static readonly getCanvasWidth: () => number = method_4435;

    // 855 obf: bootstrap.mn._mhw
    static readonly getCanvasHeight: () => number = method_4436;

    // 855 obf: bootstrap.mn._mhy
    static method_1083(): void {
        RT7Core.method_1084();
        RT7Core.method_183();
    }

    // 855 obf: bootstrap.mn._mhz
    static method_1085(): void {
        RT7Core.method_184();
        RT7Core.method_1086();
    }

    // 855 obf: bootstrap.mn._mib
    static method_794(): boolean {
        return RT7Core.#field_4950;
    }

    // 855 obf: bootstrap.mn._mid
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_4950 !== arg0) {
            if (arg0) {
                field_4937!.enable(field_4937!.BLEND);
                field_4937!.blendEquationSeparate(field_4937!.FUNC_ADD, field_4937!.FUNC_ADD);
                field_4937!.blendFuncSeparate(
                    field_4937!.SRC_ALPHA,
                    field_4937!.ONE_MINUS_SRC_ALPHA,
                    field_4937!.ONE,
                    field_4937!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_4937!.disable(field_4937!.BLEND);
            }
            RT7Core.#field_4950 = arg0;
        }
    }

    // 855 obf: bootstrap.mn._mie
    static method_203(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.field_1098 = arg0;
        RT7Core.field_1099 = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_4436() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 855 obf: bootstrap.mn._mig
    static method_1084(): void {
        RT7Core.#field_4951.push([RT7Core.field_1098, RT7Core.field_1099, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 855 obf: bootstrap.mn._mih
    static method_1086(): void {
        const var1 = RT7Core.#field_4951.pop();
        RT7Core.method_203(var1![0], var1![1], var1![2], var1![3]);
    }

    // 855 obf: bootstrap.mn._mii
    static method_1087(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 855 obf: bootstrap.mn._mij
    static method_949(): { width: number; height: number } {
        field_4973.width = RT7Core.viewportWidth;
        field_4973.height = RT7Core.viewportHeight;
        return field_4973;
    }

    // 855 obf: bootstrap.mn._mil
    static method_185(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4438(arg0, arg1, arg2, arg3, true);
    }

    // 855 obf: bootstrap.mn._mio
    static method_1088(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4438(arg0, arg1, arg2, arg3, false);
    }

    // 855 obf: bootstrap.mn._miq
    static method_488(arg0: number[]): void {
        arg0[0] = RT7Core.field_1100;
        arg0[1] = RT7Core.field_1101;
        arg0[2] = RT7Core.field_1102;
        arg0[3] = RT7Core.field_1103;
    }

    // 855 obf: bootstrap.mn.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.field_1104 / RT7Core.field_1105;
    }

    // 855 obf: bootstrap.mn._mir
    static method_183(): void {
        RT7Core.#field_4953.push([RT7Core.field_1100, RT7Core.field_1101, RT7Core.field_1104, RT7Core.field_1105]);
    }

    // 855 obf: bootstrap.mn._mit
    static method_184(): void {
        const var1 = RT7Core.#field_4953.pop();
        method_4438(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 855 obf: bootstrap.mn._hpf
    static method_487(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.field_1100 === -1) {
            return true;
        }
        if (arg0 > RT7Core.field_1102 || arg2 < RT7Core.field_1100 || arg1 > RT7Core.field_1103 || arg3 < RT7Core.field_1101) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.mn.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_4952) {
            field_4937!.enable(field_4937!.SCISSOR_TEST);
            RT7Core.#field_4952 = true;
        }
        field_4937!.scissor(RT7Core.field_1100, method_4436() - RT7Core.field_1103, RT7Core.field_1104, RT7Core.field_1105);
    }

    // 855 obf: bootstrap.mn._miu
    static method_186(): void {
        if (RT7Core.#field_4952) {
            field_4937!.disable(field_4937!.SCISSOR_TEST);
            RT7Core.#field_4952 = false;
        }
    }

    // 855 obf: bootstrap.mn._miv
    static method_430(): void {
        method_4425();
        method_4427();
    }

    // 855 obf: bootstrap.mn._mix
    static method_429(): void {
        method_4426();
        method_4428();
    }

    // 855 obf: bootstrap.mn._miy
    static method_1089(): void {
        if (!RT7Core.#field_4955) {
            RT7Core.#field_4955 = true;
            field_4937!.enable(field_4937!.DEPTH_TEST);
        }
    }

    // 855 obf: bootstrap.mn._mja
    static method_1090(): void {
        if (RT7Core.#field_4955) {
            RT7Core.#field_4955 = false;
            field_4937!.disable(field_4937!.DEPTH_TEST);
        }
    }

    // 855 obf: bootstrap.mn._mjb
    static method_556(): void {
        if (!RT7Core.#field_4954) {
            RT7Core.#field_4954 = true;
            field_4937!.depthMask(true);
        }
    }

    // 855 obf: bootstrap.mn._mjd
    static method_555(): void {
        if (RT7Core.#field_4954) {
            RT7Core.#field_4954 = false;
            field_4937!.depthMask(false);
        }
    }

    // 855 obf: bootstrap.mn._mje
    static method_795(): boolean {
        return RT7Core.#field_4954;
    }

    // 855 obf: bootstrap.mn._mjg
    static method_796(arg0: boolean): void {
        if (RT7Core.#field_4954 !== arg0) {
            RT7Core.#field_4954 = arg0;
            field_4937!.depthMask(arg0);
        }
    }

    // 855 obf: bootstrap.mn._mjo
    // 855 obf: bootstrap.mn.s
    static method_180(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_4433()) {
            throw new Error('1267 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_129: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1055: var1,
            field_1049: arg2,
            field_1050: arg3
        });
    }

    // 855 obf: bootstrap.mn._gbw
    // 855 obf: bootstrap.mn.at
    static method_1091(
        arg0: {
            // 855 obf: bootstrap._eht
            method_428: () => Texture2D;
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
        method_4429(arg0.method_428(), arg1, arg2, arg3, arg4, arg5);
    }

    // 855 obf: bootstrap.mn.gl
    static gl: WebGLRenderingContext | null;

    // 855 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 855 obf: bootstrap.mn._mhp
    static field_1107: typeof GUIManager;

    // 855 obf: bootstrap.mn._mjs
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 855 obf: bootstrap.mn.bindTexture
    static bindTexture: (
        arg0: {
            // 855 obf: bootstrap._gtp
            field_92: number;
            // 855 obf: bootstrap._gtv
            field_96?: boolean;
            // 855 obf: bootstrap._gtw
            field_97?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 855 obf: bootstrap.mn._mju
    static method_431: () => void;

    // 855 obf: bootstrap.mn._mjq
    static method_182: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;

    // 855 obf: bootstrap.mn._mka
    static method_1092: () => void;

    // 855 obf: bootstrap.mn._mjv
    static method_984: () => void;

    // 855 obf: bootstrap.mn._mjw
    static method_1093: () => number;

    // 855 obf: bootstrap.mn._mjx
    static method_394: () => void;

    // 855 obf: bootstrap.mn._mjz
    static method_1094: () => number;

    // 855 obf: bootstrap.mn._mkc
    static method_1095: () => number;

    // 855 obf: bootstrap.mn._mkd
    static method_789: () => void;

    // 855 obf: bootstrap.mn._mke
    static method_1096: () => number;

    // 855 obf: bootstrap.mn._mkf
    static method_489: () => void;

    // 855 obf: bootstrap.mn._mkh
    static method_1097: () => number;

    // 855 obf: bootstrap.mn._mkj
    static method_790: (arg0: number) => void;

    // 855 obf: bootstrap.mn._mkl
    static method_1098: () => number;

    // 855 obf: bootstrap.mn._mkn
    static method_1099: (arg0: number) => void;

    // 855 obf: bootstrap.mn._mkp
    static method_895: () => number;

    // 855 obf: bootstrap.mn._mkr
    static method_1100: () => void;

    // 855 obf: bootstrap.mn._mks
    static method_1101: () => number;

    // 855 obf: bootstrap.mn._mku
    static method_1102: (arg0: number) => void;

    // 855 obf: bootstrap.mn._mkv
    static method_1103: () => number;

    // 855 obf: bootstrap.mn._mkx
    static method_1104: () => void;

    // 855 obf: bootstrap.mn._mky
    static method_1105: () => number;

    // 855 obf: bootstrap.mn._mla
    static method_1106: () => void;

    // 855 obf: bootstrap.mn._jqs
    static method_750: () => number;

    // 855 obf: bootstrap.mn._mao
    static method_887: () => number;

    // 855 obf: bootstrap.mn._mlb
    static method_419: () => void;

    // 855 obf: bootstrap.mn._mld
    static method_418: () => void;

    // 855 obf: bootstrap.mn._mle
    static method_1107: () => number;

    // 855 obf: bootstrap.mn._mlf
    static method_1108: () => number;

    // 855 obf: bootstrap.mn._mlh
    static method_1109: (arg0: unknown) => void;

    // 855 obf: bootstrap.mn._mli
    static method_1110: () => void;

    // 855 obf: bootstrap.mn._mlk
    static method_1111: () => unknown[];

    // 855 obf: bootstrap.mn.aA
    static readonly #method_4432 = RT7Core.method_94;

    // 855 obf: bootstrap.mn.ay
    static readonly #method_4433 = RT7Core.method_1071;

    // 855 obf: bootstrap.mn.aq
    static #field_4943: unknown = null;

    // 855 obf: bootstrap.mn.az
    static #field_4944 = 1;

    // 855 obf: bootstrap.mn.c
    static #field_4945 = RT7Core.#field_4944;

    // 855 obf: bootstrap.mn.o
    static #field_4946 = RT7Core.#field_4944;

    // 855 obf: bootstrap.mn.n
    static #field_4947 = false;

    // 855 obf: bootstrap.mn.aB
    static #field_4948:
        | {
              // 855 obf: bootstrap._mgp
              method_1076: () => void;

              // 855 obf: bootstrap._mgr
              method_1077: () => void;
          }
        | undefined = undefined;

    // 855 obf: bootstrap.mn.L
    static #field_4949: (() => unknown) | undefined = undefined;

    // 855 obf: bootstrap.mn.U
    static #field_4950 = false;

    // 855 obf: bootstrap.mn.am
    static readonly #field_4951 = new Array<number[]>();

    // 855 obf: bootstrap.mn.aD
    static #field_4952 = false;

    // 855 obf: bootstrap.mn.u
    static readonly #field_4953 = new Array<number[]>();

    // 855 obf: bootstrap.mn.aE
    static #field_4954 = false;

    // 855 obf: bootstrap.mn.m
    static #field_4955 = false;
}
// 855 obf: bootstrap.mn.a
let field_4956 = 0;
// 855 obf: bootstrap.mn.b
let field_4957 = 0;
// 855 obf: bootstrap.mn.J
let field_4958 = 0;
// 855 obf: bootstrap.mn.aC
let field_4959 = 0;
// 855 obf: bootstrap.mn.t
let field_4960 = 0;
// 855 obf: bootstrap.mn.k
let field_4961 = 0;
// 855 obf: bootstrap.mn.g
let field_4962 = 0;
// 855 obf: bootstrap.mn.ad
let field_4963 = 0;
// 855 obf: bootstrap.mn.P
let field_4964 = 0;
// 855 obf: bootstrap.mn.ap
let field_4965 = 0;
// 855 obf: bootstrap.mn.D
let field_4966 = 0;
// 855 obf: bootstrap.mn.j
let field_4967 = 0;
// 855 obf: bootstrap.mn.ah
let field_4968 = 0;
// 855 obf: bootstrap.mn.v
let field_4969 = -1;
// 855 obf: bootstrap.mn.aG
let field_4970 = -1;
// 855 obf: bootstrap.mn.i
const field_4971 = mat4.create();
// 855 obf: bootstrap.mn.au
let field_4972: ScreenQuad | undefined = undefined;

// 855 obf: bootstrap.mn.e
method_4423 = (arg0): void => {
    arg0.preventDefault();
    field_4938 = true;
};

// 855 obf: bootstrap.mn.ae
method_4424 = (arg0?: unknown): void => {};

// 855 obf: bootstrap.mn.O
const method_4437 = RT7Core.method_203;

// 855 obf: bootstrap.mn.av
const field_4973 = {
    // 855 obf: bootstrap.mn.width
    width: 0,
    // 855 obf: bootstrap.mn.height
    height: 0
};

// 855 obf: bootstrap.mn.V
const method_4438 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.field_1100 || arg1 !== RT7Core.field_1101 || arg2 !== RT7Core.field_1104 || arg3 !== RT7Core.field_1105) {
        if (arg4 || RT7Core.field_1100 === -1) {
            RT7Core.field_1100 = arg0;
            RT7Core.field_1101 = arg1;
            RT7Core.field_1102 = arg0 + arg2;
            RT7Core.field_1103 = arg1 + arg3;
        } else {
            RT7Core.field_1100 = Math.max(RT7Core.field_1100, arg0);
            RT7Core.field_1101 = Math.max(RT7Core.field_1101, arg1);
            RT7Core.field_1102 = Math.min(RT7Core.field_1102, arg0 + arg2);
            RT7Core.field_1103 = Math.min(RT7Core.field_1103, arg1 + arg3);
        }
        RT7Core.field_1104 = RT7Core.field_1102 - RT7Core.field_1100;
        RT7Core.field_1105 = RT7Core.field_1103 - RT7Core.field_1101;
    }
};

// 855 obf: bootstrap.mn.aI
const method_4439 = RT7Core.enableScissorTest;

// 855 obf: bootstrap.mn.I
const method_4440 = RT7Core.method_186;

// 855 obf: bootstrap.mn.H
const method_4441 = RT7Core.method_430;

// 855 obf: bootstrap.mn.G
const method_4442 = RT7Core.method_429;

// 855 obf: bootstrap.mn.F
method_4425 = RT7Core.method_1089;

// 855 obf: bootstrap.mn.B
method_4426 = RT7Core.method_1090;

// 855 obf: bootstrap.mn.A
method_4427 = RT7Core.method_556;

// 855 obf: bootstrap.mn.z
method_4428 = RT7Core.method_555;

// 855 obf: bootstrap.mn.y
const method_4443 = RT7Core.method_795;

// 855 obf: bootstrap.mn.x
const method_4444 = RT7Core.method_796;

// 855 obf: bootstrap.mn.r
method_4429 = (arg0, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.method_429();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_4435();
    const var4 = method_4436();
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
            field_4972!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_4972!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_4972!.set(0, 0, var1, var2);
    }
    field_4972!.bind();
    const var9 = ShaderManager.method_391(ShaderType.field_703.id, undefined);
    ShaderManager.method_425(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_4971);
    const var10 = RT7Core.bindTexture(TextureUnits.field_104, arg0.method_101(), field_4937!.TEXTURE_2D);
    field_4937!.uniform1i(var9.method_407(ShaderElement.field_218.id)!, var10);
    method_4437(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_407(ShaderElement.field_171.id)!, false, field_4971);
    RT7Core.gl!.vertexAttribPointer(var9.method_409(ShaderElement.field_290.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.method_409(ShaderElement.field_297.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.method_430();
    RT7Core.method_431();
};
// 855 obf: bootstrap.mn._mjq
RT7Core.method_182 = method_4429;

// 855 obf: bootstrap.mn.q
const method_4447 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_4969 = arg0.getWidth();
        field_4970 = arg0.getHeight();
        field_4937!.bindFramebuffer(field_4937!.FRAMEBUFFER, arg0.method_202()!);
    } else {
        field_4969 = field_4970 = -1;
        field_4937!.bindFramebuffer(field_4937!.FRAMEBUFFER, null);
    }
};
// 855 obf: bootstrap.mn._mjs
RT7Core.bindOnscreenFramebuffer = method_4447;
// 855 obf: bootstrap.mn.an
let field_4974: number | undefined = undefined;
// 855 obf: bootstrap.mn.h
const field_4975 = new Array<boolean | undefined>(TextureUnits.field_89);
// 855 obf: bootstrap.mn.C
const field_4976 = new Array<WebGLTexture | null>(TextureUnits.field_89);
// 855 obf: bootstrap.mn.d
const field_4977 = new Array<number>(TextureUnits.field_89);

// 855 obf: bootstrap.mn.K
method_4430 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.method_105();
    for (let var2 = 0; var2 < TextureUnits.field_89; var2++) {
        field_4937!.activeTexture(field_4937!.TEXTURE0 + var2);
        field_4937!.bindTexture(field_4937!.TEXTURE_2D, var1.method_101());
    }
};

// 855 obf: bootstrap.mn.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 855 obf: bootstrap._gtp
        field_92: number;
        // 855 obf: bootstrap._gtv
        field_96?: boolean;
        // 855 obf: bootstrap._gtw
        field_97?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.field_92;
    if (field_4976[var1] === arg1 && field_4977[var1] === arg2) {
        if (arg1 === undefined) {
            field_4975[var1] = undefined;
        } else if (arg0.field_96 !== true) {
            field_4975[var1] = false;
        }

        if (field_4974 !== var1 && arg0.field_97) {
            field_4937!.activeTexture(field_4937!.TEXTURE0 + var1);
            field_4974 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.field_89; var2++) {
        if (field_4976[var2] === arg1 && field_4977[var2] === arg2) {
            if (arg1 === undefined) {
                field_4975[var2] = undefined;
            } else if (arg0.field_96 !== true) {
                field_4975[var2] = false;
            }

            if (field_4974 !== var2 && arg0.field_97) {
                field_4937!.activeTexture(field_4937!.TEXTURE0 + var2);
                field_4974 = var2;
            }
            return var2;
        }
    }
    if (field_4975[var1] === undefined) {
        field_4937!.activeTexture(field_4937!.TEXTURE0 + var1);
        field_4974 = var1;
        field_4937!.bindTexture(arg2, arg1);
        field_4976[var1] = arg1;
        field_4977[var1] = arg2;
        if (arg1 === undefined) {
            field_4975[var1] = undefined;
        } else if (arg0.field_96 !== true) {
            field_4975[var1] = false;
        }

        RT7Core.method_1092();
        return var1;
    }
    for (let var3: number = TextureUnits.field_90; var3 < TextureUnits.field_89; var3++) {
        if (field_4975[var3] === undefined) {
            field_4937!.activeTexture(field_4937!.TEXTURE0 + var3);
            field_4974 = var3;
            field_4937!.bindTexture(arg2, arg1);
            field_4976[var3] = arg1;
            field_4977[var3] = arg2;
            if (arg1 === undefined) {
                field_4975[var1] = undefined;
            } else if (arg0.field_96 !== true) {
                field_4975[var3] = false;
            }

            RT7Core.method_1092();
            return var3;
        }
    }
    throw new Error('1268 ');
};

// 855 obf: bootstrap.mn._mju
RT7Core.method_431 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.field_89; var1++) {
        field_4975[var1] = undefined;
    }
};

// 855 obf: bootstrap.mn.Z
method_4431 = (): void => {
    TextureManager.method_200();
};

// 855 obf: bootstrap.mn._mjv
RT7Core.method_984 = (): void => {
    field_4956++;
};

// 855 obf: bootstrap.mn._mjw
RT7Core.method_1093 = (): number => {
    return field_4956;
};

// 855 obf: bootstrap.mn._mjx
RT7Core.method_394 = (): void => {
    field_4957++;
};

// 855 obf: bootstrap.mn._mjz
RT7Core.method_1094 = (): number => {
    return field_4957;
};

// 855 obf: bootstrap.mn._mka
RT7Core.method_1092 = (): void => {
    field_4958++;
};

// 855 obf: bootstrap.mn._mkc
RT7Core.method_1095 = (): number => {
    return field_4958;
};

// 855 obf: bootstrap.mn._mkd
RT7Core.method_789 = (): void => {
    field_4959++;
};

// 855 obf: bootstrap.mn._mke
RT7Core.method_1096 = (): number => {
    return field_4959;
};

// 855 obf: bootstrap.mn._mkf
RT7Core.method_489 = (): void => {
    field_4960++;
};

// 855 obf: bootstrap.mn._mkh
RT7Core.method_1097 = (): number => {
    return field_4960;
};

// 855 obf: bootstrap.mn._mkj
RT7Core.method_790 = (arg0: number): void => {
    field_4961 += arg0;
};

// 855 obf: bootstrap.mn._mkl
RT7Core.method_1098 = (): number => {
    return field_4961;
};

// 855 obf: bootstrap.mn._mkn
RT7Core.method_1099 = (arg0: number): void => {
    field_4962 += arg0;
};

// 855 obf: bootstrap.mn._mkp
RT7Core.method_895 = (): number => {
    return field_4962;
};

// 855 obf: bootstrap.mn._mkr
RT7Core.method_1100 = (): void => {
    field_4963++;
};

// 855 obf: bootstrap.mn._mks
RT7Core.method_1101 = (): number => {
    return field_4963;
};

// 855 obf: bootstrap.mn._mku
RT7Core.method_1102 = (arg0: number): void => {
    field_4964 += arg0;
};

// 855 obf: bootstrap.mn._mkv
RT7Core.method_1103 = (): number => {
    return field_4964;
};

// 855 obf: bootstrap.mn._mkx
RT7Core.method_1104 = (): void => {
    field_4965++;
};

// 855 obf: bootstrap.mn._mky
RT7Core.method_1105 = (): number => {
    return field_4965;
};

// 855 obf: bootstrap.mn._mla
RT7Core.method_1106 = (): void => {
    field_4966++;
};

// 855 obf: bootstrap.mn._jqs
RT7Core.method_750 = (): number => {
    return field_4966;
};

// 855 obf: bootstrap.mn._mao
RT7Core.method_887 = (): number => {
    return ParticleManager.method_887();
};

// 855 obf: bootstrap.mn._mlb
RT7Core.method_419 = (): void => {
    field_4967++;
};

// 855 obf: bootstrap.mn._mld
RT7Core.method_418 = (): void => {
    field_4968++;
};

// 855 obf: bootstrap.mn._mle
RT7Core.method_1107 = (): number => {
    return field_4967;
};

// 855 obf: bootstrap.mn._mlf
RT7Core.method_1108 = (): number => {
    return field_4968;
};
// 855 obf: bootstrap.mn.ao
const field_4978 = new Array<unknown>(0);

// 855 obf: bootstrap.mn._mlh
RT7Core.method_1109 = (arg0: unknown): void => {
    field_4978.push(arg0);
};

// 855 obf: bootstrap.mn._mli
RT7Core.method_1110 = (): void => {
    field_4978.length = 0;
};

// 855 obf: bootstrap.mn._mlk
RT7Core.method_1111 = () => {
    return field_4978;
};

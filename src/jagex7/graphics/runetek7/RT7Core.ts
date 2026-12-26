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

// 783 obf: bootstrap.bwh.e
let method_4377: (arg0: {
    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bwh.K
let method_4378: (arg0?: unknown) => void;
// 783 obf: bootstrap.bwh.ai
let method_4379: () => void;
// 783 obf: bootstrap.bwh.ag
let method_4380: () => void;
// 783 obf: bootstrap.bwh.ae
let method_4381: () => void;
// 783 obf: bootstrap.bwh.ad
let method_4382: () => void;
// 783 obf: bootstrap.bwh.S
let method_4383: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 783 obf: bootstrap.bwh.A
let method_4384: () => void;
// 783 obf: bootstrap.bwh.I
let method_4385: () => void;

// Candidate method: _lsm = setViewport
// Candidate method: _rq = mainLogic

// 783 obf: bootstrap.bwh.H
let field_5004 = null;
// 783 obf: bootstrap.bwh.aw
let field_5005 = undefined;
// 783 obf: bootstrap.bwh.av
let field_5006 = undefined;
// 783 obf: bootstrap.bwh.au
let field_5007 = undefined;
// 783 obf: bootstrap.bwh.ar
let field_5008 = undefined;
// 783 obf: bootstrap.bwh.ap
let field_5009 = undefined;
// 783 obf: bootstrap.bwh.aE
let field_5010 = undefined;
// 783 obf: bootstrap.bwh.am
let field_5011 = undefined;
// 783 obf: bootstrap.bwh.ak
let field_5012 = undefined;
// 783 obf: bootstrap.bwh.ab
let field_5013 = undefined;
// 783 obf: bootstrap.bwh.Y
let field_5014 = undefined;
// 783 obf: bootstrap.bwh.W
let field_5015 = undefined;
// 783 obf: bootstrap.bwh.V
let field_5016 = -1;
// 783 obf: bootstrap.bwh.U
let field_5017 = -1;
// 783 obf: bootstrap.bwh.aD
let field_5018: {
    // 783 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 783 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 783 obf: bootstrap.bwh.at
let field_5019: {
    // 783 obf: bootstrap.getContext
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
    // 783 obf: bootstrap.width
    width: number;
    // 783 obf: bootstrap.height
    height: number;

    // 783 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 783 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 783 obf: bootstrap.bwh.ah
let field_5020: WebGLRenderingContext | null = null;
// 783 obf: bootstrap.bwh.L
let field_5021 = false;
// 783 obf: bootstrap.bwh.N
let field_5022: {
    // 783 obf: bootstrap.data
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
    // 783 obf: bootstrap.supported
    supported: unknown;
};
// 783 obf: bootstrap.bwh.aI
let field_5023: OES_vertex_array_object | null | undefined = undefined;

// 783 obf: bootstrap.bwh.y
const field_5024 = undefined;

// 783 obf: bootstrap.bwh.aB
const method_4389 = (): number => {
    if (field_5052 !== -1) {
        return field_5052;
    }
    return field_5019!.width;
};

// 783 obf: bootstrap.bwh.aA
const method_4390 = (): number => {
    if (field_5053 !== -1) {
        return field_5053;
    }
    return field_5019!.height;
};

// 783 obf: bootstrap.bwh.aG
// 783 obf: bootstrap.bwh
export class RT7Core {
    private constructor() {}

    // 783 obf: bootstrap.bwh._lpw
    static method_1542(): boolean {
        return field_5022.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 783 obf: bootstrap.bwh._lqb
    static method_925(): OES_vertex_array_object | null | undefined {
        return field_5023;
    }

    // 783 obf: bootstrap.bwh._lqc
    static method_1543(): boolean {
        return field_5022.data.extensions.OES_element_index_uint !== undefined;
    }

    // 783 obf: bootstrap.bwh._lqd
    static method_173(): boolean {
        return (
            field_5022.data.extensions.OES_texture_float !== undefined && field_5022.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 783 obf: bootstrap.bwh._lqf
    static method_1318(): boolean {
        return RT7Core.#method_4386() && field_5022.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 783 obf: bootstrap.bwh.i
    // 783 obf: bootstrap.bwh._lqh
    static method_956(): boolean {
        return (
            field_5022.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_5022.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 783 obf: bootstrap.bwh._lqi
    static method_176(): boolean {
        return RT7Core.#field_5026 !== null;
    }

    // 783 obf: bootstrap.bwh._lqk
    static method_178(): number {
        return RT7Core.#field_5027;
    }

    // 783 obf: bootstrap.bwh._lqm
    static method_1544(): number {
        return RT7Core.#field_5028;
    }

    // 783 obf: bootstrap.bwh._lqo
    static method_179(): number {
        return RT7Core.#field_5029;
    }

    // 783 obf: bootstrap.bwh._lqp
    static method_1545(arg0: number): void {
        RT7Core.#field_5029 = Math.max(RT7Core.#field_5027, Math.min(RT7Core.#field_5028, arg0));
        method_4385();
    }

    // 783 obf: bootstrap.bwh._lqq
    static method_175(): boolean {
        return RT7Core.#field_5030;
    }

    // 783 obf: bootstrap.bwh._lqs
    static method_1546(arg0: boolean): void {
        RT7Core.#field_5030 = arg0;
        method_4385();
    }

    // 783 obf: bootstrap.bwh._lqt
    static method_177(): unknown {
        return RT7Core.#field_5026;
    }

    // 783 obf: bootstrap.bwh._lqv
    static method_1547(): boolean {
        return field_5022.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 783 obf: bootstrap.bwh._lqx
    static method_1548(): void {
        if (RT7Core.#field_5031 !== undefined) {
            RT7Core.#field_5031.method_1548();
        } else {
            throw new Error('1362 ');
        }
    }

    // 783 obf: bootstrap.bwh._lqy
    static method_1549(): void {
        if (RT7Core.#field_5031 !== undefined) {
            RT7Core.#field_5031.method_1549();
        } else {
            throw new Error('1363 ');
        }
    }

    // 783 obf: bootstrap.bwh._lra
    static method_1317(): number {
        return field_5022.data.params.maxTextureSize;
    }

    // 783 obf: bootstrap.bwh._lrc
    static field_1575: number = -1;

    // 783 obf: bootstrap.bwh._lrd
    static field_1576: number = -1;

    // 783 obf: bootstrap.bwh.viewportWidth
    static viewportWidth: number = -1;

    // 783 obf: bootstrap.bwh.viewportHeight
    static viewportHeight: number = -1;

    // 783 obf: bootstrap.bwh._lrf
    static field_1577: number = -1;

    // 783 obf: bootstrap.bwh._lrh
    static field_1578: number = -1;

    // 783 obf: bootstrap.bwh._lrj
    static field_1579: number = -1;

    // 783 obf: bootstrap.bwh._lrk
    static field_1580: number = -1;

    // 783 obf: bootstrap.bwh._lrl
    static field_1581: number = -1;

    // 783 obf: bootstrap.bwh._lrm
    static field_1582: number = -1;

    // 783 obf: bootstrap.bwh._lro
    static field_1178: number = 0;

    // 783 obf: bootstrap.bwh.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.field_1178 = arg0 ? field_5020!.LINE_STRIP : field_5020!.TRIANGLES;
    }

    // 783 obf: bootstrap.bwh._lrr
    static method_1550(): boolean {
        return RT7Core.field_1178 === field_5020!.LINE_STRIP;
    }

    // 783 obf: bootstrap.bwh._lrt
    static field_1583: boolean = false;

    // 783 obf: bootstrap.bwh._lrv
    static method_1551(arg0: boolean): void {
        RT7Core.field_1583 = arg0;
    }

    // 783 obf: bootstrap.bwh._lrw
    static method_1294(): boolean {
        return RT7Core.field_1583;
    }

    // 783 obf: bootstrap.bwh._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 783 obf: bootstrap._coh
        field_1210: unknown;
        // 783 obf: bootstrap._coj
        field_1211: unknown;
        // 783 obf: bootstrap._cop
        field_1570: unknown;
        // 783 obf: bootstrap._coq
        field_1212: unknown;
        // 783 obf: bootstrap._cot
        field_1571: unknown;
        // 783 obf: bootstrap._lrx
        field_1572: unknown;
        // 783 obf: bootstrap._cox
        field_1568: unknown;
        // 783 obf: bootstrap._coz
        field_1569: unknown;
        // 783 obf: bootstrap._cpb
        field_1115: unknown;
        // 783 obf: bootstrap._cpd
        field_1274: unknown;
        // 783 obf: bootstrap._cpf
        field_1388: unknown;
        // 783 obf: bootstrap._cpg
        field_1389: number;
        // 783 obf: bootstrap._cph
        field_1390: number;
        // 783 obf: bootstrap._cpn
        field_1573: unknown;
        // 783 obf: bootstrap._cof
        field_1574: boolean;
        // 783 obf: bootstrap.antialias
        antialias: boolean;
        // 783 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 783 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 783 mapped synthetic member
        supersampling: unknown;
        // 783 obf: bootstrap._cpi
        field_913: boolean;
        // 783 obf: bootstrap._cpk
        field_914: unknown;
        // 783 obf: bootstrap._cpl
        field_915: unknown;
    }): void {
        field_5004 = arg0.js5ResourceProvider;
        field_5005 = arg0.field_1210;
        field_5006 = arg0.field_1211;
        field_5007 = arg0.field_1570;
        field_5008 = arg0.field_1212;
        field_5009 = arg0.field_1571;
        field_5010 = arg0.field_1572;
        field_5011 = arg0.field_1568;
        field_5012 = arg0.field_1569;
        field_5013 = arg0.field_1115;
        field_5014 = arg0.field_1274;
        field_5015 = arg0.field_1388;
        field_5016 = arg0.field_1389;
        field_5017 = arg0.field_1390;
        RT7Core.#field_5032 = arg0.field_1573 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1574) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_5022 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 783 obf: bootstrap.data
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
                    // 783 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_5022.supported) {
            throw new Error('1364 ');
        }
        field_5018 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_5019 as
            | {
                  // 783 obf: bootstrap.getContext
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
                  // 783 obf: bootstrap.width
                  width: number;
                  // 783 obf: bootstrap.height
                  height: number;

                  // 783 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 783 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_5020 = field_5019!.getContext('webgl', var1) || field_5019!.getContext('experimental-webgl', var1);
        field_5019!.width = field_5018!.offsetWidth;
        field_5019!.height = field_5018!.offsetHeight;
        RT7Core.gl = field_5020;
        const viewportLimits = field_5020!.getParameter(field_5020!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_5020!.getParameter(field_5020!.MAX_TEXTURE_SIZE),
            field_5020!.getParameter(field_5020!.MAX_RENDERBUFFER_SIZE),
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
        field_5019!.addEventListener('webglcontextlost', method_4377);
        field_5019!.addEventListener('webglcontextrestored', method_4378);
        RT7Core.method_710(0, 0, field_5019!.width, field_5019!.height);
        field_5023 = field_5020!.getExtension('OES_vertex_array_object');
        if (field_5023 === null) {
            field_5023 = undefined;
        }
        field_5020!.getExtension('OES_element_index_uint');
        field_5020!.getExtension('OES_texture_float');
        field_5020!.getExtension('OES_texture_float_linear');
        field_5020!.getExtension('WEBGL_color_buffer_float');
        field_5020!.getExtension('OES_standard_derivatives');
        field_5020!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_5020!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_5031 as
            | {
                  // 783 obf: bootstrap._lqx
                  method_1548: () => void;

                  // 783 obf: bootstrap._lqy
                  method_1549: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_5020!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_5031 === null) {
            RT7Core.#field_5031 = undefined;
        }
        if (field_5022.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_5028 = field_5022.data.params.anisotropyMax;
            RT7Core.#field_5026 =
                field_5020!.getExtension('EXT_texture_filter_anisotropic') ||
                field_5020!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_5020!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_5028 > 1) {
                RT7Core.#field_5030 = true;
                RT7Core.#field_5027 = Math.min(RT7Core.#field_5027, RT7Core.#field_5028);
            } else {
                RT7Core.#field_5030 = false;
            }
        }
        field_5055 = new ScreenQuad(this);
        RenderResourceTracker.method_1();
        (
            ShaderManager.method_1 as ((arg0: {
                field_159: typeof RT7Core;
                field_913: boolean;
                field_914: unknown;
                field_915: unknown;
            }) => void) &
                typeof ShaderManager.method_1
        )({
            field_159: RT7Core,
            field_913: arg0.field_913,
            field_914: arg0.field_914,
            field_915: arg0.field_915
        });
        DrawCommandPool.method_1();
        EffectListPool.method_1();
        (
            MaterialManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_1115: unknown }) => void) &
                typeof MaterialManager.method_1
        )({
            js5ResourceProvider: field_5004,
            field_1115: field_5013
        });
        (
            TextureManager.method_1 as ((arg0: {
                field_159: typeof RT7Core;
                js5ResourceProvider: unknown;
                field_1210: unknown;
                field_1211: unknown;
                field_1212: unknown;
            }) => void) &
                typeof TextureManager.method_1
        )({
            field_159: RT7Core,
            js5ResourceProvider: field_5004,
            field_1210: field_5005,
            field_1211: field_5006,
            field_1212: field_5008
        });
        (
            ParticleManager.method_1 as ((arg0: {
                js5ResourceProvider: unknown;
                field_1388: unknown;
                field_1389: number;
                field_1390: number;
            }) => void) &
                typeof ParticleManager.method_1
        )({
            js5ResourceProvider: field_5004,
            field_1388: field_5015,
            field_1389: field_5016,
            field_1390: field_5017
        });
        (
            BillboardManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_1274: unknown }) => void) &
                typeof BillboardManager.method_1
        )({
            js5ResourceProvider: field_5004,
            field_1274: field_5014
        });
        EffectManager.method_1({
            field_159: RT7Core,
            js5ResourceProvider: field_5004
        });
        (GUIManager.method_1 as ((arg0: unknown) => void) & typeof GUIManager.method_1)({
            field_159: RT7Core,
            field_938: TextureManager
        });
        RT7Core.field_215 = GUIManager;
        (
            AnimationManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_1568: unknown; field_1569: unknown }) => void) &
                typeof AnimationManager.method_1
        )({
            js5ResourceProvider: field_5004,
            field_1568: field_5011,
            field_1569: field_5012
        });
        (ReflectionManager.method_1 as ((arg0: { field_159: typeof RT7Core }) => void) & typeof ReflectionManager.method_1)({
            field_159: RT7Core
        });
        RT7Core.field_1178 = field_5020!.TRIANGLES;
        field_5020!.enable(field_5020!.CULL_FACE);
        field_5020!.cullFace(field_5020!.BACK);
        field_5020!.depthMask(false);
        field_5020!.disable(field_5020!.DEPTH_TEST);
        RT7Core.#field_5037 = false;
        RT7Core.#field_5038 = false;
        this.method_1546(false);
        method_4384();
    }

    // 783 obf: bootstrap.bwh._jkx
    static method_329(): void {
        DrawCommandPool.method_329();
        EffectListPool.method_329();
        ShaderManager.method_329();
    }

    // 783 obf: bootstrap.bwh._rq
    static method_698(): void {
        RenderResourceTracker.method_46();
        if (field_5019!.width !== field_5018!.offsetWidth) {
            field_5019!.width = field_5018!.offsetWidth;
        }
        if (field_5019!.height !== field_5018!.offsetHeight) {
            field_5019!.height = field_5018!.offsetHeight;
        }
        ShaderManager.method_698();
        MaterialManager.method_698();
        TextureManager.method_698();
        ParticleManager.method_698();
        BillboardManager.method_698();
    }

    // 783 obf: bootstrap.bwh._io
    static mainDraw(): void {
        DrawCommandPool.method_1002();
        EffectListPool.method_1003();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 783 obf: bootstrap.bwh._lsa
    static method_1552(): void {
        field_5039 = 0;
        field_5040 = 0;
        field_5041 = 0;
        field_5042 = 0;
        field_5043 = 0;
        field_5044 = 0;
        field_5045 = 0;
        field_5046 = 0;
        field_5047 = 0;
        field_5048 = 0;
        field_5049 = 0;
        field_5050 = 0;
        field_5051 = 0;
    }

    // 783 obf: bootstrap.bwh._lsb
    static method_1553(): void {
        if (field_5021) {
            if (RT7Core.#field_5032 !== undefined) {
                RT7Core.#field_5032();
            } else {
                throw new Error('1365 ');
            }
        }
    }

    // 783 obf: bootstrap.bwh._lsd
    static readonly getCanvasWidth: () => number = method_4389;

    // 783 obf: bootstrap.bwh._lse
    static readonly getCanvasHeight: () => number = method_4390;

    // 783 obf: bootstrap.bwh._lsg
    static method_1147(): void {
        RT7Core.method_1554();
        RT7Core.method_806();
    }

    // 783 obf: bootstrap.bwh._lsi
    static method_1148(): void {
        RT7Core.method_807();
        RT7Core.method_1555();
    }

    // 783 obf: bootstrap.bwh._lsj
    static method_1225(): boolean {
        return RT7Core.#field_5033;
    }

    // 783 obf: bootstrap.bwh._lsk
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_5033 !== arg0) {
            if (arg0) {
                field_5020!.enable(field_5020!.BLEND);
                field_5020!.blendEquationSeparate(field_5020!.FUNC_ADD, field_5020!.FUNC_ADD);
                field_5020!.blendFuncSeparate(
                    field_5020!.SRC_ALPHA,
                    field_5020!.ONE_MINUS_SRC_ALPHA,
                    field_5020!.ONE,
                    field_5020!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_5020!.disable(field_5020!.BLEND);
            }
            RT7Core.#field_5033 = arg0;
        }
    }

    // 783 obf: bootstrap.bwh._lsm
    static method_710(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.field_1575 = arg0;
        RT7Core.field_1576 = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_4390() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 783 obf: bootstrap.bwh._lso
    static method_1554(): void {
        RT7Core.#field_5034.push([RT7Core.field_1575, RT7Core.field_1576, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 783 obf: bootstrap.bwh._lsq
    static method_1555(): void {
        const var1 = RT7Core.#field_5034.pop();
        RT7Core.method_710(var1![0], var1![1], var1![2], var1![3]);
    }

    // 783 obf: bootstrap.bwh._lsr
    static method_1556(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 783 obf: bootstrap.bwh._lss
    static method_1095(): { width: number; height: number } {
        field_5056.width = RT7Core.viewportWidth;
        field_5056.height = RT7Core.viewportHeight;
        return field_5056;
    }

    // 783 obf: bootstrap.bwh._lsu
    static method_808(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4392(arg0, arg1, arg2, arg3, true);
    }

    // 783 obf: bootstrap.bwh._lsw
    static method_1557(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4392(arg0, arg1, arg2, arg3, false);
    }

    // 783 obf: bootstrap.bwh._lsy
    static method_1531(arg0: number[]): void {
        arg0[0] = RT7Core.field_1577;
        arg0[1] = RT7Core.field_1578;
        arg0[2] = RT7Core.field_1579;
        arg0[3] = RT7Core.field_1580;
    }

    // 783 obf: bootstrap.bwh.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.field_1581 / RT7Core.field_1582;
    }

    // 783 obf: bootstrap.bwh._lta
    static method_806(): void {
        RT7Core.#field_5036.push([RT7Core.field_1577, RT7Core.field_1578, RT7Core.field_1581, RT7Core.field_1582]);
    }

    // 783 obf: bootstrap.bwh._ltb
    static method_807(): void {
        const var1 = RT7Core.#field_5036.pop();
        method_4392(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 783 obf: bootstrap.bwh._hih
    static method_191(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.field_1577 === -1) {
            return true;
        }
        if (arg0 > RT7Core.field_1579 || arg2 < RT7Core.field_1577 || arg1 > RT7Core.field_1580 || arg3 < RT7Core.field_1578) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bwh.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_5035) {
            field_5020!.enable(field_5020!.SCISSOR_TEST);
            RT7Core.#field_5035 = true;
        }
        field_5020!.scissor(RT7Core.field_1577, method_4390() - RT7Core.field_1580, RT7Core.field_1581, RT7Core.field_1582);
    }

    // 783 obf: bootstrap.bwh._ltc
    static method_809(): void {
        if (RT7Core.#field_5035) {
            field_5020!.disable(field_5020!.SCISSOR_TEST);
            RT7Core.#field_5035 = false;
        }
    }

    // 783 obf: bootstrap.bwh._ltd
    static method_712(): void {
        method_4379();
        method_4381();
    }

    // 783 obf: bootstrap.bwh._ltf
    static method_711(): void {
        method_4380();
        method_4382();
    }

    // 783 obf: bootstrap.bwh._lth
    static method_1558(): void {
        if (!RT7Core.#field_5038) {
            RT7Core.#field_5038 = true;
            field_5020!.enable(field_5020!.DEPTH_TEST);
        }
    }

    // 783 obf: bootstrap.bwh._lti
    static method_1559(): void {
        if (RT7Core.#field_5038) {
            RT7Core.#field_5038 = false;
            field_5020!.disable(field_5020!.DEPTH_TEST);
        }
    }

    // 783 obf: bootstrap.bwh._ltk
    static method_1005(): void {
        if (!RT7Core.#field_5037) {
            RT7Core.#field_5037 = true;
            field_5020!.depthMask(true);
        }
    }

    // 783 obf: bootstrap.bwh._ltm
    static method_1004(): void {
        if (RT7Core.#field_5037) {
            RT7Core.#field_5037 = false;
            field_5020!.depthMask(false);
        }
    }

    // 783 obf: bootstrap.bwh._lto
    static method_1226(): boolean {
        return RT7Core.#field_5037;
    }

    // 783 obf: bootstrap.bwh._ltq
    static method_1227(arg0: boolean): void {
        if (RT7Core.#field_5037 !== arg0) {
            RT7Core.#field_5037 = arg0;
            field_5020!.depthMask(arg0);
        }
    }

    // 783 obf: bootstrap.bwh._ltw
    // 783 obf: bootstrap.bwh.T
    static method_709(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_4387()) {
            throw new Error('1366 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_159: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1474: var1,
            field_1468: arg2,
            field_1469: arg3
        });
    }

    // 783 obf: bootstrap.bwh._fxp
    // 783 obf: bootstrap.bwh.j
    static method_1560(
        arg0: {
            // 783 obf: bootstrap._efv
            method_718: () => Texture2D;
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
        method_4383(arg0.method_718(), arg1, arg2, arg3, arg4, arg5);
    }

    // 783 obf: bootstrap.bwh.gl
    static gl: WebGLRenderingContext | null;

    // 783 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 783 obf: bootstrap.bwh._lry
    static field_215: typeof GUIManager;

    // 783 obf: bootstrap.bwh._lty
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 783 obf: bootstrap.bwh.bindTexture
    static bindTexture: (
        arg0: {
            // 783 obf: bootstrap._gmq
            field_140: number;
            // 783 obf: bootstrap._gmw
            field_144?: boolean;
            // 783 obf: bootstrap._gmy
            field_145?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 783 obf: bootstrap.bwh._lua
    static method_713: () => void;

    // 783 obf: bootstrap.bwh._ltx
    static method_805: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;

    // 783 obf: bootstrap.bwh._luj
    static method_1561: () => void;

    // 783 obf: bootstrap.bwh._luc
    static method_1295: () => void;

    // 783 obf: bootstrap.bwh._lue
    static method_1562: () => number;

    // 783 obf: bootstrap.bwh._lug
    static method_645: () => void;

    // 783 obf: bootstrap.bwh._lui
    static method_1563: () => number;

    // 783 obf: bootstrap.bwh._lul
    static method_1564: () => number;

    // 783 obf: bootstrap.bwh._lum
    static method_1096: () => void;

    // 783 obf: bootstrap.bwh._lun
    static method_1565: () => number;

    // 783 obf: bootstrap.bwh._luo
    static method_1532: () => void;

    // 783 obf: bootstrap.bwh._lup
    static method_1566: () => number;

    // 783 obf: bootstrap.bwh._luq
    static method_1097: (arg0: number) => void;

    // 783 obf: bootstrap.bwh._lur
    static method_1567: () => number;

    // 783 obf: bootstrap.bwh._lut
    static method_1568: (arg0: number) => void;

    // 783 obf: bootstrap.bwh._luu
    static method_1273: () => number;

    // 783 obf: bootstrap.bwh._luv
    static method_1569: () => void;

    // 783 obf: bootstrap.bwh._lux
    static method_1570: () => number;

    // 783 obf: bootstrap.bwh._luz
    static method_1571: (arg0: number) => void;

    // 783 obf: bootstrap.bwh._lvb
    static method_1572: () => number;

    // 783 obf: bootstrap.bwh._lvc
    static method_1573: () => void;

    // 783 obf: bootstrap.bwh._lve
    static method_1574: () => number;

    // 783 obf: bootstrap.bwh._lvf
    static method_1575: () => void;

    // 783 obf: bootstrap.bwh._jgc
    static method_1136: () => number;

    // 783 obf: bootstrap.bwh._llm
    static method_1265: () => number;

    // 783 obf: bootstrap.bwh._lvg
    static method_689: () => void;

    // 783 obf: bootstrap.bwh._lvi
    static method_688: () => void;

    // 783 obf: bootstrap.bwh._lvk
    static method_1576: () => number;

    // 783 obf: bootstrap.bwh._lvl
    static method_1577: () => number;

    // 783 obf: bootstrap.bwh._lvm
    static method_1578: (arg0: unknown) => void;

    // 783 obf: bootstrap.bwh._lvn
    static method_1579: () => void;

    // 783 obf: bootstrap.bwh._lvp
    static method_1580: () => unknown[];

    // 783 obf: bootstrap.bwh.n
    static readonly #method_4386 = RT7Core.method_173;

    // 783 obf: bootstrap.bwh.k
    static readonly #method_4387 = RT7Core.method_1318;

    // 783 obf: bootstrap.bwh.af
    static #field_5026: unknown = null;

    // 783 obf: bootstrap.bwh.ax
    static #field_5027 = 1;

    // 783 obf: bootstrap.bwh.c
    static #field_5028 = RT7Core.#field_5027;

    // 783 obf: bootstrap.bwh.r
    static #field_5029 = RT7Core.#field_5027;

    // 783 obf: bootstrap.bwh.q
    static #field_5030 = false;

    // 783 obf: bootstrap.bwh.az
    static #field_5031:
        | {
              // 783 obf: bootstrap._lqx
              method_1548: () => void;

              // 783 obf: bootstrap._lqy
              method_1549: () => void;
          }
        | undefined = undefined;

    // 783 obf: bootstrap.bwh.O
    static #field_5032: (() => unknown) | undefined = undefined;

    // 783 obf: bootstrap.bwh.F
    static #field_5033 = false;

    // 783 obf: bootstrap.bwh.P
    static readonly #field_5034 = new Array<number[]>();

    // 783 obf: bootstrap.bwh.aC
    static #field_5035 = false;

    // 783 obf: bootstrap.bwh.t
    static readonly #field_5036 = new Array<number[]>();

    // 783 obf: bootstrap.bwh.B
    static #field_5037 = false;

    // 783 obf: bootstrap.bwh.o
    static #field_5038 = false;
}
// 783 obf: bootstrap.bwh.a
let field_5039 = 0;
// 783 obf: bootstrap.bwh.b
let field_5040 = 0;
// 783 obf: bootstrap.bwh.z
let field_5041 = 0;
// 783 obf: bootstrap.bwh.C
let field_5042 = 0;
// 783 obf: bootstrap.bwh.s
let field_5043 = 0;
// 783 obf: bootstrap.bwh.m
let field_5044 = 0;
// 783 obf: bootstrap.bwh.D
let field_5045 = 0;
// 783 obf: bootstrap.bwh.J
let field_5046 = 0;
// 783 obf: bootstrap.bwh.E
let field_5047 = 0;
// 783 obf: bootstrap.bwh.aa
let field_5048 = 0;
// 783 obf: bootstrap.bwh.x
let field_5049 = 0;
// 783 obf: bootstrap.bwh.h
let field_5050 = 0;
// 783 obf: bootstrap.bwh.M
let field_5051 = 0;
// 783 obf: bootstrap.bwh.u
let field_5052 = -1;
// 783 obf: bootstrap.bwh.aF
let field_5053 = -1;
// 783 obf: bootstrap.bwh.g
const field_5054 = mat4.create();
// 783 obf: bootstrap.bwh.aj
let field_5055: ScreenQuad | undefined = undefined;

// 783 obf: bootstrap.bwh.e
method_4377 = (arg0): void => {
    arg0.preventDefault();
    field_5021 = true;
};

// 783 obf: bootstrap.bwh.K
method_4378 = (arg0?: unknown): void => {};

// 783 obf: bootstrap.bwh.ay
const method_4391 = RT7Core.method_710;

// 783 obf: bootstrap.bwh.aq
const field_5056 = {
    // 783 obf: bootstrap.bwh.width
    width: 0,
    // 783 obf: bootstrap.bwh.height
    height: 0
};

// 783 obf: bootstrap.bwh.G
const method_4392 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.field_1577 || arg1 !== RT7Core.field_1578 || arg2 !== RT7Core.field_1581 || arg3 !== RT7Core.field_1582) {
        if (arg4 || RT7Core.field_1577 === -1) {
            RT7Core.field_1577 = arg0;
            RT7Core.field_1578 = arg1;
            RT7Core.field_1579 = arg0 + arg2;
            RT7Core.field_1580 = arg1 + arg3;
        } else {
            RT7Core.field_1577 = Math.max(RT7Core.field_1577, arg0);
            RT7Core.field_1578 = Math.max(RT7Core.field_1578, arg1);
            RT7Core.field_1579 = Math.min(RT7Core.field_1579, arg0 + arg2);
            RT7Core.field_1580 = Math.min(RT7Core.field_1580, arg1 + arg3);
        }
        RT7Core.field_1581 = RT7Core.field_1579 - RT7Core.field_1577;
        RT7Core.field_1582 = RT7Core.field_1580 - RT7Core.field_1578;
    }
};

// 783 obf: bootstrap.bwh.aH
const method_4393 = RT7Core.enableScissorTest;

// 783 obf: bootstrap.bwh.ao
const method_4394 = RT7Core.method_809;

// 783 obf: bootstrap.bwh.an
const method_4395 = RT7Core.method_712;

// 783 obf: bootstrap.bwh.al
const method_4396 = RT7Core.method_711;

// 783 obf: bootstrap.bwh.ai
method_4379 = RT7Core.method_1558;

// 783 obf: bootstrap.bwh.ag
method_4380 = RT7Core.method_1559;

// 783 obf: bootstrap.bwh.ae
method_4381 = RT7Core.method_1005;

// 783 obf: bootstrap.bwh.ad
method_4382 = RT7Core.method_1004;

// 783 obf: bootstrap.bwh.ac
const method_4397 = RT7Core.method_1226;

// 783 obf: bootstrap.bwh.X
const method_4398 = RT7Core.method_1227;

// 783 obf: bootstrap.bwh.S
method_4383 = (arg0, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.method_711();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_4389();
    const var4 = method_4390();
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
            field_5055!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_5055!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_5055!.set(0, 0, var1, var2);
    }
    field_5055!.bind();
    const var9 = ShaderManager.method_682(ShaderType.field_886.id, undefined);
    ShaderManager.method_695(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_5054);
    const var10 = RT7Core.bindTexture(TextureUnits.field_152, arg0.method_180(), field_5020!.TEXTURE_2D);
    field_5020!.uniform1i(var9.method_658(ShaderElement.field_276.id)!, var10);
    method_4391(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_658(ShaderElement.field_229.id)!, false, field_5054);
    RT7Core.gl!.vertexAttribPointer(var9.method_660(ShaderElement.field_348.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.method_660(ShaderElement.field_355.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.method_712();
    RT7Core.method_713();
};
// 783 obf: bootstrap.bwh._ltx
RT7Core.method_805 = method_4383;

// 783 obf: bootstrap.bwh.Q
const method_4401 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_5052 = arg0.getWidth();
        field_5053 = arg0.getHeight();
        field_5020!.bindFramebuffer(field_5020!.FRAMEBUFFER, arg0.method_905()!);
    } else {
        field_5052 = field_5053 = -1;
        field_5020!.bindFramebuffer(field_5020!.FRAMEBUFFER, null);
    }
};
// 783 obf: bootstrap.bwh._lty
RT7Core.bindOnscreenFramebuffer = method_4401;
// 783 obf: bootstrap.bwh.R
let field_5057: number | undefined = undefined;
// 783 obf: bootstrap.bwh.f
const field_5058 = new Array<boolean | undefined>(TextureUnits.field_137);
// 783 obf: bootstrap.bwh.v
const field_5059 = new Array<WebGLTexture | null>(TextureUnits.field_137);
// 783 obf: bootstrap.bwh.d
const field_5060 = new Array<number>(TextureUnits.field_137);

// 783 obf: bootstrap.bwh.A
method_4384 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.method_184();
    for (let var2 = 0; var2 < TextureUnits.field_137; var2++) {
        field_5020!.activeTexture(field_5020!.TEXTURE0 + var2);
        field_5020!.bindTexture(field_5020!.TEXTURE_2D, var1.method_180());
    }
};

// 783 obf: bootstrap.bwh.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 783 obf: bootstrap._gmq
        field_140: number;
        // 783 obf: bootstrap._gmw
        field_144?: boolean;
        // 783 obf: bootstrap._gmy
        field_145?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.field_140;
    if (field_5059[var1] === arg1 && field_5060[var1] === arg2) {
        if (arg1 === undefined) {
            field_5058[var1] = undefined;
        } else if (arg0.field_144 !== true) {
            field_5058[var1] = false;
        }

        if (field_5057 !== var1 && arg0.field_145) {
            field_5020!.activeTexture(field_5020!.TEXTURE0 + var1);
            field_5057 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.field_137; var2++) {
        if (field_5059[var2] === arg1 && field_5060[var2] === arg2) {
            if (arg1 === undefined) {
                field_5058[var2] = undefined;
            } else if (arg0.field_144 !== true) {
                field_5058[var2] = false;
            }

            if (field_5057 !== var2 && arg0.field_145) {
                field_5020!.activeTexture(field_5020!.TEXTURE0 + var2);
                field_5057 = var2;
            }
            return var2;
        }
    }
    if (field_5058[var1] === undefined) {
        field_5020!.activeTexture(field_5020!.TEXTURE0 + var1);
        field_5057 = var1;
        field_5020!.bindTexture(arg2, arg1);
        field_5059[var1] = arg1;
        field_5060[var1] = arg2;
        if (arg1 === undefined) {
            field_5058[var1] = undefined;
        } else if (arg0.field_144 !== true) {
            field_5058[var1] = false;
        }

        RT7Core.method_1561();
        return var1;
    }
    for (let var3: number = TextureUnits.field_138; var3 < TextureUnits.field_137; var3++) {
        if (field_5058[var3] === undefined) {
            field_5020!.activeTexture(field_5020!.TEXTURE0 + var3);
            field_5057 = var3;
            field_5020!.bindTexture(arg2, arg1);
            field_5059[var3] = arg1;
            field_5060[var3] = arg2;
            if (arg1 === undefined) {
                field_5058[var1] = undefined;
            } else if (arg0.field_144 !== true) {
                field_5058[var3] = false;
            }

            RT7Core.method_1561();
            return var3;
        }
    }
    throw new Error('1367 ');
};

// 783 obf: bootstrap.bwh._lua
RT7Core.method_713 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.field_137; var1++) {
        field_5058[var1] = undefined;
    }
};

// 783 obf: bootstrap.bwh.I
method_4385 = (): void => {
    TextureManager.method_821();
};

// 783 obf: bootstrap.bwh._luc
RT7Core.method_1295 = (): void => {
    field_5039++;
};

// 783 obf: bootstrap.bwh._lue
RT7Core.method_1562 = (): number => {
    return field_5039;
};

// 783 obf: bootstrap.bwh._lug
RT7Core.method_645 = (): void => {
    field_5040++;
};

// 783 obf: bootstrap.bwh._lui
RT7Core.method_1563 = (): number => {
    return field_5040;
};

// 783 obf: bootstrap.bwh._luj
RT7Core.method_1561 = (): void => {
    field_5041++;
};

// 783 obf: bootstrap.bwh._lul
RT7Core.method_1564 = (): number => {
    return field_5041;
};

// 783 obf: bootstrap.bwh._lum
RT7Core.method_1096 = (): void => {
    field_5042++;
};

// 783 obf: bootstrap.bwh._lun
RT7Core.method_1565 = (): number => {
    return field_5042;
};

// 783 obf: bootstrap.bwh._luo
RT7Core.method_1532 = (): void => {
    field_5043++;
};

// 783 obf: bootstrap.bwh._lup
RT7Core.method_1566 = (): number => {
    return field_5043;
};

// 783 obf: bootstrap.bwh._luq
RT7Core.method_1097 = (arg0: number): void => {
    field_5044 += arg0;
};

// 783 obf: bootstrap.bwh._lur
RT7Core.method_1567 = (): number => {
    return field_5044;
};

// 783 obf: bootstrap.bwh._lut
RT7Core.method_1568 = (arg0: number): void => {
    field_5045 += arg0;
};

// 783 obf: bootstrap.bwh._luu
RT7Core.method_1273 = (): number => {
    return field_5045;
};

// 783 obf: bootstrap.bwh._luv
RT7Core.method_1569 = (): void => {
    field_5046++;
};

// 783 obf: bootstrap.bwh._lux
RT7Core.method_1570 = (): number => {
    return field_5046;
};

// 783 obf: bootstrap.bwh._luz
RT7Core.method_1571 = (arg0: number): void => {
    field_5047 += arg0;
};

// 783 obf: bootstrap.bwh._lvb
RT7Core.method_1572 = (): number => {
    return field_5047;
};

// 783 obf: bootstrap.bwh._lvc
RT7Core.method_1573 = (): void => {
    field_5048++;
};

// 783 obf: bootstrap.bwh._lve
RT7Core.method_1574 = (): number => {
    return field_5048;
};

// 783 obf: bootstrap.bwh._lvf
RT7Core.method_1575 = (): void => {
    field_5049++;
};

// 783 obf: bootstrap.bwh._jgc
RT7Core.method_1136 = (): number => {
    return field_5049;
};

// 783 obf: bootstrap.bwh._llm
RT7Core.method_1265 = (): number => {
    return ParticleManager.method_1265();
};

// 783 obf: bootstrap.bwh._lvg
RT7Core.method_689 = (): void => {
    field_5050++;
};

// 783 obf: bootstrap.bwh._lvi
RT7Core.method_688 = (): void => {
    field_5051++;
};

// 783 obf: bootstrap.bwh._lvk
RT7Core.method_1576 = (): number => {
    return field_5050;
};

// 783 obf: bootstrap.bwh._lvl
RT7Core.method_1577 = (): number => {
    return field_5051;
};
// 783 obf: bootstrap.bwh.Z
const field_5061 = new Array<unknown>(0);

// 783 obf: bootstrap.bwh._lvm
RT7Core.method_1578 = (arg0: unknown): void => {
    field_5061.push(arg0);
};

// 783 obf: bootstrap.bwh._lvn
RT7Core.method_1579 = (): void => {
    field_5061.length = 0;
};

// 783 obf: bootstrap.bwh._lvp
RT7Core.method_1580 = () => {
    return field_5061;
};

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

// 831 obf: bootstrap.bsn.d
let method_4441: (arg0: {
    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.bsn.ak
let method_4442: (arg0?: unknown) => void;
// 831 obf: bootstrap.bsn.r
let method_4443: () => void;
// 831 obf: bootstrap.bsn.o
let method_4444: () => void;
// 831 obf: bootstrap.bsn.n
let method_4445: () => void;
// 831 obf: bootstrap.bsn.k
let method_4446: () => void;
// 831 obf: bootstrap.bsn.g
let method_4447: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 831 obf: bootstrap.bsn.ac
let method_4448: () => void;
// 831 obf: bootstrap.bsn.ai
let method_4449: () => void;

// Candidate method: _mji = setViewport
// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.bsn.ah
let field_5078 = null;
// 831 obf: bootstrap.bsn.X
let field_5079 = undefined;
// 831 obf: bootstrap.bsn.W
let field_5080 = undefined;
// 831 obf: bootstrap.bsn.V
let field_5081 = undefined;
// 831 obf: bootstrap.bsn.T
let field_5082 = undefined;
// 831 obf: bootstrap.bsn.O
let field_5083 = undefined;
// 831 obf: bootstrap.bsn.aa
let field_5084 = undefined;
// 831 obf: bootstrap.bsn.Z
let field_5085 = undefined;
// 831 obf: bootstrap.bsn.Y
let field_5086 = undefined;
// 831 obf: bootstrap.bsn.M
let field_5087 = undefined;
// 831 obf: bootstrap.bsn.K
let field_5088 = undefined;
// 831 obf: bootstrap.bsn.J
let field_5089 = undefined;
// 831 obf: bootstrap.bsn.H
let field_5090 = -1;
// 831 obf: bootstrap.bsn.F
let field_5091 = -1;
// 831 obf: bootstrap.bsn.aF
let field_5092: {
    // 831 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 831 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 831 obf: bootstrap.bsn.aB
let field_5093: {
    // 831 obf: bootstrap.getContext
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
    // 831 obf: bootstrap.width
    width: number;
    // 831 obf: bootstrap.height
    height: number;

    // 831 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 831 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 831 obf: bootstrap.bsn.av
let field_5094: WebGLRenderingContext | null = null;
// 831 obf: bootstrap.bsn.am
let field_5095 = false;
// 831 obf: bootstrap.bsn.ao
let field_5096: {
    // 831 obf: bootstrap.data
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
    // 831 obf: bootstrap.supported
    supported: unknown;
};
// 831 obf: bootstrap.bsn.aJ
let field_5097: OES_vertex_array_object | null | undefined = undefined;

// 831 obf: bootstrap.bsn.S
const field_5098 = undefined;

// 831 obf: bootstrap.bsn.U
const method_4453 = (): number => {
    if (field_5126 !== -1) {
        return field_5126;
    }
    return field_5093!.width;
};

// 831 obf: bootstrap.bsn.P
const method_4454 = (): number => {
    if (field_5127 !== -1) {
        return field_5127;
    }
    return field_5093!.height;
};

// 831 obf: bootstrap.bsn.aH
// 831 obf: bootstrap.bsn
export class RT7Core {
    private constructor() {}

    // 831 obf: bootstrap.bsn._mgq
    static method_1099(): boolean {
        return field_5096.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 831 obf: bootstrap.bsn._mgr
    static method_840(): OES_vertex_array_object | null | undefined {
        return field_5097;
    }

    // 831 obf: bootstrap.bsn._mgs
    static method_1100(): boolean {
        return field_5096.data.extensions.OES_element_index_uint !== undefined;
    }

    // 831 obf: bootstrap.bsn._mgu
    static method_435(): boolean {
        return (
            field_5096.data.extensions.OES_texture_float !== undefined && field_5096.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 831 obf: bootstrap.bsn._mgv
    static method_1101(): boolean {
        return RT7Core.#method_4450() && field_5096.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 831 obf: bootstrap.bsn.aw
    // 831 obf: bootstrap.bsn._mgw
    static method_521(): boolean {
        return (
            field_5096.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_5096.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 831 obf: bootstrap.bsn._mgy
    static method_438(): boolean {
        return RT7Core.#field_5100 !== null;
    }

    // 831 obf: bootstrap.bsn._mha
    static method_440(): number {
        return RT7Core.#field_5101;
    }

    // 831 obf: bootstrap.bsn._mhc
    static method_1102(): number {
        return RT7Core.#field_5102;
    }

    // 831 obf: bootstrap.bsn._mhd
    static method_441(): number {
        return RT7Core.#field_5103;
    }

    // 831 obf: bootstrap.bsn._mhf
    static method_1103(arg0: number): void {
        RT7Core.#field_5103 = Math.max(RT7Core.#field_5101, Math.min(RT7Core.#field_5102, arg0));
        method_4449();
    }

    // 831 obf: bootstrap.bsn._mhh
    static method_437(): boolean {
        return RT7Core.#field_5104;
    }

    // 831 obf: bootstrap.bsn._mhi
    static method_1104(arg0: boolean): void {
        RT7Core.#field_5104 = arg0;
        method_4449();
    }

    // 831 obf: bootstrap.bsn._mhj
    static method_439(): unknown {
        return RT7Core.#field_5100;
    }

    // 831 obf: bootstrap.bsn._mhk
    static method_1105(): boolean {
        return field_5096.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 831 obf: bootstrap.bsn._mhm
    static method_1106(): void {
        if (RT7Core.#field_5105 !== undefined) {
            RT7Core.#field_5105.method_1106();
        } else {
            throw new Error('471 ');
        }
    }

    // 831 obf: bootstrap.bsn._mhn
    static method_1107(): void {
        if (RT7Core.#field_5105 !== undefined) {
            RT7Core.#field_5105.method_1107();
        } else {
            throw new Error('472 ');
        }
    }

    // 831 obf: bootstrap.bsn._mhp
    static method_334(): number {
        return field_5096.data.params.maxTextureSize;
    }

    // 831 obf: bootstrap.bsn._mhr
    static field_1534: number = -1;

    // 831 obf: bootstrap.bsn._mht
    static field_1535: number = -1;

    // 831 obf: bootstrap.bsn.viewportWidth
    static viewportWidth: number = -1;

    // 831 obf: bootstrap.bsn.viewportHeight
    static viewportHeight: number = -1;

    // 831 obf: bootstrap.bsn._mhu
    static field_1536: number = -1;

    // 831 obf: bootstrap.bsn._mhv
    static field_1537: number = -1;

    // 831 obf: bootstrap.bsn._mhx
    static field_1538: number = -1;

    // 831 obf: bootstrap.bsn._mhz
    static field_1539: number = -1;

    // 831 obf: bootstrap.bsn._mib
    static field_1540: number = -1;

    // 831 obf: bootstrap.bsn._mic
    static field_1541: number = -1;

    // 831 obf: bootstrap.bsn._mid
    static field_1348: number = 0;

    // 831 obf: bootstrap.bsn.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.field_1348 = arg0 ? field_5094!.LINE_STRIP : field_5094!.TRIANGLES;
    }

    // 831 obf: bootstrap.bsn._mif
    static method_1108(): boolean {
        return RT7Core.field_1348 === field_5094!.LINE_STRIP;
    }

    // 831 obf: bootstrap.bsn._mih
    static field_1542: boolean = false;

    // 831 obf: bootstrap.bsn._mij
    static method_1109(arg0: boolean): void {
        RT7Core.field_1542 = arg0;
    }

    // 831 obf: bootstrap.bsn._mil
    static method_1031(): boolean {
        return RT7Core.field_1542;
    }

    // 831 obf: bootstrap.bsn._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 831 obf: bootstrap._cqw
        field_1333: unknown;
        // 831 obf: bootstrap._cqy
        field_1334: unknown;
        // 831 obf: bootstrap._cqz
        field_1529: unknown;
        // 831 obf: bootstrap._cra
        field_1335: unknown;
        // 831 obf: bootstrap._cre
        field_1530: unknown;
        // 831 obf: bootstrap._mio
        field_1531: unknown;
        // 831 obf: bootstrap._mip
        field_1527: unknown;
        // 831 obf: bootstrap._mir
        field_1528: unknown;
        // 831 obf: bootstrap._crh
        field_1250: unknown;
        // 831 obf: bootstrap._crj
        field_1167: unknown;
        // 831 obf: bootstrap._crl
        field_1487: unknown;
        // 831 obf: bootstrap._crm
        field_1488: number;
        // 831 obf: bootstrap._crn
        field_1489: number;
        // 831 obf: bootstrap._cru
        field_1532: unknown;
        // 831 obf: bootstrap._cqu
        field_1533: boolean;
        // 831 obf: bootstrap.antialias
        antialias: boolean;
        // 831 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 831 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 831 mapped synthetic member
        supersampling: unknown;
        // 831 obf: bootstrap._cro
        field_1024: boolean;
        // 831 obf: bootstrap._crq
        field_1025: unknown;
        // 831 obf: bootstrap._crs
        field_1026: unknown;
    }): void {
        field_5078 = arg0.js5ResourceProvider;
        field_5079 = arg0.field_1333;
        field_5080 = arg0.field_1334;
        field_5081 = arg0.field_1529;
        field_5082 = arg0.field_1335;
        field_5083 = arg0.field_1530;
        field_5084 = arg0.field_1531;
        field_5085 = arg0.field_1527;
        field_5086 = arg0.field_1528;
        field_5087 = arg0.field_1250;
        field_5088 = arg0.field_1167;
        field_5089 = arg0.field_1487;
        field_5090 = arg0.field_1488;
        field_5091 = arg0.field_1489;
        RT7Core.#field_5106 = arg0.field_1532 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1533) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_5096 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 831 obf: bootstrap.data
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
                    // 831 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_5096.supported) {
            throw new Error('473 ');
        }
        field_5092 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_5093 as
            | {
                  // 831 obf: bootstrap.getContext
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
                  // 831 obf: bootstrap.width
                  width: number;
                  // 831 obf: bootstrap.height
                  height: number;

                  // 831 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 831 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_5094 = field_5093!.getContext('webgl', var1) || field_5093!.getContext('experimental-webgl', var1);
        field_5093!.width = field_5092!.offsetWidth;
        field_5093!.height = field_5092!.offsetHeight;
        RT7Core.gl = field_5094;
        const viewportLimits = field_5094!.getParameter(field_5094!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_5094!.getParameter(field_5094!.MAX_TEXTURE_SIZE),
            field_5094!.getParameter(field_5094!.MAX_RENDERBUFFER_SIZE),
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
        field_5093!.addEventListener('webglcontextlost', method_4441);
        field_5093!.addEventListener('webglcontextrestored', method_4442);
        RT7Core.method_452(0, 0, field_5093!.width, field_5093!.height);
        field_5097 = field_5094!.getExtension('OES_vertex_array_object');
        if (field_5097 === null) {
            field_5097 = undefined;
        }
        field_5094!.getExtension('OES_element_index_uint');
        field_5094!.getExtension('OES_texture_float');
        field_5094!.getExtension('OES_texture_float_linear');
        field_5094!.getExtension('WEBGL_color_buffer_float');
        field_5094!.getExtension('OES_standard_derivatives');
        field_5094!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_5094!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_5105 as
            | {
                  // 831 obf: bootstrap._mhm
                  method_1106: () => void;

                  // 831 obf: bootstrap._mhn
                  method_1107: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_5094!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_5105 === null) {
            RT7Core.#field_5105 = undefined;
        }
        if (field_5096.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_5102 = field_5096.data.params.anisotropyMax;
            RT7Core.#field_5100 =
                field_5094!.getExtension('EXT_texture_filter_anisotropic') ||
                field_5094!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_5094!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_5102 > 1) {
                RT7Core.#field_5104 = true;
                RT7Core.#field_5101 = Math.min(RT7Core.#field_5101, RT7Core.#field_5102);
            } else {
                RT7Core.#field_5104 = false;
            }
        }
        field_5129 = new ScreenQuad(this);
        RenderResourceTracker.method_21();
        (
            ShaderManager.method_21 as ((arg0: {
                field_936: typeof RT7Core;
                field_1024: boolean;
                field_1025: unknown;
                field_1026: unknown;
            }) => void) &
                typeof ShaderManager.method_21
        )({
            field_936: RT7Core,
            field_1024: arg0.field_1024,
            field_1025: arg0.field_1025,
            field_1026: arg0.field_1026
        });
        DrawCommandPool.method_21();
        EffectListPool.method_21();
        (
            MaterialManager.method_21 as ((arg0: { js5ResourceProvider: unknown; field_1250: unknown }) => void) &
                typeof MaterialManager.method_21
        )({
            js5ResourceProvider: field_5078,
            field_1250: field_5087
        });
        (
            TextureManager.method_21 as ((arg0: {
                field_936: typeof RT7Core;
                js5ResourceProvider: unknown;
                field_1333: unknown;
                field_1334: unknown;
                field_1335: unknown;
            }) => void) &
                typeof TextureManager.method_21
        )({
            field_936: RT7Core,
            js5ResourceProvider: field_5078,
            field_1333: field_5079,
            field_1334: field_5080,
            field_1335: field_5082
        });
        (
            ParticleManager.method_21 as ((arg0: {
                js5ResourceProvider: unknown;
                field_1487: unknown;
                field_1488: number;
                field_1489: number;
            }) => void) &
                typeof ParticleManager.method_21
        )({
            js5ResourceProvider: field_5078,
            field_1487: field_5089,
            field_1488: field_5090,
            field_1489: field_5091
        });
        (
            BillboardManager.method_21 as ((arg0: { js5ResourceProvider: unknown; field_1167: unknown }) => void) &
                typeof BillboardManager.method_21
        )({
            js5ResourceProvider: field_5078,
            field_1167: field_5088
        });
        EffectManager.method_21({
            field_936: RT7Core,
            js5ResourceProvider: field_5078
        });
        (GUIManager.method_21 as ((arg0: unknown) => void) & typeof GUIManager.method_21)({
            field_936: RT7Core,
            field_1252: TextureManager
        });
        RT7Core.field_1543 = GUIManager;
        (
            AnimationManager.method_21 as ((arg0: { js5ResourceProvider: unknown; field_1527: unknown; field_1528: unknown }) => void) &
                typeof AnimationManager.method_21
        )({
            js5ResourceProvider: field_5078,
            field_1527: field_5085,
            field_1528: field_5086
        });
        (ReflectionManager.method_21 as ((arg0: { field_936: typeof RT7Core }) => void) & typeof ReflectionManager.method_21)({
            field_936: RT7Core
        });
        RT7Core.field_1348 = field_5094!.TRIANGLES;
        field_5094!.enable(field_5094!.CULL_FACE);
        field_5094!.cullFace(field_5094!.BACK);
        field_5094!.depthMask(false);
        field_5094!.disable(field_5094!.DEPTH_TEST);
        RT7Core.#field_5111 = false;
        RT7Core.#field_5112 = false;
        this.method_1104(false);
        method_4448();
    }

    // 831 obf: bootstrap.bsn._jxq
    static resetPool(): void {
        DrawCommandPool.resetPool();
        EffectListPool.resetPool();
        ShaderManager.resetPool();
    }

    // 831 obf: bootstrap.bsn._sg
    static method_434(): void {
        RenderResourceTracker.service();
        if (field_5093!.width !== field_5092!.offsetWidth) {
            field_5093!.width = field_5092!.offsetWidth;
        }
        if (field_5093!.height !== field_5092!.offsetHeight) {
            field_5093!.height = field_5092!.offsetHeight;
        }
        ShaderManager.method_434();
        MaterialManager.method_434();
        TextureManager.method_434();
        ParticleManager.method_434();
        BillboardManager.method_434();
    }

    // 831 obf: bootstrap.bsn._iv
    static mainDraw(): void {
        DrawCommandPool.method_457();
        EffectListPool.method_458();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 831 obf: bootstrap.bsn._miu
    static method_1110(): void {
        field_5113 = 0;
        field_5114 = 0;
        field_5115 = 0;
        field_5116 = 0;
        field_5117 = 0;
        field_5118 = 0;
        field_5119 = 0;
        field_5120 = 0;
        field_5121 = 0;
        field_5122 = 0;
        field_5123 = 0;
        field_5124 = 0;
        field_5125 = 0;
    }

    // 831 obf: bootstrap.bsn._miw
    static method_1111(): void {
        if (field_5095) {
            if (RT7Core.#field_5106 !== undefined) {
                RT7Core.#field_5106();
            } else {
                throw new Error('474 ');
            }
        }
    }

    // 831 obf: bootstrap.bsn._miy
    static readonly getCanvasWidth: () => number = method_4453;

    // 831 obf: bootstrap.bsn._mja
    static readonly getCanvasHeight: () => number = method_4454;

    // 831 obf: bootstrap.bsn._mjb
    static method_1112(): void {
        RT7Core.method_1113();
        RT7Core.method_764();
    }

    // 831 obf: bootstrap.bsn._mjd
    static method_1114(): void {
        RT7Core.method_765();
        RT7Core.method_1115();
    }

    // 831 obf: bootstrap.bsn._mjf
    static method_845(): boolean {
        return RT7Core.#field_5107;
    }

    // 831 obf: bootstrap.bsn._mjh
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_5107 !== arg0) {
            if (arg0) {
                field_5094!.enable(field_5094!.BLEND);
                field_5094!.blendEquationSeparate(field_5094!.FUNC_ADD, field_5094!.FUNC_ADD);
                field_5094!.blendFuncSeparate(
                    field_5094!.SRC_ALPHA,
                    field_5094!.ONE_MINUS_SRC_ALPHA,
                    field_5094!.ONE,
                    field_5094!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_5094!.disable(field_5094!.BLEND);
            }
            RT7Core.#field_5107 = arg0;
        }
    }

    // 831 obf: bootstrap.bsn._mji
    static method_452(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.field_1534 = arg0;
        RT7Core.field_1535 = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_4454() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 831 obf: bootstrap.bsn._mjj
    static method_1113(): void {
        RT7Core.#field_5108.push([RT7Core.field_1534, RT7Core.field_1535, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 831 obf: bootstrap.bsn._mjk
    static method_1115(): void {
        const var1 = RT7Core.#field_5108.pop();
        RT7Core.method_452(var1![0], var1![1], var1![2], var1![3]);
    }

    // 831 obf: bootstrap.bsn._mjm
    static method_1116(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 831 obf: bootstrap.bsn._mjo
    static method_924(): { width: number; height: number } {
        field_5130.width = RT7Core.viewportWidth;
        field_5130.height = RT7Core.viewportHeight;
        return field_5130;
    }

    // 831 obf: bootstrap.bsn._mjp
    static method_766(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4456(arg0, arg1, arg2, arg3, true);
    }

    // 831 obf: bootstrap.bsn._mjq
    static method_1117(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4456(arg0, arg1, arg2, arg3, false);
    }

    // 831 obf: bootstrap.bsn._mjr
    static method_1081(arg0: number[]): void {
        arg0[0] = RT7Core.field_1536;
        arg0[1] = RT7Core.field_1537;
        arg0[2] = RT7Core.field_1538;
        arg0[3] = RT7Core.field_1539;
    }

    // 831 obf: bootstrap.bsn.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.field_1540 / RT7Core.field_1541;
    }

    // 831 obf: bootstrap.bsn._mjs
    static method_764(): void {
        RT7Core.#field_5110.push([RT7Core.field_1536, RT7Core.field_1537, RT7Core.field_1540, RT7Core.field_1541]);
    }

    // 831 obf: bootstrap.bsn._mju
    static method_765(): void {
        const var1 = RT7Core.#field_5110.pop();
        method_4456(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 831 obf: bootstrap.bsn._hql
    static method_1080(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.field_1536 === -1) {
            return true;
        }
        if (arg0 > RT7Core.field_1538 || arg2 < RT7Core.field_1536 || arg1 > RT7Core.field_1539 || arg3 < RT7Core.field_1537) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.bsn.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_5109) {
            field_5094!.enable(field_5094!.SCISSOR_TEST);
            RT7Core.#field_5109 = true;
        }
        field_5094!.scissor(RT7Core.field_1536, method_4454() - RT7Core.field_1539, RT7Core.field_1540, RT7Core.field_1541);
    }

    // 831 obf: bootstrap.bsn._mjv
    static method_519(): void {
        if (RT7Core.#field_5109) {
            field_5094!.disable(field_5094!.SCISSOR_TEST);
            RT7Core.#field_5109 = false;
        }
    }

    // 831 obf: bootstrap.bsn._mjx
    static method_479(): void {
        method_4443();
        method_4445();
    }

    // 831 obf: bootstrap.bsn._mjz
    static method_478(): void {
        method_4444();
        method_4446();
    }

    // 831 obf: bootstrap.bsn._mkb
    static method_1118(): void {
        if (!RT7Core.#field_5112) {
            RT7Core.#field_5112 = true;
            field_5094!.enable(field_5094!.DEPTH_TEST);
        }
    }

    // 831 obf: bootstrap.bsn._mkd
    static method_1119(): void {
        if (RT7Core.#field_5112) {
            RT7Core.#field_5112 = false;
            field_5094!.disable(field_5094!.DEPTH_TEST);
        }
    }

    // 831 obf: bootstrap.bsn._mke
    static method_565(): void {
        if (!RT7Core.#field_5111) {
            RT7Core.#field_5111 = true;
            field_5094!.depthMask(true);
        }
    }

    // 831 obf: bootstrap.bsn._mkf
    static method_564(): void {
        if (RT7Core.#field_5111) {
            RT7Core.#field_5111 = false;
            field_5094!.depthMask(false);
        }
    }

    // 831 obf: bootstrap.bsn._mkg
    static method_846(): boolean {
        return RT7Core.#field_5111;
    }

    // 831 obf: bootstrap.bsn._mki
    static method_847(arg0: boolean): void {
        if (RT7Core.#field_5111 !== arg0) {
            RT7Core.#field_5111 = arg0;
            field_5094!.depthMask(arg0);
        }
    }

    // 831 obf: bootstrap.bsn._mko
    // 831 obf: bootstrap.bsn.h
    static method_450(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_4451()) {
            throw new Error('475 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_936: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1134: var1,
            field_1129: arg2,
            field_1130: arg3
        });
    }

    // 831 obf: bootstrap.bsn._gee
    // 831 obf: bootstrap.bsn.L
    static method_1120(
        arg0: {
            // 831 obf: bootstrap._elg
            method_451: () => Texture2D;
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
        method_4447(arg0.method_451(), arg1, arg2, arg3, arg4, arg5);
    }

    // 831 obf: bootstrap.bsn.gl
    static gl: WebGLRenderingContext | null;

    // 831 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 831 obf: bootstrap.bsn._mit
    static field_1543: typeof GUIManager;

    // 831 obf: bootstrap.bsn._mkr
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 831 obf: bootstrap.bsn.bindTexture
    static bindTexture: (
        arg0: {
            // 831 obf: bootstrap._gvp
            field_1030: number;
            // 831 obf: bootstrap._gvw
            field_1034?: boolean;
            // 831 obf: bootstrap._gvx
            field_1035?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 831 obf: bootstrap.bsn._mks
    static method_484: () => void;

    // 831 obf: bootstrap.bsn._mkq
    static method_763: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;

    // 831 obf: bootstrap.bsn._mla
    static method_1121: () => void;

    // 831 obf: bootstrap.bsn._mkt
    static method_1032: () => void;

    // 831 obf: bootstrap.bsn._mkv
    static method_1122: () => number;

    // 831 obf: bootstrap.bsn._mkw
    static method_397: () => void;

    // 831 obf: bootstrap.bsn._mky
    static method_1123: () => number;

    // 831 obf: bootstrap.bsn._mlb
    static method_1124: () => number;

    // 831 obf: bootstrap.bsn._mld
    static method_841: () => void;

    // 831 obf: bootstrap.bsn._mle
    static method_1125: () => number;

    // 831 obf: bootstrap.bsn._mlf
    static method_1082: () => void;

    // 831 obf: bootstrap.bsn._mlh
    static method_1126: () => number;

    // 831 obf: bootstrap.bsn._mli
    static method_842: (arg0: number) => void;

    // 831 obf: bootstrap.bsn._mlj
    static method_1127: () => number;

    // 831 obf: bootstrap.bsn._mll
    static method_1128: (arg0: number) => void;

    // 831 obf: bootstrap.bsn._mlm
    static method_988: () => number;

    // 831 obf: bootstrap.bsn._mln
    static method_1129: () => void;

    // 831 obf: bootstrap.bsn._mlp
    static method_1130: () => number;

    // 831 obf: bootstrap.bsn._mlr
    static method_1131: (arg0: number) => void;

    // 831 obf: bootstrap.bsn._mls
    static method_1132: () => number;

    // 831 obf: bootstrap.bsn._mlu
    static method_1133: () => void;

    // 831 obf: bootstrap.bsn._mlw
    static method_1134: () => number;

    // 831 obf: bootstrap.bsn._mlx
    static method_1135: () => void;

    // 831 obf: bootstrap.bsn._jtb
    static method_331: () => number;

    // 831 obf: bootstrap.bsn._mbv
    static method_980: () => number;

    // 831 obf: bootstrap.bsn._mlz
    static method_425: () => void;

    // 831 obf: bootstrap.bsn._mma
    static method_424: () => void;

    // 831 obf: bootstrap.bsn._mmb
    static method_1136: () => number;

    // 831 obf: bootstrap.bsn._mmd
    static method_1137: () => number;

    // 831 obf: bootstrap.bsn._mme
    static method_1138: (arg0: unknown) => void;

    // 831 obf: bootstrap.bsn._mmf
    static method_1139: () => void;

    // 831 obf: bootstrap.bsn._mmg
    static method_1140: () => unknown[];

    // 831 obf: bootstrap.bsn.az
    static readonly #method_4450 = RT7Core.method_435;

    // 831 obf: bootstrap.bsn.ay
    static readonly #method_4451 = RT7Core.method_1101;

    // 831 obf: bootstrap.bsn.au
    static #field_5100: unknown = null;

    // 831 obf: bootstrap.bsn.aC
    static #field_5101 = 1;

    // 831 obf: bootstrap.bsn.b
    static #field_5102 = RT7Core.#field_5101;

    // 831 obf: bootstrap.bsn.B
    static #field_5103 = RT7Core.#field_5101;

    // 831 obf: bootstrap.bsn.z
    static #field_5104 = false;

    // 831 obf: bootstrap.bsn.aD
    static #field_5105:
        | {
              // 831 obf: bootstrap._mhm
              method_1106: () => void;

              // 831 obf: bootstrap._mhn
              method_1107: () => void;
          }
        | undefined = undefined;

    // 831 obf: bootstrap.bsn.C
    static #field_5106: (() => unknown) | undefined = undefined;

    // 831 obf: bootstrap.bsn.af
    static #field_5107 = false;

    // 831 obf: bootstrap.bsn.ap
    static readonly #field_5108 = new Array<number[]>();

    // 831 obf: bootstrap.bsn.aE
    static #field_5109 = false;

    // 831 obf: bootstrap.bsn.E
    static readonly #field_5110 = new Array<number[]>();

    // 831 obf: bootstrap.bsn.al
    static #field_5111 = false;

    // 831 obf: bootstrap.bsn.y
    static #field_5112 = false;
}
// 831 obf: bootstrap.bsn.ae
let field_5113 = 0;
// 831 obf: bootstrap.bsn.a
let field_5114 = 0;
// 831 obf: bootstrap.bsn.ab
let field_5115 = 0;
// 831 obf: bootstrap.bsn.u
let field_5116 = 0;
// 831 obf: bootstrap.bsn.D
let field_5117 = 0;
// 831 obf: bootstrap.bsn.v
let field_5118 = 0;
// 831 obf: bootstrap.bsn.N
let field_5119 = 0;
// 831 obf: bootstrap.bsn.aj
let field_5120 = 0;
// 831 obf: bootstrap.bsn.ad
let field_5121 = 0;
// 831 obf: bootstrap.bsn.at
let field_5122 = 0;
// 831 obf: bootstrap.bsn.R
let field_5123 = 0;
// 831 obf: bootstrap.bsn.s
let field_5124 = 0;
// 831 obf: bootstrap.bsn.an
let field_5125 = 0;
// 831 obf: bootstrap.bsn.G
let field_5126 = -1;
// 831 obf: bootstrap.bsn.aG
let field_5127 = -1;
// 831 obf: bootstrap.bsn.q
const field_5128 = mat4.create();
// 831 obf: bootstrap.bsn.ax
let field_5129: ScreenQuad | undefined = undefined;

// 831 obf: bootstrap.bsn.d
method_4441 = (arg0): void => {
    arg0.preventDefault();
    field_5095 = true;
};

// 831 obf: bootstrap.bsn.ak
method_4442 = (arg0?: unknown): void => {};

// 831 obf: bootstrap.bsn.I
const method_4455 = RT7Core.method_452;

// 831 obf: bootstrap.bsn.aA
const field_5130 = {
    // 831 obf: bootstrap.bsn.width
    width: 0,
    // 831 obf: bootstrap.bsn.height
    height: 0
};

// 831 obf: bootstrap.bsn.ag
const method_4456 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.field_1536 || arg1 !== RT7Core.field_1537 || arg2 !== RT7Core.field_1540 || arg3 !== RT7Core.field_1541) {
        if (arg4 || RT7Core.field_1536 === -1) {
            RT7Core.field_1536 = arg0;
            RT7Core.field_1537 = arg1;
            RT7Core.field_1538 = arg0 + arg2;
            RT7Core.field_1539 = arg1 + arg3;
        } else {
            RT7Core.field_1536 = Math.max(RT7Core.field_1536, arg0);
            RT7Core.field_1537 = Math.max(RT7Core.field_1537, arg1);
            RT7Core.field_1538 = Math.min(RT7Core.field_1538, arg0 + arg2);
            RT7Core.field_1539 = Math.min(RT7Core.field_1539, arg1 + arg3);
        }
        RT7Core.field_1540 = RT7Core.field_1538 - RT7Core.field_1536;
        RT7Core.field_1541 = RT7Core.field_1539 - RT7Core.field_1537;
    }
};

// 831 obf: bootstrap.bsn.aI
const method_4457 = RT7Core.enableScissorTest;

// 831 obf: bootstrap.bsn.A
const method_4458 = RT7Core.method_519;

// 831 obf: bootstrap.bsn.x
const method_4459 = RT7Core.method_479;

// 831 obf: bootstrap.bsn.t
const method_4460 = RT7Core.method_478;

// 831 obf: bootstrap.bsn.r
method_4443 = RT7Core.method_1118;

// 831 obf: bootstrap.bsn.o
method_4444 = RT7Core.method_1119;

// 831 obf: bootstrap.bsn.n
method_4445 = RT7Core.method_565;

// 831 obf: bootstrap.bsn.k
method_4446 = RT7Core.method_564;

// 831 obf: bootstrap.bsn.j
const method_4461 = RT7Core.method_846;

// 831 obf: bootstrap.bsn.i
const method_4462 = RT7Core.method_847;

// 831 obf: bootstrap.bsn.g
method_4447 = (arg0, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.method_478();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_4453();
    const var4 = method_4454();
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
            field_5129!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_5129!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_5129!.set(0, 0, var1, var2);
    }
    field_5129!.bind();
    const var9 = ShaderManager.method_394(ShaderType.field_981.id, undefined);
    ShaderManager.method_431(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_5128);
    const var10 = RT7Core.bindTexture(TextureUnits.field_1039, arg0.method_442(), field_5094!.TEXTURE_2D);
    field_5094!.uniform1i(var9.method_410(ShaderElement.field_755.id)!, var10);
    method_4455(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_410(ShaderElement.field_708.id)!, false, field_5128);
    RT7Core.gl!.vertexAttribPointer(var9.method_412(ShaderElement.field_827.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.method_412(ShaderElement.field_834.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.method_479();
    RT7Core.method_484();
};
// 831 obf: bootstrap.bsn._mkq
RT7Core.method_763 = method_4447;

// 831 obf: bootstrap.bsn.e
const method_4465 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_5126 = arg0.getWidth();
        field_5127 = arg0.getHeight();
        field_5094!.bindFramebuffer(field_5094!.FRAMEBUFFER, arg0.method_619()!);
    } else {
        field_5126 = field_5127 = -1;
        field_5094!.bindFramebuffer(field_5094!.FRAMEBUFFER, null);
    }
};
// 831 obf: bootstrap.bsn._mkr
RT7Core.bindOnscreenFramebuffer = method_4465;
// 831 obf: bootstrap.bsn.aq
let field_5131: number | undefined = undefined;
// 831 obf: bootstrap.bsn.m
const field_5132 = new Array<boolean | undefined>(TextureUnits.field_1027);
// 831 obf: bootstrap.bsn.Q
const field_5133 = new Array<WebGLTexture | null>(TextureUnits.field_1027);
// 831 obf: bootstrap.bsn.c
const field_5134 = new Array<number>(TextureUnits.field_1027);

// 831 obf: bootstrap.bsn.ac
method_4448 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.method_446();
    for (let var2 = 0; var2 < TextureUnits.field_1027; var2++) {
        field_5094!.activeTexture(field_5094!.TEXTURE0 + var2);
        field_5094!.bindTexture(field_5094!.TEXTURE_2D, var1.method_442());
    }
};

// 831 obf: bootstrap.bsn.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 831 obf: bootstrap._gvp
        field_1030: number;
        // 831 obf: bootstrap._gvw
        field_1034?: boolean;
        // 831 obf: bootstrap._gvx
        field_1035?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.field_1030;
    if (field_5133[var1] === arg1 && field_5134[var1] === arg2) {
        if (arg1 === undefined) {
            field_5132[var1] = undefined;
        } else if (arg0.field_1034 !== true) {
            field_5132[var1] = false;
        }

        if (field_5131 !== var1 && arg0.field_1035) {
            field_5094!.activeTexture(field_5094!.TEXTURE0 + var1);
            field_5131 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.field_1027; var2++) {
        if (field_5133[var2] === arg1 && field_5134[var2] === arg2) {
            if (arg1 === undefined) {
                field_5132[var2] = undefined;
            } else if (arg0.field_1034 !== true) {
                field_5132[var2] = false;
            }

            if (field_5131 !== var2 && arg0.field_1035) {
                field_5094!.activeTexture(field_5094!.TEXTURE0 + var2);
                field_5131 = var2;
            }
            return var2;
        }
    }
    if (field_5132[var1] === undefined) {
        field_5094!.activeTexture(field_5094!.TEXTURE0 + var1);
        field_5131 = var1;
        field_5094!.bindTexture(arg2, arg1);
        field_5133[var1] = arg1;
        field_5134[var1] = arg2;
        if (arg1 === undefined) {
            field_5132[var1] = undefined;
        } else if (arg0.field_1034 !== true) {
            field_5132[var1] = false;
        }

        RT7Core.method_1121();
        return var1;
    }
    for (let var3: number = TextureUnits.field_1028; var3 < TextureUnits.field_1027; var3++) {
        if (field_5132[var3] === undefined) {
            field_5094!.activeTexture(field_5094!.TEXTURE0 + var3);
            field_5131 = var3;
            field_5094!.bindTexture(arg2, arg1);
            field_5133[var3] = arg1;
            field_5134[var3] = arg2;
            if (arg1 === undefined) {
                field_5132[var1] = undefined;
            } else if (arg0.field_1034 !== true) {
                field_5132[var3] = false;
            }

            RT7Core.method_1121();
            return var3;
        }
    }
    throw new Error('476 ');
};

// 831 obf: bootstrap.bsn._mks
RT7Core.method_484 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.field_1027; var1++) {
        field_5132[var1] = undefined;
    }
};

// 831 obf: bootstrap.bsn.ai
method_4449 = (): void => {
    TextureManager.method_779();
};

// 831 obf: bootstrap.bsn._mkt
RT7Core.method_1032 = (): void => {
    field_5113++;
};

// 831 obf: bootstrap.bsn._mkv
RT7Core.method_1122 = (): number => {
    return field_5113;
};

// 831 obf: bootstrap.bsn._mkw
RT7Core.method_397 = (): void => {
    field_5114++;
};

// 831 obf: bootstrap.bsn._mky
RT7Core.method_1123 = (): number => {
    return field_5114;
};

// 831 obf: bootstrap.bsn._mla
RT7Core.method_1121 = (): void => {
    field_5115++;
};

// 831 obf: bootstrap.bsn._mlb
RT7Core.method_1124 = (): number => {
    return field_5115;
};

// 831 obf: bootstrap.bsn._mld
RT7Core.method_841 = (): void => {
    field_5116++;
};

// 831 obf: bootstrap.bsn._mle
RT7Core.method_1125 = (): number => {
    return field_5116;
};

// 831 obf: bootstrap.bsn._mlf
RT7Core.method_1082 = (): void => {
    field_5117++;
};

// 831 obf: bootstrap.bsn._mlh
RT7Core.method_1126 = (): number => {
    return field_5117;
};

// 831 obf: bootstrap.bsn._mli
RT7Core.method_842 = (arg0: number): void => {
    field_5118 += arg0;
};

// 831 obf: bootstrap.bsn._mlj
RT7Core.method_1127 = (): number => {
    return field_5118;
};

// 831 obf: bootstrap.bsn._mll
RT7Core.method_1128 = (arg0: number): void => {
    field_5119 += arg0;
};

// 831 obf: bootstrap.bsn._mlm
RT7Core.method_988 = (): number => {
    return field_5119;
};

// 831 obf: bootstrap.bsn._mln
RT7Core.method_1129 = (): void => {
    field_5120++;
};

// 831 obf: bootstrap.bsn._mlp
RT7Core.method_1130 = (): number => {
    return field_5120;
};

// 831 obf: bootstrap.bsn._mlr
RT7Core.method_1131 = (arg0: number): void => {
    field_5121 += arg0;
};

// 831 obf: bootstrap.bsn._mls
RT7Core.method_1132 = (): number => {
    return field_5121;
};

// 831 obf: bootstrap.bsn._mlu
RT7Core.method_1133 = (): void => {
    field_5122++;
};

// 831 obf: bootstrap.bsn._mlw
RT7Core.method_1134 = (): number => {
    return field_5122;
};

// 831 obf: bootstrap.bsn._mlx
RT7Core.method_1135 = (): void => {
    field_5123++;
};

// 831 obf: bootstrap.bsn._jtb
RT7Core.method_331 = (): number => {
    return field_5123;
};

// 831 obf: bootstrap.bsn._mbv
RT7Core.method_980 = (): number => {
    return ParticleManager.method_980();
};

// 831 obf: bootstrap.bsn._mlz
RT7Core.method_425 = (): void => {
    field_5124++;
};

// 831 obf: bootstrap.bsn._mma
RT7Core.method_424 = (): void => {
    field_5125++;
};

// 831 obf: bootstrap.bsn._mmb
RT7Core.method_1136 = (): number => {
    return field_5124;
};

// 831 obf: bootstrap.bsn._mmd
RT7Core.method_1137 = (): number => {
    return field_5125;
};
// 831 obf: bootstrap.bsn.ar
const field_5135 = new Array<unknown>(0);

// 831 obf: bootstrap.bsn._mme
RT7Core.method_1138 = (arg0: unknown): void => {
    field_5135.push(arg0);
};

// 831 obf: bootstrap.bsn._mmf
RT7Core.method_1139 = (): void => {
    field_5135.length = 0;
};

// 831 obf: bootstrap.bsn._mmg
RT7Core.method_1140 = () => {
    return field_5135;
};

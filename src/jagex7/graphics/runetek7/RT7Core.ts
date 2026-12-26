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

// 854 obf: bootstrap.bwh.g
let method_4524: (arg0: {
    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bwh.ad
let method_4525: (arg0?: unknown) => void;
// 854 obf: bootstrap.bwh.L
let method_4526: () => void;
// 854 obf: bootstrap.bwh.I
let method_4527: () => void;
// 854 obf: bootstrap.bwh.G
let method_4528: () => void;
// 854 obf: bootstrap.bwh.E
let method_4529: () => void;
// 854 obf: bootstrap.bwh.t
let method_4530: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;
// 854 obf: bootstrap.bwh.Q
let method_4531: () => void;
// 854 obf: bootstrap.bwh.ab
let method_4532: () => void;

// Candidate method: _mhx = setViewport
// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.bwh.Z
let field_5173 = null;
// 854 obf: bootstrap.bwh.V
let field_5174 = undefined;
// 854 obf: bootstrap.bwh.U
let field_5175 = undefined;
// 854 obf: bootstrap.bwh.T
let field_5176 = undefined;
// 854 obf: bootstrap.bwh.R
let field_5177 = undefined;
// 854 obf: bootstrap.bwh.P
let field_5178 = undefined;
// 854 obf: bootstrap.bwh.an
let field_5179 = undefined;
// 854 obf: bootstrap.bwh.am
let field_5180 = undefined;
// 854 obf: bootstrap.bwh.al
let field_5181 = undefined;
// 854 obf: bootstrap.bwh.K
let field_5182 = undefined;
// 854 obf: bootstrap.bwh.J
let field_5183 = undefined;
// 854 obf: bootstrap.bwh.H
let field_5184 = undefined;
// 854 obf: bootstrap.bwh.F
let field_5185 = -1;
// 854 obf: bootstrap.bwh.C
let field_5186 = -1;
// 854 obf: bootstrap.bwh.aF
let field_5187: {
    // 854 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 854 obf: bootstrap.offsetHeight
    offsetHeight: number;
} | null = null;
// 854 obf: bootstrap.bwh.aw
let field_5188: {
    // 854 obf: bootstrap.getContext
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
    // 854 obf: bootstrap.width
    width: number;
    // 854 obf: bootstrap.height
    height: number;

    // 854 obf: bootstrap.addEventListener
    addEventListener: (
        arg0: string,
        arg1:
            | ((arg0: {
                  // 854 obf: bootstrap.preventDefault
                  preventDefault: () => void;
              }) => void)
            | ((arg0?: unknown) => void)
    ) => void;
} | null = null;
// 854 obf: bootstrap.bwh.ar
let field_5189: WebGLRenderingContext | null = null;
// 854 obf: bootstrap.bwh.ae
let field_5190 = false;
// 854 obf: bootstrap.bwh.ah
let field_5191: {
    // 854 obf: bootstrap.data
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
    // 854 obf: bootstrap.supported
    supported: unknown;
};
// 854 obf: bootstrap.bwh.aJ
let field_5192: OES_vertex_array_object | null | undefined = undefined;

// 854 obf: bootstrap.bwh.B
const field_5193 = undefined;

// 854 obf: bootstrap.bwh.ai
const method_4536 = (): number => {
    if (field_5221 !== -1) {
        return field_5221;
    }
    return field_5188!.width;
};

// 854 obf: bootstrap.bwh.ag
const method_4537 = (): number => {
    if (field_5222 !== -1) {
        return field_5222;
    }
    return field_5188!.height;
};

// 854 obf: bootstrap.bwh.aH
// 854 obf: bootstrap.bwh
export class RT7Core {
    private constructor() {}

    // 854 obf: bootstrap.bwh._mfl
    static method_1278(): boolean {
        return field_5191.data.extensions.OES_vertex_array_object !== undefined;
    }

    // 854 obf: bootstrap.bwh._mfm
    static method_321(): OES_vertex_array_object | null | undefined {
        return field_5192;
    }

    // 854 obf: bootstrap.bwh._mfn
    static method_1279(): boolean {
        return field_5191.data.extensions.OES_element_index_uint !== undefined;
    }

    // 854 obf: bootstrap.bwh._mfo
    static method_305(): boolean {
        return (
            field_5191.data.extensions.OES_texture_float !== undefined && field_5191.data.extensions.OES_texture_float_linear !== undefined
        );
    }

    // 854 obf: bootstrap.bwh._mfp
    static method_1237(): boolean {
        return RT7Core.#method_4533() && field_5191.data.extensions.WEBGL_color_buffer_float !== undefined;
    }

    // 854 obf: bootstrap.bwh.aA
    // 854 obf: bootstrap.bwh._mfq
    static method_624(): boolean {
        return (
            field_5191.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined ||
            field_5191.data.extensions.WEBGL_depth_texture !== undefined
        );
    }

    // 854 obf: bootstrap.bwh._mfs
    static method_308(): boolean {
        return RT7Core.#field_5195 !== null;
    }

    // 854 obf: bootstrap.bwh._mft
    static method_310(): number {
        return RT7Core.#field_5196;
    }

    // 854 obf: bootstrap.bwh._mfu
    static method_1280(): number {
        return RT7Core.#field_5197;
    }

    // 854 obf: bootstrap.bwh._mfw
    static method_311(): number {
        return RT7Core.#field_5198;
    }

    // 854 obf: bootstrap.bwh._mfx
    static method_1281(arg0: number): void {
        RT7Core.#field_5198 = Math.max(RT7Core.#field_5196, Math.min(RT7Core.#field_5197, arg0));
        method_4532();
    }

    // 854 obf: bootstrap.bwh._mfy
    static method_307(): boolean {
        return RT7Core.#field_5199;
    }

    // 854 obf: bootstrap.bwh._mga
    static method_1282(arg0: boolean): void {
        RT7Core.#field_5199 = arg0;
        method_4532();
    }

    // 854 obf: bootstrap.bwh._mgc
    static method_309(): unknown {
        return RT7Core.#field_5195;
    }

    // 854 obf: bootstrap.bwh._mge
    static method_1283(): boolean {
        return field_5191.data.extensions.WEBGL_lose_context !== undefined;
    }

    // 854 obf: bootstrap.bwh._mgf
    static method_1284(): void {
        if (RT7Core.#field_5200 !== undefined) {
            RT7Core.#field_5200.method_1284();
        } else {
            throw new Error('1472 ');
        }
    }

    // 854 obf: bootstrap.bwh._mgg
    static method_1285(): void {
        if (RT7Core.#field_5200 !== undefined) {
            RT7Core.#field_5200.method_1285();
        } else {
            throw new Error('1473 ');
        }
    }

    // 854 obf: bootstrap.bwh._mgi
    static method_1286(): number {
        return field_5191.data.params.maxTextureSize;
    }

    // 854 obf: bootstrap.bwh._mgk
    static field_1360: number = -1;

    // 854 obf: bootstrap.bwh._mgm
    static field_1361: number = -1;

    // 854 obf: bootstrap.bwh.viewportWidth
    static viewportWidth: number = -1;

    // 854 obf: bootstrap.bwh.viewportHeight
    static viewportHeight: number = -1;

    // 854 obf: bootstrap.bwh._mgo
    static field_1362: number = -1;

    // 854 obf: bootstrap.bwh._mgp
    static field_1363: number = -1;

    // 854 obf: bootstrap.bwh._mgq
    static field_1364: number = -1;

    // 854 obf: bootstrap.bwh._mgs
    static field_1365: number = -1;

    // 854 obf: bootstrap.bwh._mgu
    static field_1366: number = -1;

    // 854 obf: bootstrap.bwh._mgw
    static field_1367: number = -1;

    // 854 obf: bootstrap.bwh._mgx
    static field_443: number = 0;

    // 854 obf: bootstrap.bwh.setWireframe
    static setWireframe(arg0: unknown): void {
        RT7Core.field_443 = arg0 ? field_5189!.LINE_STRIP : field_5189!.TRIANGLES;
    }

    // 854 obf: bootstrap.bwh._mgy
    static method_1287(): boolean {
        return RT7Core.field_443 === field_5189!.LINE_STRIP;
    }

    // 854 obf: bootstrap.bwh._mha
    static field_1368: boolean = false;

    // 854 obf: bootstrap.bwh._mhb
    static method_1288(arg0: boolean): void {
        RT7Core.field_1368 = arg0;
    }

    // 854 obf: bootstrap.bwh._mhc
    static method_914(): boolean {
        return RT7Core.field_1368;
    }

    // 854 obf: bootstrap.bwh._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 854 obf: bootstrap._cql
        field_706: unknown;
        // 854 obf: bootstrap._cqm
        field_707: unknown;
        // 854 obf: bootstrap._cqn
        field_1355: unknown;
        // 854 obf: bootstrap._cqp
        field_708: unknown;
        // 854 obf: bootstrap._cqr
        field_1356: unknown;
        // 854 obf: bootstrap._mhe
        field_1357: unknown;
        // 854 obf: bootstrap._mhf
        field_934: unknown;
        // 854 obf: bootstrap._mhg
        field_935: unknown;
        // 854 obf: bootstrap._cqv
        field_521: unknown;
        // 854 obf: bootstrap._cqw
        field_898: unknown;
        // 854 obf: bootstrap._cqx
        field_874: unknown;
        // 854 obf: bootstrap._cqz
        field_875: number;
        // 854 obf: bootstrap._cra
        field_876: number;
        // 854 obf: bootstrap._crh
        field_1358: unknown;
        // 854 obf: bootstrap._cqj
        field_1359: boolean;
        // 854 obf: bootstrap.antialias
        antialias: boolean;
        // 854 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 854 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 854 mapped synthetic member
        supersampling: unknown;
        // 854 obf: bootstrap._crd
        field_416: boolean;
        // 854 obf: bootstrap._crf
        field_417: unknown;
        // 854 obf: bootstrap._crg
        field_418: unknown;
    }): void {
        field_5173 = arg0.js5ResourceProvider;
        field_5174 = arg0.field_706;
        field_5175 = arg0.field_707;
        field_5176 = arg0.field_1355;
        field_5177 = arg0.field_708;
        field_5178 = arg0.field_1356;
        field_5179 = arg0.field_1357;
        field_5180 = arg0.field_934;
        field_5181 = arg0.field_935;
        field_5182 = arg0.field_521;
        field_5183 = arg0.field_898;
        field_5184 = arg0.field_874;
        field_5185 = arg0.field_875;
        field_5186 = arg0.field_876;
        RT7Core.#field_5201 = arg0.field_1358 as (() => unknown) | undefined;
        const var1 = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (arg0.field_1359) {
            var1.alpha = true;
        }
        if (arg0.antialias) {
            var1.antialias = true;
        }
        field_5191 = (
            WebGLSupportQuery as typeof WebGLSupportQuery & {
                testWebGL: (arg0: {
                    alpha: boolean;
                    depth: boolean;
                    stencil: boolean;
                    antialias: boolean;
                    premultipliedAlpha: boolean;
                    preserveDrawingBuffer: boolean;
                }) => {
                    // 854 obf: bootstrap.data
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
                    // 854 obf: bootstrap.supported
                    supported: unknown;
                };
            }
        ).testWebGL(var1);
        if (!field_5191.supported) {
            throw new Error('1474 ');
        }
        field_5187 = document.getElementById(arg0.canvasContainerElementID as string);
        (field_5188 as
            | {
                  // 854 obf: bootstrap.getContext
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
                  // 854 obf: bootstrap.width
                  width: number;
                  // 854 obf: bootstrap.height
                  height: number;

                  // 854 obf: bootstrap.addEventListener
                  addEventListener: (
                      arg0: string,
                      arg1:
                          | ((arg0: {
                                // 854 obf: bootstrap.preventDefault
                                preventDefault: () => void;
                            }) => void)
                          | ((arg0?: unknown) => void)
                  ) => void;
              }
            | HTMLElement
            | null) = document.getElementById(arg0.canvasElementID as string);
        field_5189 = field_5188!.getContext('webgl', var1) || field_5188!.getContext('experimental-webgl', var1);
        field_5188!.width = field_5187!.offsetWidth;
        field_5188!.height = field_5187!.offsetHeight;
        RT7Core.gl = field_5189;
        const viewportLimits = field_5189!.getParameter(field_5189!.MAX_VIEWPORT_DIMS);
        const targetLimit = Math.min(
            field_5189!.getParameter(field_5189!.MAX_TEXTURE_SIZE),
            field_5189!.getParameter(field_5189!.MAX_RENDERBUFFER_SIZE),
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
        field_5188!.addEventListener('webglcontextlost', method_4524);
        field_5188!.addEventListener('webglcontextrestored', method_4525);
        RT7Core.method_323(0, 0, field_5188!.width, field_5188!.height);
        field_5192 = field_5189!.getExtension('OES_vertex_array_object');
        if (field_5192 === null) {
            field_5192 = undefined;
        }
        field_5189!.getExtension('OES_element_index_uint');
        field_5189!.getExtension('OES_texture_float');
        field_5189!.getExtension('OES_texture_float_linear');
        field_5189!.getExtension('WEBGL_color_buffer_float');
        field_5189!.getExtension('OES_standard_derivatives');
        field_5189!.getExtension('WEBKIT_WEBGL_depth_texture');
        field_5189!.getExtension('WEBGL_depth_texture');
        (RT7Core.#field_5200 as
            | {
                  // 854 obf: bootstrap._mgf
                  method_1284: () => void;

                  // 854 obf: bootstrap._mgg
                  method_1285: () => void;
              }
            | WEBGL_lose_context
            | null
            | undefined) = field_5189!.getExtension('WEBGL_lose_context');
        if (RT7Core.#field_5200 === null) {
            RT7Core.#field_5200 = undefined;
        }
        if (field_5191.data.params.anisotropyMax !== undefined) {
            RT7Core.#field_5197 = field_5191.data.params.anisotropyMax;
            RT7Core.#field_5195 =
                field_5189!.getExtension('EXT_texture_filter_anisotropic') ||
                field_5189!.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                field_5189!.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (RT7Core.#field_5197 > 1) {
                RT7Core.#field_5199 = true;
                RT7Core.#field_5196 = Math.min(RT7Core.#field_5196, RT7Core.#field_5197);
            } else {
                RT7Core.#field_5199 = false;
            }
        }
        field_5224 = new ScreenQuad(this);
        RenderResourceTracker.method_1();
        (
            ShaderManager.method_1 as ((arg0: {
                field_261: typeof RT7Core;
                field_416: boolean;
                field_417: unknown;
                field_418: unknown;
            }) => void) &
                typeof ShaderManager.method_1
        )({
            field_261: RT7Core,
            field_416: arg0.field_416,
            field_417: arg0.field_417,
            field_418: arg0.field_418
        });
        DrawCommandPool.method_1();
        EffectListPool.method_1();
        (
            MaterialManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_521: unknown }) => void) &
                typeof MaterialManager.method_1
        )({
            js5ResourceProvider: field_5173,
            field_521: field_5182
        });
        (
            TextureManager as typeof TextureManager & {
                method_1: (arg0: {
                    field_261: typeof RT7Core;
                    js5ResourceProvider: unknown;
                    field_706: unknown;
                    field_707: unknown;
                    field_708: unknown;
                }) => void;
            }
        ).method_1({
            field_261: RT7Core,
            js5ResourceProvider: field_5173,
            field_706: field_5174,
            field_707: field_5175,
            field_708: field_5177
        });
        (
            ParticleManager.method_1 as ((arg0: {
                js5ResourceProvider: unknown;
                field_874: unknown;
                field_875: number;
                field_876: number;
            }) => void) &
                typeof ParticleManager.method_1
        )({
            js5ResourceProvider: field_5173,
            field_874: field_5184,
            field_875: field_5185,
            field_876: field_5186
        });
        (
            BillboardManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_898: unknown }) => void) &
                typeof BillboardManager.method_1
        )({
            js5ResourceProvider: field_5173,
            field_898: field_5183
        });
        EffectManager.method_1({
            field_261: RT7Core,
            js5ResourceProvider: field_5173
        });
        (GUIManager.method_1 as ((arg0: { field_261: typeof RT7Core; field_520: {} }) => void) & typeof GUIManager.method_1)({
            field_261: RT7Core,
            field_520: TextureManager
        });
        RT7Core.field_1369 = GUIManager;
        (
            AnimationManager.method_1 as ((arg0: { js5ResourceProvider: unknown; field_934: unknown; field_935: unknown }) => void) &
                typeof AnimationManager.method_1
        )({
            js5ResourceProvider: field_5173,
            field_934: field_5180,
            field_935: field_5181
        });
        (ReflectionManager.method_1 as ((arg0: { field_261: typeof RT7Core }) => void) & typeof ReflectionManager.method_1)({
            field_261: RT7Core
        });
        RT7Core.field_443 = field_5189!.TRIANGLES;
        field_5189!.enable(field_5189!.CULL_FACE);
        field_5189!.cullFace(field_5189!.BACK);
        field_5189!.depthMask(false);
        field_5189!.disable(field_5189!.DEPTH_TEST);
        RT7Core.#field_5206 = false;
        RT7Core.#field_5207 = false;
        this.method_1282(false);
        method_4531();
    }

    // 854 obf: bootstrap.bwh._jvh
    static resetPool(): void {
        DrawCommandPool.resetPool();
        EffectListPool.resetPool();
        ShaderManager.resetPool();
    }

    // 854 obf: bootstrap.bwh._rz
    static method_291(): void {
        RenderResourceTracker.service();
        if (field_5188!.width !== field_5187!.offsetWidth) {
            field_5188!.width = field_5187!.offsetWidth;
        }
        if (field_5188!.height !== field_5187!.offsetHeight) {
            field_5188!.height = field_5187!.offsetHeight;
        }
        ShaderManager.method_291();
        MaterialManager.method_291();
        TextureManager.method_291();
        ParticleManager.method_291();
        BillboardManager.method_291();
    }

    // 854 obf: bootstrap.bwh._jg
    static mainDraw(): void {
        DrawCommandPool.method_604();
        EffectListPool.method_605();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }

    // 854 obf: bootstrap.bwh._mhj
    static method_1289(): void {
        field_5208 = 0;
        field_5209 = 0;
        field_5210 = 0;
        field_5211 = 0;
        field_5212 = 0;
        field_5213 = 0;
        field_5214 = 0;
        field_5215 = 0;
        field_5216 = 0;
        field_5217 = 0;
        field_5218 = 0;
        field_5219 = 0;
        field_5220 = 0;
    }

    // 854 obf: bootstrap.bwh._mhk
    static method_1290(): void {
        if (field_5190) {
            if (RT7Core.#field_5201 !== undefined) {
                RT7Core.#field_5201();
            } else {
                throw new Error('1475 ');
            }
        }
    }

    // 854 obf: bootstrap.bwh._mhm
    static readonly getCanvasWidth: () => number = method_4536;

    // 854 obf: bootstrap.bwh._mho
    static readonly getCanvasHeight: () => number = method_4537;

    // 854 obf: bootstrap.bwh._mhq
    static method_1291(): void {
        RT7Core.method_1292();
        RT7Core.method_430();
    }

    // 854 obf: bootstrap.bwh._mhs
    static method_1293(): void {
        RT7Core.method_431();
        RT7Core.method_1294();
    }

    // 854 obf: bootstrap.bwh._mhu
    static method_889(): boolean {
        return RT7Core.#field_5202;
    }

    // 854 obf: bootstrap.bwh._mhv
    static setBlendState(arg0: boolean): void {
        if (RT7Core.#field_5202 !== arg0) {
            if (arg0) {
                field_5189!.enable(field_5189!.BLEND);
                field_5189!.blendEquationSeparate(field_5189!.FUNC_ADD, field_5189!.FUNC_ADD);
                field_5189!.blendFuncSeparate(
                    field_5189!.SRC_ALPHA,
                    field_5189!.ONE_MINUS_SRC_ALPHA,
                    field_5189!.ONE,
                    field_5189!.ONE_MINUS_SRC_ALPHA
                );
            } else {
                field_5189!.disable(field_5189!.BLEND);
            }
            RT7Core.#field_5202 = arg0;
        }
    }

    // 854 obf: bootstrap.bwh._mhx
    static method_323(arg0: number, arg1: number, arg2: number, arg3: number): void {
        RT7Core.field_1360 = arg0;
        RT7Core.field_1361 = arg1;
        RT7Core.viewportWidth = arg2;
        RT7Core.viewportHeight = arg3;
        arg1 = method_4537() - (arg1 + arg3);
        RT7Core.gl!.viewport(arg0, arg1, arg2, arg3);
    }

    // 854 obf: bootstrap.bwh._mhz
    static method_1292(): void {
        RT7Core.#field_5203.push([RT7Core.field_1360, RT7Core.field_1361, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }

    // 854 obf: bootstrap.bwh._mib
    static method_1294(): void {
        const var1 = RT7Core.#field_5203.pop();
        RT7Core.method_323(var1![0], var1![1], var1![2], var1![3]);
    }

    // 854 obf: bootstrap.bwh._mic
    static method_1295(): number {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }

    // 854 obf: bootstrap.bwh._mid
    static method_730(): { width: number; height: number } {
        field_5225.width = RT7Core.viewportWidth;
        field_5225.height = RT7Core.viewportHeight;
        return field_5225;
    }

    // 854 obf: bootstrap.bwh._mif
    static method_432(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4539(arg0, arg1, arg2, arg3, true);
    }

    // 854 obf: bootstrap.bwh._mig
    static method_1296(arg0: number, arg1: number, arg2: number, arg3: number): void {
        method_4539(arg0, arg1, arg2, arg3, false);
    }

    // 854 obf: bootstrap.bwh._mih
    static method_1268(arg0: number[]): void {
        arg0[0] = RT7Core.field_1362;
        arg0[1] = RT7Core.field_1363;
        arg0[2] = RT7Core.field_1364;
        arg0[3] = RT7Core.field_1365;
    }

    // 854 obf: bootstrap.bwh.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return RT7Core.field_1366 / RT7Core.field_1367;
    }

    // 854 obf: bootstrap.bwh._mij
    static method_430(): void {
        RT7Core.#field_5205.push([RT7Core.field_1362, RT7Core.field_1363, RT7Core.field_1366, RT7Core.field_1367]);
    }

    // 854 obf: bootstrap.bwh._mik
    static method_431(): void {
        const var1 = RT7Core.#field_5205.pop();
        method_4539(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 854 obf: bootstrap.bwh._hos
    static method_1267(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (RT7Core.field_1362 === -1) {
            return true;
        }
        if (arg0 > RT7Core.field_1364 || arg2 < RT7Core.field_1362 || arg1 > RT7Core.field_1365 || arg3 < RT7Core.field_1363) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bwh.enableScissorTest
    static enableScissorTest(): void {
        if (!RT7Core.#field_5204) {
            field_5189!.enable(field_5189!.SCISSOR_TEST);
            RT7Core.#field_5204 = true;
        }
        field_5189!.scissor(RT7Core.field_1362, method_4537() - RT7Core.field_1365, RT7Core.field_1366, RT7Core.field_1367);
    }

    // 854 obf: bootstrap.bwh._mil
    static method_433(): void {
        if (RT7Core.#field_5204) {
            field_5189!.disable(field_5189!.SCISSOR_TEST);
            RT7Core.#field_5204 = false;
        }
    }

    // 854 obf: bootstrap.bwh._mip
    static method_325(): void {
        method_4526();
        method_4528();
    }

    // 854 obf: bootstrap.bwh._miq
    static method_324(): void {
        method_4527();
        method_4529();
    }

    // 854 obf: bootstrap.bwh._mir
    static method_1297(): void {
        if (!RT7Core.#field_5207) {
            RT7Core.#field_5207 = true;
            field_5189!.enable(field_5189!.DEPTH_TEST);
        }
    }

    // 854 obf: bootstrap.bwh._mit
    static method_1298(): void {
        if (RT7Core.#field_5207) {
            RT7Core.#field_5207 = false;
            field_5189!.disable(field_5189!.DEPTH_TEST);
        }
    }

    // 854 obf: bootstrap.bwh._miv
    static method_607(): void {
        if (!RT7Core.#field_5206) {
            RT7Core.#field_5206 = true;
            field_5189!.depthMask(true);
        }
    }

    // 854 obf: bootstrap.bwh._mix
    static method_606(): void {
        if (RT7Core.#field_5206) {
            RT7Core.#field_5206 = false;
            field_5189!.depthMask(false);
        }
    }

    // 854 obf: bootstrap.bwh._miz
    static method_890(): boolean {
        return RT7Core.#field_5206;
    }

    // 854 obf: bootstrap.bwh._mja
    static method_891(arg0: boolean): void {
        if (RT7Core.#field_5206 !== arg0) {
            RT7Core.#field_5206 = arg0;
            field_5189!.depthMask(arg0);
        }
    }

    // 854 obf: bootstrap.bwh._mjh
    // 854 obf: bootstrap.bwh.v
    static method_320(arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5?: boolean): Framebuffer {
        if (arg4 && !RT7Core.#method_4534()) {
            throw new Error('1476 ');
        }
        let var1 = true;
        if (arg5) {
            var1 = false;
        }
        return new Framebuffer({
            field_261: RT7Core,
            floatTexels: arg4,
            width: arg0,
            height: arg1,
            field_1354: var1,
            field_1349: arg2,
            field_1350: arg3
        });
    }

    // 854 obf: bootstrap.bwh._gbw
    // 854 obf: bootstrap.bwh.at
    static method_1299(
        arg0: {
            // 854 obf: bootstrap._eio
            method_322: () => Texture2D;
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
        method_4530(arg0.method_322(), arg1, arg2, arg3, arg4, arg5);
    }

    // 854 obf: bootstrap.bwh.gl
    static gl: WebGLRenderingContext | null;

    // 854 mapped synthetic member
    static getSceneScale: (width: number, height: number, antialiasing: unknown) => number;

    // 854 obf: bootstrap.bwh._mhi
    static field_1369: typeof GUIManager;

    // 854 obf: bootstrap.bwh._mjl
    static bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

    // 854 obf: bootstrap.bwh.bindTexture
    static bindTexture: (
        arg0: {
            // 854 obf: bootstrap._gto
            field_243: number;
            // 854 obf: bootstrap._gtt
            field_247?: boolean;
            // 854 obf: bootstrap._gtu
            field_248?: boolean;
        },
        arg1: WebGLTexture | null,
        arg2: number
    ) => number;

    // 854 obf: bootstrap.bwh._mjn
    static method_326: () => void;

    // 854 obf: bootstrap.bwh._mjj
    static method_429: (arg0: Texture2D, arg1: Framebuffer | null, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]) => void;

    // 854 obf: bootstrap.bwh._mjv
    static method_1300: () => void;

    // 854 obf: bootstrap.bwh._mjo
    static method_915: () => void;

    // 854 obf: bootstrap.bwh._mjq
    static method_1301: () => number;

    // 854 obf: bootstrap.bwh._mjs
    static method_261: () => void;

    // 854 obf: bootstrap.bwh._mju
    static method_1302: () => number;

    // 854 obf: bootstrap.bwh._mjw
    static method_1303: () => number;

    // 854 obf: bootstrap.bwh._mjx
    static method_731: () => void;

    // 854 obf: bootstrap.bwh._mjz
    static method_1304: () => number;

    // 854 obf: bootstrap.bwh._mka
    static method_1269: () => void;

    // 854 obf: bootstrap.bwh._mkb
    static method_1305: () => number;

    // 854 obf: bootstrap.bwh._mkd
    static method_732: (arg0: number) => void;

    // 854 obf: bootstrap.bwh._mke
    static method_1306: () => number;

    // 854 obf: bootstrap.bwh._mkg
    static method_1307: (arg0: number) => void;

    // 854 obf: bootstrap.bwh._mkh
    static method_851: () => number;

    // 854 obf: bootstrap.bwh._mki
    static method_1308: () => void;

    // 854 obf: bootstrap.bwh._mkj
    static method_1309: () => number;

    // 854 obf: bootstrap.bwh._mkl
    static method_1310: (arg0: number) => void;

    // 854 obf: bootstrap.bwh._mkn
    static method_1311: () => number;

    // 854 obf: bootstrap.bwh._mko
    static method_1312: () => void;

    // 854 obf: bootstrap.bwh._mkp
    static method_1313: () => number;

    // 854 obf: bootstrap.bwh._mkr
    static method_1314: () => void;

    // 854 obf: bootstrap.bwh._jqo
    static method_872: () => number;

    // 854 obf: bootstrap.bwh._mao
    static method_843: () => number;

    // 854 obf: bootstrap.bwh._mks
    static method_282: () => void;

    // 854 obf: bootstrap.bwh._mkt
    static method_281: () => void;

    // 854 obf: bootstrap.bwh._mku
    static method_1315: () => number;

    // 854 obf: bootstrap.bwh._mkv
    static method_1316: () => number;

    // 854 obf: bootstrap.bwh._mkw
    static method_1317: (arg0: unknown) => void;

    // 854 obf: bootstrap.bwh._mky
    static method_1318: () => void;

    // 854 obf: bootstrap.bwh._mkz
    static method_1319: () => unknown[];

    // 854 obf: bootstrap.bwh.aD
    static readonly #method_4533 = RT7Core.method_305;

    // 854 obf: bootstrap.bwh.aB
    static readonly #method_4534 = RT7Core.method_1237;

    // 854 obf: bootstrap.bwh.aq
    static #field_5195: unknown = null;

    // 854 obf: bootstrap.bwh.ax
    static #field_5196 = 1;

    // 854 obf: bootstrap.bwh.d
    static #field_5197 = RT7Core.#field_5196;

    // 854 obf: bootstrap.bwh.o
    static #field_5198 = RT7Core.#field_5196;

    // 854 obf: bootstrap.bwh.n
    static #field_5199 = false;

    // 854 obf: bootstrap.bwh.ay
    static #field_5200:
        | {
              // 854 obf: bootstrap._mgf
              method_1284: () => void;

              // 854 obf: bootstrap._mgg
              method_1285: () => void;
          }
        | undefined = undefined;

    // 854 obf: bootstrap.bwh.x
    static #field_5201: (() => unknown) | undefined = undefined;

    // 854 obf: bootstrap.bwh.X
    static #field_5202 = false;

    // 854 obf: bootstrap.bwh.aj
    static readonly #field_5203 = new Array<number[]>();

    // 854 obf: bootstrap.bwh.aC
    static #field_5204 = false;

    // 854 obf: bootstrap.bwh.s
    static readonly #field_5205 = new Array<number[]>();

    // 854 obf: bootstrap.bwh.aE
    static #field_5206 = false;

    // 854 obf: bootstrap.bwh.m
    static #field_5207 = false;
}
// 854 obf: bootstrap.bwh.b
let field_5208 = 0;
// 854 obf: bootstrap.bwh.c
let field_5209 = 0;
// 854 obf: bootstrap.bwh.O
let field_5210 = 0;
// 854 obf: bootstrap.bwh.az
let field_5211 = 0;
// 854 obf: bootstrap.bwh.r
let field_5212 = 0;
// 854 obf: bootstrap.bwh.k
let field_5213 = 0;
// 854 obf: bootstrap.bwh.a
let field_5214 = 0;
// 854 obf: bootstrap.bwh.ac
let field_5215 = 0;
// 854 obf: bootstrap.bwh.W
let field_5216 = 0;
// 854 obf: bootstrap.bwh.ap
let field_5217 = 0;
// 854 obf: bootstrap.bwh.A
let field_5218 = 0;
// 854 obf: bootstrap.bwh.j
let field_5219 = 0;
// 854 obf: bootstrap.bwh.af
let field_5220 = 0;
// 854 obf: bootstrap.bwh.u
let field_5221 = -1;
// 854 obf: bootstrap.bwh.aG
let field_5222 = -1;
// 854 obf: bootstrap.bwh.i
const field_5223 = mat4.create();
// 854 obf: bootstrap.bwh.au
let field_5224: ScreenQuad | undefined = undefined;

// 854 obf: bootstrap.bwh.g
method_4524 = (arg0): void => {
    arg0.preventDefault();
    field_5190 = true;
};

// 854 obf: bootstrap.bwh.ad
method_4525 = (arg0?: unknown): void => {};

// 854 obf: bootstrap.bwh.aa
const method_4538 = RT7Core.method_323;

// 854 obf: bootstrap.bwh.av
const field_5225 = {
    // 854 obf: bootstrap.bwh.width
    width: 0,
    // 854 obf: bootstrap.bwh.height
    height: 0
};

// 854 obf: bootstrap.bwh.Y
const method_4539 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void => {
    if (arg4 || arg0 !== RT7Core.field_1362 || arg1 !== RT7Core.field_1363 || arg2 !== RT7Core.field_1366 || arg3 !== RT7Core.field_1367) {
        if (arg4 || RT7Core.field_1362 === -1) {
            RT7Core.field_1362 = arg0;
            RT7Core.field_1363 = arg1;
            RT7Core.field_1364 = arg0 + arg2;
            RT7Core.field_1365 = arg1 + arg3;
        } else {
            RT7Core.field_1362 = Math.max(RT7Core.field_1362, arg0);
            RT7Core.field_1363 = Math.max(RT7Core.field_1363, arg1);
            RT7Core.field_1364 = Math.min(RT7Core.field_1364, arg0 + arg2);
            RT7Core.field_1365 = Math.min(RT7Core.field_1365, arg1 + arg3);
        }
        RT7Core.field_1366 = RT7Core.field_1364 - RT7Core.field_1362;
        RT7Core.field_1367 = RT7Core.field_1365 - RT7Core.field_1363;
    }
};

// 854 obf: bootstrap.bwh.aI
const method_4540 = RT7Core.enableScissorTest;

// 854 obf: bootstrap.bwh.S
const method_4541 = RT7Core.method_433;

// 854 obf: bootstrap.bwh.N
const method_4542 = RT7Core.method_325;

// 854 obf: bootstrap.bwh.M
const method_4543 = RT7Core.method_324;

// 854 obf: bootstrap.bwh.L
method_4526 = RT7Core.method_1297;

// 854 obf: bootstrap.bwh.I
method_4527 = RT7Core.method_1298;

// 854 obf: bootstrap.bwh.G
method_4528 = RT7Core.method_607;

// 854 obf: bootstrap.bwh.E
method_4529 = RT7Core.method_606;

// 854 obf: bootstrap.bwh.D
const method_4544 = RT7Core.method_890;

// 854 obf: bootstrap.bwh.y
const method_4545 = RT7Core.method_891;

// 854 obf: bootstrap.bwh.t
method_4530 = (arg0, arg1, arg2: unknown, arg3: number, arg4?: number[], arg5?: number[]): void => {
    RT7Core.method_324();
    const var1 = arg0.getWidth() / arg3;
    const var2 = arg0.getHeight() / arg3;
    RT7Core.bindOnscreenFramebuffer(arg1);
    const var3 = method_4536();
    const var4 = method_4537();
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
            field_5224!.set(arg5[0], arg5[1], arg5[2], arg5[3], var5, var6, var7, var8);
        } else {
            field_5224!.set(arg5[0], arg5[1], arg5[2], arg5[3]);
        }
    } else {
        field_5224!.set(0, 0, var1, var2);
    }
    field_5224!.bind();
    const var9 = ShaderManager.method_259(ShaderType.field_380.id, undefined);
    ShaderManager.method_288(var9, true);
    mat4.ortho(0, var3, 0, var4, 0.1, 5e3, field_5223);
    const var10 = RT7Core.bindTexture(TextureUnits.field_254, arg0.method_130(), field_5189!.TEXTURE_2D);
    field_5189!.uniform1i(var9.method_274(ShaderElement.field_148.id)!, var10);
    method_4538(0, 0, var3, var4);
    if (arg2) {
        RT7Core.gl!.clear(RT7Core.gl!.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl!.uniformMatrix4fv(var9.method_274(ShaderElement.field_101.id)!, false, field_5223);
    RT7Core.gl!.vertexAttribPointer(var9.method_276(ShaderElement.field_220.id), 2, RT7Core.gl!.FLOAT, false, 16, 0);
    RT7Core.gl!.vertexAttribPointer(var9.method_276(ShaderElement.field_227.id), 2, RT7Core.gl!.FLOAT, false, 16, 8);
    RT7Core.gl!.drawElements(RT7Core.gl!.TRIANGLES, 6, RT7Core.gl!.UNSIGNED_SHORT, 0);
    RT7Core.method_325();
    RT7Core.method_326();
};
// 854 obf: bootstrap.bwh._mjj
RT7Core.method_429 = method_4530;

// 854 obf: bootstrap.bwh.q
const method_4548 = (arg0: Framebuffer | null): void => {
    if (arg0 !== null) {
        field_5221 = arg0.getWidth();
        field_5222 = arg0.getHeight();
        field_5189!.bindFramebuffer(field_5189!.FRAMEBUFFER, arg0.method_570()!);
    } else {
        field_5221 = field_5222 = -1;
        field_5189!.bindFramebuffer(field_5189!.FRAMEBUFFER, null);
    }
};
// 854 obf: bootstrap.bwh._mjl
RT7Core.bindOnscreenFramebuffer = method_4548;
// 854 obf: bootstrap.bwh.ak
let field_5226: number | undefined = undefined;
// 854 obf: bootstrap.bwh.h
const field_5227 = new Array<boolean | undefined>(TextureUnits.field_240);
// 854 obf: bootstrap.bwh.z
const field_5228 = new Array<WebGLTexture | null>(TextureUnits.field_240);
// 854 obf: bootstrap.bwh.e
const field_5229 = new Array<number>(TextureUnits.field_240);

// 854 obf: bootstrap.bwh.Q
method_4531 = (): void => {
    const var1 = new (
        Texture2D as (new (arg0: typeof RT7Core, arg1: number, arg2: number, arg3: ArrayBuffer, arg4: boolean) => Texture2D) &
            typeof Texture2D
    )(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    var1.method_315();
    for (let var2 = 0; var2 < TextureUnits.field_240; var2++) {
        field_5189!.activeTexture(field_5189!.TEXTURE0 + var2);
        field_5189!.bindTexture(field_5189!.TEXTURE_2D, var1.method_130());
    }
};

// 854 obf: bootstrap.bwh.bindTexture
RT7Core.bindTexture = (
    arg0: {
        // 854 obf: bootstrap._gto
        field_243: number;
        // 854 obf: bootstrap._gtt
        field_247?: boolean;
        // 854 obf: bootstrap._gtu
        field_248?: boolean;
    },
    arg1: WebGLTexture | null,
    arg2: number
) => {
    const var1 = arg0.field_243;
    if (field_5228[var1] === arg1 && field_5229[var1] === arg2) {
        if (arg1 === undefined) {
            field_5227[var1] = undefined;
        } else if (arg0.field_247 !== true) {
            field_5227[var1] = false;
        }

        if (field_5226 !== var1 && arg0.field_248) {
            field_5189!.activeTexture(field_5189!.TEXTURE0 + var1);
            field_5226 = var1;
        }
        return var1;
    }
    for (let var2 = 0; var2 < TextureUnits.field_240; var2++) {
        if (field_5228[var2] === arg1 && field_5229[var2] === arg2) {
            if (arg1 === undefined) {
                field_5227[var2] = undefined;
            } else if (arg0.field_247 !== true) {
                field_5227[var2] = false;
            }

            if (field_5226 !== var2 && arg0.field_248) {
                field_5189!.activeTexture(field_5189!.TEXTURE0 + var2);
                field_5226 = var2;
            }
            return var2;
        }
    }
    if (field_5227[var1] === undefined) {
        field_5189!.activeTexture(field_5189!.TEXTURE0 + var1);
        field_5226 = var1;
        field_5189!.bindTexture(arg2, arg1);
        field_5228[var1] = arg1;
        field_5229[var1] = arg2;
        if (arg1 === undefined) {
            field_5227[var1] = undefined;
        } else if (arg0.field_247 !== true) {
            field_5227[var1] = false;
        }

        RT7Core.method_1300();
        return var1;
    }
    for (let var3: number = TextureUnits.field_241; var3 < TextureUnits.field_240; var3++) {
        if (field_5227[var3] === undefined) {
            field_5189!.activeTexture(field_5189!.TEXTURE0 + var3);
            field_5226 = var3;
            field_5189!.bindTexture(arg2, arg1);
            field_5228[var3] = arg1;
            field_5229[var3] = arg2;
            if (arg1 === undefined) {
                field_5227[var1] = undefined;
            } else if (arg0.field_247 !== true) {
                field_5227[var3] = false;
            }

            RT7Core.method_1300();
            return var3;
        }
    }
    throw new Error('1477 ');
};

// 854 obf: bootstrap.bwh._mjn
RT7Core.method_326 = (): void => {
    for (let var1 = 0; var1 < TextureUnits.field_240; var1++) {
        field_5227[var1] = undefined;
    }
};

// 854 obf: bootstrap.bwh.ab
method_4532 = (): void => {
    TextureManager.method_446();
};

// 854 obf: bootstrap.bwh._mjo
RT7Core.method_915 = (): void => {
    field_5208++;
};

// 854 obf: bootstrap.bwh._mjq
RT7Core.method_1301 = (): number => {
    return field_5208;
};

// 854 obf: bootstrap.bwh._mjs
RT7Core.method_261 = (): void => {
    field_5209++;
};

// 854 obf: bootstrap.bwh._mju
RT7Core.method_1302 = (): number => {
    return field_5209;
};

// 854 obf: bootstrap.bwh._mjv
RT7Core.method_1300 = (): void => {
    field_5210++;
};

// 854 obf: bootstrap.bwh._mjw
RT7Core.method_1303 = (): number => {
    return field_5210;
};

// 854 obf: bootstrap.bwh._mjx
RT7Core.method_731 = (): void => {
    field_5211++;
};

// 854 obf: bootstrap.bwh._mjz
RT7Core.method_1304 = (): number => {
    return field_5211;
};

// 854 obf: bootstrap.bwh._mka
RT7Core.method_1269 = (): void => {
    field_5212++;
};

// 854 obf: bootstrap.bwh._mkb
RT7Core.method_1305 = (): number => {
    return field_5212;
};

// 854 obf: bootstrap.bwh._mkd
RT7Core.method_732 = (arg0: number): void => {
    field_5213 += arg0;
};

// 854 obf: bootstrap.bwh._mke
RT7Core.method_1306 = (): number => {
    return field_5213;
};

// 854 obf: bootstrap.bwh._mkg
RT7Core.method_1307 = (arg0: number): void => {
    field_5214 += arg0;
};

// 854 obf: bootstrap.bwh._mkh
RT7Core.method_851 = (): number => {
    return field_5214;
};

// 854 obf: bootstrap.bwh._mki
RT7Core.method_1308 = (): void => {
    field_5215++;
};

// 854 obf: bootstrap.bwh._mkj
RT7Core.method_1309 = (): number => {
    return field_5215;
};

// 854 obf: bootstrap.bwh._mkl
RT7Core.method_1310 = (arg0: number): void => {
    field_5216 += arg0;
};

// 854 obf: bootstrap.bwh._mkn
RT7Core.method_1311 = (): number => {
    return field_5216;
};

// 854 obf: bootstrap.bwh._mko
RT7Core.method_1312 = (): void => {
    field_5217++;
};

// 854 obf: bootstrap.bwh._mkp
RT7Core.method_1313 = (): number => {
    return field_5217;
};

// 854 obf: bootstrap.bwh._mkr
RT7Core.method_1314 = (): void => {
    field_5218++;
};

// 854 obf: bootstrap.bwh._jqo
RT7Core.method_872 = (): number => {
    return field_5218;
};

// 854 obf: bootstrap.bwh._mao
RT7Core.method_843 = (): number => {
    return ParticleManager.method_843();
};

// 854 obf: bootstrap.bwh._mks
RT7Core.method_282 = (): void => {
    field_5219++;
};

// 854 obf: bootstrap.bwh._mkt
RT7Core.method_281 = (): void => {
    field_5220++;
};

// 854 obf: bootstrap.bwh._mku
RT7Core.method_1315 = (): number => {
    return field_5219;
};

// 854 obf: bootstrap.bwh._mkv
RT7Core.method_1316 = (): number => {
    return field_5220;
};
// 854 obf: bootstrap.bwh.ao
const field_5230 = new Array<unknown>(0);

// 854 obf: bootstrap.bwh._mkw
RT7Core.method_1317 = (arg0: unknown): void => {
    field_5230.push(arg0);
};

// 854 obf: bootstrap.bwh._mky
RT7Core.method_1318 = (): void => {
    field_5230.length = 0;
};

// 854 obf: bootstrap.bwh._mkz
RT7Core.method_1319 = () => {
    return field_5230;
};

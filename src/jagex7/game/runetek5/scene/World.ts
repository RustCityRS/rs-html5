import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { SceneManager } from './SceneManager';
import type { class_71 } from '../../../unidentified/class_71';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../constants/MapConstants';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AlphaMode } from '../../../graphics/runetek7/constants/AlphaMode';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableQueue } from '../../../graphics/runetek7/renderer/DrawableQueue';
import { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { SceneGraph } from '../../../graphics/runetek7/scenegraph/SceneGraph';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { AABB } from '../../../math/primitives/AABB';
import { Frustum } from '../../../math/primitives/Frustum';
import { CoordGrid } from '../../shared/movement/CoordGrid';
import { Js5Archive } from '../config/Js5Archive';
import { LODConstants } from '../lod/LODConstants';
import { LODLevel } from '../lod/LODLevel';
import { MapEnvironmentSettings } from '../map/MapEnvironmentSettings';
import { EntityType } from './EntityType';
import { HeightMap } from './HeightMap';
import { LinkMap } from './LinkMap';
import { LinkMapConstants } from './LinkMapConstants';
import { SceneTimeOverride } from './SceneTimeOverride';
import { ScreenSpace } from './ScreenSpace';
import { MapSquare } from './entities/MapSquare';

// 822 obf: bootstrap.bgx
export interface World {
    // 822 obf: bootstrap.bgx._ush
    method_2156: () => { method_2034: () => unknown };

    // 822 obf: bootstrap.bgx._usj
    method_3303: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        method_2296: () => string | null;
    };

    // 822 obf: bootstrap.bgx._usk
    method_2368: () => { field_1650: CoordGrid; field_2897: unknown; members: boolean }[] | null;

    // 822 obf: bootstrap.bgx._usm
    method_1811: () => unknown;

    // 822 obf: bootstrap.bgx._lme
    method_2354: () => EffectState;

    // 822 obf: bootstrap.bgx._uso
    method_3804: () => number;

    // 822 obf: bootstrap.bgx._usq
    method_3805: () => number;

    // 822 obf: bootstrap.bgx._usr
    method_2369: (arg0: number, arg1: number) => MapSquare | undefined;

    // 822 obf: bootstrap.bgx._ust
    method_3968: () => number[];

    // 822 obf: bootstrap.bgx._her
    method_1674: () => unknown;

    // 822 obf: bootstrap.bgx._usv
    method_1672: () => unknown;

    // 822 obf: bootstrap.bgx._lmw
    method_2155: () => { field_2175: unknown } | undefined;

    // 822 obf: bootstrap.bgx._usw
    method_3527: () => boolean;

    // 822 obf: bootstrap.bgx._usx
    method_3937: (arg0: boolean) => void;

    // 822 obf: bootstrap.bgx._usy
    method_3994: () => boolean;

    // 822 obf: bootstrap.bgx._uta
    method_3995: () => void;

    // 822 obf: bootstrap.bgx._utb
    method_3880: () => number;

    // 822 obf: bootstrap.bgx._utd
    method_3992: (arg0: number, arg1: unknown) => void;

    // 822 obf: bootstrap.bgx._utf
    method_3993: (arg0: number) => void;

    // 822 obf: bootstrap.bgx._utg
    method_3996: (arg0: number) => unknown;

    // 822 obf: bootstrap.bgx._uti
    method_1818: () => boolean;

    // 822 obf: bootstrap.bgx._utk
    method_2362: (arg0: boolean) => void;

    // 822 obf: bootstrap.bgx._utp
    method_3938: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 822 obf: bootstrap.bgx._utr
    method_3806: () => { field_4024: MapSquare | undefined; field_4025: number; field_4026: number }[];

    // 822 obf: bootstrap.bgx._uts
    method_3025: () => void;

    // 822 obf: bootstrap.bgx._knv
    getNear: () => number;

    // 822 obf: bootstrap.bgx._utt
    method_3694: () => Float32Array;

    // 822 obf: bootstrap.bgx._utv
    method_3997: () => Float32Array;

    // 822 obf: bootstrap.bgx._utx
    method_2215: () => Float32Array;

    // 822 obf: bootstrap.bgx._uty
    method_2216: () => Float32Array;

    // 822 obf: bootstrap.bgx._uua
    method_2154: () => unknown;

    // 822 obf: bootstrap.bgx._uuc
    method_2063: () => number;

    // 822 obf: bootstrap.bgx._uue
    method_2037: () => number;

    // 822 obf: bootstrap.bgx._uug
    method_1819: () => { width: number; height: number };

    // 822 obf: bootstrap.bgx._uuh
    method_3998: (arg0: number) => void;

    // 822 obf: bootstrap.bgx._uuj
    method_3999: () => number;

    // 822 obf: bootstrap.bgx._uul
    method_4000: () => void;

    // 822 obf: bootstrap.bgx._uun
    method_4001: () => boolean;

    // 822 obf: bootstrap.bgx._uuo
    method_1821: (arg0: {
        // 822 obf: bootstrap._fxf
        method_1644: () => { method_1601: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 822 obf: bootstrap.bgx._ckr
    method_2034: () => unknown;

    // 822 obf: bootstrap.bgx._uuq
    method_4002: (arg0?: unknown) => void;

    // 822 obf: bootstrap.bgx._uur
    method_4003: () => boolean;

    // 822 obf: bootstrap.bgx._uus
    method_4004: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 822 obf: bootstrap.bgx._uut
    method_4005: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 822 obf: bootstrap.bgx._uuu
    method_3380: (
        arg0: number[][][],
        arg1: {
            // 822 obf: bootstrap._wtc
            field_2175: unknown;
        }
    ) => void;

    // 822 obf: bootstrap.bgx._jk
    method_150: () => void;

    // 822 obf: bootstrap.bgx._bkr
    method_33: () => void;

    // 822 obf: bootstrap.bgx._uuy
    method_4006: () => unknown;

    // 822 obf: bootstrap.bgx._rt
    method_196: () => void;

    // 822 obf: bootstrap.bgx._uuz
    method_4007: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: bootstrap.bgx._jf
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 822 obf: bootstrap._kpa
            getViewMatrix: (arg0: Float32Array) => void;

            // 822 obf: bootstrap._koo
            method_698: (arg0: Float32Array) => void;

            // 822 obf: bootstrap._kom
            method_697: (arg0: Float32Array) => void;

            // 822 obf: bootstrap._knv
            getNear: () => number;

            // 822 obf: bootstrap._kny
            getDistanceForLOD: () => number;

            // 822 obf: bootstrap._kns
            getFieldOfView: () => number;

            // 822 obf: bootstrap._knu
            getAspectRatio: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 822 obf: bootstrap.level
            level: number;
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg4: number,
        arg5: {
            // 822 obf: bootstrap.w
            w: number;
            // 822 obf: bootstrap._bwt
            field_538: number;
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 822 obf: bootstrap.left
            left: number;
            // 822 obf: bootstrap._bss
            field_609: number;
            // 822 obf: bootstrap.top
            top: number;
            // 822 obf: bootstrap._bst
            field_610: number;
        }
    ) => number;

    // 822 obf: bootstrap.bgx._uvc
    method_1857: (arg0: {
        method_1355: () => { method_1820: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1657: (arg0: boolean) => void;
    }) => boolean;

    // 822 obf: bootstrap.bgx._uvg
    method_4008: () => void;

    // 822 obf: bootstrap.bgx._uvi
    method_3283: (
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number
    ) => undefined;

    // 822 obf: bootstrap.bgx._uvl
    method_3026: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.bgx._uvm
    method_4009: (arg0: unknown) => void;

    // 822 obf: bootstrap.bgx._ion
    method_2182: (arg0: unknown, arg1: number, arg2: number[]) => number;

    // 822 obf: bootstrap.bgx._uwa
    method_3695: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1644: () => { method_1601: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 822 obf: bootstrap.bgx._uwc
    method_1827: (
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: Float32Array;
            // 822 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3879: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 822 obf: bootstrap.bgx._uwd
    method_2077: (arg0?: number[]) => unknown[] | undefined;
}

// 822 obf: bootstrap.bgx
export const World = (arg0: {
    // 822 obf: bootstrap._cla
    sceneManager: typeof SceneManager;
    // 822 obf: bootstrap._bi
    field_236: {
        method_1016: () => unknown;
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { method_1233: (arg0: null) => void } | null) => void;
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_786: () => void;
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_787: () => void;
        method_1263: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        method_414: () => unknown;
        field_844: {
            method_1213: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: unknown,
                arg10: boolean
            ) => void;
            method_762: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: unknown,
                arg10: boolean
            ) => void;
        };
    };
    // 822 obf: bootstrap._bj
    js5ResourceProvider: {
        method_144: (arg0: unknown) => boolean;
        method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
        method_145: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_116: () => unknown; g4: () => number; g1: () => number };
    };
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._ckv
    field_1503: typeof AssetBuilder;
    // 822 obf: bootstrap._inm
    field_4164: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        method_2296: () => unknown;
    };
    // 822 obf: bootstrap._ehx
    field_551: {
        method_538: (arg0: number) => unknown;
        method_196: () => void;
        method_212: (arg0: number) => unknown;
        method_540: () => unknown;
        method_531: () => unknown;
        method_281: (arg0: number, arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }) => void;
        method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_526: (arg0: Float32Array, arg1: number) => void;
        method_527: (arg0: Float32Array, arg1: number) => void;
        method_528: (arg0: Float32Array, arg1: number) => void;
        method_529: (arg0: Float32Array, arg1: number) => void;
        method_530: (arg0: unknown, arg1: number) => void;
    };
    // 822 obf: bootstrap._ino
    field_4165: unknown;
    // 822 obf: bootstrap._ckx
    field_3827: unknown;
    // 822 obf: bootstrap._inn
    field_2799: unknown;
    // 822 obf: bootstrap._inp
    field_4166: unknown;
}) => {
    let var1: SceneGraph;
    let method_8008: (arg0: {
        // 822 obf: bootstrap._gxu
        method_1820: () => { method_629: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 822 obf: bootstrap._gxx
        method_1873: () => { method_1666: () => void };

        // 822 obf: bootstrap._gxr
        method_1236: () => unknown[];
    }) => void;
    let method_8009: (
        arg0: {
            // 822 obf: bootstrap._mar
            method_1016: () => unknown;

            // 822 obf: bootstrap._mei
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 822 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 822 obf: bootstrap._mcu
            getCanvasWidth: () => number;

            // 822 obf: bootstrap._mcv
            getCanvasHeight: () => number;

            // 822 obf: bootstrap._meo
            bindOnscreenFramebuffer: (arg0: { method_1233: (arg0: null) => void } | null) => void;

            // 822 obf: bootstrap._mdc
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap._mcx
            method_786: () => void;

            // 822 obf: bootstrap._mdk
            method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 822 obf: bootstrap._mcz
            method_787: () => void;

            // 822 obf: bootstrap._gdh
            method_1263: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 822 obf: bootstrap._mav
            method_414: () => unknown;
            // 822 obf: bootstrap._mcp
            field_844: {
                method_1213: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number,
                    arg9: unknown,
                    arg10: boolean
                ) => void;
                method_762: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number,
                    arg9: unknown,
                    arg10: boolean
                ) => void;
            };
        },
        arg1: number,
        arg2: number,
        arg3: number
    ) => void;
    let method_8010: (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg2: number
    ) => void;
    let method_8011: (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_8012: (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_8013: (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_8014: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_8015: (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_8016: (
        arg0: {
            // 822 obf: bootstrap._bzp
            maxPoint: number[];
            // 822 obf: bootstrap._bzo
            minPoint: number[];
        },
        arg1: {
            // 822 obf: bootstrap._bzp
            maxPoint: number[];
            // 822 obf: bootstrap._bzo
            minPoint: number[];
        }
    ) => number;
    let method_8017: (
        arg0: {
            // 822 obf: bootstrap.priority
            priority: number;
            // 822 obf: bootstrap._bqi
            shaderTypeID: number;
            // 822 obf: bootstrap._dxe
            field_480: number;
            // 822 obf: bootstrap._brl
            drawEyeDepth: number;
        },
        arg1: {
            // 822 obf: bootstrap.priority
            priority: number;
            // 822 obf: bootstrap._bqi
            shaderTypeID: number;
            // 822 obf: bootstrap._dxe
            field_480: number;
            // 822 obf: bootstrap._brl
            drawEyeDepth: number;
        }
    ) => number;
    let method_8018: (
        arg0: {
            // 822 obf: bootstrap._brl
            drawEyeDepth: number;
            // 822 obf: bootstrap._osy
            field_483: number;
            // 822 obf: bootstrap._gbt
            field_482: number;
            // 822 obf: bootstrap._gbu
            field_484: number;
            // 822 obf: bootstrap._bqi
            shaderTypeID: number;
            // 822 obf: bootstrap._dxe
            field_480: number;
        },
        arg1: {
            // 822 obf: bootstrap._brl
            drawEyeDepth: number;
            // 822 obf: bootstrap._osy
            field_483: number;
            // 822 obf: bootstrap._gbt
            field_482: number;
            // 822 obf: bootstrap._gbu
            field_484: number;
            // 822 obf: bootstrap._bqi
            shaderTypeID: number;
            // 822 obf: bootstrap._dxe
            field_480: number;
        }
    ) => number;
    let method_8020: (
        arg0: unknown,
        arg1: unknown,
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: boolean,
        arg9: boolean,
        arg10: boolean
    ) => void;
    let method_8022: (
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_8023: (
        arg0: {
            method_2232: () => number;
            method_108: () => number;
            method_2231: () => number;
            method_2219: () => number;
            method_2220: () => number;
            method_2221: () => unknown;
            method_2223: () => number;
            method_2246: (
                arg0: {
                    method_144: (arg0: unknown) => boolean;
                    method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                    method_145: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                },
                arg1: undefined
            ) => unknown;
            method_2226: () => unknown;
            method_2225: () => unknown;
            method_2233: () => unknown;
            method_2238: () => unknown;
            method_2239: () => unknown;
            method_2240: () => unknown;
            method_2241: () => unknown;
            method_2242: () => unknown;
            method_2243: () => unknown;
            method_2244: () => unknown;
            method_2236: (
                arg0: unknown,
                arg1: {
                    method_144: (arg0: unknown) => boolean;
                    method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                    method_145: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                }
            ) => unknown;
        },
        arg1: boolean,
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let var16: (arg0: number, arg1: number) => void;
    let method_8024: (arg0: unknown, arg1: number[], arg2: number) => number;
    let method_8026: (arg0?: MapSquare) => void;
    let method_8027: (
        arg0: { method_3879: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_3593: (arg0: unknown) => unknown;
            method_3879: (arg0: Float32Array) => number;
            method_939: () => unknown;
            method_3878: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_8028: (arg0: {
        // 822 obf: bootstrap._gxx
        method_1873: () => { method_129: () => number };

        // 822 obf: bootstrap._gyp
        method_251: (arg0: Float32Array) => void;

        // 822 obf: bootstrap._gxr
        method_1236: () => unknown[];
    }) => void;

    let var21: Float32Array;

    let var22: {
        // 822 obf: bootstrap._ckr
        method_2034: () => unknown;
    };

    let var23: {
        // 822 obf: bootstrap._mar
        method_1016: () => unknown;

        // 822 obf: bootstrap._mei
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 822 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 822 obf: bootstrap._mcu
        getCanvasWidth: () => number;

        // 822 obf: bootstrap._mcv
        getCanvasHeight: () => number;

        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: { method_1233: (arg0: null) => void } | null) => void;

        // 822 obf: bootstrap._mdc
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 822 obf: bootstrap._mcx
        method_786: () => void;

        // 822 obf: bootstrap._mdk
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 822 obf: bootstrap._mcz
        method_787: () => void;

        // 822 obf: bootstrap._gdh
        method_1263: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 822 obf: bootstrap._mav
        method_414: () => unknown;
        // 822 obf: bootstrap._mcp
        field_844: {
            method_1213: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: unknown,
                arg10: boolean
            ) => void;
            method_762: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: unknown,
                arg10: boolean
            ) => void;
        };
    };
    let var24: {
        // 822 obf: bootstrap._tql
        method_144: (arg0: unknown) => boolean;

        // 822 obf: bootstrap._pzr
        method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };

        // 822 obf: bootstrap._tqr
        method_145: (arg0: unknown, arg1: unknown) => unknown;

        // 822 obf: bootstrap.getFile
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_116: () => unknown; g4: () => number; g1: () => number };
    };
    let var25: typeof ConfigProvider;
    let var26: typeof AssetBuilder;
    let var27: unknown;
    const var28 = 250;
    const var29 = 0.6;
    const var30 = 2;
    const var31 = 0.5;
    const var32 = 1;
    const var33 = 0.5;
    const var34 = new Float32Array(3);
    const var35 = new Float32Array(4);
    const var36 = new Float32Array(4);
    const var37 = mat4.create();
    const var38 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
    const var39 = [0, 0, 0];
    let var40: {
        // 822 obf: bootstrap._nuy
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 822 obf: bootstrap._vsq
        method_2296: () => unknown;
    };

    let var41: { field_1650: CoordGrid; field_2897: unknown; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var42: {
        // 822 obf: bootstrap._wwf
        method_538: (arg0: number) => unknown;

        // 822 obf: bootstrap._rt
        method_196: () => void;

        // 822 obf: bootstrap._kmx
        method_212: (arg0: number) => unknown;

        // 822 obf: bootstrap._wwi
        method_540: () => unknown;

        // 822 obf: bootstrap._wvs
        method_531: () => unknown;

        // 822 obf: bootstrap._mmh
        method_281: (arg0: number, arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }) => void;

        // 822 obf: bootstrap._mmj
        method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 822 obf: bootstrap._wvg
        method_526: (arg0: Float32Array, arg1: number) => void;

        // 822 obf: bootstrap._wvk
        method_527: (arg0: Float32Array, arg1: number) => void;

        // 822 obf: bootstrap._wvm
        method_528: (arg0: Float32Array, arg1: number) => void;

        // 822 obf: bootstrap._wvo
        method_529: (arg0: Float32Array, arg1: number) => void;

        // 822 obf: bootstrap._wvq
        method_530: (arg0: unknown, arg1: number) => void;
    };

    let var43: unknown;
    let var44:
        | {
              // 822 obf: bootstrap._efa
              method_2990: () => unknown;
          }
        | undefined = undefined;
    let var45: number;
    let var46: number;
    let var47: number;
    let var48: number;

    let var49 = -1;
    let var50 = -1;
    let var51 = -1;
    let var52 = -1;
    let var53 = -1;
    let var54 = -1;
    let var55 = -1;
    let var56 = -1;
    let var57: number;
    let var58: number;
    let var59: number;
    let var60: (MapSquare | undefined)[][] | undefined;

    let var61: MapSquare | undefined;
    const var62 = [0, 0];

    let var63 = -1;
    let var64 = -1;
    let var65: HeightMap;

    let var66: LinkMap;

    let var67: number[][][];
    let var68: number | undefined = undefined;
    let var69: number | undefined = undefined;
    let var70:
        | {
              // 822 obf: bootstrap._wtc
              field_2175: unknown;
          }
        | undefined = undefined;

    let var71 = false;

    let var72 = false;

    let var73: {
        // 822 obf: bootstrap._gcr
        method_2237: () => boolean;

        // 822 obf: bootstrap._gde
        method_2246: (
            arg0: {
                method_144: (arg0: unknown) => boolean;
                method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                method_145: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 822 obf: bootstrap._gcq
        method_2236: (
            arg0: unknown,
            arg1: {
                method_144: (arg0: unknown) => boolean;
                method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                method_145: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 822 obf: bootstrap._gch
        method_2223: () => number;

        // 822 obf: bootstrap._gcp
        method_2235: (arg0: unknown) => void;
    };
    let var74 = false;
    let var75 = 0;

    const var76: Record<number, unknown> = {};

    const var77 = {
        // 822 obf: bootstrap.bgx._ush
        method_2156() {
            return var22;
        },

        // 822 obf: bootstrap.bgx._usj
        method_3303() {
            return var40;
        },

        // 822 obf: bootstrap.bgx._usk
        method_2368() {
            return var41;
        },

        // 822 obf: bootstrap.bgx._usm
        method_1811() {
            return var1.method_2402();
        },

        // 822 obf: bootstrap.bgx._lme
        method_2354() {
            return var42;
        },

        // 822 obf: bootstrap.bgx._uso
        method_3804(): number {
            return var47;
        },

        // 822 obf: bootstrap.bgx._usq
        method_3805(): number {
            return var48;
        },

        // 822 obf: bootstrap.bgx._usr
        method_2369(arg0: number, arg1: number) {
            if (var60 === undefined || var60[arg0 - var45] === undefined) {
                return undefined;
            }
            return var60[arg0 - var45][arg1 - var46];
        },

        // 822 obf: bootstrap.bgx._ust
        method_3968() {
            return var62;
        },

        // 822 obf: bootstrap.bgx._her
        method_1674() {
            return var65;
        },

        // 822 obf: bootstrap.bgx._usv
        method_1672() {
            return var66;
        },

        // 822 obf: bootstrap.bgx._lmw
        method_2155() {
            return var70;
        },

        // 822 obf: bootstrap.bgx._usw
        method_3527(): boolean {
            return var61 !== undefined && var61.method_1636() <= LODLevel.field_206;
        },

        // 822 obf: bootstrap.bgx._usx
        method_3937(arg0: boolean): void {
            var71 = arg0;
        },

        // 822 obf: bootstrap.bgx._usy
        method_3994(): boolean {
            return var71;
        },

        // 822 obf: bootstrap.bgx._uta
        method_3995(): void {
            var72 = !var72;
        },

        // 822 obf: bootstrap.bgx._utb
        method_3880(): number {
            return var75++;
        },

        // 822 obf: bootstrap.bgx._utd
        method_3992(arg0: number, arg1: unknown): void {
            var76[arg0] = arg1;
        },

        // 822 obf: bootstrap.bgx._utf
        method_3993(arg0: number): void {
            var76[arg0] = undefined;
        },

        // 822 obf: bootstrap.bgx._utg
        method_3996(arg0: number) {
            return var76[arg0];
        }
    } as World;
    let var78: unknown = undefined;
    let var79: null | undefined = undefined;
    let var80:
        | {
              // 822 obf: bootstrap._utm
              terrainLightingA: number;
              // 822 obf: bootstrap._uto
              terrainLightingB: number;
              // 822 obf: bootstrap._bon
              worldMap3DViewLightingX: number;
              // 822 obf: bootstrap._bop
              worldMap3DViewLightingY: number;
              // 822 obf: bootstrap._bor
              worldMap3DViewLightingZ: number;
              // 822 obf: bootstrap._tgf
              field_677: boolean;
          }
        | undefined = undefined;
    const method_8004 = (): boolean => {
        return var80 !== undefined;
    };

    const var82 = new Array<{ field_4024: MapSquare | undefined; field_4025: number; field_4026: number }>(0);

    let var83 = false;

    const var84 = MapEnvironmentSettings({ field_2683: true });
    const var85 = MapConstants.field_1133 / 2;

    const var86 = vec3.create();
    const var87 = vec3.create();
    const var88 = mat4.create();
    let var89 = var88;
    const var90 = new Frustum();

    const var91 = mat4.create();

    const var92 = mat4.create();

    let var93 = MapConstants.field_387;

    let var94 = 0;

    const var95 = {
        width: -1,
        height: -1
    };
    const method_8005 = (arg0: number, arg1: number): void => {
        var95.width = arg0;
        var95.height = arg1;
    };

    const var97 = mat4.create();
    const var98 = mat4.create();
    const var99 = mat4.create();
    const var100 = mat4.create();
    const var101 = new Frustum();
    const var102 = new Frustum();
    const var103 = new Float32Array([0, 1, 0]);
    var21 = vec3.create();
    const var104 = new Float32Array([1, 1, -1]);
    const var105 = new Array<Float32Array>(8);
    for (let var106 = 0; var106 < 8; var106++) {
        var105[var106] = vec3.create();
    }
    const var107 = vec3.create();
    const var108 = vec3.create();
    var21 = vec3.create();
    const var109 = vec3.create();
    let var110 = 0;
    let var111 = 0;
    let var112 = 1;
    let var113 = 0;
    const var114 = mat4.create();
    const var115 = vec3.create();
    const var116 = new Frustum();
    const var117 = new Float32Array([0, 1, 0]);
    let var118 = mat4.create();
    const var119 = vec3.create();
    let var120 = 0;
    let var121 = mat4.create();
    let var122 = 100;

    let var123 = 1;

    const var124 = 0.75;
    let var125 = false;
    let var126: Framebuffer | null = null;
    let var127: Framebuffer | null = null;
    let var128: Framebuffer | null = null;
    let var129: Framebuffer | null = null;
    const var130 = new Array<{
        method_1873: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        method_1869: () => unknown;
    }>(50);
    let var131 = 0;
    const var132 = new Array<
        | {
              method_1873: () =>
                  | { method_1648: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              method_1869: () => unknown;
          }
        | undefined
    >(1e3);
    let var133 = 0;
    let var134 = true;
    let var135 = true;

    const var136 = Array<DrawableQueue>(RenderPassType.field_708);
    var136[RenderPassType.field_978] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_143] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_979] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_127] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_393] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_148] = new DrawableQueue(1e3, 50, 1e3);
    const var137 = new (
        DrawableQueueManager as (new (arg0: typeof var136, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var136, RenderPassType.field_979, DrawableQueue.field_3586.field_57);
    const var138 = new Array<{ method_1644: () => { method_1601: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var139 = 0;
    const var140 = 0;
    const var141 = 1;
    const var142 = 2;
    const var143 = new Array<unknown>(4);
    let var144 = 0;

    const var145 = MapConstants.field_1133 * 16;
    const var146 = AABB(new Float32Array(3), new Float32Array(3));
    const var147 = false;
    const var148 = undefined;
    const var149 = undefined;
    const var150 = undefined;
    const var151 = undefined;
    const var152 = undefined;

    let var153 = false;
    const var154 = 5;
    const var155 = undefined;
    const var156 = undefined;
    const var157 = undefined;
    const var158 = undefined;
    const var159 = undefined;

    let var160 = false;
    const var161 = undefined;
    let var162 = undefined;
    let var163 = undefined;

    const method_8006 = (): void => {
        const var1_2 = var1.method_2402();
        const var2 = var40.getBounds(var67 !== undefined);
        var45 = Math.floor(var2.displayMinX / MapConstants.field_1144);
        var47 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.field_1144);
        var57 = var47 - var45;
        var46 = Math.floor(var2.displayMinZ / MapConstants.field_1144);
        var48 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.field_1144);
        var58 = var48 - var46;
        if (var57 > var58) {
            var59 = var57;
        } else {
            var59 = var58;
        }
        var60 = new Array<(MapSquare | undefined)[]>(var57 + 1);
        var65 = new HeightMap({
            field_3928: var60,
            field_3929: var45,
            field_3930: var47,
            field_3931: var46,
            field_3932: var48
        });
        var66 = new LinkMap({
            field_3928: var60,
            field_3929: var45,
            field_3930: var47,
            field_3931: var46,
            field_3932: var48
        });
        for (let var3 = var45; var3 <= var47; var3++) {
            var60[var3 - var45] = new Array<MapSquare | undefined>(var58 + 1);
        }
    };

    const method_8007 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var40.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.field_387);
        for (let var3 = 0; var3 < MapConstants.field_387; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.field_1131);
            for (let var4 = 0; var4 < MapConstants.field_1131; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(MapConstants.field_1131);
                for (let var5 = 0; var5 < MapConstants.field_1131; var5++) {
                    const var6 = arg1 * MapConstants.field_1131 + var4 - Math.floor(var1.displayMinX / MapConstants.field_1132);
                    const var7 = arg2 * MapConstants.field_1131 + var5 - Math.floor(var1.displayMinZ / MapConstants.field_1132);
                    if (var6 >= 0 && var6 < arg0[var3].length && var7 >= 0 && var7 < arg0[var3][var6].length) {
                        const var8 = arg0[var3][var6][var7];
                        if (var8 !== -1) {
                            var2[var3][var4][var5] = {
                                level: (var8 >> 24) & 3,
                                zoneX: (var8 >> 14) & 1023,
                                zoneZ: (var8 >> 3) & 2047,
                                zoneAngle: (var8 >> 1) & 3
                            };
                        }
                    }
                }
            }
        }
        return var2;
    };
    if (arg0.sceneManager !== undefined && arg0.field_236 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_1488 !== undefined && arg0.field_1503 !== undefined && arg0.field_4164 !== undefined && arg0.field_551 !== undefined && arg0.field_4165 !== undefined) {
        var22 = arg0.sceneManager;
        var23 = arg0.field_236;
        var24 = arg0.js5ResourceProvider;
        var25 = arg0.field_1488;
        var26 = arg0.field_1503;
        var27 = arg0.field_3827;
        var40 = arg0.field_4164;
        var42 = arg0.field_551;
        var70 = arg0.field_4165 as
            | {
                  // 822 obf: bootstrap._wtc
                  field_2175: unknown;
              }
            | undefined;
        if (arg0.field_2799 !== undefined) {
            var67 = arg0.field_2799 as number[][][];
        }
        if (arg0.field_4166 !== undefined) {
            var44 = arg0.field_4166 as
                | {
                      // 822 obf: bootstrap._efa
                      method_2990: () => unknown;
                  }
                | undefined;
        }
        method_8006();
    } else {
        throw new Error('1567 ');
    }

    var77.method_1818 = method_8004;

    // 822 obf: bootstrap.bgx._utk
    var77.method_2362 = (arg0: boolean): void => {
        var82.length = 0;
        if (arg0 === true) {
            (var80 as
                | {
                      // 822 obf: bootstrap._utm
                      terrainLightingA: number;
                      // 822 obf: bootstrap._uto
                      terrainLightingB: number;
                      // 822 obf: bootstrap._bon
                      worldMap3DViewLightingX: number;
                      // 822 obf: bootstrap._bop
                      worldMap3DViewLightingY: number;
                      // 822 obf: bootstrap._bor
                      worldMap3DViewLightingZ: number;
                      // 822 obf: bootstrap._tgf
                      field_677: boolean;
                  }
                | {
                      terrainLightingA: number;
                      terrainLightingB: number;
                      worldMap3DViewLightingX: number;
                      worldMap3DViewLightingY: number;
                      worldMap3DViewLightingZ: number;
                  }
                | undefined) = {
                terrainLightingA: var29,
                terrainLightingB: var30,
                worldMap3DViewLightingX: var31,
                worldMap3DViewLightingY: var32,
                worldMap3DViewLightingZ: var33
            };
            (method_8028 as ((arg0: GraphNode | undefined) => void) & typeof method_8028)(var1.method_2402());
        } else {
            var80 = undefined;
        }
        LODConstants.method_2362(arg0);
        var74 = true;
        var83 = true;
    };

    // 822 obf: bootstrap.bgx._utp
    var77.method_3938 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var80!.terrainLightingA = arg0;
        var80!.terrainLightingB = arg1;
        var80!.worldMap3DViewLightingX = arg2;
        var80!.worldMap3DViewLightingY = arg3;
        var80!.worldMap3DViewLightingZ = arg4;
        var80!.field_677 = true;
    };

    // 822 obf: bootstrap.bgx._utr
    var77.method_3806 = () => {
        return var82;
    };

    // 822 obf: bootstrap.bgx._uts
    var77.method_3025 = (): void => {
        var83 = true;
    };

    // 822 obf: bootstrap.bgx._knv
    var77.getNear = (): number => {
        return var85;
    };

    // 822 obf: bootstrap.bgx._utt
    var77.method_3694 = () => {
        return var88;
    };

    // 822 obf: bootstrap.bgx._utv
    var77.method_3997 = () => {
        return var89;
    };

    // 822 obf: bootstrap.bgx._utx
    var77.method_2215 = () => {
        return var91;
    };

    // 822 obf: bootstrap.bgx._uty
    var77.method_2216 = () => {
        return var92;
    };

    // 822 obf: bootstrap.bgx._uua
    var77.method_2154 = () => {
        return var90;
    };

    // 822 obf: bootstrap.bgx._uuc
    var77.method_2063 = (): number => {
        return var93;
    };

    // 822 obf: bootstrap.bgx._uue
    var77.method_2037 = (): number => {
        return var94;
    };

    // 822 obf: bootstrap.bgx._uug
    var77.method_1819 = () => {
        return var95;
    };

    // 822 obf: bootstrap.bgx._uuh
    var77.method_3998 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var122 = arg0;
    };

    // 822 obf: bootstrap.bgx._uuj
    var77.method_3999 = (): number => {
        return var123;
    };

    // 822 obf: bootstrap.bgx._uul
    var77.method_4000 = (): void => {
        var135 = !var135;
    };

    // 822 obf: bootstrap.bgx._uun
    var77.method_4001 = (): boolean => {
        return var135;
    };

    // 822 obf: bootstrap.bgx._uuo
    var77.method_1821 = (arg0: {
        // 822 obf: bootstrap._fxf
        method_1644: () => { method_1601: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var138[var139++] = arg0;
    };

    // 822 obf: bootstrap.bgx._ckr
    var77.method_2034 = () => {
        return var22.method_2034();
    };

    // 822 obf: bootstrap.bgx._uuq
    var77.method_4002 = (arg0?: unknown): void => {};

    // 822 obf: bootstrap.bgx._uur
    var77.method_4003 = (): boolean => {
        return var147;
    };

    // 822 obf: bootstrap.bgx._uus
    var77.method_4004 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var153 = arg0;
    };

    // 822 obf: bootstrap.bgx._uut
    var77.method_4005 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var160 = arg0;
        var162 = arg3;
        var163 = arg4;
    };

    // 822 obf: bootstrap.bgx._uuu
    var77.method_3380 = (
        arg0: number[][][],
        arg1: {
            // 822 obf: bootstrap._wtc
            field_2175: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('1565 ');
        }
        if (var67 === undefined) {
            throw new Error('1566 ');
        }
        var67 = arg0;
        var70 = arg1;
        for (let var1 = var45; var1 <= var47; var1++) {
            for (let var2 = var46; var2 <= var48; var2++) {
                const var3 = var60![var1 - var45][var2 - var46];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_8007(var67, var1, var2);
                if (!var3.method_3985(var4)) {
                    (var3.method_3987 as ((arg0: typeof var4) => void) & typeof var3.method_3987)(var4);
                }
            }
        }
    };

    // 822 obf: bootstrap.bgx._jk
    var77.method_150 = (): void => {
        var129?.method_156();
        var128?.method_156();
        var126?.method_156();
        var127?.method_156();
        var129 = var128 = var126 = var127 = null;
        for (let var1_2 = 0; var1_2 < var60!.length; var1_2++) {
            for (let var2 = 0; var2 < var60![var1_2].length; var2++) {
                if (var60![var1_2][var2] !== undefined) {
                    method_8026(var60![var1_2][var2]);
                }
            }
        }
        var60 = undefined;
        var1.method_33();
        for (let var3 = 0; var3 < var138.length; var3++) {
            var138[var3] = undefined;
        }
        var139 = 0;
        for (let var4 = 0; var4 < var132.length; var4++) {
            var132[var4] = undefined;
        }
        var131 = var133 = 0;
    };
    const var166 = var77.method_150;

    // 822 obf: bootstrap.bgx._bkr
    var77.method_33 = (): void => {
        var166();
        method_8006();
    };

    // 822 obf: bootstrap.bgx._uuy
    var77.method_4006 = () => {
        const var1 = var42.method_538(EffectId.field_386);
        return var23.method_1016() && var1;
    };

    // 822 obf: bootstrap.bgx._rt
    var77.method_196 = (): void => {
        var42.method_196();
        if (!var77.method_3527()) {
            GameShell.method_1006(false);
        }
    };

    // 822 obf: bootstrap.bgx._uuz
    var77.method_4007 = (
        {
            method_4007(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_4006();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var129 === null || var129.getWidth() !== arg2 || var129.getHeight() !== arg3 || var129.method_1228() !== var1) {
                        if (var129 !== null) {
                            var129.method_156();
                        }
                        var129 = var23.method_173(arg2, arg3, true, false, var1);
                        var129.method_155();
                    }
                } else if (var129 !== null) {
                    var129.method_156();
                    var129 = null;
                }

                if (var128 === null || (arg0 && (var126 === null || var127 === null)) || var128.getWidth() !== arg2 || var128.getHeight() !== arg3 || var128.method_1228() !== var1) {
                    if (var128 !== null) {
                        var128.method_156();
                    }
                    if (var126 !== null) {
                        var126.method_156();
                    }
                    if (var127 !== null) {
                        var127.method_156();
                    }
                    var128 = var23.method_173(arg2, arg3, true, false, var1);
                    var128.method_155();
                    if (arg0) {
                        let var2 = arg2 * var124;
                        let var3 = arg3 * var124;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var126 = var23.method_173(var2, var3, true, false, var1);
                        var126.method_155();
                        var127 = var23.method_173(var2, var3, true, false, var1);
                        var127.method_155();
                    } else {
                        var126 = null;
                        var127 = null;
                    }
                }
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).method_4007;

    // 822 obf: bootstrap.bgx._jf
    var77.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 822 obf: bootstrap._kpa
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._koo
                    method_698: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._kom
                    method_697: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._knv
                    getNear: () => number;

                    // 822 obf: bootstrap._kny
                    getDistanceForLOD: () => number;

                    // 822 obf: bootstrap._kns
                    getFieldOfView: () => number;

                    // 822 obf: bootstrap._knu
                    getAspectRatio: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 822 obf: bootstrap.level
                    level: number;
                    // 822 obf: bootstrap._gxd
                    field_1460: number[];
                },
                arg4: number,
                arg5: {
                    // 822 obf: bootstrap.w
                    w: number;
                    // 822 obf: bootstrap._bwt
                    field_538: number;
                    // 822 obf: bootstrap.x
                    x: number;
                    // 822 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 822 obf: bootstrap.left
                    left: number;
                    // 822 obf: bootstrap._bss
                    field_609: number;
                    // 822 obf: bootstrap.top
                    top: number;
                    // 822 obf: bootstrap._bst
                    field_610: number;
                }
            ): number {
                let var1_2: unknown;

                var134 = var135;
                const var2_2 = arg1 - var120;
                var120 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.field_538;
                const var5_2 = var3_2 / var4_2;
                method_8005(var3_2, var4_2);
                var93 = arg4;
                var94 = arg3.level;
                var139 = 0;
                var131 = var133 = 0;
                (EffectManager.method_542 as ((arg0: typeof var42) => void) & typeof EffectManager.method_542)(var42);
                const var6_2 = var42.method_212(EffectId.field_392);
                (var6_2 as { method_515: (arg0: boolean) => void }).method_515(var125);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = method_8004() ? new Array<unknown>(0) : var42.method_540();
                const sceneScale = method_8004() || var7_2 ? 1 : var23.getSceneScale(var3_2, var4_2, var42.method_538(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_4007 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_4007)(
                    var7_2,
                    (var8_2 as { length: number }).length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var91);
                arg2.method_698(var86);
                arg2.method_697(var87);
                const var9_2 = method_8004() ? var86[1] - 50 : arg2.getNear();
                const var10 = method_8004() ? var86[1] + 50 : arg2.getDistanceForLOD();
                if (var7_2) {
                    var123 = var124;
                    const var11 = var125 ? -0.5 : 0.5;
                    mat4.method_256(
                        var11,
                        var11,
                        var3_2 * var124,
                        var4_2 * var124,
                        arg2.getFieldOfView() / 2,
                        arg2.getAspectRatio(var3_2, var4_2),
                        var9_2,
                        var10,
                        var88
                    );
                    mat4.method_255(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var89);
                } else {
                    var123 = 1;
                    mat4.method_255(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var88);
                    var89 = var88;
                }
                var90.method_1052(var91, var88);
                mat4.method_227(var89, var91, var92);
                let var12 = arg1;
                if (SceneTimeOverride.method_2935() !== -1) {
                    var12 = SceneTimeOverride.method_2935();
                }
                const var13_2 = method_8024(arg0, arg3.field_1460, arg1);
                var144 = 0;
                var143[var144] = var90;
                var144++;
                let var14_2 = false;
                if (var61 !== undefined) {
                    if (var42.method_538(EffectId.field_384)) {
                        method_8009(var23, arg2.getFieldOfView(), arg2.getAspectRatio(var3_2, var4_2), arg2.getNear());
                        var143[var144] = var101;
                        var144++;
                    }
                    if (ReflectionManager.method_535()) {
                        var14_2 = method_8014(renderWidth, renderHeight, var86, var2_2);
                        if (var14_2) {
                            var143[var144] = var116;
                            var144++;
                        }
                    }
                }
                var1.method_2403(arg0, var143 as { method_939: (arg0: unknown) => void }[], undefined, var144, var140);
                (var146 as { minPoint: Float32Array }).minPoint[0] = arg3.field_1460[0] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[1] = arg3.field_1460[1] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[2] = arg3.field_1460[2] - var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_1460[0] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_1460[1] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_1460[2] + var145;
                (method_8008 as ((arg0: GraphNode | undefined) => void) & typeof method_8008)(var1.method_2402());
                const var15 = var42.method_212(EffectId.field_133);
                let var16 = false;
                if (var61 !== undefined) {
                    if (var42.method_538(EffectId.field_133) && (var1.method_631 as ((arg0_2: typeof var86, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.method_631>) & typeof var1.method_631)(var86, arg3.field_1460, arg0, 0)) {
                        vec3.set(arg3.field_1460, var35);
                        (
                            ScreenSpace.method_2213 as ((
                                arg0: typeof var35,
                                arg1: typeof var77,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_2213>) &
                                typeof ScreenSpace.method_2213
                        )(var35, var77, true);
                        var35[0] = ((var35[0] + 1) * var23.getCanvasWidth() * sceneScale) / 2;
                        var35[1] = ((var35[1] + 1) * var23.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_392: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_392(
                            var35[0],
                            var35[1],
                            100 * sceneScale,
                            var35[2]
                        );
                        var16 = true;
                    } else {
                        (var15 as { method_392: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_392(0, 0, 0, 0);
                    }
                    if (var42.method_538(EffectId.field_384)) {
                        method_8010(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_535()) {
                        method_8015(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_8004()) {
                        method_8022(arg3, arg2.getNear(), arg2.getDistanceForLOD());
                    }
                }
                (var1.method_1865 as ((arg0_2: typeof arg0, arg1: typeof var90, arg2: number) => void) & typeof var1.method_1865)(
                    arg0,
                    var90,
                    var141
                );
                let var17_2:
                    | {
                          // 822 obf: bootstrap._jd
                          method_334: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 822 obf: bootstrap._wwf
                                  method_538: (arg0: number) => unknown;

                                  // 822 obf: bootstrap._rt
                                  method_196: () => void;

                                  // 822 obf: bootstrap._kmx
                                  method_212: (arg0: number) => unknown;

                                  // 822 obf: bootstrap._wwi
                                  method_540: () => unknown;

                                  // 822 obf: bootstrap._wvs
                                  method_531: () => unknown;

                                  // 822 obf: bootstrap._mmh
                                  method_281: (
                                      arg0: number,
                                      arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                                  ) => void;

                                  // 822 obf: bootstrap._mmj
                                  method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 822 obf: bootstrap._wvg
                                  method_526: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvk
                                  method_527: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvm
                                  method_528: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvo
                                  method_529: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvq
                                  method_530: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: {
                                  method_1052: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_629: (arg0: unknown) => unknown;
                              },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 822 obf: bootstrap._dqx
                          method_330: (
                              arg0: {
                                  // 822 obf: bootstrap._wwf
                                  method_538: (arg0: number) => unknown;

                                  // 822 obf: bootstrap._rt
                                  method_196: () => void;

                                  // 822 obf: bootstrap._kmx
                                  method_212: (arg0: number) => unknown;

                                  // 822 obf: bootstrap._wwi
                                  method_540: () => unknown;

                                  // 822 obf: bootstrap._wvs
                                  method_531: () => unknown;

                                  // 822 obf: bootstrap._mmh
                                  method_281: (
                                      arg0: number,
                                      arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                                  ) => void;

                                  // 822 obf: bootstrap._mmj
                                  method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 822 obf: bootstrap._wvg
                                  method_526: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvk
                                  method_527: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvm
                                  method_528: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvo
                                  method_529: (arg0: Float32Array, arg1: number) => void;

                                  // 822 obf: bootstrap._wvq
                                  method_530: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: {
                                  method_1052: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_629: (arg0: unknown) => unknown;
                              },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_8004() && var42.method_538(EffectId.field_389)) {
                    var17_2 = var42.method_212(EffectId.field_389) as
                        | {
                              // 822 obf: bootstrap._jd
                              method_334: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 822 obf: bootstrap._wwf
                                      method_538: (arg0: number) => unknown;

                                      // 822 obf: bootstrap._rt
                                      method_196: () => void;

                                      // 822 obf: bootstrap._kmx
                                      method_212: (arg0: number) => unknown;

                                      // 822 obf: bootstrap._wwi
                                      method_540: () => unknown;

                                      // 822 obf: bootstrap._wvs
                                      method_531: () => unknown;

                                      // 822 obf: bootstrap._mmh
                                      method_281: (
                                          arg0: number,
                                          arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                                      ) => void;

                                      // 822 obf: bootstrap._mmj
                                      method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 822 obf: bootstrap._wvg
                                      method_526: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvk
                                      method_527: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvm
                                      method_528: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvo
                                      method_529: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvq
                                      method_530: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      method_1052: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_629: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 822 obf: bootstrap._dqx
                              method_330: (
                                  arg0: {
                                      // 822 obf: bootstrap._wwf
                                      method_538: (arg0: number) => unknown;

                                      // 822 obf: bootstrap._rt
                                      method_196: () => void;

                                      // 822 obf: bootstrap._kmx
                                      method_212: (arg0: number) => unknown;

                                      // 822 obf: bootstrap._wwi
                                      method_540: () => unknown;

                                      // 822 obf: bootstrap._wvs
                                      method_531: () => unknown;

                                      // 822 obf: bootstrap._mmh
                                      method_281: (
                                          arg0: number,
                                          arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                                      ) => void;

                                      // 822 obf: bootstrap._mmj
                                      method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 822 obf: bootstrap._wvg
                                      method_526: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvk
                                      method_527: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvm
                                      method_528: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvo
                                      method_529: (arg0: Float32Array, arg1: number) => void;

                                      // 822 obf: bootstrap._wvq
                                      method_530: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      method_1052: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_629: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_542 as ((arg0: typeof var42) => void) & typeof EffectManager.method_542)(var42);
                }
                const var18 = new ViewTransforms(var88, var91, var87, var86);
                const var19 = var42.method_538(EffectId.field_127);
                const var20 = var42.method_538(EffectId.field_393);
                const var21 = var42.method_538(EffectId.field_148);
                if (var134) {
                    var137.method_3742(RenderPassType.field_979);
                    var137.method_3491(RenderPassType.field_127, var19);
                    var137.method_3491(RenderPassType.field_393, var20);
                    var137.method_3491(RenderPassType.field_148, var21);
                    if (var17_2 !== undefined) {
                        var137.drawSortMode = DrawableQueue.field_3586.field_57;
                        (
                            var17_2.method_334 as ((
                                arg0: typeof var137,
                                arg1: typeof var42,
                                arg2: typeof var90,
                                arg3: typeof var86,
                                arg4: boolean
                            ) => void) &
                                typeof var17_2.method_334
                        )(var137, var42, var90, var86, false);
                    }
                    method_5312(var137, arg0, arg3.field_1460, var18, var91, var88, var141, var12, arg4);
                    method_5311(var136[RenderPassType.field_979]);
                }
                let var22;
                let var23_2:
                    | {
                          // 822 obf: bootstrap._eky
                          method_379: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 822 obf: bootstrap._eky
                          method_379: () => Texture2D | undefined;
                      }
                    | Framebuffer
                    | null
                    | undefined;
                if ((var8_2 as { length: number }).length <= 1) {
                    var22 = var128;
                } else {
                    var22 = (var8_2 as { length: number }).length & 1 ? var128 : var129;
                }
                if (var7_2) {
                    if (var125) {
                        var23_2 = var126;
                    } else {
                        var23_2 = var127;
                    }
                    var24 = var23_2;
                    var125 = !var125;
                } else {
                    var24 = var22;
                }
                (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                var23.method_380(0, 0, renderWidth, renderHeight);
                var23.gl.clear(var23.gl.COLOR_BUFFER_BIT | var23.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var23.method_786();
                    var23.method_178(0, 0, renderWidth * var123, renderHeight * var123);
                }
                if (var134) {
                    method_5308(var136[RenderPassType.field_979]);
                } else {
                    if (var17_2 !== undefined) {
                        (
                            var17_2.method_330 as ((arg0: typeof var42, arg1: typeof var90, arg2: typeof var86, arg3: boolean) => void) &
                                typeof var17_2.method_330
                        )(var42, var90, var86, false);
                    }
                    method_8020(arg0, arg3.field_1460, var18, var91, var88, var141, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_535() && var14_2) {
                    var23.method_786();
                    ReflectionManager.method_715(var24 as { method_379: () => { method_165: () => unknown } });
                    (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                    var23.method_787();
                }
                if (var134) {
                    method_5307(var136[RenderPassType.field_979]);
                    var136[RenderPassType.field_979].method_3493();
                } else {
                    method_8020(arg0, arg3.field_1460, var18, var91, var88, var141, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_8013(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var19) {
                    method_8011(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var20) {
                    method_8012(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.field_609;
                const var26 = var4_2 - arg6.top - arg6.field_610;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var23.method_787();
                }
                if ((var8_2 as { length: number }).length === 0) {
                    (
                        var23.method_1263 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var23.method_1263
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while ((var8_2 as { length: number }).length > 0) {
                        const var29 = (var8_2 as { shift: () => unknown }).shift();

                        if (var7_2) {
                            var1_2 = var23_2!.method_379();
                            var7_2 = false;
                        } else {
                            var1_2 = (var8_2 as { length: number }).length % 2 === 0 ? var128!.method_379() : var129!.method_379();
                        }
                        if ((var8_2 as { length: number }).length > 0) {
                            (var29 as { method_330: (arg0: unknown, arg1: Framebuffer | null) => void }).method_330(
                                var1_2,
                                (var8_2 as { length: number }).length % 2 === 0 ? var129 : var128
                            );
                        } else {
                            (var29 as { method_330: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).method_330(
                                var1_2,
                                null,
                                var27,
                                var28
                            );
                        }
                    }
                }
                return var13_2;
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).mainDraw;
    method_8008 = (arg0) => {
        const var1 = arg0.method_1820();
        if (var1 !== undefined && !var1.method_629(var146 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.method_1873();
        if (var2_2 !== undefined && var2_2.method_1666 !== undefined) {
            var2_2.method_1666();
        }
        const var3 = arg0.method_1236();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_8008(
                    var3[var4] as {
                        // 822 obf: bootstrap._gxu
                        method_1820: () => { method_629: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 822 obf: bootstrap._gxx
                        method_1873: () => { method_1666: () => void };

                        // 822 obf: bootstrap._gxr
                        method_1236: () => unknown[];
                    }
                );
            }
        }
    };
    const var167: unknown[] = [];
    method_8009 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.method_255(arg1 / 2, arg2, arg3, MapConstants.field_1145 * 0.5, var100);
        var102.method_1052(var91, var100);
        var102.method_337(var105[0]);
        var102.method_335(var105[1]);
        var102.method_339(var105[2]);
        var102.method_341(var105[3]);
        var102.method_338(var105[4]);
        var102.method_336(var105[5]);
        var102.method_340(var105[6]);
        var102.method_342(var105[7]);
        (vec3.method_225 as ((arg0: typeof var107) => number[]) & typeof vec3.method_225)(var107);
        for (let var1 = 0; var1 < var105.length; var1++) {
            (vec3.add as ((arg0: typeof var107, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(var107, var105[var1]);
        }
        (vec3.scale as ((arg0: typeof var107, arg1: number) => number[]) & typeof vec3.scale)(var107, 1 / 8);
        const var2 = var42.method_531();
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof var108) => number[]) & typeof vec3.scale)(
            var2 as number[],
            MapConstants.field_1145,
            var108
        );
        (vec3.add as ((arg0: typeof var107, arg1: typeof var108, arg2: typeof var21) => unknown[]) & typeof vec3.add)(
            var107,
            var108,
            var21
        );
        mat4.method_257(var21, var107, var103, var99);
        mat4.inverse(var99);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var105.length; var9++) {
            const var10 = var105[var9];
            mat4.method_243(var99, var10, var109);
            var3 = var109[0] < var3 ? var109[0] : var3;
            var6 = var109[0] > var6 ? var109[0] : var6;
            var4 = var109[1] < var4 ? var109[1] : var4;
            var7 = var109[1] > var7 ? var109[1] : var7;
            var5 = var109[2] < var5 ? var109[2] : var5;
            var8 = var109[2] > var8 ? var109[2] : var8;
        }
        const var11 = var42.method_212(EffectId.field_384);
        var34[0] = Math.abs(var6 - var3) / (var11 as { method_415: () => number }).method_415();
        var34[1] = Math.abs(var7 - var4) / (var11 as { method_415: () => number }).method_415();
        var3 = Math.floor(var3 / var34[0]) * var34[0];
        var4 = Math.floor(var4 / var34[1]) * var34[1];
        var6 = Math.floor(var6 / var34[0]) * var34[0];
        var7 = Math.floor(var7 / var34[1]) * var34[1];
        if (var23.method_414()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.field_1145 * 2, var97);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_1146 * 2, var8 + MapConstants.field_1145 * 2, var97);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_1146 * 2, var8, var98);
        mat4.inverse(var99);
        mat4.scale(var99, var104);
        mat4.inverse(var99);
        var101.method_1052(var99, var98);
        (var11 as { method_418: (arg0: number) => void }).method_418(MapConstants.field_1145 * 0.4);
        (var11 as { method_420: (arg0: number) => void }).method_420(
            MapConstants.field_1145 * 0.5 - (var11 as { method_419: () => number }).method_419()
        );
    };

    method_8010 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.method_1865 as ((arg0_2: typeof arg0, arg1: typeof var101, arg2: number) => void) & typeof var1.method_1865)(
            arg0,
            var101,
            var141
        );
        var42.method_281(EffectId.field_384, {
            field_552: var99,
            field_553: var97
        });
        const var1_2 = new ViewTransforms(var97, var99, var87, var86);
        if (var134) {
            var137.method_3742(RenderPassType.field_978);
            method_5312(var137, arg0, arg1.field_1460, var1_2, var91, var88, var141, arg2, MapConstants.field_387);
            method_5311(var136[RenderPassType.field_978]);
            method_5309(var136[RenderPassType.field_978], true, true, true);
            var136[RenderPassType.field_978].method_3493();
        } else {
            method_8020(arg0, arg1.field_1460, var1_2, var91, var88, var141, arg2, MapConstants.field_387, true, true, true);
        }
        var42.method_283(EffectId.field_384);
    };

    method_8011 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_212(EffectId.field_127) as { method_386: () => unknown }).method_386();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1233: (arg0: unknown) => void }).method_1233(arg3);
        }
        var42.method_281(EffectId.field_127);
        if (var134) {
            method_5311(var136[RenderPassType.field_127]);
            method_5309(var136[RenderPassType.field_127], true, false, true);
            var136[RenderPassType.field_127].method_3493();
        } else {
            method_8020(arg0, arg1.field_1460, arg4, var91, var88, var141, arg2, MapConstants.field_387, true, false, true);
        }
        var42.method_283(EffectId.field_127, { projectionMatrix: var88 });
    };

    method_8012 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var121 = mat4.inverse(arg4.projectionMatrix, var121) as Float32Array<ArrayBuffer>;
        var42.method_281(EffectId.field_393, { field_558: var121 });
        if (var134) {
            method_5311(var136[RenderPassType.field_393]);
            method_5309(var136[RenderPassType.field_393], true, true, true);
            var136[RenderPassType.field_393].method_3493();
        } else {
            method_8020(arg0, arg1.field_1460, arg4, var91, var88, var141, arg2, MapConstants.field_387, true, false, true);
        }
        var42.method_283(EffectId.field_393, { projectionMatrix: var88 });
    };

    method_8013 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_212(EffectId.field_148) as { method_410: () => unknown }).method_410();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1233: (arg0: unknown) => void }).method_1233(arg3);
        }
        var42.method_281(EffectId.field_148);
        if (var134) {
            method_5311(var136[RenderPassType.field_148]);
            method_5309(var136[RenderPassType.field_148], true, true, true);
            var136[RenderPassType.field_148].method_3493();
        } else {
            method_8020(arg0, arg1.field_1460, arg4, var91, var88, var141, arg2, MapConstants.field_387, true, false, true);
        }
        var42.method_283(EffectId.field_148, { projectionMatrix: var88 });
    };

    method_8014 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_712(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.field_1145) - var45;
        const var2 = Math.floor(arg2[2] / MapConstants.field_1145) - var46;
        let var3 = var1 - 1;
        if (var3 < 0) {
            var3 = 0;
        }
        let var4 = var1 + 1;
        if (var4 > var57) {
            var4 = var57;
        }
        let var5 = var2 - 1;
        if (var5 < 0) {
            var5 = 0;
        }
        let var6 = var2 + 1;
        if (var6 > var58) {
            var6 = var58;
        }
        let var7 = -Number.MAX_VALUE;
        let var8 = Number.MAX_VALUE;
        let var9 = -Number.MAX_VALUE;
        let var10 = false;
        for (let var11 = var3; var11 <= var4; ++var11) {
            for (let var12 = var5; var12 <= var6; ++var12) {
                const var13 = var60![var11][var12];
                if (var13 === undefined) {
                    continue;
                }
                const var14 = var13.method_2372();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_3777()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_3781();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_3778(var90, var91, arg2);
                if (var16 !== undefined && var16[0] !== undefined && var16[1]! < var8) {
                    var7 = var16[0];
                    var8 = var16[1]!;
                }
            }
        }
        if (!var10) {
            return false;
        }
        const var17 = arg3 / var122;
        const var18 = var112 - var113;
        if (var18 > 0) {
            var113 += var17;
            if (var113 >= 1) {
                var113 = 1;
            }
        } else if (var18 < 0) {
            var113 -= var17;
        }

        if (var113 <= 0) {
            var113 = 0;
            var112 = 1;
            var110 = var7;
        }
        if (var7 !== var110) {
            if (Math.abs(var7 - var110) < 128) {
                var110 = var7;
            } else {
                var112 = 0;
            }
        }
        var111 = var9;
        var118 = mat4.method_259(var117, -var110);
        mat4.method_248(var118, var87, var115);
        mat4.method_243(var118, var86, var119);
        mat4.method_227(var91, var118, var114);
        var116.method_1052(var114, var88);
        return true;
    };

    method_8015 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_704(var110 - var111);
        ReflectionManager.method_706(var113);
        (var1.method_1865 as ((arg0_2: typeof arg0, arg1: typeof var116, arg2: number) => void) & typeof var1.method_1865)(
            arg0,
            var116,
            var141
        );
        ReflectionManager.method_713();
        let var1_2:
            | {
                  // 822 obf: bootstrap._txq
                  method_333: (arg0: number | undefined) => void;

                  // 822 obf: bootstrap._jd
                  method_334: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 822 obf: bootstrap._wwf
                          method_538: (arg0: number) => unknown;

                          // 822 obf: bootstrap._rt
                          method_196: () => void;

                          // 822 obf: bootstrap._kmx
                          method_212: (arg0: number) => unknown;

                          // 822 obf: bootstrap._wwi
                          method_540: () => unknown;

                          // 822 obf: bootstrap._wvs
                          method_531: () => unknown;

                          // 822 obf: bootstrap._mmh
                          method_281: (
                              arg0: number,
                              arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                          ) => void;

                          // 822 obf: bootstrap._mmj
                          method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 822 obf: bootstrap._wvg
                          method_526: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvk
                          method_527: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvm
                          method_528: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvo
                          method_529: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvq
                          method_530: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: Frustum,
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 822 obf: bootstrap._dqx
                  method_330: (
                      arg0: {
                          // 822 obf: bootstrap._wwf
                          method_538: (arg0: number) => unknown;

                          // 822 obf: bootstrap._rt
                          method_196: () => void;

                          // 822 obf: bootstrap._kmx
                          method_212: (arg0: number) => unknown;

                          // 822 obf: bootstrap._wwi
                          method_540: () => unknown;

                          // 822 obf: bootstrap._wvs
                          method_531: () => unknown;

                          // 822 obf: bootstrap._mmh
                          method_281: (
                              arg0: number,
                              arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                          ) => void;

                          // 822 obf: bootstrap._mmj
                          method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 822 obf: bootstrap._wvg
                          method_526: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvk
                          method_527: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvm
                          method_528: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvo
                          method_529: (arg0: Float32Array, arg1: number) => void;

                          // 822 obf: bootstrap._wvq
                          method_530: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: Frustum,
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var42.method_538(EffectId.field_389)) {
            var1_2 = var42.method_212(EffectId.field_389) as
                | {
                      // 822 obf: bootstrap._txq
                      method_333: (arg0: number | undefined) => void;

                      // 822 obf: bootstrap._jd
                      method_334: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 822 obf: bootstrap._wwf
                              method_538: (arg0: number) => unknown;

                              // 822 obf: bootstrap._rt
                              method_196: () => void;

                              // 822 obf: bootstrap._kmx
                              method_212: (arg0: number) => unknown;

                              // 822 obf: bootstrap._wwi
                              method_540: () => unknown;

                              // 822 obf: bootstrap._wvs
                              method_531: () => unknown;

                              // 822 obf: bootstrap._mmh
                              method_281: (
                                  arg0: number,
                                  arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                              ) => void;

                              // 822 obf: bootstrap._mmj
                              method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 822 obf: bootstrap._wvg
                              method_526: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvk
                              method_527: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvm
                              method_528: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvo
                              method_529: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvq
                              method_530: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1052: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 822 obf: bootstrap._dqx
                      method_330: (
                          arg0: {
                              // 822 obf: bootstrap._wwf
                              method_538: (arg0: number) => unknown;

                              // 822 obf: bootstrap._rt
                              method_196: () => void;

                              // 822 obf: bootstrap._kmx
                              method_212: (arg0: number) => unknown;

                              // 822 obf: bootstrap._wwi
                              method_540: () => unknown;

                              // 822 obf: bootstrap._wvs
                              method_531: () => unknown;

                              // 822 obf: bootstrap._mmh
                              method_281: (
                                  arg0: number,
                                  arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                              ) => void;

                              // 822 obf: bootstrap._mmj
                              method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 822 obf: bootstrap._wvg
                              method_526: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvk
                              method_527: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvm
                              method_528: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvo
                              method_529: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvq
                              method_530: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1052: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var73 !== undefined && var73.method_2237() && var78 !== null && var79 !== null) {
                var2 = true;
                (var1_2!.method_333 as (arg0: typeof var78) => void)(var78);
            }
        }
        const var3 = new ViewTransforms(var88, var114, var115, var86);
        if (var134) {
            var137.method_3742(RenderPassType.field_143);
            if (var1_2 !== undefined) {
                var137.drawSortMode = DrawableQueue.field_3586.field_57;
                var1_2.method_334(var137, var42, var116, var119, true);
            }
            method_5312(var137, arg0, arg1.field_1460, var3, var91, var88, var141, arg2, MapConstants.field_387);
            method_5311(var136[RenderPassType.field_143]);
            method_5309(var136[RenderPassType.field_143], true, true, true);
            var136[RenderPassType.field_143].method_3493();
        } else {
            if (var1_2 !== undefined) {
                var1_2.method_330(var42, var116, var119, true);
            }
            method_8020(arg0, arg1.field_1460, var3, var91, var88, var141, arg2, MapConstants.field_387, true, true, true);
        }
        if (var2) {
            var1_2 = var42.method_212(EffectId.field_389) as
                | {
                      // 822 obf: bootstrap._txq
                      method_333: (arg0: number | undefined) => void;

                      // 822 obf: bootstrap._jd
                      method_334: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 822 obf: bootstrap._wwf
                              method_538: (arg0: number) => unknown;

                              // 822 obf: bootstrap._rt
                              method_196: () => void;

                              // 822 obf: bootstrap._kmx
                              method_212: (arg0: number) => unknown;

                              // 822 obf: bootstrap._wwi
                              method_540: () => unknown;

                              // 822 obf: bootstrap._wvs
                              method_531: () => unknown;

                              // 822 obf: bootstrap._mmh
                              method_281: (
                                  arg0: number,
                                  arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                              ) => void;

                              // 822 obf: bootstrap._mmj
                              method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 822 obf: bootstrap._wvg
                              method_526: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvk
                              method_527: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvm
                              method_528: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvo
                              method_529: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvq
                              method_530: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1052: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 822 obf: bootstrap._dqx
                      method_330: (
                          arg0: {
                              // 822 obf: bootstrap._wwf
                              method_538: (arg0: number) => unknown;

                              // 822 obf: bootstrap._rt
                              method_196: () => void;

                              // 822 obf: bootstrap._kmx
                              method_212: (arg0: number) => unknown;

                              // 822 obf: bootstrap._wwi
                              method_540: () => unknown;

                              // 822 obf: bootstrap._wvs
                              method_531: () => unknown;

                              // 822 obf: bootstrap._mmh
                              method_281: (
                                  arg0: number,
                                  arg1?: { field_552: Float32Array; field_553: Float32Array } | { field_558: Float32Array }
                              ) => void;

                              // 822 obf: bootstrap._mmj
                              method_283: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 822 obf: bootstrap._wvg
                              method_526: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvk
                              method_527: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvm
                              method_528: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvo
                              method_529: (arg0: Float32Array, arg1: number) => void;

                              // 822 obf: bootstrap._wvq
                              method_530: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1052: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_333(undefined);
        }
        ReflectionManager.method_720(arg3, arg4);
    };

    var77.method_1857 = function method_5304(arg0): boolean {
        const var1 = arg0.method_1355().method_1820();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.field_1145);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.field_1145);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.field_1145);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.field_1145);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1657(var7);
        _uve: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.method_2369(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.method_2372();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.method_3669();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as (| { method_155: () => void; method_2926: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_156: () => void; method_334: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_601: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { method_3767: () => unknown }).method_3767()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as (| { method_155: () => void; method_2926: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_156: () => void; method_334: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_601: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.method_1355().method_1820();
                    const var16 = (
                        method_8016 as ((
                            arg0: {
                                // 822 obf: bootstrap._bzp
                                maxPoint: number[];
                                // 822 obf: bootstrap._bzo
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_8016
                    )(
                        var1 as {
                            // 822 obf: bootstrap._bzp
                            maxPoint: number[];
                            // 822 obf: bootstrap._bzo
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.field_1133 * 20 * MapConstants.field_1133 * 20);
                    if (var7) {
                        break _uve;
                    }
                }
            }
        }
        if (!var7 && var6) {
            return false;
        }
        (arg0.method_1657 as ((arg0: typeof var7) => void) & typeof arg0.method_1657)(var7);
        return true;
    };

    method_8016 = (arg0, arg1): number => {
        let var1 = 0;
        const var2 = arg0.minPoint[0] - arg1.maxPoint[0];
        const var3 = arg0.maxPoint[0] - arg1.maxPoint[0];
        const var4 = arg0.minPoint[0] - arg1.minPoint[0];
        const var5 = Math.min(Math.abs(var2), Math.min(Math.abs(var3), Math.abs(var4)));
        if (var5 > 0) {
            var1 += var5 * var5;
        }
        const var6 = arg0.minPoint[2] - arg1.maxPoint[2];
        const var7 = arg0.maxPoint[2] - arg1.maxPoint[2];
        const var8 = arg0.minPoint[2] - arg1.minPoint[2];
        const var9 = Math.min(Math.abs(var6), Math.min(Math.abs(var7), Math.abs(var8)));
        if (var9 > 0) {
            var1 += var9 * var9;
        }
        return var1;
    };

    var77.method_4008 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var42.method_212(EffectId.field_384);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_437: () => unknown }).method_437();
            if (var6 !== null) {
                var23.field_844.method_1213(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var42.method_212(EffectId.field_127);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_385: () => unknown }).method_385();
            if (var8 !== null) {
                var23.field_844.method_762(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var42.method_212(EffectId.field_393);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_455: () => unknown }).method_455();
            if (var10 !== null) {
                var23.field_844.method_1213(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var42.method_212(EffectId.field_148);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_409: () => unknown }).method_409();
            if (var12 !== null) {
                var23.field_844.method_762(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_722();
        if (var13 !== null) {
            var23.field_844.method_762(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var42.method_212(EffectId.field_386);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_501: () => unknown }).method_501();
            if (var15 !== null) {
                var23.field_844.method_762(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_502: () => unknown }).method_502();
            if (var16 !== null) {
                var23.field_844.method_762(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_503: () => unknown }).method_503();
            if (var17 !== null) {
                var23.field_844.method_762(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_504: () => unknown }).method_504();
            if (var18 !== null) {
                var23.field_844.method_762(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_5305(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5306(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5307(arg0: DrawableQueue): void {
        method_5305(arg0);
        method_5306(arg0);
    }

    function method_5308(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5309(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_5308(arg0);
        }
        if (arg2) {
            method_5305(arg0);
        }
        if (arg3) {
            method_5306(arg0);
        }
    }

    function method_5310(
        arg0: DrawableQueueManager,
        arg1: {
            // 822 obf: bootstrap._gyi
            method_1875: (arg0: number) => unknown;

            // 822 obf: bootstrap._gxx
            method_1873: () => {
                mainDraw: unknown;
                method_1658: () => unknown;
                method_1632: () => unknown;
                method_1178: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1652: () => unknown;
                method_1654: () => unknown;
                method_1648: () => number;
                method_334: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 822 obf: bootstrap._gyx
            method_1869: () => unknown;

            // 822 obf: bootstrap._gyz
            method_1880: (arg0: unknown) => void;

            // 822 obf: bootstrap._gxy
            method_1874: () => unknown;

            // 822 obf: bootstrap._gxr
            method_1236: () => unknown[];
        },
        arg2: unknown,
        arg3: unknown,
        arg4: ViewTransforms,
        arg5: Float32Array,
        arg6: Float32Array,
        arg7: number,
        arg8: number,
        arg9: number
    ) {
        if (arg1.method_1875(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.method_1873();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1600(var1.method_1658(), var1.method_1632(), arg9)) {
            const var2 = arg1.method_1869();
            arg1.method_1880(arg4.viewMatrix);
            var1.method_1178(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1652() && var1.method_1654()) {
                const var3 = var1.method_1648();
                arg0.drawEyeDepth = arg1.method_1874() as number;
                if ((var3 & DrawableSortFlags.field_1501) !== 0) {
                    const var4 = var1.method_1648();
                    arg0.drawSortMode = DrawableQueue.field_3586.field_3588;
                    var1.method_334(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_1502) === DrawableSortFlags.field_1502 ? undefined : AlphaMode.field_59
                    );
                } else if ((var3 & DrawableSortFlags.field_1500) !== 0) {
                    arg0.drawSortMode = DrawableQueue.field_3586.field_3587;
                    var1.method_334(arg0, arg4, var2, arg8, AlphaMode.field_59);
                }

                if ((var3 & DrawableSortFlags.field_1499) !== 0) {
                    arg0.drawSortMode = DrawableQueue.field_3586.field_57;
                    var1.method_334(arg0, arg4, var2, arg8, AlphaMode.field_57);
                }
            }
        }
        const var5 = arg1.method_1236();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_5310(
                    arg0,
                    var5[var6] as {
                        // 822 obf: bootstrap._gyi
                        method_1875: (arg0: number) => unknown;

                        // 822 obf: bootstrap._gxx
                        method_1873: () => {
                            mainDraw: unknown;
                            method_1658: () => unknown;
                            method_1632: () => unknown;
                            method_1178: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1652: () => unknown;
                            method_1654: () => unknown;
                            method_1648: () => number;
                            method_334: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 822 obf: bootstrap._gyx
                        method_1869: () => unknown;

                        // 822 obf: bootstrap._gyz
                        method_1880: (arg0: unknown) => void;

                        // 822 obf: bootstrap._gxy
                        method_1874: () => unknown;

                        // 822 obf: bootstrap._gxr
                        method_1236: () => unknown[];
                    },
                    arg2,
                    arg3,
                    arg4,
                    arg5,
                    arg6,
                    arg7,
                    arg8,
                    arg9
                );
            }
        }
    }

    method_8017 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_480 !== arg1.field_480) {
            return arg0.field_480 - arg1.field_480;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_8018 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_483 !== arg1.field_483) {
            return arg0.field_483 - arg1.field_483;
        }
        if (arg0.field_482 !== arg1.field_482) {
            return arg0.field_482 - arg1.field_482;
        }
        if (arg0.field_484 !== arg1.field_484) {
            return arg0.field_484 - arg1.field_484;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_480 !== arg1.field_480) {
            return arg0.field_480 - arg1.field_480;
        }
        return 0;
    };

    function method_5311(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_8017) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_8017);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_8018) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_8018
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_8018) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_8018
        );
    }

    function method_5312(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: ViewTransforms,
        arg4: Float32Array,
        arg5: Float32Array,
        arg6: number,
        arg7: number,
        arg8: number
    ): void {
        (
            method_5310 as ((
                arg0_2: typeof arg0,
                arg1_2: GraphNode | undefined,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof arg3,
                arg5_2: typeof arg4,
                arg6: typeof arg5,
                arg7: number,
                arg8: number,
                arg9: number
            ) => void) &
                typeof method_5310
        )(arg0, var1.method_2402(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_8019 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.method_1874() - arg1.method_1874();
    };

    method_8020 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: boolean,
        arg9: boolean,
        arg10: boolean
    ): void => {
        if (arg8) {
            (
                method_8021 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_8021
            )(arg0, var1.method_2402(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var130.length = var131;
            (
                var130.sort as ((arg0: typeof method_8019) => {
                    method_1873: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    method_1869: () => unknown;
                }[]) &
                    typeof var130.sort
            )(method_8019);
            for (let var1_2 = 0; var1_2 < var131; var1_2++) {
                var130[var1_2].method_1873().mainDraw(arg2, var130[var1_2].method_1869(), arg6, AlphaMode.field_59);
            }
            var131 = 0;
        }
        if (arg10) {
            var132.length = var133;
            (
                var132.sort as ((arg0: typeof method_8019) => (
                    | {
                          method_1873: () =>
                              | { method_1648: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          method_1869: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var132.sort
            )(method_8019);
            for (let var2 = 0; var2 < var133; var2++) {
                const var3 = (
                    var132[var2]!.method_1873() as (
                        | { method_1648: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { method_1648: () => unknown }
                ).method_1648();
                (
                    var132[var2]!.method_1873() as (
                        | { method_1648: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var132[var2]!.method_1869(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_1502) === DrawableSortFlags.field_1502 ? undefined : AlphaMode.field_59
                );
            }
            var133 = 0;
        }
    };

    const method_8021 = (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gyi
            method_1875: (arg0: number) => unknown;

            // 822 obf: bootstrap._gxx
            method_1873: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1658: () => unknown;
                method_1632: () => unknown;
                method_1178: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1652: () => unknown;
                method_1654: () => unknown;
                method_1648: () => number;
            };

            // 822 obf: bootstrap._gyx
            method_1869: () => unknown;

            // 822 obf: bootstrap._gyz
            method_1880: (arg0: unknown) => void;

            // 822 obf: bootstrap._gxr
            method_1236: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.method_1875(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.method_1873();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1600(var1.method_1658(), var1.method_1632(), arg7)) {
            const var2 = arg1.method_1869();
            arg1.method_1880(arg2.viewMatrix);
            var1.method_1178(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1652() && var1.method_1654()) {
                const var3 = var1.method_1648();
                if ((var3 & DrawableSortFlags.field_1501) !== 0) {
                    var132[var133++] = arg1;
                } else if ((var3 & DrawableSortFlags.field_1500) !== 0) {
                    var130[var131++] = arg1;
                }

                if ((var3 & DrawableSortFlags.field_1499) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.field_57);
                }
            }
        }
        const var4 = arg1.method_1236();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_8021(
                    arg0,
                    var4[var5] as {
                        // 822 obf: bootstrap._gyi
                        method_1875: (arg0: number) => unknown;

                        // 822 obf: bootstrap._gxx
                        method_1873: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1658: () => unknown;
                            method_1632: () => unknown;
                            method_1178: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1652: () => unknown;
                            method_1654: () => unknown;
                            method_1648: () => number;
                        };

                        // 822 obf: bootstrap._gyx
                        method_1869: () => unknown;

                        // 822 obf: bootstrap._gyz
                        method_1880: (arg0: unknown) => void;

                        // 822 obf: bootstrap._gxr
                        method_1236: () => unknown[];
                    },
                    arg2,
                    arg3,
                    arg4,
                    arg5,
                    arg6,
                    arg7
                );
            }
        }
    };

    var77.method_3283 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number) => {
        var43 = arg1;
        if (var61 === undefined) {
            return;
        }
        const var1 = var61.method_3971();
        if (var1 === null) {
            return;
        }
        let var2 = (var1 as typeof var1 & { method_2249: (arg0: number, arg1: number) => unknown }).method_2249(
            Math.floor((arg0.field_1460[0] / MapConstants.field_1146) % MapConstants.field_1131),
            Math.floor((arg0.field_1460[2] / MapConstants.field_1146) % MapConstants.field_1131)
        );
        if (var2 === null) {
            return;
        }
        if (var43 !== undefined) {
            (var84.method_1263 as ((arg0: typeof var2) => void) & typeof var84.method_1263)(var2);
            var84.method_2247(var43 as class_71);
            var2 = var84;
        }
        if (
            !(
                var2 as {
                    method_1124: (arg0: {
                        // 822 obf: bootstrap._gcr
                        method_2237: () => boolean;

                        // 822 obf: bootstrap._gde
                        method_2246: (
                            arg0: {
                                method_144: (arg0: unknown) => boolean;
                                method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                                method_145: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                            },
                            arg1: undefined
                        ) => unknown;

                        // 822 obf: bootstrap._gcq
                        method_2236: (
                            arg0: unknown,
                            arg1: {
                                method_144: (arg0: unknown) => boolean;
                                method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                                method_145: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                            }
                        ) => unknown;

                        // 822 obf: bootstrap._gch
                        method_2223: () => number;

                        // 822 obf: bootstrap._gcp
                        method_2235: (arg0: unknown) => void;
                    }) => unknown;
                }
            ).method_1124(var73)
        ) {
            (method_8023 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) & typeof method_8023)(
                var2,
                var73 === undefined,
                arg2,
                arg3,
                arg4
            );
            var73 = var2 as {
                // 822 obf: bootstrap._gcr
                method_2237: () => boolean;

                // 822 obf: bootstrap._gde
                method_2246: (
                    arg0: {
                        method_144: (arg0: unknown) => boolean;
                        method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                        method_145: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                    },
                    arg1: undefined
                ) => unknown;

                // 822 obf: bootstrap._gcq
                method_2236: (
                    arg0: unknown,
                    arg1: {
                        method_144: (arg0: unknown) => boolean;
                        method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                        method_145: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                    }
                ) => unknown;

                // 822 obf: bootstrap._gch
                method_2223: () => number;

                // 822 obf: bootstrap._gcp
                method_2235: (arg0: unknown) => void;
            };
        }
    };

    method_8022 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var61!.method_3971();
        if (var1 !== null) {
            let var2 = (var1 as typeof var1 & { method_2249: (arg0: number, arg1: number) => unknown }).method_2249(
                Math.floor((arg0.field_1460[0] / MapConstants.field_1146) % MapConstants.field_1131),
                Math.floor((arg0.field_1460[2] / MapConstants.field_1146) % MapConstants.field_1131)
            );
            if (var2 !== null) {
                if (var43 !== undefined) {
                    (var84.method_1263 as ((arg0: typeof var2) => void) & typeof var84.method_1263)(var2);
                    var84.method_2247(var43 as class_71);
                    var2 = var84;
                }
            }
            if (
                var2 !== null &&
                (!(
                    var2 as typeof var2 & {
                        method_1124: (arg0: {
                            // 822 obf: bootstrap._gcr
                            method_2237: () => boolean;

                            // 822 obf: bootstrap._gde
                            method_2246: (
                                arg0: {
                                    method_144: (arg0: unknown) => boolean;
                                    method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                                    method_145: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                                },
                                arg1: undefined
                            ) => unknown;

                            // 822 obf: bootstrap._gcq
                            method_2236: (
                                arg0: unknown,
                                arg1: {
                                    method_144: (arg0: unknown) => boolean;
                                    method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                                    method_145: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                                }
                            ) => unknown;

                            // 822 obf: bootstrap._gch
                            method_2223: () => number;

                            // 822 obf: bootstrap._gcp
                            method_2235: (arg0: unknown) => void;
                        }) => unknown;
                    }
                ).method_1124(var73) ||
                    var74)
            ) {
                (
                    method_8023 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) &
                        typeof method_8023
                )(var2, var73 === undefined, var28, arg1, arg2);
                var73 = var2 as {
                    // 822 obf: bootstrap._gcr
                    method_2237: () => boolean;

                    // 822 obf: bootstrap._gde
                    method_2246: (
                        arg0: {
                            method_144: (arg0: unknown) => boolean;
                            method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                            method_145: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 822 obf: bootstrap._gcq
                    method_2236: (
                        arg0: unknown,
                        arg1: {
                            method_144: (arg0: unknown) => boolean;
                            method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };
                            method_145: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_116: () => unknown; g4: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 822 obf: bootstrap._gch
                    method_2223: () => number;

                    // 822 obf: bootstrap._gcp
                    method_2235: (arg0: unknown) => void;
                };
                var74 = false;
            }
        }
        if (var78 === null) {
            let var3: unknown = undefined;
            if (var44 !== undefined) {
                var3 = var44.method_2990();
            }
            var78 = (
                var73.method_2246 as ((arg0: typeof var24, arg1: typeof var3) => ReturnType<typeof var73.method_2246>) &
                    typeof var73.method_2246
            )(var24, var3);
            if (var78 !== null) {
                const var4 = var42.method_212(EffectId.field_224);
                (var4 as { method_470: (arg0: {} | undefined) => void }).method_470(var78);
            }
        }
        if (var79 === null) {
            var79 = var73.method_2236(var25, var24) as null | undefined;
            if (var79 !== null) {
                const var5 = var42.method_212(EffectId.field_389);
                (var5 as { method_332: (arg0: unknown, arg1: number) => void }).method_332(var79, var28);
            }
        }
        var16(arg1, arg2);
    };

    method_8023 = (arg0, arg1: boolean, arg2: number, arg3: number, arg4: number): void => {
        if (arg1) {
            arg2 = 0;
        }
        const var1 = arg0.method_2232();
        var42.method_526(
            new Float32Array([((var1 >> 24) & 255) / 255, ((var1 >> 16) & 255) / 255, ((var1 >> 8) & 255) / 255, (var1 & 255) / 255]),
            arg2
        );
        const var2 = arg0.method_108();
        let var3 = arg0.method_2231();
        var3 = (0.7 + 0.3) * var3;
        var42.method_527(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var3,
                (((var2 >> 16) & 255) / 255) * var3,
                (((var2 >> 8) & 255) / 255) * var3
            ]),
            arg2
        );
        const var4 = arg0.method_2219();
        var42.method_528(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var4,
                (((var2 >> 16) & 255) / 255) * var4,
                (((var2 >> 8) & 255) / 255) * var4
            ]),
            arg2
        );
        const var5 = arg0.method_2220();
        var42.method_529(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var5,
                (((var2 >> 16) & 255) / 255) * var5,
                (((var2 >> 8) & 255) / 255) * var5
            ]),
            arg2
        );
        const var6 = arg0.method_2221();
        var42.method_530(var6, arg2);
        const var7 = var42.method_212(EffectId.field_385);
        (var7 as { method_508: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_508(new Float32Array([0, 0, 0, 0]), arg2);
        (var7 as { method_507: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_507(
            LODConstants.method_2363(arg0.method_2223(), arg3, arg4),
            arg2
        );
        let var8: unknown = undefined;
        if (var44 !== undefined) {
            var8 = var44.method_2990();
        }
        var78 = (
            arg0.method_2246 as ((arg0_2: typeof var24, arg1: typeof var8) => ReturnType<typeof arg0.method_2246>) & typeof arg0.method_2246
        )(var24, var8);
        if (var78 !== null && var78 !== undefined) {
            const var9 = var42.method_212(EffectId.field_224);
            (var9 as { method_470: (arg0: {}) => void }).method_470(var78);
        }
        const var10 = var42.method_212(EffectId.field_386);
        (var10 as { method_505: (arg0: unknown[], arg1: number) => void }).method_505(
            [arg0.method_2226(), arg0.method_2225(), arg0.method_2233()],
            arg2
        );
        const var11 = var42.method_212(EffectId.field_387);
        (var11 as { method_476: (arg0: unknown[], arg1: number) => void }).method_476(
            [arg0.method_2238(), arg0.method_2239(), arg0.method_2240(), arg0.method_2241(), arg0.method_2242()],
            arg2
        );
        const var12 = var42.method_212(EffectId.field_388);
        (var12 as { method_495: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_495(
            arg0.method_2243(),
            arg0.method_2244(),
            arg2
        );
        var79 = arg0.method_2236(var25, var24) as null | undefined;
        if (var79 !== null) {
            const var13 = var42.method_212(EffectId.field_389);
            (var13 as { method_332: (arg0: unknown, arg1: number) => void }).method_332(var79, arg2);
        }
    };

    var77.method_3026 = (arg0: number, arg1: number): void => {
        const var1 = var42.method_212(EffectId.field_385);
        if (var73 !== undefined) {
            (var1 as { method_507: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_507(
                LODConstants.method_2363(var73.method_2223(), arg0, arg1),
                var28
            );
        } else {
            (var1 as { method_507: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_507(
                LODConstants.method_2363(0, arg0, arg1),
                var28
            );
        }
    };
    var16 = var77.method_3026;

    // 822 obf: bootstrap.bgx._uvm
    var77.method_4009 = (arg0: unknown): void => {
        if (var73 !== undefined) {
            var73.method_2235(arg0);
            var79 = null;
        }
    };

    // 822 obf: bootstrap.bgx._ion
    var77.method_2182 = (arg0: unknown, arg1: number, arg2: number[]): number => {
        return method_8024(arg0, arg2, arg1);
    };
    method_8024 = (arg0: unknown, arg1: number[], arg2: number) => {
        var49 = -1;
        var50 = -1;
        var51 = -1;
        var52 = -1;
        if (var41 === null && var24.method_144(Js5Archive.field_598)) {
            const var1 = var24.method_146(Js5Archive.field_598);
            const var2 = var1.method_1055(var40.method_2296());
            if (var2 !== undefined) {
                const var3 = var24.method_145(Js5Archive.field_598, var2);
                if (var3) {
                    const var4 = var24.getFile(Js5Archive.field_598, var2, 0, Js5FetchPriority.field_191);
                    if (var4 !== undefined) {
                        const var5 = var4.method_116();
                        var41 = new Array<{ field_1650: CoordGrid; field_2897: unknown; members: boolean }>(
                            var5 as number | undefined as number
                        );
                        for (let var6 = 0; var6 < (var5 as number); var6++) {
                            var41[var6] = {
                                field_1650: new CoordGrid(var4.g4()),
                                field_2897: var4.method_116(),
                                members: var4.g1() === 1
                            };
                        }
                    }
                }
            } else {
                var41 = new Array<{ field_1650: CoordGrid; field_2897: unknown; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.field_1146);
        const var8 = Math.floor(arg1[2] / MapConstants.field_1146);
        let var9 = false;
        if (var7 !== var63 || var8 !== var64) {
            var9 = true;
            if (var69 === undefined) {
                var69 = Date.now();
            }
            if (var68 === undefined) {
                var68 = Date.now();
            }
        }
        var63 = var7;
        var64 = var8;
        const var10 = 9;
        let var11 = var10;
        if (var83) {
            var11 = 99999;
        }
        let var12: boolean = true;
        const var13 = Math.floor(arg1[0] / MapConstants.field_1145) - var45;
        const var14 = Math.floor(arg1[2] / MapConstants.field_1145) - var46;
        const var15 = LODConstants.method_2358();
        let var16 = 0;
        if (var15 === LODLevel.field_395) {
            var16 = Math.floor(LODConstants.method_2364() / MapConstants.field_1145);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.method_2365() / MapConstants.field_1145);
        } else if (var15 === LODLevel.field_206) {
            var16 = Math.floor(LODConstants.method_2366() / MapConstants.field_1145);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.method_2367() / MapConstants.field_1145);
        } else if (var15 === LODLevel.field_1024) {
            var16 = Math.floor(
                (LODConstants.getDistanceForMin as ((arg0: number) => number) & typeof LODConstants.getDistanceForMin)(arg1[1]) /
                    MapConstants.field_1145
            );
        }

        if (method_8004()) {
            var16 = Math.max(var57, var58);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58;
        if (var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58) {
            if (!method_8025(var13, var14, arg0, var23, var24, var25, var26, arg1, 0, var16, var45 + var13, var46 + var14, var9, arg2)) {
                var12 = false;
                var11--;
            }
            var61 = var60![var13][var14];
            var62[0] = var13 + var45;
            var62[1] = var14 + var46;
        }
        if (var12 && var68 !== undefined) {
            {
                const var17 = 'Centre map square build took: ' + (Date.now() - var68) + 'ms';
                const var18_2: {
                    // 822 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 822 obf: bootstrap.textContent
                            textContent: string;
                        };
                    }
                ).getElementById('lastcentrebuildtime');
                if (var18_2 !== null) {
                    var18_2.textContent = var17;
                }
            }
            var68 = undefined;
        }
        var49 = var13 - var16;
        var50 = var13 + var16;
        var51 = var14 - var16;
        var52 = var14 + var16;
        _uvu: for (let var19 = 1; var19 <= var16; var19++) {
            let var20 = var13 - var19;
            if (var20 < 0) {
                var20 = 0;
            }
            let var21 = var13 + var19;
            if (var21 > var57) {
                var21 = var57;
            }
            let var22 = var14 - var19 + 1;
            if (var22 < 0) {
                var22 = 0;
            }
            let var23_2 = var14 + var19 - 1;
            if (var23_2 > var58) {
                var23_2 = var58;
            }
            if (var14 + var19 >= 0 && var14 + var19 <= var58) {
                for (let var24_2 = var20; var24_2 <= var21; var24_2++) {
                    if (!method_8025(var24_2, var14 + var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _uvu;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var58) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_8025(var25_2, var14 - var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _uvu;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var57) {
                for (let var26_2 = var22; var26_2 <= var23_2; var26_2++) {
                    if (!method_8025(var13 + var19, var26_2, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _uvu;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var57) {
                for (let var27 = var22; var27 <= var23_2; var27++) {
                    if (!method_8025(var13 - var19, var27, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _uvu;
                        }
                    }
                }
            }
        }
        for (let var28 = var52 + 1; var28 <= var56; var28++) {
            for (let var29 = var53; var29 <= var54; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var57 && var28 <= var58) {
                    method_8026(var60![var29][var28]);
                    var60![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var51 - 1; var30 >= var55; var30--) {
            for (let var31 = var53; var31 <= var54; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var57 && var30 <= var58) {
                    method_8026(var60![var31][var30]);
                    var60![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var50 + 1; var32 <= var54; var32++) {
            for (let var33 = var55; var33 <= var56; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var57 && var33 <= var58) {
                    method_8026(var60![var32][var33]);
                    var60![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var49 - 1; var34 >= var53; var34--) {
            for (let var35 = var55; var35 <= var56; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var57 && var35 <= var58) {
                    method_8026(var60![var34][var35]);
                    var60![var34][var35] = undefined;
                }
            }
        }
        var53 = var49;
        var54 = var50;
        var55 = var51;
        var56 = var52;
        let var36 = 0;
        let var37 = 0;
        let var38 = 0;
        for (let var39 = var49; var39 <= var50; var39++) {
            for (let var40_2 = var51; var40_2 <= var52; var40_2++) {
                if (var39 >= 0 && var40_2 >= 0 && var39 <= var57 && var40_2 <= var58) {
                    const var41_2 = var60![var39][var40_2];
                    if (var41_2 !== undefined) {
                        var36++;
                        if (var41_2.method_1640()) {
                            var37++;
                        } else if (var41_2.method_1636() <= LODLevel.field_206) {
                            var38++;
                        }
                    }
                }
            }
        }
        var83 = false;
        if (method_8004()) {
            var80!.field_677 = false;
        }
        if (var11 === var10 && var69 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var69) + 'ms';
                const var43: {
                    // 822 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 822 obf: bootstrap.textContent
                            textContent: string;
                        };
                    }
                ).getElementById('lastmapbuildtime');
                if (var43 !== null) {
                    var43.textContent = var42;
                }
            }
            var69 = undefined;
        }
        if (var36 === 0) {
            return 0;
        } else {
            return ((var37 + var38 / 2) / var36) * 100;
        }
    };

    const method_8025 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._mar
            method_1016: () => unknown;

            // 822 obf: bootstrap._mei
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 822 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 822 obf: bootstrap._mcu
            getCanvasWidth: () => number;

            // 822 obf: bootstrap._mcv
            getCanvasHeight: () => number;

            // 822 obf: bootstrap._meo
            bindOnscreenFramebuffer: (arg0: { method_1233: (arg0: null) => void } | null) => void;

            // 822 obf: bootstrap._mdc
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap._mcx
            method_786: () => void;

            // 822 obf: bootstrap._mdk
            method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 822 obf: bootstrap._mcz
            method_787: () => void;

            // 822 obf: bootstrap._gdh
            method_1263: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 822 obf: bootstrap._mav
            method_414: () => unknown;
            // 822 obf: bootstrap._mcp
            field_844: {
                method_1213: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number,
                    arg9: unknown,
                    arg10: boolean
                ) => void;
                method_762: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number,
                    arg9: unknown,
                    arg10: boolean
                ) => void;
            };
        },
        arg4: {
            // 822 obf: bootstrap._tql
            method_144: (arg0: unknown) => boolean;

            // 822 obf: bootstrap._pzr
            method_146: (arg0: unknown) => { method_1055: (arg0: unknown) => unknown };

            // 822 obf: bootstrap._tqr
            method_145: (arg0: unknown, arg1: unknown) => unknown;

            // 822 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2: number,
                arg3: number
            ) => { method_116: () => unknown; g4: () => number; g1: () => number };
        },
        arg5: typeof ConfigProvider,
        arg6: typeof AssetBuilder,
        arg7: number[],
        arg8: number,
        arg9: number,
        arg10: number,
        arg11: number,
        arg12: boolean,
        arg13: number
    ) => {
        let var1_2: GraphNode;

        let var2 = var60![arg0][arg1];
        if (var2 === undefined) {
            var1_2 = new GraphNode();
            let var3: { level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][][] | undefined = undefined;
            if (var67 !== undefined) {
                var3 = method_8007(var67, var45 + arg0, var46 + arg1);
            }
            var2 = var60![arg0][arg1] = new (
                MapSquare as (new (
                    arg0: typeof var1_2,
                    arg1: GraphNode | undefined,
                    arg2: typeof var77,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var3
                ) => MapSquare) &
                    typeof MapSquare
            )(var1_2, var1.method_2402(), var77, var45 + arg0, var46 + arg1, var3);
            var1_2.method_1872(var2);
            var34[0] = (var45 + arg0) * MapConstants.field_1145;
            var34[1] = 0;
            var34[2] = (var46 + arg1) * MapConstants.field_1145;
            var1_2.method_1822(var34);
            (var1.method_2402()!.method_1237 as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.method_1237)(var1_2);
            if (method_8004()) {
                var2.method_3990(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.method_1355() as GraphNode;
        const var4 = var1_2.method_1820();
        let var5: number;
        if (method_8004()) {
            (var38 as { method_623: (arg0: unknown) => void }).method_623(var4);
            var38.scale(2);
            const var6 = var86[1] * var86[1];
            const var7 = !var90.method_629(var38 as { method_619: () => Float32Array; method_620: () => Float32Array });
            var5 = LODConstants.getWorldMapLODForDistance(var6, var7);
        } else {
            var5 = LODConstants.getLODForDistance((var4 as { method_635: (arg0: number[]) => number }).method_635(arg7));
        }
        var2.method_1639(var5);
        if (!var2.method_1640() || arg12 || var83 || (method_8004() && var80!.field_677 === true)) {
            const var8 = var2.method_1529(
                arg2,
                arg3,
                arg4,
                arg5,
                arg6,
                var27,
                arg7,
                arg8,
                arg9,
                arg10,
                arg11,
                arg13,
                var70!.field_2175,
                var80
            );
            if (var8 && method_8004()) {
                var1_2.method_251(var34);
                var82.push({
                    field_4024: var2,
                    field_4025: var34[0],
                    field_4026: var34[2]
                });
                var2.method_3991();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_8026 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.method_150();
            const var1_2 = arg0.method_1355();
            (var1.method_2402()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 822 obf: bootstrap.bgx._uwa
    var77.method_3695 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1644: () => { method_1601: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var139; var1++) {
            const var2 = var138[var1]!.method_1644();
            if (var2.method_1601(arg0, arg1)) {
                arg2.push(var138[var1]);
            }
        }
    };

    // 822 obf: bootstrap.bgx._uwc
    var77.method_1827 = (
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: Float32Array;
            // 822 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3879: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_1460;
        if (arg2) {
            var1 = var86;
        }
        const var2 = Math.floor(var1[0] / MapConstants.field_1145) - var45;
        const var3 = Math.floor(var1[2] / MapConstants.field_1145) - var46;
        if (var60 === undefined) {
            return 0;
        }
        if (var2 < 0 || var2 >= var60.length) {
            return 0;
        }
        if (var3 < 0 || var3 >= var60[var2].length) {
            return 0;
        }
        let var4 = 0;
        let var5 = var2;
        let var6 = var2;
        if (var1[0] % MapConstants.field_1145 > MapConstants.field_1145 - MapConstants.field_1133 * 8) {
            var6++;
        } else if (var1[0] % MapConstants.field_1145 < MapConstants.field_1133 * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.field_1145 > MapConstants.field_1145 - MapConstants.field_1133 * 8) {
            var8++;
        } else if (var1[2] % MapConstants.field_1145 < MapConstants.field_1133 * 8) {
            var7--;
        }

        for (let var9 = var5; var9 <= var6; var9++) {
            for (let var10 = var7; var10 <= var8; var10++) {
                if (var9 < 0 || var9 >= var60.length) {
                    continue;
                }
                if (var10 < 0 || var10 >= var60[var9].length) {
                    continue;
                }
                const var11 = var60[var9][var10];
                if (var11 === undefined || var11.method_1638() > LODLevel.LOW || var11.method_1638() > LODConstants.method_2358()) {
                    continue;
                }
                const var12 = var11.method_3970();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if ((method_8027 as ((arg0: typeof arg1, arg1_2: number, arg2_2: unknown, arg3: unknown, arg4: typeof var1, arg5: typeof arg2) => boolean) & typeof method_8027)(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_8027 = (
        arg0: { method_3879: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_3593(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_3879(var86);
            if (var1 >= (MapConstants.field_1145 / 2) * (MapConstants.field_1145 / 2)) {
                return false;
            }
            if (!var90.method_629(arg2.method_939() as { method_619: () => Float32Array; method_620: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_3878(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_3879(arg4);
                if (var5 > var2) {
                    var2 = var5;
                    var3 = var4;
                }
            }
            if (var1 < var2) {
                arg0[var3] = arg2;
            }
            return false;
        } else {
            arg0[arg1] = arg2;
            return true;
        }
    };

    var77.method_2077 = (arg0?: number[]) => {
        if (arg0 === undefined) {
            return undefined;
        } else {
            const var1 = new Array<undefined>(0);
            for (let var2 = 0; var2 < arg0.length; var2++) {
                const var3 = var76[arg0[var2]];
                if (var3 !== undefined) {
                    (var1.push as ((arg0: typeof var3) => number) & typeof var1.push)(var3);
                }
            }
            return var1;
        }
    };

    method_8028 = (arg0) => {
        const var1 = arg0.method_1873();
        if (var1 !== undefined && var1.method_129() === EntityType.field_1601) {
            arg0.method_251(var34);
            (
                var82.push as ((arg0: { field_4024: { method_129: () => number }; field_4025: number; field_4026: number }) => number) &
                    typeof var82.push
            )({
                field_4024: var1,
                field_4025: var34[0],
                field_4026: var34[2]
            });
            return;
        }
        const var2 = arg0.method_1236();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_8028(
                    var2[var3] as {
                        // 822 obf: bootstrap._gxx
                        method_1873: () => { method_129: () => number };

                        // 822 obf: bootstrap._gyp
                        method_251: (arg0: Float32Array) => void;

                        // 822 obf: bootstrap._gxr
                        method_1236: () => unknown[];
                    }
                );
            }
        }
    };
    return var77;
};

import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { SceneManager } from './SceneManager';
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

// 789 obf: bootstrap.bmp
export interface World {
    // 789 obf: bootstrap.bmp._ucv
    method_3337: () => { method_2233: () => unknown };

    // 789 obf: bootstrap.bmp._ucw
    method_1903: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        method_1852: () => string | null;
    };

    // 789 obf: bootstrap.bmp._ucy
    method_1902: () => { field_121: CoordGrid; field_1980: unknown; members: boolean }[] | null;

    // 789 obf: bootstrap.bmp._uda
    method_1786: () => unknown;

    // 789 obf: bootstrap.bmp._lhs
    method_1998: () => EffectState;

    // 789 obf: bootstrap.bmp._udc
    method_1900: () => number;

    // 789 obf: bootstrap.bmp._udd
    method_1901: () => number;

    // 789 obf: bootstrap.bmp._udf
    method_1899: (arg0: number, arg1: number) => MapSquare | undefined;

    // 789 obf: bootstrap.bmp._udg
    method_3165: () => number[];

    // 789 obf: bootstrap.bmp._hax
    method_1438: () => unknown;

    // 789 obf: bootstrap.bmp._udh
    method_1436: () => unknown;

    // 789 obf: bootstrap.bmp._lim
    method_2299: () => { field_2690: unknown } | undefined;

    // 789 obf: bootstrap.bmp._udj
    method_3697: () => boolean;

    // 789 obf: bootstrap.bmp._udl
    method_1997: (arg0: boolean) => void;

    // 789 obf: bootstrap.bmp._udn
    method_3698: () => boolean;

    // 789 obf: bootstrap.bmp._udo
    method_3699: () => void;

    // 789 obf: bootstrap.bmp._udp
    method_3344: () => number;

    // 789 obf: bootstrap.bmp._udq
    method_3367: (arg0: number, arg1: unknown) => void;

    // 789 obf: bootstrap.bmp._uds
    method_3368: (arg0: number) => void;

    // 789 obf: bootstrap.bmp._udt
    method_3700: (arg0: number) => unknown;

    // 789 obf: bootstrap.bmp._udu
    method_1793: () => boolean;

    // 789 obf: bootstrap.bmp._udw
    method_1981: (arg0: boolean) => void;

    // 789 obf: bootstrap.bmp._ueb
    method_1999: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 789 obf: bootstrap.bmp._uec
    method_1904: () => { field_1981: MapSquare | undefined; field_1982: number; field_1983: number }[];

    // 789 obf: bootstrap.bmp._uee
    method_2817: () => void;

    // 789 obf: bootstrap.bmp._kka
    getNear: () => number;

    // 789 obf: bootstrap.bmp._ueg
    method_3701: () => Float32Array;

    // 789 obf: bootstrap.bmp._ueh
    method_3702: () => Float32Array;

    // 789 obf: bootstrap.bmp._uei
    method_1837: () => Float32Array;

    // 789 obf: bootstrap.bmp._uek
    method_1838: () => Float32Array;

    // 789 obf: bootstrap.bmp._uel
    method_3336: () => unknown;

    // 789 obf: bootstrap.bmp._uem
    method_3163: () => number;

    // 789 obf: bootstrap.bmp._uen
    method_3164: () => number;

    // 789 obf: bootstrap.bmp._ueo
    method_1794: () => { width: number; height: number };

    // 789 obf: bootstrap.bmp._uep
    method_3703: (arg0: number) => void;

    // 789 obf: bootstrap.bmp._uer
    method_3200: () => number;

    // 789 obf: bootstrap.bmp._ues
    method_3704: () => void;

    // 789 obf: bootstrap.bmp._ueu
    method_3705: () => boolean;

    // 789 obf: bootstrap.bmp._uev
    method_1796: (arg0: {
        // 789 obf: bootstrap._ftw
        method_1407: () => { method_1683: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 789 obf: bootstrap.bmp._cki
    method_2233: () => unknown;

    // 789 obf: bootstrap.bmp._uex
    method_3706: (arg0?: unknown) => void;

    // 789 obf: bootstrap.bmp._uez
    method_3707: () => boolean;

    // 789 obf: bootstrap.bmp._ufb
    method_3708: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 789 obf: bootstrap.bmp._ufd
    method_3709: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 789 obf: bootstrap.bmp._uff
    method_3710: (
        arg0: number[][][],
        arg1: {
            // 789 obf: bootstrap._wcn
            field_2690: unknown;
        }
    ) => void;

    // 789 obf: bootstrap.bmp._jc
    method_135: () => void;

    // 789 obf: bootstrap.bmp._bkh
    method_444: () => void;

    // 789 obf: bootstrap.bmp._ufl
    method_3711: () => unknown;

    // 789 obf: bootstrap.bmp._rm
    method_142: () => void;

    // 789 obf: bootstrap.bmp._ufm
    method_3712: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: bootstrap.bmp._it
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 789 obf: bootstrap._klg
            getViewMatrix: (arg0: Float32Array) => void;

            // 789 obf: bootstrap._kkt
            method_564: (arg0: Float32Array) => void;

            // 789 obf: bootstrap._kkr
            method_563: (arg0: Float32Array) => void;

            // 789 obf: bootstrap._kka
            getNear: () => number;

            // 789 obf: bootstrap._kke
            getDistanceForLOD: () => number;

            // 789 obf: bootstrap._kjw
            method_565: () => number;

            // 789 obf: bootstrap._kjy
            method_566: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 789 obf: bootstrap.level
            level: number;
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg4: number,
        arg5: {
            // 789 obf: bootstrap.w
            w: number;
            // 789 obf: bootstrap._bww
            field_218: number;
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 789 obf: bootstrap.left
            left: number;
            // 789 obf: bootstrap._bsk
            field_308: number;
            // 789 obf: bootstrap.top
            top: number;
            // 789 obf: bootstrap._bsl
            field_309: number;
        }
    ) => number;

    // 789 obf: bootstrap.bmp._ufo
    method_1827: (arg0: {
        method_1266: () => { method_1795: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1421: (arg0: boolean) => void;
    }) => boolean;

    // 789 obf: bootstrap.bmp._ufq
    method_3713: () => void;

    // 789 obf: bootstrap.bmp._ufs
    method_3038: (
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number
    ) => undefined;

    // 789 obf: bootstrap.bmp._ufv
    method_2818: (arg0: number, arg1: number) => void;

    // 789 obf: bootstrap.bmp._ufx
    method_3714: (arg0: unknown) => void;

    // 789 obf: bootstrap.bmp._ijg
    method_1944: (arg0: unknown, arg1: number, arg2: number[]) => number;

    // 789 obf: bootstrap.bmp._ugk
    method_3715: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1407: () => { method_1683: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 789 obf: bootstrap.bmp._ugm
    method_1802: (
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: Float32Array;
            // 789 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3343: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 789 obf: bootstrap.bmp._ugo
    method_3309: (arg0?: number[]) => unknown[] | undefined;
}

// 789 obf: bootstrap.bmp
export const World = (arg0: {
    // 789 obf: bootstrap._ckr
    sceneManager: typeof SceneManager;
    // 789 obf: bootstrap._bj
    field_259: {
        method_1036: () => unknown;
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { method_1317: (arg0: null) => void } | null) => void;
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_927: () => void;
        method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_928: () => void;
        method_1336: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        method_592: () => unknown;
        field_928: {
            method_1198: (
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
            method_812: (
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
    // 789 obf: bootstrap._bk
    js5ResourceProvider: {
        method_129: (arg0: unknown) => boolean;
        method_131: (arg0: unknown) => { method_1165: (arg0: string) => unknown; method_1155: (arg0: unknown) => unknown[] };
        method_130: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: number
        ) => { g4: () => number; method_46: () => unknown; g1: () => number };
    };
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
    // 789 obf: bootstrap._ckn
    field_1585: typeof AssetBuilder;
    // 789 obf: bootstrap._iii
    field_3959: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        method_1852: () => unknown;
    };
    // 789 obf: bootstrap._efm
    field_742: {
        method_711: (arg0: number) => unknown;
        method_142: () => void;
        method_643: (arg0: number) => unknown;
        method_713: () => unknown[];
        method_704: () => unknown;
        method_455: (arg0: number, arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }) => void;
        method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_699: (arg0: Float32Array, arg1: number) => void;
        method_700: (arg0: Float32Array, arg1: number) => void;
        method_701: (arg0: Float32Array, arg1: number) => void;
        method_702: (arg0: Float32Array, arg1: number) => void;
        method_703: (arg0: unknown, arg1: number) => void;
    };
    // 789 obf: bootstrap._iil
    field_3960: unknown;
    // 789 obf: bootstrap._cko
    field_3961: unknown;
    // 789 obf: bootstrap._iik
    field_1838: unknown;
    // 789 obf: bootstrap._iin
    field_3962: unknown;
}) => {
    let var1: SceneGraph;
    let method_7807: (arg0: {
        // 789 obf: bootstrap._gtp
        method_1795: () => { method_531: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 789 obf: bootstrap._gts
        method_1952: () => { method_1430: () => void };

        // 789 obf: bootstrap._gtn
        method_436: () => unknown[];
    }) => void;
    let method_7808: (
        arg0: {
            // 789 obf: bootstrap._lvf
            method_1036: () => unknown;

            // 789 obf: bootstrap._lyp
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 789 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 789 obf: bootstrap._lxd
            getCanvasWidth: () => number;

            // 789 obf: bootstrap._lxf
            getCanvasHeight: () => number;

            // 789 obf: bootstrap._lyt
            bindOnscreenFramebuffer: (arg0: { method_1317: (arg0: null) => void } | null) => void;

            // 789 obf: bootstrap._lxm
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap._lxg
            method_927: () => void;

            // 789 obf: bootstrap._lxt
            method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 789 obf: bootstrap._lxi
            method_928: () => void;

            // 789 obf: bootstrap._gau
            method_1336: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 789 obf: bootstrap._lvh
            method_592: () => unknown;
            // 789 obf: bootstrap._lxa
            field_928: {
                method_1198: (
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
                method_812: (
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
    let method_7809: (
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg2: number
    ) => void;
    let method_7810: (
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7811: (
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7812: (
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7813: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_7814: (
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_7815: (
        arg0: {
            // 789 obf: bootstrap._bzp
            maxPoint: number[];
            // 789 obf: bootstrap._bzn
            minPoint: number[];
        },
        arg1: {
            // 789 obf: bootstrap._bzp
            maxPoint: number[];
            // 789 obf: bootstrap._bzn
            minPoint: number[];
        }
    ) => number;
    let method_7816: (
        arg0: {
            // 789 obf: bootstrap.priority
            priority: number;
            // 789 obf: bootstrap._bqh
            shaderTypeID: number;
            // 789 obf: bootstrap._dvk
            field_703: number;
            // 789 obf: bootstrap._brj
            drawEyeDepth: number;
        },
        arg1: {
            // 789 obf: bootstrap.priority
            priority: number;
            // 789 obf: bootstrap._bqh
            shaderTypeID: number;
            // 789 obf: bootstrap._dvk
            field_703: number;
            // 789 obf: bootstrap._brj
            drawEyeDepth: number;
        }
    ) => number;
    let method_7817: (
        arg0: {
            // 789 obf: bootstrap._brj
            drawEyeDepth: number;
            // 789 obf: bootstrap._olo
            field_738: number;
            // 789 obf: bootstrap._fzd
            field_737: number;
            // 789 obf: bootstrap._fzf
            field_739: number;
            // 789 obf: bootstrap._bqh
            shaderTypeID: number;
            // 789 obf: bootstrap._dvk
            field_703: number;
        },
        arg1: {
            // 789 obf: bootstrap._brj
            drawEyeDepth: number;
            // 789 obf: bootstrap._olo
            field_738: number;
            // 789 obf: bootstrap._fzd
            field_737: number;
            // 789 obf: bootstrap._fzf
            field_739: number;
            // 789 obf: bootstrap._bqh
            shaderTypeID: number;
            // 789 obf: bootstrap._dvk
            field_703: number;
        }
    ) => number;
    let method_7819: (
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
    let method_7821: (
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7822: (
        arg0: {
            method_3239: () => number;
            method_122: () => number;
            method_3238: () => number;
            method_3227: () => number;
            method_3228: () => number;
            method_3229: () => unknown;
            method_3231: () => number;
            method_3252: (
                arg0: {
                    method_129: (arg0: unknown) => boolean;
                    method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => unknown; method_1155: (arg0: unknown) => unknown };
                    method_130: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: number
                    ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                },
                arg1: undefined
            ) => unknown;
            method_3234: () => unknown;
            method_3233: () => unknown;
            method_3240: () => unknown;
            method_3247: () => unknown;
            method_3248: () => unknown;
            method_3249: () => unknown;
            method_3250: () => unknown;
            method_3251: () => unknown;
            method_3244: () => unknown;
            method_3245: () => unknown;
            method_3246: (
                arg0: unknown,
                arg1: {
                    method_129: (arg0: unknown) => boolean;
                    method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => unknown; method_1155: (arg0: unknown) => unknown };
                    method_130: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: number
                    ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                }
            ) => unknown;
        },
        arg1: boolean,
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let var16: (arg0: number, arg1: number) => void;
    let method_7823: (arg0: unknown, arg1: number[], arg2: number) => number;
    let method_7825: (arg0?: MapSquare) => void;
    let method_7826: (
        arg0: { method_3343: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_3292: (arg0: unknown) => unknown;
            method_3343: (arg0: Float32Array) => number;
            method_1005: () => unknown;
            method_3342: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_7827: (arg0: {
        // 789 obf: bootstrap._gts
        method_1952: () => { method_165: () => number };

        // 789 obf: bootstrap._guh
        method_422: (arg0: Float32Array) => void;

        // 789 obf: bootstrap._gtn
        method_436: () => unknown[];
    }) => void;

    let var21: Float32Array;

    let var22: {
        // 789 obf: bootstrap._cki
        method_2233: () => unknown;
    };

    let var23: {
        // 789 obf: bootstrap._lvf
        method_1036: () => unknown;

        // 789 obf: bootstrap._lyp
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 789 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 789 obf: bootstrap._lxd
        getCanvasWidth: () => number;

        // 789 obf: bootstrap._lxf
        getCanvasHeight: () => number;

        // 789 obf: bootstrap._lyt
        bindOnscreenFramebuffer: (arg0: { method_1317: (arg0: null) => void } | null) => void;

        // 789 obf: bootstrap._lxm
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 789 obf: bootstrap._lxg
        method_927: () => void;

        // 789 obf: bootstrap._lxt
        method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 789 obf: bootstrap._lxi
        method_928: () => void;

        // 789 obf: bootstrap._gau
        method_1336: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 789 obf: bootstrap._lvh
        method_592: () => unknown;
        // 789 obf: bootstrap._lxa
        field_928: {
            method_1198: (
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
            method_812: (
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
        // 789 obf: bootstrap._tci
        method_129: (arg0: unknown) => boolean;

        // 789 obf: bootstrap._prr
        method_131: (arg0: unknown) => { method_1165: (arg0: string) => unknown; method_1155: (arg0: unknown) => unknown[] };

        // 789 obf: bootstrap._tcn
        method_130: (arg0: unknown, arg1: unknown) => unknown;

        // 789 obf: bootstrap.getFile
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: number
        ) => { g4: () => number; method_46: () => unknown; g1: () => number };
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
        // 789 obf: bootstrap._nnd
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 789 obf: bootstrap._vdm
        method_1852: () => unknown;
    };

    let var41: { field_121: CoordGrid; field_1980: unknown; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var42: {
        // 789 obf: bootstrap._wel
        method_711: (arg0: number) => unknown;

        // 789 obf: bootstrap._rm
        method_142: () => void;

        // 789 obf: bootstrap._kiz
        method_643: (arg0: number) => unknown;

        // 789 obf: bootstrap._weo
        method_713: () => unknown[];

        // 789 obf: bootstrap._wec
        method_704: () => unknown;

        // 789 obf: bootstrap._mha
        method_455: (arg0: number, arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }) => void;

        // 789 obf: bootstrap._mhb
        method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 789 obf: bootstrap._wds
        method_699: (arg0: Float32Array, arg1: number) => void;

        // 789 obf: bootstrap._wdv
        method_700: (arg0: Float32Array, arg1: number) => void;

        // 789 obf: bootstrap._wdw
        method_701: (arg0: Float32Array, arg1: number) => void;

        // 789 obf: bootstrap._wdy
        method_702: (arg0: Float32Array, arg1: number) => void;

        // 789 obf: bootstrap._wea
        method_703: (arg0: unknown, arg1: number) => void;
    };

    let var43: unknown;
    let var44:
        | {
              // 789 obf: bootstrap._dzz
              method_2746: () => unknown;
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
              // 789 obf: bootstrap._wcn
              field_2690: unknown;
          }
        | undefined = undefined;

    let var71 = false;

    let var72 = false;

    let var73: {
        // 789 obf: bootstrap._gab
        method_3243: () => boolean;

        // 789 obf: bootstrap._gar
        method_3252: (
            arg0: {
                method_129: (arg0: unknown) => boolean;
                method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => unknown; method_1155: (arg0: unknown) => unknown };
                method_130: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number
                ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 789 obf: bootstrap._fzz
        method_3246: (
            arg0: unknown,
            arg1: {
                method_129: (arg0: unknown) => boolean;
                method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => unknown; method_1155: (arg0: unknown) => unknown };
                method_130: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number
                ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 789 obf: bootstrap._fzq
        method_3231: () => number;

        // 789 obf: bootstrap._fzx
        method_3081: (arg0: unknown) => void;
    };
    let var74 = false;
    let var75 = 0;

    const var76: Record<number, unknown> = {};

    const var77 = {
        // 789 obf: bootstrap.bmp._ucv
        method_3337() {
            return var22;
        },

        // 789 obf: bootstrap.bmp._ucw
        method_1903() {
            return var40;
        },

        // 789 obf: bootstrap.bmp._ucy
        method_1902() {
            return var41;
        },

        // 789 obf: bootstrap.bmp._uda
        method_1786() {
            return var1.method_2841();
        },

        // 789 obf: bootstrap.bmp._lhs
        method_1998() {
            return var42;
        },

        // 789 obf: bootstrap.bmp._udc
        method_1900(): number {
            return var47;
        },

        // 789 obf: bootstrap.bmp._udd
        method_1901(): number {
            return var48;
        },

        // 789 obf: bootstrap.bmp._udf
        method_1899(arg0: number, arg1: number) {
            if (var60 === undefined || var60[arg0 - var45] === undefined) {
                return undefined;
            }
            return var60[arg0 - var45][arg1 - var46];
        },

        // 789 obf: bootstrap.bmp._udg
        method_3165() {
            return var62;
        },

        // 789 obf: bootstrap.bmp._hax
        method_1438() {
            return var65;
        },

        // 789 obf: bootstrap.bmp._udh
        method_1436() {
            return var66;
        },

        // 789 obf: bootstrap.bmp._lim
        method_2299() {
            return var70;
        },

        // 789 obf: bootstrap.bmp._udj
        method_3697(): boolean {
            return var61 !== undefined && var61.method_1399() <= LODLevel.field_213;
        },

        // 789 obf: bootstrap.bmp._udl
        method_1997(arg0: boolean): void {
            var71 = arg0;
        },

        // 789 obf: bootstrap.bmp._udn
        method_3698(): boolean {
            return var71;
        },

        // 789 obf: bootstrap.bmp._udo
        method_3699(): void {
            var72 = !var72;
        },

        // 789 obf: bootstrap.bmp._udp
        method_3344(): number {
            return var75++;
        },

        // 789 obf: bootstrap.bmp._udq
        method_3367(arg0: number, arg1: unknown): void {
            var76[arg0] = arg1;
        },

        // 789 obf: bootstrap.bmp._uds
        method_3368(arg0: number): void {
            var76[arg0] = undefined;
        },

        // 789 obf: bootstrap.bmp._udt
        method_3700(arg0: number) {
            return var76[arg0];
        }
    } as World;
    let var78: unknown = undefined;
    let var79: null | undefined = undefined;
    let var80:
        | {
              // 789 obf: bootstrap._udx
              terrainLightingA: number;
              // 789 obf: bootstrap._udz
              terrainLightingB: number;
              // 789 obf: bootstrap._bom
              worldMap3DViewLightingX: number;
              // 789 obf: bootstrap._boo
              worldMap3DViewLightingY: number;
              // 789 obf: bootstrap._boq
              worldMap3DViewLightingZ: number;
              // 789 obf: bootstrap._sti
              field_868: boolean;
          }
        | undefined = undefined;
    const method_7803 = (): boolean => {
        return var80 !== undefined;
    };

    const var82 = new Array<{ field_1981: MapSquare | undefined; field_1982: number; field_1983: number }>(0);

    let var83 = false;

    const var84 = MapEnvironmentSettings({ field_3570: true });
    const var85 = MapConstants.field_101 / 2;

    const var86 = vec3.create();
    const var87 = vec3.create();
    const var88 = mat4.create();
    let var89 = var88;
    const var90 = new Frustum();

    const var91 = mat4.create();

    const var92 = mat4.create();

    let var93 = MapConstants.field_98;

    let var94 = 0;

    const var95 = {
        width: -1,
        height: -1
    };
    const method_7804 = (arg0: number, arg1: number): void => {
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
        method_1952: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        method_1949: () => unknown;
    }>(50);
    let var131 = 0;
    const var132 = new Array<
        | {
              method_1952: () =>
                  | { method_1411: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              method_1949: () => unknown;
          }
        | undefined
    >(1e3);
    let var133 = 0;
    let var134 = true;
    let var135 = true;

    const var136 = Array<DrawableQueue>(RenderPassType.field_1044);
    var136[RenderPassType.field_1042] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_613] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_1043] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_541] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_551] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_552] = new DrawableQueue(1e3, 50, 1e3);
    const var137 = new (
        DrawableQueueManager as (new (arg0: typeof var136, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var136, RenderPassType.field_1043, DrawableQueue.field_3954.field_194);
    const var138 = new Array<{ method_1407: () => { method_1683: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var139 = 0;
    const var140 = 0;
    const var141 = 1;
    const var142 = 2;
    const var143 = new Array<unknown>(4);
    let var144 = 0;

    const var145 = MapConstants.field_101 * 16;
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

    const method_7805 = (): void => {
        const var1_2 = var1.method_2841();
        const var2 = var40.getBounds(var67 !== undefined);
        var45 = Math.floor(var2.displayMinX / MapConstants.field_112);
        var47 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.field_112);
        var57 = var47 - var45;
        var46 = Math.floor(var2.displayMinZ / MapConstants.field_112);
        var48 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.field_112);
        var58 = var48 - var46;
        if (var57 > var58) {
            var59 = var57;
        } else {
            var59 = var58;
        }
        var60 = new Array<(MapSquare | undefined)[]>(var57 + 1);
        var65 = new HeightMap({
            field_3860: var60,
            field_3861: var45,
            field_3862: var47,
            field_3863: var46,
            field_3864: var48
        });
        var66 = new LinkMap({
            field_3860: var60,
            field_3861: var45,
            field_3862: var47,
            field_3863: var46,
            field_3864: var48
        });
        for (let var3 = var45; var3 <= var47; var3++) {
            var60[var3 - var45] = new Array<MapSquare | undefined>(var58 + 1);
        }
    };

    const method_7806 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var40.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.field_98);
        for (let var3 = 0; var3 < MapConstants.field_98; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.field_99);
            for (let var4 = 0; var4 < MapConstants.field_99; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(MapConstants.field_99);
                for (let var5 = 0; var5 < MapConstants.field_99; var5++) {
                    const var6 = arg1 * MapConstants.field_99 + var4 - Math.floor(var1.displayMinX / MapConstants.field_100);
                    const var7 = arg2 * MapConstants.field_99 + var5 - Math.floor(var1.displayMinZ / MapConstants.field_100);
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
    if (arg0.sceneManager !== undefined && arg0.field_259 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_1523 !== undefined && arg0.field_1585 !== undefined && arg0.field_3959 !== undefined && arg0.field_742 !== undefined && arg0.field_3960 !== undefined) {
        var22 = arg0.sceneManager;
        var23 = arg0.field_259;
        var24 = arg0.js5ResourceProvider;
        var25 = arg0.field_1523;
        var26 = arg0.field_1585;
        var27 = arg0.field_3961;
        var40 = arg0.field_3959;
        var42 = arg0.field_742;
        var70 = arg0.field_3960 as
            | {
                  // 789 obf: bootstrap._wcn
                  field_2690: unknown;
              }
            | undefined;
        if (arg0.field_1838 !== undefined) {
            var67 = arg0.field_1838 as number[][][];
        }
        if (arg0.field_3962 !== undefined) {
            var44 = arg0.field_3962 as
                | {
                      // 789 obf: bootstrap._dzz
                      method_2746: () => unknown;
                  }
                | undefined;
        }
        method_7805();
    } else {
        throw new Error('1250 ');
    }

    var77.method_1793 = method_7803;

    // 789 obf: bootstrap.bmp._udw
    var77.method_1981 = (arg0: boolean): void => {
        var82.length = 0;
        if (arg0 === true) {
            (var80 as
                | {
                      // 789 obf: bootstrap._udx
                      terrainLightingA: number;
                      // 789 obf: bootstrap._udz
                      terrainLightingB: number;
                      // 789 obf: bootstrap._bom
                      worldMap3DViewLightingX: number;
                      // 789 obf: bootstrap._boo
                      worldMap3DViewLightingY: number;
                      // 789 obf: bootstrap._boq
                      worldMap3DViewLightingZ: number;
                      // 789 obf: bootstrap._sti
                      field_868: boolean;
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
            (method_7827 as ((arg0: GraphNode | undefined) => void) & typeof method_7827)(var1.method_2841());
        } else {
            var80 = undefined;
        }
        LODConstants.method_1981(arg0);
        var74 = true;
        var83 = true;
    };

    // 789 obf: bootstrap.bmp._ueb
    var77.method_1999 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var80!.terrainLightingA = arg0;
        var80!.terrainLightingB = arg1;
        var80!.worldMap3DViewLightingX = arg2;
        var80!.worldMap3DViewLightingY = arg3;
        var80!.worldMap3DViewLightingZ = arg4;
        var80!.field_868 = true;
    };

    // 789 obf: bootstrap.bmp._uec
    var77.method_1904 = () => {
        return var82;
    };

    // 789 obf: bootstrap.bmp._uee
    var77.method_2817 = (): void => {
        var83 = true;
    };

    // 789 obf: bootstrap.bmp._kka
    var77.getNear = (): number => {
        return var85;
    };

    // 789 obf: bootstrap.bmp._ueg
    var77.method_3701 = () => {
        return var88;
    };

    // 789 obf: bootstrap.bmp._ueh
    var77.method_3702 = () => {
        return var89;
    };

    // 789 obf: bootstrap.bmp._uei
    var77.method_1837 = () => {
        return var91;
    };

    // 789 obf: bootstrap.bmp._uek
    var77.method_1838 = () => {
        return var92;
    };

    // 789 obf: bootstrap.bmp._uel
    var77.method_3336 = () => {
        return var90;
    };

    // 789 obf: bootstrap.bmp._uem
    var77.method_3163 = (): number => {
        return var93;
    };

    // 789 obf: bootstrap.bmp._uen
    var77.method_3164 = (): number => {
        return var94;
    };

    // 789 obf: bootstrap.bmp._ueo
    var77.method_1794 = () => {
        return var95;
    };

    // 789 obf: bootstrap.bmp._uep
    var77.method_3703 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var122 = arg0;
    };

    // 789 obf: bootstrap.bmp._uer
    var77.method_3200 = (): number => {
        return var123;
    };

    // 789 obf: bootstrap.bmp._ues
    var77.method_3704 = (): void => {
        var135 = !var135;
    };

    // 789 obf: bootstrap.bmp._ueu
    var77.method_3705 = (): boolean => {
        return var135;
    };

    // 789 obf: bootstrap.bmp._uev
    var77.method_1796 = (arg0: {
        // 789 obf: bootstrap._ftw
        method_1407: () => { method_1683: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var138[var139++] = arg0;
    };

    // 789 obf: bootstrap.bmp._cki
    var77.method_2233 = () => {
        return var22.method_2233();
    };

    // 789 obf: bootstrap.bmp._uex
    var77.method_3706 = (arg0?: unknown): void => {};

    // 789 obf: bootstrap.bmp._uez
    var77.method_3707 = (): boolean => {
        return var147;
    };

    // 789 obf: bootstrap.bmp._ufb
    var77.method_3708 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var153 = arg0;
    };

    // 789 obf: bootstrap.bmp._ufd
    var77.method_3709 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var160 = arg0;
        var162 = arg3;
        var163 = arg4;
    };

    // 789 obf: bootstrap.bmp._uff
    var77.method_3710 = (
        arg0: number[][][],
        arg1: {
            // 789 obf: bootstrap._wcn
            field_2690: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('1248 ');
        }
        if (var67 === undefined) {
            throw new Error('1249 ');
        }
        var67 = arg0;
        var70 = arg1;
        for (let var1 = var45; var1 <= var47; var1++) {
            for (let var2 = var46; var2 <= var48; var2++) {
                const var3 = var60![var1 - var45][var2 - var46];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_7806(var67, var1, var2);
                if (!var3.method_3360(var4)) {
                    (var3.method_3362 as ((arg0: typeof var4) => void) & typeof var3.method_3362)(var4);
                }
            }
        }
    };

    // 789 obf: bootstrap.bmp._jc
    var77.method_135 = (): void => {
        var129?.method_167();
        var128?.method_167();
        var126?.method_167();
        var127?.method_167();
        var129 = var128 = var126 = var127 = null;
        for (let var1_2 = 0; var1_2 < var60!.length; var1_2++) {
            for (let var2 = 0; var2 < var60![var1_2].length; var2++) {
                if (var60![var1_2][var2] !== undefined) {
                    method_7825(var60![var1_2][var2]);
                }
            }
        }
        var60 = undefined;
        var1.method_444();
        for (let var3 = 0; var3 < var138.length; var3++) {
            var138[var3] = undefined;
        }
        var139 = 0;
        for (let var4 = 0; var4 < var132.length; var4++) {
            var132[var4] = undefined;
        }
        var131 = var133 = 0;
    };
    const var166 = var77.method_135;

    // 789 obf: bootstrap.bmp._bkh
    var77.method_444 = (): void => {
        var166();
        method_7805();
    };

    // 789 obf: bootstrap.bmp._ufl
    var77.method_3711 = () => {
        const var1 = var42.method_711(EffectId.field_544);
        return var23.method_1036() && var1;
    };

    // 789 obf: bootstrap.bmp._rm
    var77.method_142 = (): void => {
        var42.method_142();
        if (!var77.method_3697()) {
            GameShell.method_955(false);
        }
    };

    // 789 obf: bootstrap.bmp._ufm
    var77.method_3712 = (
        {
            method_3712(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_3711();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var129 === null || var129.getWidth() !== arg2 || var129.getHeight() !== arg3 || var129.method_1312() !== var1) {
                        if (var129 !== null) {
                            var129.method_167();
                        }
                        var129 = var23.method_188(arg2, arg3, true, false, var1);
                        var129.method_166();
                    }
                } else if (var129 !== null) {
                    var129.method_167();
                    var129 = null;
                }

                if (var128 === null || (arg0 && (var126 === null || var127 === null)) || var128.getWidth() !== arg2 || var128.getHeight() !== arg3 || var128.method_1312() !== var1) {
                    if (var128 !== null) {
                        var128.method_167();
                    }
                    if (var126 !== null) {
                        var126.method_167();
                    }
                    if (var127 !== null) {
                        var127.method_167();
                    }
                    var128 = var23.method_188(arg2, arg3, true, false, var1);
                    var128.method_166();
                    if (arg0) {
                        let var2 = arg2 * var124;
                        let var3 = arg3 * var124;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var126 = var23.method_188(var2, var3, true, false, var1);
                        var126.method_166();
                        var127 = var23.method_188(var2, var3, true, false, var1);
                        var127.method_166();
                    } else {
                        var126 = null;
                        var127 = null;
                    }
                }
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).method_3712;

    // 789 obf: bootstrap.bmp._it
    var77.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 789 obf: bootstrap._klg
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._kkt
                    method_564: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._kkr
                    method_563: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._kka
                    getNear: () => number;

                    // 789 obf: bootstrap._kke
                    getDistanceForLOD: () => number;

                    // 789 obf: bootstrap._kjw
                    method_565: () => number;

                    // 789 obf: bootstrap._kjy
                    method_566: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 789 obf: bootstrap.level
                    level: number;
                    // 789 obf: bootstrap._gsz
                    field_117: number[];
                },
                arg4: number,
                arg5: {
                    // 789 obf: bootstrap.w
                    w: number;
                    // 789 obf: bootstrap._bww
                    field_218: number;
                    // 789 obf: bootstrap.x
                    x: number;
                    // 789 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 789 obf: bootstrap.left
                    left: number;
                    // 789 obf: bootstrap._bsk
                    field_308: number;
                    // 789 obf: bootstrap.top
                    top: number;
                    // 789 obf: bootstrap._bsl
                    field_309: number;
                }
            ): number {
                let var1_2: unknown;

                var134 = var135;
                const var2_2 = arg1 - var120;
                var120 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.field_218;
                const var5_2 = var3_2 / var4_2;
                method_7804(var3_2, var4_2);
                var93 = arg4;
                var94 = arg3.level;
                var139 = 0;
                var131 = var133 = 0;
                (EffectManager.method_716 as ((arg0: typeof var42) => void) & typeof EffectManager.method_716)(var42);
                const var6_2 = var42.method_643(EffectId.field_550);
                (var6_2 as { method_513: (arg0: boolean) => void }).method_513(var125);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = var42.method_713();
                const sceneScale = method_7803() || var7_2 ? 1 : var23.getSceneScale(var3_2, var4_2, var42.method_711(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_3712 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_3712)(
                    var7_2,
                    var8_2.length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var91);
                arg2.method_564(var86);
                arg2.method_563(var87);
                const var9_2 = method_7803() ? var86[1] - 50 : arg2.getNear();
                const var10 = method_7803() ? var86[1] + 50 : arg2.getDistanceForLOD();
                if (var7_2) {
                    var123 = var124;
                    const var11 = var125 ? -0.5 : 0.5;
                    mat4.method_427(
                        var11,
                        var11,
                        var3_2 * var124,
                        var4_2 * var124,
                        arg2.method_565() / 2,
                        arg2.method_566(var3_2, var4_2),
                        var9_2,
                        var10,
                        var88
                    );
                    mat4.method_426(arg2.method_565() / 2, arg2.method_566(var3_2, var4_2), var9_2, var10, var89);
                } else {
                    var123 = 1;
                    mat4.method_426(arg2.method_565() / 2, arg2.method_566(var3_2, var4_2), var9_2, var10, var88);
                    var89 = var88;
                }
                var90.method_1512(var91, var88);
                mat4.method_371(var89, var91, var92);
                let var12 = arg1;
                if (SceneTimeOverride.method_2002() !== -1) {
                    var12 = SceneTimeOverride.method_2002();
                }
                const var13_2 = method_7823(arg0, arg3.field_117, arg1);
                var144 = 0;
                var143[var144] = var90;
                var144++;
                let var14_2 = false;
                if (var61 !== undefined) {
                    if (var42.method_711(EffectId.field_542)) {
                        method_7808(var23, arg2.method_565(), arg2.method_566(var3_2, var4_2), arg2.getNear());
                        var143[var144] = var101;
                        var144++;
                    }
                    if (ReflectionManager.method_708()) {
                        var14_2 = method_7813(renderWidth, renderHeight, var86, var2_2);
                        if (var14_2) {
                            var143[var144] = var116;
                            var144++;
                        }
                    }
                }
                var1.method_2842(arg0, var143 as { method_1005: (arg0: unknown) => void }[], undefined, var144, var140);
                (var146 as { minPoint: Float32Array }).minPoint[0] = arg3.field_117[0] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[1] = arg3.field_117[1] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[2] = arg3.field_117[2] - var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_117[0] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_117[1] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_117[2] + var145;
                (method_7807 as ((arg0: GraphNode | undefined) => void) & typeof method_7807)(var1.method_2841());
                const var15 = var42.method_643(EffectId.field_549);
                let var16 = false;
                if (var61 !== undefined) {
                    if (var42.method_711(EffectId.field_549) && (var1.method_533 as ((arg0_2: typeof var86, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.method_533>) & typeof var1.method_533)(var86, arg3.field_117, arg0, 0)) {
                        vec3.set(arg3.field_117, var35);
                        (
                            ScreenSpace.method_1835 as ((
                                arg0: typeof var35,
                                arg1: typeof var77,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_1835>) &
                                typeof ScreenSpace.method_1835
                        )(var35, var77, true);
                        var35[0] = ((var35[0] + 1) * var23.getCanvasWidth() * sceneScale) / 2;
                        var35[1] = ((var35[1] + 1) * var23.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_517: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_517(
                            var35[0],
                            var35[1],
                            100 * sceneScale,
                            var35[2]
                        );
                        var16 = true;
                    } else {
                        (var15 as { method_517: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_517(0, 0, 0, 0);
                    }
                    if (var42.method_711(EffectId.field_542)) {
                        method_7809(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_708()) {
                        method_7814(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_7803()) {
                        method_7821(arg3, arg2.getNear(), arg2.getDistanceForLOD());
                    }
                }
                (var1.method_1945 as ((arg0_2: typeof arg0, arg1: typeof var90, arg2: number) => void) & typeof var1.method_1945)(
                    arg0,
                    var90,
                    var141
                );
                let var17_2:
                    | {
                          // 789 obf: bootstrap._ir
                          method_647: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 789 obf: bootstrap._wel
                                  method_711: (arg0: number) => unknown;

                                  // 789 obf: bootstrap._rm
                                  method_142: () => void;

                                  // 789 obf: bootstrap._kiz
                                  method_643: (arg0: number) => unknown;

                                  // 789 obf: bootstrap._weo
                                  method_713: () => unknown[];

                                  // 789 obf: bootstrap._wec
                                  method_704: () => unknown;

                                  // 789 obf: bootstrap._mha
                                  method_455: (
                                      arg0: number,
                                      arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                                  ) => void;

                                  // 789 obf: bootstrap._mhb
                                  method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 789 obf: bootstrap._wds
                                  method_699: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wdv
                                  method_700: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wdw
                                  method_701: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wdy
                                  method_702: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wea
                                  method_703: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: {
                                  method_1512: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_531: (arg0: unknown) => unknown;
                              },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 789 obf: bootstrap._dpj
                          method_516: (
                              arg0: {
                                  // 789 obf: bootstrap._wel
                                  method_711: (arg0: number) => unknown;

                                  // 789 obf: bootstrap._rm
                                  method_142: () => void;

                                  // 789 obf: bootstrap._kiz
                                  method_643: (arg0: number) => unknown;

                                  // 789 obf: bootstrap._weo
                                  method_713: () => unknown[];

                                  // 789 obf: bootstrap._wec
                                  method_704: () => unknown;

                                  // 789 obf: bootstrap._mha
                                  method_455: (
                                      arg0: number,
                                      arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                                  ) => void;

                                  // 789 obf: bootstrap._mhb
                                  method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 789 obf: bootstrap._wds
                                  method_699: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wdv
                                  method_700: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wdw
                                  method_701: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wdy
                                  method_702: (arg0: Float32Array, arg1: number) => void;

                                  // 789 obf: bootstrap._wea
                                  method_703: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: {
                                  method_1512: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_531: (arg0: unknown) => unknown;
                              },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_7803() && var42.method_711(EffectId.field_546)) {
                    var17_2 = var42.method_643(EffectId.field_546) as
                        | {
                              // 789 obf: bootstrap._ir
                              method_647: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 789 obf: bootstrap._wel
                                      method_711: (arg0: number) => unknown;

                                      // 789 obf: bootstrap._rm
                                      method_142: () => void;

                                      // 789 obf: bootstrap._kiz
                                      method_643: (arg0: number) => unknown;

                                      // 789 obf: bootstrap._weo
                                      method_713: () => unknown[];

                                      // 789 obf: bootstrap._wec
                                      method_704: () => unknown;

                                      // 789 obf: bootstrap._mha
                                      method_455: (
                                          arg0: number,
                                          arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                                      ) => void;

                                      // 789 obf: bootstrap._mhb
                                      method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 789 obf: bootstrap._wds
                                      method_699: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wdv
                                      method_700: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wdw
                                      method_701: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wdy
                                      method_702: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wea
                                      method_703: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      method_1512: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_531: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 789 obf: bootstrap._dpj
                              method_516: (
                                  arg0: {
                                      // 789 obf: bootstrap._wel
                                      method_711: (arg0: number) => unknown;

                                      // 789 obf: bootstrap._rm
                                      method_142: () => void;

                                      // 789 obf: bootstrap._kiz
                                      method_643: (arg0: number) => unknown;

                                      // 789 obf: bootstrap._weo
                                      method_713: () => unknown[];

                                      // 789 obf: bootstrap._wec
                                      method_704: () => unknown;

                                      // 789 obf: bootstrap._mha
                                      method_455: (
                                          arg0: number,
                                          arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                                      ) => void;

                                      // 789 obf: bootstrap._mhb
                                      method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 789 obf: bootstrap._wds
                                      method_699: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wdv
                                      method_700: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wdw
                                      method_701: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wdy
                                      method_702: (arg0: Float32Array, arg1: number) => void;

                                      // 789 obf: bootstrap._wea
                                      method_703: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      method_1512: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_531: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_716 as ((arg0: typeof var42) => void) & typeof EffectManager.method_716)(var42);
                }
                const var18 = new ViewTransforms(var88, var91, var87, var86);
                const var19 = var42.method_711(EffectId.field_541);
                const var20 = var42.method_711(EffectId.field_551);
                const var21 = var42.method_711(EffectId.field_552);
                if (var134) {
                    var137.method_3121(RenderPassType.field_1043);
                    var137.method_3118(RenderPassType.field_541, var19);
                    var137.method_3118(RenderPassType.field_551, var20);
                    var137.method_3118(RenderPassType.field_552, var21);
                    if (var17_2 !== undefined) {
                        var137.field_3389 = DrawableQueue.field_3954.field_194;
                        (
                            var17_2.method_647 as ((
                                arg0: typeof var137,
                                arg1: typeof var42,
                                arg2: typeof var90,
                                arg3: typeof var86,
                                arg4: boolean
                            ) => void) &
                                typeof var17_2.method_647
                        )(var137, var42, var90, var86, false);
                    }
                    method_5009(var137, arg0, arg3.field_117, var18, var91, var88, var141, var12, arg4);
                    method_5008(var136[RenderPassType.field_1043]);
                }
                let var22;
                let var23_2:
                    | {
                          // 789 obf: bootstrap._eii
                          method_518: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 789 obf: bootstrap._eii
                          method_518: () => Texture2D | undefined;
                      }
                    | Framebuffer
                    | null
                    | undefined;
                if (var8_2.length <= 1) {
                    var22 = var128;
                } else {
                    var22 = var8_2.length & 1 ? var128 : var129;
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
                var23.method_248(0, 0, renderWidth, renderHeight);
                var23.gl.clear(var23.gl.COLOR_BUFFER_BIT | var23.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var23.method_927();
                    var23.method_193(0, 0, renderWidth * var123, renderHeight * var123);
                }
                if (var134) {
                    method_5005(var136[RenderPassType.field_1043]);
                } else {
                    if (var17_2 !== undefined) {
                        (
                            var17_2.method_516 as ((arg0: typeof var42, arg1: typeof var90, arg2: typeof var86, arg3: boolean) => void) &
                                typeof var17_2.method_516
                        )(var42, var90, var86, false);
                    }
                    method_7819(arg0, arg3.field_117, var18, var91, var88, var141, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_708() && var14_2) {
                    var23.method_927();
                    ReflectionManager.method_801(var24 as { method_518: () => { method_178: () => unknown } });
                    (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                    var23.method_928();
                }
                if (var134) {
                    method_5004(var136[RenderPassType.field_1043]);
                    var136[RenderPassType.field_1043].method_3695();
                } else {
                    method_7819(arg0, arg3.field_117, var18, var91, var88, var141, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_7812(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var19) {
                    method_7810(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var20) {
                    method_7811(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.field_308;
                const var26 = var4_2 - arg6.top - arg6.field_309;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var23.method_928();
                }
                if (var8_2.length === 0) {
                    (
                        var23.method_1336 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var23.method_1336
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while (var8_2.length > 0) {
                        const var29 = var8_2.shift();

                        if (var7_2) {
                            var1_2 = var23_2!.method_518();
                            var7_2 = false;
                        } else {
                            var1_2 = var8_2.length % 2 === 0 ? var128!.method_518() : var129!.method_518();
                        }
                        if (var8_2.length > 0) {
                            (var29 as { method_516: (arg0: unknown, arg1: Framebuffer | null) => void }).method_516(
                                var1_2,
                                var8_2.length % 2 === 0 ? var129 : var128
                            );
                        } else {
                            (var29 as { method_516: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).method_516(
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
    method_7807 = (arg0) => {
        const var1 = arg0.method_1795();
        if (var1 !== undefined && !var1.method_531(var146 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.method_1952();
        if (var2_2 !== undefined && var2_2.method_1430 !== undefined) {
            var2_2.method_1430();
        }
        const var3 = arg0.method_436();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_7807(
                    var3[var4] as {
                        // 789 obf: bootstrap._gtp
                        method_1795: () => { method_531: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 789 obf: bootstrap._gts
                        method_1952: () => { method_1430: () => void };

                        // 789 obf: bootstrap._gtn
                        method_436: () => unknown[];
                    }
                );
            }
        }
    };
    const var167: unknown[] = [];
    method_7808 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.method_426(arg1 / 2, arg2, arg3, MapConstants.field_113 * 0.5, var100);
        var102.method_1512(var91, var100);
        var102.method_650(var105[0]);
        var102.method_648(var105[1]);
        var102.method_652(var105[2]);
        var102.method_654(var105[3]);
        var102.method_651(var105[4]);
        var102.method_649(var105[5]);
        var102.method_653(var105[6]);
        var102.method_655(var105[7]);
        (vec3.method_369 as ((arg0: typeof var107) => number[]) & typeof vec3.method_369)(var107);
        for (let var1 = 0; var1 < var105.length; var1++) {
            (vec3.add as ((arg0: typeof var107, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(var107, var105[var1]);
        }
        (vec3.scale as ((arg0: typeof var107, arg1: number) => number[]) & typeof vec3.scale)(var107, 1 / 8);
        const var2 = var42.method_704();
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof var108) => number[]) & typeof vec3.scale)(
            var2 as number[],
            MapConstants.field_113,
            var108
        );
        (vec3.add as ((arg0: typeof var107, arg1: typeof var108, arg2: typeof var21) => unknown[]) & typeof vec3.add)(
            var107,
            var108,
            var21
        );
        mat4.method_428(var21, var107, var103, var99);
        mat4.inverse(var99);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var105.length; var9++) {
            const var10 = var105[var9];
            mat4.method_414(var99, var10, var109);
            var3 = var109[0] < var3 ? var109[0] : var3;
            var6 = var109[0] > var6 ? var109[0] : var6;
            var4 = var109[1] < var4 ? var109[1] : var4;
            var7 = var109[1] > var7 ? var109[1] : var7;
            var5 = var109[2] < var5 ? var109[2] : var5;
            var8 = var109[2] > var8 ? var109[2] : var8;
        }
        const var11 = var42.method_643(EffectId.field_542);
        var34[0] = Math.abs(var6 - var3) / (var11 as { method_593: () => number }).method_593();
        var34[1] = Math.abs(var7 - var4) / (var11 as { method_593: () => number }).method_593();
        var3 = Math.floor(var3 / var34[0]) * var34[0];
        var4 = Math.floor(var4 / var34[1]) * var34[1];
        var6 = Math.floor(var6 / var34[0]) * var34[0];
        var7 = Math.floor(var7 / var34[1]) * var34[1];
        if (var23.method_592()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.field_113 * 2, var97);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_114 * 2, var8 + MapConstants.field_113 * 2, var97);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_114 * 2, var8, var98);
        mat4.inverse(var99);
        mat4.scale(var99, var104);
        mat4.inverse(var99);
        var101.method_1512(var99, var98);
        (var11 as { method_596: (arg0: number) => void }).method_596(MapConstants.field_113 * 0.4);
        (var11 as { method_598: (arg0: number) => void }).method_598(
            MapConstants.field_113 * 0.5 - (var11 as { method_597: () => number }).method_597()
        );
    };

    method_7809 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.method_1945 as ((arg0_2: typeof arg0, arg1: typeof var101, arg2: number) => void) & typeof var1.method_1945)(
            arg0,
            var101,
            var141
        );
        var42.method_455(EffectId.field_542, {
            field_743: var99,
            field_744: var97
        });
        const var1_2 = new ViewTransforms(var97, var99, var87, var86);
        if (var134) {
            var137.method_3121(RenderPassType.field_1042);
            method_5009(var137, arg0, arg1.field_117, var1_2, var91, var88, var141, arg2, MapConstants.field_98);
            method_5008(var136[RenderPassType.field_1042]);
            method_5006(var136[RenderPassType.field_1042], true, true, true);
            var136[RenderPassType.field_1042].method_3695();
        } else {
            method_7819(arg0, arg1.field_117, var1_2, var91, var88, var141, arg2, MapConstants.field_98, true, true, true);
        }
        var42.method_457(EffectId.field_542);
    };

    method_7810 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_643(EffectId.field_541) as { method_659: () => unknown }).method_659();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1317: (arg0: unknown) => void }).method_1317(arg3);
        }
        var42.method_455(EffectId.field_541);
        if (var134) {
            method_5008(var136[RenderPassType.field_541]);
            method_5006(var136[RenderPassType.field_541], true, false, true);
            var136[RenderPassType.field_541].method_3695();
        } else {
            method_7819(arg0, arg1.field_117, arg4, var91, var88, var141, arg2, MapConstants.field_98, true, false, true);
        }
        var42.method_457(EffectId.field_541, { projectionMatrix: var88 });
    };

    method_7811 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var121 = mat4.inverse(arg4.projectionMatrix, var121) as Float32Array<ArrayBuffer>;
        var42.method_455(EffectId.field_551, { field_758: var121 });
        if (var134) {
            method_5008(var136[RenderPassType.field_551]);
            method_5006(var136[RenderPassType.field_551], true, true, true);
            var136[RenderPassType.field_551].method_3695();
        } else {
            method_7819(arg0, arg1.field_117, arg4, var91, var88, var141, arg2, MapConstants.field_98, true, false, true);
        }
        var42.method_457(EffectId.field_551, { projectionMatrix: var88 });
    };

    method_7812 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_643(EffectId.field_552) as { method_668: () => unknown }).method_668();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1317: (arg0: unknown) => void }).method_1317(arg3);
        }
        var42.method_455(EffectId.field_552);
        if (var134) {
            method_5008(var136[RenderPassType.field_552]);
            method_5006(var136[RenderPassType.field_552], true, true, true);
            var136[RenderPassType.field_552].method_3695();
        } else {
            method_7819(arg0, arg1.field_117, arg4, var91, var88, var141, arg2, MapConstants.field_98, true, false, true);
        }
        var42.method_457(EffectId.field_552, { projectionMatrix: var88 });
    };

    method_7813 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_798(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.field_113) - var45;
        const var2 = Math.floor(arg2[2] / MapConstants.field_113) - var46;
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
                const var14 = var13.method_2049();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_3274()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_3278();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_3275(var90, var91, arg2);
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
        var118 = mat4.method_430(var117, -var110);
        mat4.method_419(var118, var87, var115);
        mat4.method_414(var118, var86, var119);
        mat4.method_371(var91, var118, var114);
        var116.method_1512(var114, var88);
        return true;
    };

    method_7814 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_790(var110 - var111);
        ReflectionManager.method_792(var113);
        (var1.method_1945 as ((arg0_2: typeof arg0, arg1: typeof var116, arg2: number) => void) & typeof var1.method_1945)(
            arg0,
            var116,
            var141
        );
        ReflectionManager.method_799();
        let var1_2:
            | {
                  // 789 obf: bootstrap._tjd
                  method_646: (arg0: number | undefined) => void;

                  // 789 obf: bootstrap._ir
                  method_647: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 789 obf: bootstrap._wel
                          method_711: (arg0: number) => unknown;

                          // 789 obf: bootstrap._rm
                          method_142: () => void;

                          // 789 obf: bootstrap._kiz
                          method_643: (arg0: number) => unknown;

                          // 789 obf: bootstrap._weo
                          method_713: () => unknown[];

                          // 789 obf: bootstrap._wec
                          method_704: () => unknown;

                          // 789 obf: bootstrap._mha
                          method_455: (
                              arg0: number,
                              arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                          ) => void;

                          // 789 obf: bootstrap._mhb
                          method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 789 obf: bootstrap._wds
                          method_699: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wdv
                          method_700: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wdw
                          method_701: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wdy
                          method_702: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wea
                          method_703: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: Frustum,
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 789 obf: bootstrap._dpj
                  method_516: (
                      arg0: {
                          // 789 obf: bootstrap._wel
                          method_711: (arg0: number) => unknown;

                          // 789 obf: bootstrap._rm
                          method_142: () => void;

                          // 789 obf: bootstrap._kiz
                          method_643: (arg0: number) => unknown;

                          // 789 obf: bootstrap._weo
                          method_713: () => unknown[];

                          // 789 obf: bootstrap._wec
                          method_704: () => unknown;

                          // 789 obf: bootstrap._mha
                          method_455: (
                              arg0: number,
                              arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                          ) => void;

                          // 789 obf: bootstrap._mhb
                          method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 789 obf: bootstrap._wds
                          method_699: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wdv
                          method_700: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wdw
                          method_701: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wdy
                          method_702: (arg0: Float32Array, arg1: number) => void;

                          // 789 obf: bootstrap._wea
                          method_703: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: Frustum,
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var42.method_711(EffectId.field_546)) {
            var1_2 = var42.method_643(EffectId.field_546) as
                | {
                      // 789 obf: bootstrap._tjd
                      method_646: (arg0: number | undefined) => void;

                      // 789 obf: bootstrap._ir
                      method_647: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 789 obf: bootstrap._wel
                              method_711: (arg0: number) => unknown;

                              // 789 obf: bootstrap._rm
                              method_142: () => void;

                              // 789 obf: bootstrap._kiz
                              method_643: (arg0: number) => unknown;

                              // 789 obf: bootstrap._weo
                              method_713: () => unknown[];

                              // 789 obf: bootstrap._wec
                              method_704: () => unknown;

                              // 789 obf: bootstrap._mha
                              method_455: (
                                  arg0: number,
                                  arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                              ) => void;

                              // 789 obf: bootstrap._mhb
                              method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 789 obf: bootstrap._wds
                              method_699: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdv
                              method_700: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdw
                              method_701: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdy
                              method_702: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wea
                              method_703: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1512: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 789 obf: bootstrap._dpj
                      method_516: (
                          arg0: {
                              // 789 obf: bootstrap._wel
                              method_711: (arg0: number) => unknown;

                              // 789 obf: bootstrap._rm
                              method_142: () => void;

                              // 789 obf: bootstrap._kiz
                              method_643: (arg0: number) => unknown;

                              // 789 obf: bootstrap._weo
                              method_713: () => unknown[];

                              // 789 obf: bootstrap._wec
                              method_704: () => unknown;

                              // 789 obf: bootstrap._mha
                              method_455: (
                                  arg0: number,
                                  arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                              ) => void;

                              // 789 obf: bootstrap._mhb
                              method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 789 obf: bootstrap._wds
                              method_699: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdv
                              method_700: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdw
                              method_701: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdy
                              method_702: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wea
                              method_703: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1512: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var73 !== undefined && var73.method_3243() && var78 !== null && var79 !== null) {
                var2 = true;
                (var1_2!.method_646 as (arg0: typeof var78) => void)(var78);
            }
        }
        const var3 = new ViewTransforms(var88, var114, var115, var86);
        if (var134) {
            var137.method_3121(RenderPassType.field_613);
            if (var1_2 !== undefined) {
                var137.field_3389 = DrawableQueue.field_3954.field_194;
                var1_2.method_647(var137, var42, var116, var119, true);
            }
            method_5009(var137, arg0, arg1.field_117, var3, var91, var88, var141, arg2, MapConstants.field_98);
            method_5008(var136[RenderPassType.field_613]);
            method_5006(var136[RenderPassType.field_613], true, true, true);
            var136[RenderPassType.field_613].method_3695();
        } else {
            if (var1_2 !== undefined) {
                var1_2.method_516(var42, var116, var119, true);
            }
            method_7819(arg0, arg1.field_117, var3, var91, var88, var141, arg2, MapConstants.field_98, true, true, true);
        }
        if (var2) {
            var1_2 = var42.method_643(EffectId.field_546) as
                | {
                      // 789 obf: bootstrap._tjd
                      method_646: (arg0: number | undefined) => void;

                      // 789 obf: bootstrap._ir
                      method_647: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 789 obf: bootstrap._wel
                              method_711: (arg0: number) => unknown;

                              // 789 obf: bootstrap._rm
                              method_142: () => void;

                              // 789 obf: bootstrap._kiz
                              method_643: (arg0: number) => unknown;

                              // 789 obf: bootstrap._weo
                              method_713: () => unknown[];

                              // 789 obf: bootstrap._wec
                              method_704: () => unknown;

                              // 789 obf: bootstrap._mha
                              method_455: (
                                  arg0: number,
                                  arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                              ) => void;

                              // 789 obf: bootstrap._mhb
                              method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 789 obf: bootstrap._wds
                              method_699: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdv
                              method_700: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdw
                              method_701: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdy
                              method_702: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wea
                              method_703: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1512: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 789 obf: bootstrap._dpj
                      method_516: (
                          arg0: {
                              // 789 obf: bootstrap._wel
                              method_711: (arg0: number) => unknown;

                              // 789 obf: bootstrap._rm
                              method_142: () => void;

                              // 789 obf: bootstrap._kiz
                              method_643: (arg0: number) => unknown;

                              // 789 obf: bootstrap._weo
                              method_713: () => unknown[];

                              // 789 obf: bootstrap._wec
                              method_704: () => unknown;

                              // 789 obf: bootstrap._mha
                              method_455: (
                                  arg0: number,
                                  arg1?: { field_743: Float32Array; field_744: Float32Array } | { field_758: Float32Array }
                              ) => void;

                              // 789 obf: bootstrap._mhb
                              method_457: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 789 obf: bootstrap._wds
                              method_699: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdv
                              method_700: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdw
                              method_701: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wdy
                              method_702: (arg0: Float32Array, arg1: number) => void;

                              // 789 obf: bootstrap._wea
                              method_703: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1512: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_646(undefined);
        }
        ReflectionManager.method_806(arg3, arg4);
    };

    var77.method_1827 = function method_5001(arg0): boolean {
        const var1 = arg0.method_1266().method_1795();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.field_113);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.field_113);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.field_113);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.field_113);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1421(var7);
        _ufp: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.method_1899(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.method_2049();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.method_3128();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as (| { method_166: () => void; method_3168: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_167: () => void; method_647: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_870: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { method_3264: () => unknown }).method_3264()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as (| { method_166: () => void; method_3168: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_167: () => void; method_647: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_870: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.method_1266().method_1795();
                    const var16 = (
                        method_7815 as ((
                            arg0: {
                                // 789 obf: bootstrap._bzp
                                maxPoint: number[];
                                // 789 obf: bootstrap._bzn
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_7815
                    )(
                        var1 as {
                            // 789 obf: bootstrap._bzp
                            maxPoint: number[];
                            // 789 obf: bootstrap._bzn
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.field_101 * 20 * MapConstants.field_101 * 20);
                    if (var7) {
                        break _ufp;
                    }
                }
            }
        }
        if (!var7 && var6) {
            return false;
        }
        (arg0.method_1421 as ((arg0: typeof var7) => void) & typeof arg0.method_1421)(var7);
        return true;
    };

    method_7815 = (arg0, arg1): number => {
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

    var77.method_3713 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var42.method_643(EffectId.field_542);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_616: () => unknown }).method_616();
            if (var6 !== null) {
                var23.field_928.method_1198(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var42.method_643(EffectId.field_541);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_658: () => unknown }).method_658();
            if (var8 !== null) {
                var23.field_928.method_812(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var42.method_643(EffectId.field_551);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_674: () => unknown }).method_674();
            if (var10 !== null) {
                var23.field_928.method_1198(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var42.method_643(EffectId.field_552);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_667: () => unknown }).method_667();
            if (var12 !== null) {
                var23.field_928.method_812(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_808();
        if (var13 !== null) {
            var23.field_928.method_812(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var42.method_643(EffectId.field_544);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_692: () => unknown }).method_692();
            if (var15 !== null) {
                var23.field_928.method_812(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_693: () => unknown }).method_693();
            if (var16 !== null) {
                var23.field_928.method_812(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_694: () => unknown }).method_694();
            if (var17 !== null) {
                var23.field_928.method_812(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_695: () => unknown }).method_695();
            if (var18 !== null) {
                var23.field_928.method_812(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_5002(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5003(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5004(arg0: DrawableQueue): void {
        method_5002(arg0);
        method_5003(arg0);
    }

    function method_5005(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5006(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_5005(arg0);
        }
        if (arg2) {
            method_5002(arg0);
        }
        if (arg3) {
            method_5003(arg0);
        }
    }

    function method_5007(
        arg0: DrawableQueueManager,
        arg1: {
            // 789 obf: bootstrap._gua
            method_1934: (arg0: number) => unknown;

            // 789 obf: bootstrap._gts
            method_1952: () => {
                mainDraw: unknown;
                method_1422: () => unknown;
                method_1395: () => unknown;
                method_1414: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1416: () => unknown;
                method_1418: () => unknown;
                method_1411: () => number;
                method_647: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 789 obf: bootstrap._gus
            method_1949: () => unknown;

            // 789 obf: bootstrap._guu
            method_1958: (arg0: unknown) => void;

            // 789 obf: bootstrap._gtt
            method_1953: () => unknown;

            // 789 obf: bootstrap._gtn
            method_436: () => unknown[];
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
        if (arg1.method_1934(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.method_1952();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1678(var1.method_1422(), var1.method_1395(), arg9)) {
            const var2 = arg1.method_1949();
            arg1.method_1958(arg4.field_943);
            var1.method_1414(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1416() && var1.method_1418()) {
                const var3 = var1.method_1411();
                arg0.drawEyeDepth = arg1.method_1953() as number;
                if ((var3 & DrawableSortFlags.field_1557) !== 0) {
                    const var4 = var1.method_1411();
                    arg0.field_3389 = DrawableQueue.field_3954.field_3956;
                    var1.method_647(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_1558) === DrawableSortFlags.field_1558 ? undefined : AlphaMode.field_196
                    );
                } else if ((var3 & DrawableSortFlags.field_1556) !== 0) {
                    arg0.field_3389 = DrawableQueue.field_3954.field_3955;
                    var1.method_647(arg0, arg4, var2, arg8, AlphaMode.field_196);
                }

                if ((var3 & DrawableSortFlags.field_1555) !== 0) {
                    arg0.field_3389 = DrawableQueue.field_3954.field_194;
                    var1.method_647(arg0, arg4, var2, arg8, AlphaMode.field_194);
                }
            }
        }
        const var5 = arg1.method_436();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_5007(
                    arg0,
                    var5[var6] as {
                        // 789 obf: bootstrap._gua
                        method_1934: (arg0: number) => unknown;

                        // 789 obf: bootstrap._gts
                        method_1952: () => {
                            mainDraw: unknown;
                            method_1422: () => unknown;
                            method_1395: () => unknown;
                            method_1414: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1416: () => unknown;
                            method_1418: () => unknown;
                            method_1411: () => number;
                            method_647: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 789 obf: bootstrap._gus
                        method_1949: () => unknown;

                        // 789 obf: bootstrap._guu
                        method_1958: (arg0: unknown) => void;

                        // 789 obf: bootstrap._gtt
                        method_1953: () => unknown;

                        // 789 obf: bootstrap._gtn
                        method_436: () => unknown[];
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

    method_7816 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_703 !== arg1.field_703) {
            return arg0.field_703 - arg1.field_703;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_7817 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_738 !== arg1.field_738) {
            return arg0.field_738 - arg1.field_738;
        }
        if (arg0.field_737 !== arg1.field_737) {
            return arg0.field_737 - arg1.field_737;
        }
        if (arg0.field_739 !== arg1.field_739) {
            return arg0.field_739 - arg1.field_739;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_703 !== arg1.field_703) {
            return arg0.field_703 - arg1.field_703;
        }
        return 0;
    };

    function method_5008(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_7816) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_7816);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_7817) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_7817
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_7817) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_7817
        );
    }

    function method_5009(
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
            method_5007 as ((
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
                typeof method_5007
        )(arg0, var1.method_2841(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_7818 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.method_1953() - arg1.method_1953();
    };

    method_7819 = (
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
                method_7820 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_7820
            )(arg0, var1.method_2841(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var130.length = var131;
            (
                var130.sort as ((arg0: typeof method_7818) => {
                    method_1952: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    method_1949: () => unknown;
                }[]) &
                    typeof var130.sort
            )(method_7818);
            for (let var1_2 = 0; var1_2 < var131; var1_2++) {
                var130[var1_2].method_1952().mainDraw(arg2, var130[var1_2].method_1949(), arg6, AlphaMode.field_196);
            }
            var131 = 0;
        }
        if (arg10) {
            var132.length = var133;
            (
                var132.sort as ((arg0: typeof method_7818) => (
                    | {
                          method_1952: () =>
                              | { method_1411: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          method_1949: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var132.sort
            )(method_7818);
            for (let var2 = 0; var2 < var133; var2++) {
                const var3 = (
                    var132[var2]!.method_1952() as (
                        | { method_1411: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { method_1411: () => unknown }
                ).method_1411();
                (
                    var132[var2]!.method_1952() as (
                        | { method_1411: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var132[var2]!.method_1949(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_1558) === DrawableSortFlags.field_1558 ? undefined : AlphaMode.field_196
                );
            }
            var133 = 0;
        }
    };

    const method_7820 = (
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gua
            method_1934: (arg0: number) => unknown;

            // 789 obf: bootstrap._gts
            method_1952: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1422: () => unknown;
                method_1395: () => unknown;
                method_1414: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1416: () => unknown;
                method_1418: () => unknown;
                method_1411: () => number;
            };

            // 789 obf: bootstrap._gus
            method_1949: () => unknown;

            // 789 obf: bootstrap._guu
            method_1958: (arg0: unknown) => void;

            // 789 obf: bootstrap._gtn
            method_436: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.method_1934(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.method_1952();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1678(var1.method_1422(), var1.method_1395(), arg7)) {
            const var2 = arg1.method_1949();
            arg1.method_1958(arg2.field_943);
            var1.method_1414(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1416() && var1.method_1418()) {
                const var3 = var1.method_1411();
                if ((var3 & DrawableSortFlags.field_1557) !== 0) {
                    var132[var133++] = arg1;
                } else if ((var3 & DrawableSortFlags.field_1556) !== 0) {
                    var130[var131++] = arg1;
                }

                if ((var3 & DrawableSortFlags.field_1555) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.field_194);
                }
            }
        }
        const var4 = arg1.method_436();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_7820(
                    arg0,
                    var4[var5] as {
                        // 789 obf: bootstrap._gua
                        method_1934: (arg0: number) => unknown;

                        // 789 obf: bootstrap._gts
                        method_1952: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1422: () => unknown;
                            method_1395: () => unknown;
                            method_1414: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1416: () => unknown;
                            method_1418: () => unknown;
                            method_1411: () => number;
                        };

                        // 789 obf: bootstrap._gus
                        method_1949: () => unknown;

                        // 789 obf: bootstrap._guu
                        method_1958: (arg0: unknown) => void;

                        // 789 obf: bootstrap._gtn
                        method_436: () => unknown[];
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

    var77.method_3038 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number) => {
        var43 = arg1;
        if (var61 === undefined) {
            return;
        }
        const var1 = var61.method_3346();
        if (var1 === null) {
            return;
        }
        let var2 = (var1 as typeof var1 & { method_3338: (arg0: number, arg1: number) => unknown }).method_3338(
            Math.floor((arg0.field_117[0] / MapConstants.field_114) % MapConstants.field_99),
            Math.floor((arg0.field_117[2] / MapConstants.field_114) % MapConstants.field_99)
        );
        if (var2 === null) {
            return;
        }
        if (var43 !== undefined) {
            (var84.method_1336 as ((arg0: typeof var2) => void) & typeof var84.method_1336)(var2);
            var84.method_3253(
                var43 as {
                    method_3225: () => unknown;
                    method_86: () => number;
                    method_3226: () => number;
                    method_3227: () => number;
                    method_3228: () => number;
                    method_3229: () => unknown;
                    method_3230: () => number;
                    method_3231: () => number;
                    method_3232: () => number;
                    method_3233: () => unknown;
                    method_3234: () => unknown;
                    method_3235: () => unknown;
                    method_3236: () => number;
                    method_3237: (arg0: number) => number;
                    getColourWeighting: (arg0: number) => number;
                }
            );
            var2 = var84;
        }
        if (
            !(
                var2 as {
                    method_41: (arg0: {
                        // 789 obf: bootstrap._gab
                        method_3243: () => boolean;

                        // 789 obf: bootstrap._gar
                        method_3252: (
                            arg0: {
                                method_129: (arg0: unknown) => boolean;
                                method_131: (arg0: unknown) => {
                                    method_1165: (arg0: unknown) => unknown;
                                    method_1155: (arg0: unknown) => unknown;
                                };
                                method_130: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number
                                ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                            },
                            arg1: undefined
                        ) => unknown;

                        // 789 obf: bootstrap._fzz
                        method_3246: (
                            arg0: unknown,
                            arg1: {
                                method_129: (arg0: unknown) => boolean;
                                method_131: (arg0: unknown) => {
                                    method_1165: (arg0: unknown) => unknown;
                                    method_1155: (arg0: unknown) => unknown;
                                };
                                method_130: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number
                                ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                            }
                        ) => unknown;

                        // 789 obf: bootstrap._fzq
                        method_3231: () => number;

                        // 789 obf: bootstrap._fzx
                        method_3081: (arg0: unknown) => void;
                    }) => unknown;
                }
            ).method_41(var73)
        ) {
            (method_7822 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) & typeof method_7822)(
                var2,
                var73 === undefined,
                arg2,
                arg3,
                arg4
            );
            var73 = var2 as {
                // 789 obf: bootstrap._gab
                method_3243: () => boolean;

                // 789 obf: bootstrap._gar
                method_3252: (
                    arg0: {
                        method_129: (arg0: unknown) => boolean;
                        method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => unknown; method_1155: (arg0: unknown) => unknown };
                        method_130: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number
                        ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                    },
                    arg1: undefined
                ) => unknown;

                // 789 obf: bootstrap._fzz
                method_3246: (
                    arg0: unknown,
                    arg1: {
                        method_129: (arg0: unknown) => boolean;
                        method_131: (arg0: unknown) => { method_1165: (arg0: unknown) => unknown; method_1155: (arg0: unknown) => unknown };
                        method_130: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number
                        ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                    }
                ) => unknown;

                // 789 obf: bootstrap._fzq
                method_3231: () => number;

                // 789 obf: bootstrap._fzx
                method_3081: (arg0: unknown) => void;
            };
        }
    };

    method_7821 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var61!.method_3346();
        if (var1 !== null) {
            let var2 = (var1 as typeof var1 & { method_3338: (arg0: number, arg1: number) => unknown }).method_3338(
                Math.floor((arg0.field_117[0] / MapConstants.field_114) % MapConstants.field_99),
                Math.floor((arg0.field_117[2] / MapConstants.field_114) % MapConstants.field_99)
            );
            if (var2 !== null) {
                if (var43 !== undefined) {
                    (var84.method_1336 as ((arg0: typeof var2) => void) & typeof var84.method_1336)(var2);
                    var84.method_3253(
                        var43 as {
                            method_3225: () => unknown;
                            method_86: () => number;
                            method_3226: () => number;
                            method_3227: () => number;
                            method_3228: () => number;
                            method_3229: () => unknown;
                            method_3230: () => number;
                            method_3231: () => number;
                            method_3232: () => number;
                            method_3233: () => unknown;
                            method_3234: () => unknown;
                            method_3235: () => unknown;
                            method_3236: () => number;
                            method_3237: (arg0: number) => number;
                            getColourWeighting: (arg0: number) => number;
                        }
                    );
                    var2 = var84;
                }
            }
            if (
                var2 !== null &&
                (!(
                    var2 as typeof var2 & {
                        method_41: (arg0: {
                            // 789 obf: bootstrap._gab
                            method_3243: () => boolean;

                            // 789 obf: bootstrap._gar
                            method_3252: (
                                arg0: {
                                    method_129: (arg0: unknown) => boolean;
                                    method_131: (arg0: unknown) => {
                                        method_1165: (arg0: unknown) => unknown;
                                        method_1155: (arg0: unknown) => unknown;
                                    };
                                    method_130: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: number
                                    ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                                },
                                arg1: undefined
                            ) => unknown;

                            // 789 obf: bootstrap._fzz
                            method_3246: (
                                arg0: unknown,
                                arg1: {
                                    method_129: (arg0: unknown) => boolean;
                                    method_131: (arg0: unknown) => {
                                        method_1165: (arg0: unknown) => unknown;
                                        method_1155: (arg0: unknown) => unknown;
                                    };
                                    method_130: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: number
                                    ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                                }
                            ) => unknown;

                            // 789 obf: bootstrap._fzq
                            method_3231: () => number;

                            // 789 obf: bootstrap._fzx
                            method_3081: (arg0: unknown) => void;
                        }) => unknown;
                    }
                ).method_41(var73) ||
                    var74)
            ) {
                (
                    method_7822 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) &
                        typeof method_7822
                )(var2, var73 === undefined, var28, arg1, arg2);
                var73 = var2 as {
                    // 789 obf: bootstrap._gab
                    method_3243: () => boolean;

                    // 789 obf: bootstrap._gar
                    method_3252: (
                        arg0: {
                            method_129: (arg0: unknown) => boolean;
                            method_131: (arg0: unknown) => {
                                method_1165: (arg0: unknown) => unknown;
                                method_1155: (arg0: unknown) => unknown;
                            };
                            method_130: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number
                            ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 789 obf: bootstrap._fzz
                    method_3246: (
                        arg0: unknown,
                        arg1: {
                            method_129: (arg0: unknown) => boolean;
                            method_131: (arg0: unknown) => {
                                method_1165: (arg0: unknown) => unknown;
                                method_1155: (arg0: unknown) => unknown;
                            };
                            method_130: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number
                            ) => { g4: () => unknown; method_46: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 789 obf: bootstrap._fzq
                    method_3231: () => number;

                    // 789 obf: bootstrap._fzx
                    method_3081: (arg0: unknown) => void;
                };
                var74 = false;
            }
        }
        if (var78 === null) {
            let var3: unknown = undefined;
            if (var44 !== undefined) {
                var3 = var44.method_2746();
            }
            var78 = (
                var73.method_3252 as ((arg0: typeof var24, arg1: typeof var3) => ReturnType<typeof var73.method_3252>) &
                    typeof var73.method_3252
            )(var24, var3);
            if (var78 !== null) {
                const var4 = var42.method_643(EffectId.field_250);
                (var4 as { method_670: (arg0: {} | undefined) => void }).method_670(var78);
            }
        }
        if (var79 === null) {
            var79 = (
                var73.method_3246 as ((arg0: typeof var25, arg1: typeof var24) => ReturnType<typeof var73.method_3246>) &
                    typeof var73.method_3246
            )(var25, var24) as null | undefined;
            if (var79 !== null) {
                const var5 = var42.method_643(EffectId.field_546);
                (var5 as { method_645: (arg0: unknown, arg1: number) => void }).method_645(var79, var28);
            }
        }
        var16(arg1, arg2);
    };

    method_7822 = (arg0, arg1: boolean, arg2: number, arg3: number, arg4: number): void => {
        if (arg1) {
            arg2 = 0;
        }
        const var1 = arg0.method_3239();
        var42.method_699(
            new Float32Array([((var1 >> 24) & 255) / 255, ((var1 >> 16) & 255) / 255, ((var1 >> 8) & 255) / 255, (var1 & 255) / 255]),
            arg2
        );
        const var2 = arg0.method_122();
        let var3 = arg0.method_3238();
        var3 = (0.7 + 0.3) * var3;
        var42.method_700(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var3,
                (((var2 >> 16) & 255) / 255) * var3,
                (((var2 >> 8) & 255) / 255) * var3
            ]),
            arg2
        );
        const var4 = arg0.method_3227();
        var42.method_701(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var4,
                (((var2 >> 16) & 255) / 255) * var4,
                (((var2 >> 8) & 255) / 255) * var4
            ]),
            arg2
        );
        const var5 = arg0.method_3228();
        var42.method_702(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var5,
                (((var2 >> 16) & 255) / 255) * var5,
                (((var2 >> 8) & 255) / 255) * var5
            ]),
            arg2
        );
        const var6 = arg0.method_3229();
        var42.method_703(var6, arg2);
        const var7 = var42.method_643(EffectId.field_543);
        (var7 as { method_624: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_624(new Float32Array([0, 0, 0, 0]), arg2);
        (var7 as { method_623: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_623(
            LODConstants.method_1982(arg0.method_3231(), arg3, arg4),
            arg2
        );
        let var8: unknown = undefined;
        if (var44 !== undefined) {
            var8 = var44.method_2746();
        }
        var78 = (
            arg0.method_3252 as ((arg0_2: typeof var24, arg1: typeof var8) => ReturnType<typeof arg0.method_3252>) & typeof arg0.method_3252
        )(var24, var8);
        if (var78 !== null && var78 !== undefined) {
            const var9 = var42.method_643(EffectId.field_250);
            (var9 as { method_670: (arg0: {}) => void }).method_670(var78);
        }
        const var10 = var42.method_643(EffectId.field_544);
        (var10 as { method_696: (arg0: unknown[], arg1: number) => void }).method_696(
            [arg0.method_3234(), arg0.method_3233(), arg0.method_3240()],
            arg2
        );
        const var11 = var42.method_643(EffectId.field_98);
        (var11 as { method_584: (arg0: unknown[], arg1: number) => void }).method_584(
            [arg0.method_3247(), arg0.method_3248(), arg0.method_3249(), arg0.method_3250(), arg0.method_3251()],
            arg2
        );
        const var12 = var42.method_643(EffectId.field_545);
        (var12 as { method_671: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_671(
            arg0.method_3244(),
            arg0.method_3245(),
            arg2
        );
        var79 = (
            arg0.method_3246 as ((arg0_2: typeof var25, arg1: typeof var24) => ReturnType<typeof arg0.method_3246>) &
                typeof arg0.method_3246
        )(var25, var24) as null | undefined;
        if (var79 !== null) {
            const var13 = var42.method_643(EffectId.field_546);
            (var13 as { method_645: (arg0: unknown, arg1: number) => void }).method_645(var79, arg2);
        }
    };

    var77.method_2818 = (arg0: number, arg1: number): void => {
        const var1 = var42.method_643(EffectId.field_543);
        if (var73 !== undefined) {
            (var1 as { method_623: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_623(
                LODConstants.method_1982(var73.method_3231(), arg0, arg1),
                var28
            );
        } else {
            (var1 as { method_623: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_623(
                LODConstants.method_1982(0, arg0, arg1),
                var28
            );
        }
    };
    var16 = var77.method_2818;

    // 789 obf: bootstrap.bmp._ufx
    var77.method_3714 = (arg0: unknown): void => {
        if (var73 !== undefined) {
            var73.method_3081(arg0);
            var79 = null;
        }
    };

    // 789 obf: bootstrap.bmp._ijg
    var77.method_1944 = (arg0: unknown, arg1: number, arg2: number[]): number => {
        return method_7823(arg0, arg2, arg1);
    };
    method_7823 = (arg0: unknown, arg1: number[], arg2: number) => {
        var49 = -1;
        var50 = -1;
        var51 = -1;
        var52 = -1;
        if (var41 === null && var24.method_129(Js5Archive.field_290)) {
            const var1 = var24.method_131(Js5Archive.field_290);
            const var2 = var1.method_1165(var40.method_1852() + '_staticelements');
            if (var2 !== undefined) {
                const var3 = var24.method_130(Js5Archive.field_290, var2);
                if (var3) {
                    const var4 = var1.method_1155(var2);
                    var41 = new Array<{ field_121: CoordGrid; field_1980: unknown; members: boolean }>(var4.length);
                    for (let var5 = 0; var5 < var4.length; var5++) {
                        const var6 = var24.getFile(Js5Archive.field_290, var2, var4[var5], Js5FetchPriority.field_210);
                        var41[var5] = {
                            field_121: new CoordGrid(var6.g4()),
                            field_1980: var6.method_46(),
                            members: var6.g1() === 1
                        };
                    }
                }
            } else {
                var41 = new Array<{ field_121: CoordGrid; field_1980: unknown; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.field_114);
        const var8 = Math.floor(arg1[2] / MapConstants.field_114);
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
        const var13 = Math.floor(arg1[0] / MapConstants.field_113) - var45;
        const var14 = Math.floor(arg1[2] / MapConstants.field_113) - var46;
        const var15 = LODConstants.method_1977();
        let var16 = 0;
        if (var15 === LODLevel.field_741) {
            var16 = Math.floor(LODConstants.method_1984() / MapConstants.field_113);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.method_1985() / MapConstants.field_113);
        } else if (var15 === LODLevel.field_213) {
            var16 = Math.floor(LODConstants.method_1986() / MapConstants.field_113);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.method_1987() / MapConstants.field_113);
        } else if (var15 === LODLevel.field_1100) {
            var16 = Math.floor(
                (LODConstants.method_1968 as ((arg0: number) => number) & typeof LODConstants.method_1968)(arg1[1]) / MapConstants.field_113
            );
        }

        if (method_7803()) {
            var16 = Math.max(var57, var58);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58;
        if (var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58) {
            if (!method_7824(var13, var14, arg0, var23, var24, var25, var26, arg1, 0, var16, var45 + var13, var46 + var14, var9, arg2)) {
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
                    // 789 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 789 obf: bootstrap.textContent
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
        _ugc: for (let var19 = 1; var19 <= var16; var19++) {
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
                    if (!method_7824(var24_2, var14 + var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _ugc;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var58) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_7824(var25_2, var14 - var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _ugc;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var57) {
                for (let var26_2 = var22; var26_2 <= var23_2; var26_2++) {
                    if (!method_7824(var13 + var19, var26_2, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _ugc;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var57) {
                for (let var27 = var22; var27 <= var23_2; var27++) {
                    if (!method_7824(var13 - var19, var27, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _ugc;
                        }
                    }
                }
            }
        }
        for (let var28 = var52 + 1; var28 <= var56; var28++) {
            for (let var29 = var53; var29 <= var54; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var57 && var28 <= var58) {
                    method_7825(var60![var29][var28]);
                    var60![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var51 - 1; var30 >= var55; var30--) {
            for (let var31 = var53; var31 <= var54; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var57 && var30 <= var58) {
                    method_7825(var60![var31][var30]);
                    var60![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var50 + 1; var32 <= var54; var32++) {
            for (let var33 = var55; var33 <= var56; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var57 && var33 <= var58) {
                    method_7825(var60![var32][var33]);
                    var60![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var49 - 1; var34 >= var53; var34--) {
            for (let var35 = var55; var35 <= var56; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var57 && var35 <= var58) {
                    method_7825(var60![var34][var35]);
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
                        if (var41_2.method_1403()) {
                            var37++;
                        } else if (var41_2.method_1399() <= LODLevel.field_213) {
                            var38++;
                        }
                    }
                }
            }
        }
        var83 = false;
        if (method_7803()) {
            var80!.field_868 = false;
        }
        if (var11 === var10 && var69 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var69) + 'ms';
                const var43: {
                    // 789 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 789 obf: bootstrap.textContent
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

    const method_7824 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._lvf
            method_1036: () => unknown;

            // 789 obf: bootstrap._lyp
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 789 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 789 obf: bootstrap._lxd
            getCanvasWidth: () => number;

            // 789 obf: bootstrap._lxf
            getCanvasHeight: () => number;

            // 789 obf: bootstrap._lyt
            bindOnscreenFramebuffer: (arg0: { method_1317: (arg0: null) => void } | null) => void;

            // 789 obf: bootstrap._lxm
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap._lxg
            method_927: () => void;

            // 789 obf: bootstrap._lxt
            method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 789 obf: bootstrap._lxi
            method_928: () => void;

            // 789 obf: bootstrap._gau
            method_1336: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 789 obf: bootstrap._lvh
            method_592: () => unknown;
            // 789 obf: bootstrap._lxa
            field_928: {
                method_1198: (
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
                method_812: (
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
            // 789 obf: bootstrap._tci
            method_129: (arg0: unknown) => boolean;

            // 789 obf: bootstrap._prr
            method_131: (arg0: unknown) => { method_1165: (arg0: string) => unknown; method_1155: (arg0: unknown) => unknown[] };

            // 789 obf: bootstrap._tcn
            method_130: (arg0: unknown, arg1: unknown) => unknown;

            // 789 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: number
            ) => { g4: () => number; method_46: () => unknown; g1: () => number };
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
                var3 = method_7806(var67, var45 + arg0, var46 + arg1);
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
            )(var1_2, var1.method_2841(), var77, var45 + arg0, var46 + arg1, var3);
            var1_2.method_1951(var2);
            var34[0] = (var45 + arg0) * MapConstants.field_113;
            var34[1] = 0;
            var34[2] = (var46 + arg1) * MapConstants.field_113;
            var1_2.method_1797(var34);
            (var1.method_2841()!.method_437 as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.method_437)(var1_2);
            if (method_7803()) {
                var2.method_3365(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.method_1266() as GraphNode;
        const var4 = var1_2.method_1795();
        let var5: number;
        if (method_7803()) {
            (var38 as { method_524: (arg0: unknown) => void }).method_524(var4);
            var38.scale(2);
            const var6 = var86[1] * var86[1];
            const var7 = !var90.method_531(var38 as { method_521: () => Float32Array; method_522: () => Float32Array });
            var5 = LODConstants.method_1988(var6, var7);
        } else {
            var5 = LODConstants.method_1983((var4 as { method_537: (arg0: number[]) => number }).method_537(arg7));
        }
        var2.method_1402(var5);
        if (!var2.method_1403() || arg12 || var83 || (method_7803() && var80!.field_868 === true)) {
            const var8 = var2.method_1537(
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
                var70!.field_2690,
                var80
            );
            if (var8 && method_7803()) {
                var1_2.method_422(var34);
                var82.push({
                    field_1981: var2,
                    field_1982: var34[0],
                    field_1983: var34[2]
                });
                var2.method_3366();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_7825 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.method_135();
            const var1_2 = arg0.method_1266();
            (var1.method_2841()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 789 obf: bootstrap.bmp._ugk
    var77.method_3715 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1407: () => { method_1683: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var139; var1++) {
            const var2 = var138[var1]!.method_1407();
            if (var2.method_1683(arg0, arg1)) {
                arg2.push(var138[var1]);
            }
        }
    };

    // 789 obf: bootstrap.bmp._ugm
    var77.method_1802 = (
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: Float32Array;
            // 789 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3343: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_117;
        if (arg2) {
            var1 = var86;
        }
        const var2 = Math.floor(var1[0] / MapConstants.field_113) - var45;
        const var3 = Math.floor(var1[2] / MapConstants.field_113) - var46;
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
        if (var1[0] % MapConstants.field_113 > MapConstants.field_113 - MapConstants.field_101 * 8) {
            var6++;
        } else if (var1[0] % MapConstants.field_113 < MapConstants.field_101 * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.field_113 > MapConstants.field_113 - MapConstants.field_101 * 8) {
            var8++;
        } else if (var1[2] % MapConstants.field_113 < MapConstants.field_101 * 8) {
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
                if (var11 === undefined || var11.method_1401() > LODLevel.LOW || var11.method_1401() > LODConstants.method_1977()) {
                    continue;
                }
                const var12 = var11.method_3345();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if ((method_7826 as ((arg0: typeof arg1, arg1_2: number, arg2_2: unknown, arg3: unknown, arg4: typeof var1, arg5: typeof arg2) => boolean) & typeof method_7826)(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_7826 = (
        arg0: { method_3343: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_3292(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_3343(var86);
            if (var1 >= (MapConstants.field_113 / 2) * (MapConstants.field_113 / 2)) {
                return false;
            }
            if (!var90.method_531(arg2.method_1005() as { method_521: () => Float32Array; method_522: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_3342(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_3343(arg4);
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

    var77.method_3309 = (arg0?: number[]) => {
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

    method_7827 = (arg0) => {
        const var1 = arg0.method_1952();
        if (var1 !== undefined && var1.method_165() === EntityType.field_1671) {
            arg0.method_422(var34);
            (
                var82.push as ((arg0: { field_1981: { method_165: () => number }; field_1982: number; field_1983: number }) => number) &
                    typeof var82.push
            )({
                field_1981: var1,
                field_1982: var34[0],
                field_1983: var34[2]
            });
            return;
        }
        const var2 = arg0.method_436();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_7827(
                    var2[var3] as {
                        // 789 obf: bootstrap._gts
                        method_1952: () => { method_165: () => number };

                        // 789 obf: bootstrap._guh
                        method_422: (arg0: Float32Array) => void;

                        // 789 obf: bootstrap._gtn
                        method_436: () => unknown[];
                    }
                );
            }
        }
    };
    return var77;
};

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

// 783 obf: bootstrap.bwt
export interface World {
    // 783 obf: bootstrap.bwt._trz
    method_2242: () => { method_2116: () => unknown };

    // 783 obf: bootstrap.bwt._tsb
    method_3140: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        method_3252: () => string | null;
    };

    // 783 obf: bootstrap.bwt._tsc
    method_3382: () => { field_2292: CoordGrid; field_3654: unknown; members: boolean }[] | null;

    // 783 obf: bootstrap.bwt._tse
    method_2437: () => unknown;

    // 783 obf: bootstrap.bwt._ldh
    method_2665: () => EffectState;

    // 783 obf: bootstrap.bwt._tsg
    method_3642: () => number;

    // 783 obf: bootstrap.bwt._tsh
    method_3643: () => number;

    // 783 obf: bootstrap.bwt._tsj
    method_3312: (arg0: number, arg1: number) => MapSquare | undefined;

    // 783 obf: bootstrap.bwt._tsk
    method_3116: () => number[];

    // 783 obf: bootstrap.bwt._gym
    method_1671: () => unknown;

    // 783 obf: bootstrap.bwt._tsm
    method_1669: () => unknown;

    // 783 obf: bootstrap.bwt._lea
    method_2241: () => { field_2652: unknown } | undefined;

    // 783 obf: bootstrap.bwt._tso
    method_3644: () => boolean;

    // 783 obf: bootstrap.bwt._tsq
    method_3645: (arg0: boolean) => void;

    // 783 obf: bootstrap.bwt._tsr
    method_3646: () => boolean;

    // 783 obf: bootstrap.bwt._tss
    method_3647: () => void;

    // 783 obf: bootstrap.bwt._tst
    method_3087: () => number;

    // 783 obf: bootstrap.bwt._tsv
    method_3200: (arg0: number, arg1: unknown) => void;

    // 783 obf: bootstrap.bwt._tsx
    method_3201: (arg0: number) => void;

    // 783 obf: bootstrap.bwt._tsy
    method_3648: (arg0: number) => unknown;

    // 783 obf: bootstrap.bwt._tta
    method_2441: () => boolean;

    // 783 obf: bootstrap.bwt._ttc
    method_2635: (arg0: boolean) => void;

    // 783 obf: bootstrap.bwt._tth
    method_3649: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 783 obf: bootstrap.bwt._ttj
    method_3650: () => { field_3761: MapSquare | undefined; field_3762: number; field_3763: number }[];

    // 783 obf: bootstrap.bwt._ttk
    method_2671: () => void;

    // 783 obf: bootstrap.bwt._kga
    getNear: () => number;

    // 783 obf: bootstrap.bwt._ttl
    method_3651: () => Float32Array;

    // 783 obf: bootstrap.bwt._ttn
    method_3652: () => Float32Array;

    // 783 obf: bootstrap.bwt._tto
    method_2273: () => Float32Array;

    // 783 obf: bootstrap.bwt._ttp
    method_2274: () => Float32Array;

    // 783 obf: bootstrap.bwt._ttr
    method_2240: () => unknown;

    // 783 obf: bootstrap.bwt._ttt
    method_2012: () => number;

    // 783 obf: bootstrap.bwt._ttv
    method_2013: () => number;

    // 783 obf: bootstrap.bwt._ttw
    method_1969: () => { width: number; height: number };

    // 783 obf: bootstrap.bwt._tty
    method_3653: (arg0: number) => void;

    // 783 obf: bootstrap.bwt._ttz
    method_3654: () => number;

    // 783 obf: bootstrap.bwt._tub
    method_3655: () => void;

    // 783 obf: bootstrap.bwt._tuc
    method_3656: () => boolean;

    // 783 obf: bootstrap.bwt._tud
    method_1970: (arg0: {
        // 783 obf: bootstrap._frh
        method_1641: () => { method_1952: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 783 obf: bootstrap.bwt._cjm
    method_2116: () => unknown;

    // 783 obf: bootstrap.bwt._tuf
    method_3657: (arg0?: unknown) => void;

    // 783 obf: bootstrap.bwt._tuh
    method_3658: () => boolean;

    // 783 obf: bootstrap.bwt._tui
    method_3659: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 783 obf: bootstrap.bwt._tuk
    method_3660: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 783 obf: bootstrap.bwt._tum
    method_3661: (
        arg0: number[][][],
        arg1: {
            // 783 obf: bootstrap._vpb
            field_2652: unknown;
        }
    ) => void;

    // 783 obf: bootstrap.bwt._it
    method_68: () => void;

    // 783 obf: bootstrap.bwt._bki
    method_388: () => void;

    // 783 obf: bootstrap.bwt._tur
    method_3662: () => unknown;

    // 783 obf: bootstrap.bwt._rq
    method_698: () => void;

    // 783 obf: bootstrap.bwt._tut
    method_3663: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: bootstrap.bwt._io
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 783 obf: bootstrap._khd
            getViewMatrix: (arg0: Float32Array) => void;

            // 783 obf: bootstrap._kgt
            method_742: (arg0: Float32Array) => void;

            // 783 obf: bootstrap._kgs
            method_741: (arg0: Float32Array) => void;

            // 783 obf: bootstrap._kga
            getNear: () => number;

            // 783 obf: bootstrap._kgd
            getDistanceForLOD: () => number;

            // 783 obf: bootstrap._kfx
            method_743: () => number;

            // 783 obf: bootstrap._kfy
            method_744: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 783 obf: bootstrap.level
            level: number;
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg4: number,
        arg5: {
            // 783 obf: bootstrap.w
            w: number;
            // 783 obf: bootstrap._bwh
            field_428: number;
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 783 obf: bootstrap.left
            left: number;
            // 783 obf: bootstrap._bsb
            field_56: number;
            // 783 obf: bootstrap.top
            top: number;
            // 783 obf: bootstrap._bsd
            field_57: number;
        }
    ) => number;

    // 783 obf: bootstrap.bwt._tuw
    method_2010: (arg0: {
        method_1337: () => { method_1438: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1655: (arg0: boolean) => void;
    }) => boolean;

    // 783 obf: bootstrap.bwt._tuz
    method_3664: () => void;

    // 783 obf: bootstrap.bwt._tvb
    method_3549: (
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number
    ) => undefined;

    // 783 obf: bootstrap.bwt._tve
    method_2672: (arg0: number, arg1: number) => void;

    // 783 obf: bootstrap.bwt._tvg
    method_3665: (arg0: unknown) => void;

    // 783 obf: bootstrap.bwt._ihe
    method_644: (arg0: unknown, arg1: number, arg2: number[]) => number;

    // 783 obf: bootstrap.bwt._tvr
    method_3666: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1641: () => { method_1952: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 783 obf: bootstrap.bwt._tvs
    method_2117: (
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: Float32Array;
            // 783 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3085: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 783 obf: bootstrap.bwt._tvu
    method_2168: (arg0?: number[]) => unknown[] | undefined;
}

// 783 obf: bootstrap.bwt
export const World = (arg0: {
    // 783 obf: bootstrap._cjz
    sceneManager: typeof SceneManager;
    // 783 obf: bootstrap._bh
    field_159: {
        method_1318: () => unknown;
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { method_1485: (arg0: null) => void } | null) => void;
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1147: () => void;
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1148: () => void;
        method_1560: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        method_956: () => unknown;
        field_215: {
            method_1468: (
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
            method_771: (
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
    // 783 obf: bootstrap._bi
    js5ResourceProvider: {
        method_307: (arg0: unknown) => boolean;
        method_309: (arg0: unknown) => { method_572: (arg0: string) => unknown; method_564: (arg0: unknown) => unknown[] };
        method_308: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: number
        ) => { g4: () => number; method_171: () => unknown; g1: () => number };
    };
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._cju
    field_2517: typeof AssetBuilder;
    // 783 obf: bootstrap._igi
    field_3758: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        method_3252: () => unknown;
    };
    // 783 obf: bootstrap._ecp
    field_1184: {
        method_1051: (arg0: number) => unknown;
        method_698: () => void;
        method_642: (arg0: number) => unknown;
        method_1053: () => unknown[];
        method_1047: () => unknown;
        method_703: (arg0: number, arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }) => void;
        method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_1042: (arg0: Float32Array, arg1: number) => void;
        method_1043: (arg0: Float32Array, arg1: number) => void;
        method_1044: (arg0: Float32Array, arg1: number) => void;
        method_1045: (arg0: Float32Array, arg1: number) => void;
        method_1046: (arg0: unknown, arg1: number) => void;
    };
    // 783 obf: bootstrap._igl
    field_3759: unknown;
    // 783 obf: bootstrap._cjv
    field_3663: unknown;
    // 783 obf: bootstrap._igk
    field_3518: unknown;
    // 783 obf: bootstrap._igm
    field_3760: unknown;
}) => {
    let var1: SceneGraph;
    let method_7688: (arg0: {
        // 783 obf: bootstrap._gra
        method_1438: () => { method_1251: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 783 obf: bootstrap._gre
        method_1441: () => { method_1664: () => void };

        // 783 obf: bootstrap._gqx
        method_1435: () => unknown[];
    }) => void;
    let method_7689: (
        arg0: {
            // 783 obf: bootstrap._lqf
            method_1318: () => unknown;

            // 783 obf: bootstrap._ltw
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 783 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 783 obf: bootstrap._lsd
            getCanvasWidth: () => number;

            // 783 obf: bootstrap._lse
            getCanvasHeight: () => number;

            // 783 obf: bootstrap._lty
            bindOnscreenFramebuffer: (arg0: { method_1485: (arg0: null) => void } | null) => void;

            // 783 obf: bootstrap._lsm
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap._lsg
            method_1147: () => void;

            // 783 obf: bootstrap._lsu
            method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: bootstrap._lsi
            method_1148: () => void;

            // 783 obf: bootstrap._fxp
            method_1560: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 783 obf: bootstrap._lqh
            method_956: () => unknown;
            // 783 obf: bootstrap._lry
            field_215: {
                method_1468: (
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
                method_771: (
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
    let method_7690: (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg2: number
    ) => void;
    let method_7691: (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7692: (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7693: (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7694: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_7695: (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_7696: (
        arg0: {
            // 783 obf: bootstrap._bzb
            maxPoint: number[];
            // 783 obf: bootstrap._byz
            minPoint: number[];
        },
        arg1: {
            // 783 obf: bootstrap._bzb
            maxPoint: number[];
            // 783 obf: bootstrap._byz
            minPoint: number[];
        }
    ) => number;
    let method_7697: (
        arg0: {
            // 783 obf: bootstrap.priority
            priority: number;
            // 783 obf: bootstrap._bpz
            shaderTypeID: number;
            // 783 obf: bootstrap._duc
            field_912: number;
            // 783 obf: bootstrap._brb
            drawEyeDepth: number;
        },
        arg1: {
            // 783 obf: bootstrap.priority
            priority: number;
            // 783 obf: bootstrap._bpz
            shaderTypeID: number;
            // 783 obf: bootstrap._duc
            field_912: number;
            // 783 obf: bootstrap._brb
            drawEyeDepth: number;
        }
    ) => number;
    let method_7698: (
        arg0: {
            // 783 obf: bootstrap._brb
            drawEyeDepth: number;
            // 783 obf: bootstrap._oex
            field_1198: number;
            // 783 obf: bootstrap._fwb
            field_1197: number;
            // 783 obf: bootstrap._fwc
            field_1199: number;
            // 783 obf: bootstrap._bpz
            shaderTypeID: number;
            // 783 obf: bootstrap._duc
            field_912: number;
        },
        arg1: {
            // 783 obf: bootstrap._brb
            drawEyeDepth: number;
            // 783 obf: bootstrap._oex
            field_1198: number;
            // 783 obf: bootstrap._fwb
            field_1197: number;
            // 783 obf: bootstrap._fwc
            field_1199: number;
            // 783 obf: bootstrap._bpz
            shaderTypeID: number;
            // 783 obf: bootstrap._duc
            field_912: number;
        }
    ) => number;
    let method_7700: (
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
    let method_7702: (
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7703: (
        arg0: {
            method_3048: () => number;
            method_881: () => number;
            method_3047: () => number;
            method_3036: () => number;
            method_3037: () => number;
            method_3038: () => unknown;
            method_3040: () => number;
            method_3061: (
                arg0: {
                    method_307: (arg0: unknown) => boolean;
                    method_309: (arg0: unknown) => { method_572: (arg0: unknown) => unknown; method_564: (arg0: unknown) => unknown };
                    method_308: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: number
                    ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                },
                arg1: undefined
            ) => unknown;
            method_3043: () => unknown;
            method_3042: () => unknown;
            method_3049: () => unknown;
            method_3056: () => unknown;
            method_3057: () => unknown;
            method_3058: () => unknown;
            method_3059: () => unknown;
            method_3060: () => unknown;
            method_3053: () => unknown;
            method_3054: () => unknown;
            method_3055: (
                arg0: unknown,
                arg1: {
                    method_307: (arg0: unknown) => boolean;
                    method_309: (arg0: unknown) => { method_572: (arg0: unknown) => unknown; method_564: (arg0: unknown) => unknown };
                    method_308: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: number
                    ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                }
            ) => unknown;
        },
        arg1: boolean,
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let var16: (arg0: number, arg1: number) => void;
    let method_7704: (arg0: unknown, arg1: number[], arg2: number) => number;
    let method_7706: (arg0?: MapSquare) => void;
    let method_7707: (
        arg0: { method_3085: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_3086: (arg0: unknown) => unknown;
            method_3085: (arg0: Float32Array) => number;
            method_1287: () => unknown;
            method_3084: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_7708: (arg0: {
        // 783 obf: bootstrap._gre
        method_1441: () => { method_53: () => number };

        // 783 obf: bootstrap._grw
        method_615: (arg0: Float32Array) => void;

        // 783 obf: bootstrap._gqx
        method_1435: () => unknown[];
    }) => void;

    let var21: Float32Array;

    let var22: {
        // 783 obf: bootstrap._cjm
        method_2116: () => unknown;
    };

    let var23: {
        // 783 obf: bootstrap._lqf
        method_1318: () => unknown;

        // 783 obf: bootstrap._ltw
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 783 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 783 obf: bootstrap._lsd
        getCanvasWidth: () => number;

        // 783 obf: bootstrap._lse
        getCanvasHeight: () => number;

        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: { method_1485: (arg0: null) => void } | null) => void;

        // 783 obf: bootstrap._lsm
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 783 obf: bootstrap._lsg
        method_1147: () => void;

        // 783 obf: bootstrap._lsu
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 783 obf: bootstrap._lsi
        method_1148: () => void;

        // 783 obf: bootstrap._fxp
        method_1560: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 783 obf: bootstrap._lqh
        method_956: () => unknown;
        // 783 obf: bootstrap._lry
        field_215: {
            method_1468: (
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
            method_771: (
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
        // 783 obf: bootstrap._srz
        method_307: (arg0: unknown) => boolean;

        // 783 obf: bootstrap._ssb
        method_309: (arg0: unknown) => { method_572: (arg0: string) => unknown; method_564: (arg0: unknown) => unknown[] };

        // 783 obf: bootstrap._ssh
        method_308: (arg0: unknown, arg1: unknown) => unknown;

        // 783 obf: bootstrap.getFile
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: number
        ) => { g4: () => number; method_171: () => unknown; g1: () => number };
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
        // 783 obf: bootstrap._nfg
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 783 obf: bootstrap._urn
        method_3252: () => unknown;
    };

    let var41: { field_2292: CoordGrid; field_3654: unknown; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var42: {
        // 783 obf: bootstrap._vqv
        method_1051: (arg0: number) => unknown;

        // 783 obf: bootstrap._rq
        method_698: () => void;

        // 783 obf: bootstrap._kez
        method_642: (arg0: number) => unknown;

        // 783 obf: bootstrap._vqx
        method_1053: () => unknown[];

        // 783 obf: bootstrap._vqm
        method_1047: () => unknown;

        // 783 obf: bootstrap._mbl
        method_703: (arg0: number, arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }) => void;

        // 783 obf: bootstrap._mbm
        method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 783 obf: bootstrap._vqc
        method_1042: (arg0: Float32Array, arg1: number) => void;

        // 783 obf: bootstrap._vqf
        method_1043: (arg0: Float32Array, arg1: number) => void;

        // 783 obf: bootstrap._vqg
        method_1044: (arg0: Float32Array, arg1: number) => void;

        // 783 obf: bootstrap._vqi
        method_1045: (arg0: Float32Array, arg1: number) => void;

        // 783 obf: bootstrap._vqk
        method_1046: (arg0: unknown, arg1: number) => void;
    };

    let var43: unknown;
    let var44:
        | {
              // 783 obf: bootstrap._dxf
              method_2581: () => unknown;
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
              // 783 obf: bootstrap._vpb
              field_2652: unknown;
          }
        | undefined = undefined;

    let var71 = false;

    let var72 = false;

    let var73: {
        // 783 obf: bootstrap._fwx
        method_3052: () => boolean;

        // 783 obf: bootstrap._fxm
        method_3061: (
            arg0: {
                method_307: (arg0: unknown) => boolean;
                method_309: (arg0: unknown) => { method_572: (arg0: unknown) => unknown; method_564: (arg0: unknown) => unknown };
                method_308: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number
                ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 783 obf: bootstrap._fww
        method_3055: (
            arg0: unknown,
            arg1: {
                method_307: (arg0: unknown) => boolean;
                method_309: (arg0: unknown) => { method_572: (arg0: unknown) => unknown; method_564: (arg0: unknown) => unknown };
                method_308: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number
                ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 783 obf: bootstrap._fwm
        method_3040: () => number;

        // 783 obf: bootstrap._fwu
        method_2997: (arg0: unknown) => void;
    };
    let var74 = false;
    let var75 = 0;

    const var76: Record<number, unknown> = {};

    const var77 = {
        // 783 obf: bootstrap.bwt._trz
        method_2242() {
            return var22;
        },

        // 783 obf: bootstrap.bwt._tsb
        method_3140() {
            return var40;
        },

        // 783 obf: bootstrap.bwt._tsc
        method_3382() {
            return var41;
        },

        // 783 obf: bootstrap.bwt._tse
        method_2437() {
            return var1.method_3630();
        },

        // 783 obf: bootstrap.bwt._ldh
        method_2665() {
            return var42;
        },

        // 783 obf: bootstrap.bwt._tsg
        method_3642(): number {
            return var47;
        },

        // 783 obf: bootstrap.bwt._tsh
        method_3643(): number {
            return var48;
        },

        // 783 obf: bootstrap.bwt._tsj
        method_3312(arg0: number, arg1: number) {
            if (var60 === undefined || var60[arg0 - var45] === undefined) {
                return undefined;
            }
            return var60[arg0 - var45][arg1 - var46];
        },

        // 783 obf: bootstrap.bwt._tsk
        method_3116() {
            return var62;
        },

        // 783 obf: bootstrap.bwt._gym
        method_1671() {
            return var65;
        },

        // 783 obf: bootstrap.bwt._tsm
        method_1669() {
            return var66;
        },

        // 783 obf: bootstrap.bwt._lea
        method_2241() {
            return var70;
        },

        // 783 obf: bootstrap.bwt._tso
        method_3644(): boolean {
            return var61 !== undefined && var61.method_1634() <= LODLevel.field_960;
        },

        // 783 obf: bootstrap.bwt._tsq
        method_3645(arg0: boolean): void {
            var71 = arg0;
        },

        // 783 obf: bootstrap.bwt._tsr
        method_3646(): boolean {
            return var71;
        },

        // 783 obf: bootstrap.bwt._tss
        method_3647(): void {
            var72 = !var72;
        },

        // 783 obf: bootstrap.bwt._tst
        method_3087(): number {
            return var75++;
        },

        // 783 obf: bootstrap.bwt._tsv
        method_3200(arg0: number, arg1: unknown): void {
            var76[arg0] = arg1;
        },

        // 783 obf: bootstrap.bwt._tsx
        method_3201(arg0: number): void {
            var76[arg0] = undefined;
        },

        // 783 obf: bootstrap.bwt._tsy
        method_3648(arg0: number) {
            return var76[arg0];
        }
    } as World;
    let var78: unknown = undefined;
    let var79: null | undefined = undefined;
    let var80:
        | {
              // 783 obf: bootstrap._tte
              terrainLightingA: number;
              // 783 obf: bootstrap._ttf
              terrainLightingB: number;
              // 783 obf: bootstrap._boj
              worldMap3DViewLightingX: number;
              // 783 obf: bootstrap._bol
              worldMap3DViewLightingY: number;
              // 783 obf: bootstrap._bon
              worldMap3DViewLightingZ: number;
              // 783 obf: bootstrap._sjq
              field_1177: boolean;
          }
        | undefined = undefined;
    const method_7684 = (): boolean => {
        return var80 !== undefined;
    };

    const var82 = new Array<{ field_3761: MapSquare | undefined; field_3762: number; field_3763: number }>(0);

    let var83 = false;

    const var84 = MapEnvironmentSettings({ field_3316: true });
    const var85 = MapConstants.field_1586 / 2;

    const var86 = vec3.create();
    const var87 = vec3.create();
    const var88 = mat4.create();
    let var89 = var88;
    const var90 = new Frustum();

    const var91 = mat4.create();

    const var92 = mat4.create();

    let var93 = MapConstants.field_373;

    let var94 = 0;

    const var95 = {
        width: -1,
        height: -1
    };
    const method_7685 = (arg0: number, arg1: number): void => {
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
        method_1441: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        method_1433: () => unknown;
    }>(50);
    let var131 = 0;
    const var132 = new Array<
        | {
              method_1441: () =>
                  | { method_1645: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              method_1433: () => unknown;
          }
        | undefined
    >(1e3);
    let var133 = 0;
    let var134 = true;
    let var135 = true;

    const var136 = Array<DrawableQueue>(RenderPassType.field_1369);
    var136[RenderPassType.field_1367] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_416] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_1368] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_369] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_380] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_381] = new DrawableQueue(1e3, 50, 1e3);
    const var137 = new (
        DrawableQueueManager as (new (arg0: typeof var136, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var136, RenderPassType.field_1368, DrawableQueue.field_3751.field_935);
    const var138 = new Array<{ method_1641: () => { method_1952: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var139 = 0;
    const var140 = 0;
    const var141 = 1;
    const var142 = 2;
    const var143 = new Array<unknown>(4);
    let var144 = 0;

    const var145 = MapConstants.field_1586 * 16;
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

    const method_7686 = (): void => {
        const var1_2 = var1.method_3630();
        const var2 = var40.getBounds(var67 !== undefined);
        var45 = Math.floor(var2.displayMinX / MapConstants.field_1597);
        var47 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.field_1597);
        var57 = var47 - var45;
        var46 = Math.floor(var2.displayMinZ / MapConstants.field_1597);
        var48 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.field_1597);
        var58 = var48 - var46;
        if (var57 > var58) {
            var59 = var57;
        } else {
            var59 = var58;
        }
        var60 = new Array<(MapSquare | undefined)[]>(var57 + 1);
        var65 = new HeightMap({
            field_3746: var60,
            field_3747: var45,
            field_3748: var47,
            field_3749: var46,
            field_3750: var48
        });
        var66 = new LinkMap({
            field_3746: var60,
            field_3747: var45,
            field_3748: var47,
            field_3749: var46,
            field_3750: var48
        });
        for (let var3 = var45; var3 <= var47; var3++) {
            var60[var3 - var45] = new Array<MapSquare | undefined>(var58 + 1);
        }
    };

    const method_7687 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var40.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.field_373);
        for (let var3 = 0; var3 < MapConstants.field_373; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.field_1584);
            for (let var4 = 0; var4 < MapConstants.field_1584; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(MapConstants.field_1584);
                for (let var5 = 0; var5 < MapConstants.field_1584; var5++) {
                    const var6 = arg1 * MapConstants.field_1584 + var4 - Math.floor(var1.displayMinX / MapConstants.field_1585);
                    const var7 = arg2 * MapConstants.field_1584 + var5 - Math.floor(var1.displayMinZ / MapConstants.field_1585);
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
    if (arg0.sceneManager !== undefined && arg0.field_159 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_2052 !== undefined && arg0.field_2517 !== undefined && arg0.field_3758 !== undefined && arg0.field_1184 !== undefined && arg0.field_3759 !== undefined) {
        var22 = arg0.sceneManager;
        var23 = arg0.field_159;
        var24 = arg0.js5ResourceProvider;
        var25 = arg0.field_2052;
        var26 = arg0.field_2517;
        var27 = arg0.field_3663;
        var40 = arg0.field_3758;
        var42 = arg0.field_1184;
        var70 = arg0.field_3759 as
            | {
                  // 783 obf: bootstrap._vpb
                  field_2652: unknown;
              }
            | undefined;
        if (arg0.field_3518 !== undefined) {
            var67 = arg0.field_3518 as number[][][];
        }
        if (arg0.field_3760 !== undefined) {
            var44 = arg0.field_3760 as
                | {
                      // 783 obf: bootstrap._dxf
                      method_2581: () => unknown;
                  }
                | undefined;
        }
        method_7686();
    } else {
        throw new Error('1709 ');
    }

    var77.method_2441 = method_7684;

    // 783 obf: bootstrap.bwt._ttc
    var77.method_2635 = (arg0: boolean): void => {
        var82.length = 0;
        if (arg0 === true) {
            (var80 as
                | {
                      // 783 obf: bootstrap._tte
                      terrainLightingA: number;
                      // 783 obf: bootstrap._ttf
                      terrainLightingB: number;
                      // 783 obf: bootstrap._boj
                      worldMap3DViewLightingX: number;
                      // 783 obf: bootstrap._bol
                      worldMap3DViewLightingY: number;
                      // 783 obf: bootstrap._bon
                      worldMap3DViewLightingZ: number;
                      // 783 obf: bootstrap._sjq
                      field_1177: boolean;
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
            (method_7708 as ((arg0: GraphNode | undefined) => void) & typeof method_7708)(var1.method_3630());
        } else {
            var80 = undefined;
        }
        LODConstants.method_2635(arg0);
        var74 = true;
        var83 = true;
    };

    // 783 obf: bootstrap.bwt._tth
    var77.method_3649 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var80!.terrainLightingA = arg0;
        var80!.terrainLightingB = arg1;
        var80!.worldMap3DViewLightingX = arg2;
        var80!.worldMap3DViewLightingY = arg3;
        var80!.worldMap3DViewLightingZ = arg4;
        var80!.field_1177 = true;
    };

    // 783 obf: bootstrap.bwt._ttj
    var77.method_3650 = () => {
        return var82;
    };

    // 783 obf: bootstrap.bwt._ttk
    var77.method_2671 = (): void => {
        var83 = true;
    };

    // 783 obf: bootstrap.bwt._kga
    var77.getNear = (): number => {
        return var85;
    };

    // 783 obf: bootstrap.bwt._ttl
    var77.method_3651 = () => {
        return var88;
    };

    // 783 obf: bootstrap.bwt._ttn
    var77.method_3652 = () => {
        return var89;
    };

    // 783 obf: bootstrap.bwt._tto
    var77.method_2273 = () => {
        return var91;
    };

    // 783 obf: bootstrap.bwt._ttp
    var77.method_2274 = () => {
        return var92;
    };

    // 783 obf: bootstrap.bwt._ttr
    var77.method_2240 = () => {
        return var90;
    };

    // 783 obf: bootstrap.bwt._ttt
    var77.method_2012 = (): number => {
        return var93;
    };

    // 783 obf: bootstrap.bwt._ttv
    var77.method_2013 = (): number => {
        return var94;
    };

    // 783 obf: bootstrap.bwt._ttw
    var77.method_1969 = () => {
        return var95;
    };

    // 783 obf: bootstrap.bwt._tty
    var77.method_3653 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var122 = arg0;
    };

    // 783 obf: bootstrap.bwt._ttz
    var77.method_3654 = (): number => {
        return var123;
    };

    // 783 obf: bootstrap.bwt._tub
    var77.method_3655 = (): void => {
        var135 = !var135;
    };

    // 783 obf: bootstrap.bwt._tuc
    var77.method_3656 = (): boolean => {
        return var135;
    };

    // 783 obf: bootstrap.bwt._tud
    var77.method_1970 = (arg0: {
        // 783 obf: bootstrap._frh
        method_1641: () => { method_1952: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var138[var139++] = arg0;
    };

    // 783 obf: bootstrap.bwt._cjm
    var77.method_2116 = () => {
        return var22.method_2116();
    };

    // 783 obf: bootstrap.bwt._tuf
    var77.method_3657 = (arg0?: unknown): void => {};

    // 783 obf: bootstrap.bwt._tuh
    var77.method_3658 = (): boolean => {
        return var147;
    };

    // 783 obf: bootstrap.bwt._tui
    var77.method_3659 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var153 = arg0;
    };

    // 783 obf: bootstrap.bwt._tuk
    var77.method_3660 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var160 = arg0;
        var162 = arg3;
        var163 = arg4;
    };

    // 783 obf: bootstrap.bwt._tum
    var77.method_3661 = (
        arg0: number[][][],
        arg1: {
            // 783 obf: bootstrap._vpb
            field_2652: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('1707 ');
        }
        if (var67 === undefined) {
            throw new Error('1708 ');
        }
        var67 = arg0;
        var70 = arg1;
        for (let var1 = var45; var1 <= var47; var1++) {
            for (let var2 = var46; var2 <= var48; var2++) {
                const var3 = var60![var1 - var45][var2 - var46];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_7687(var67, var1, var2);
                if (!var3.method_3193(var4)) {
                    (var3.method_3195 as ((arg0: typeof var4) => void) & typeof var3.method_3195)(var4);
                }
            }
        }
    };

    // 783 obf: bootstrap.bwt._it
    var77.method_68 = (): void => {
        var129?.method_66();
        var128?.method_66();
        var126?.method_66();
        var127?.method_66();
        var129 = var128 = var126 = var127 = null;
        for (let var1_2 = 0; var1_2 < var60!.length; var1_2++) {
            for (let var2 = 0; var2 < var60![var1_2].length; var2++) {
                if (var60![var1_2][var2] !== undefined) {
                    method_7706(var60![var1_2][var2]);
                }
            }
        }
        var60 = undefined;
        var1.method_388();
        for (let var3 = 0; var3 < var138.length; var3++) {
            var138[var3] = undefined;
        }
        var139 = 0;
        for (let var4 = 0; var4 < var132.length; var4++) {
            var132[var4] = undefined;
        }
        var131 = var133 = 0;
    };
    const var166 = var77.method_68;

    // 783 obf: bootstrap.bwt._bki
    var77.method_388 = (): void => {
        var166();
        method_7686();
    };

    // 783 obf: bootstrap.bwt._tur
    var77.method_3662 = () => {
        const var1 = var42.method_1051(EffectId.field_372);
        return var23.method_1318() && var1;
    };

    // 783 obf: bootstrap.bwt._rq
    var77.method_698 = (): void => {
        var42.method_698();
        if (!var77.method_3644()) {
            GameShell.method_375(false);
        }
    };

    // 783 obf: bootstrap.bwt._tut
    var77.method_3663 = (
        {
            method_3663(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_3662();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var129 === null || var129.getWidth() !== arg2 || var129.getHeight() !== arg3 || var129.method_1480() !== var1) {
                        if (var129 !== null) {
                            var129.method_66();
                        }
                        var129 = var23.method_709(arg2, arg3, true, false, var1);
                        var129.method_65();
                    }
                } else if (var129 !== null) {
                    var129.method_66();
                    var129 = null;
                }

                if (var128 === null || (arg0 && (var126 === null || var127 === null)) || var128.getWidth() !== arg2 || var128.getHeight() !== arg3 || var128.method_1480() !== var1) {
                    if (var128 !== null) {
                        var128.method_66();
                    }
                    if (var126 !== null) {
                        var126.method_66();
                    }
                    if (var127 !== null) {
                        var127.method_66();
                    }
                    var128 = var23.method_709(arg2, arg3, true, false, var1);
                    var128.method_65();
                    if (arg0) {
                        let var2 = arg2 * var124;
                        let var3 = arg3 * var124;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var126 = var23.method_709(var2, var3, true, false, var1);
                        var126.method_65();
                        var127 = var23.method_709(var2, var3, true, false, var1);
                        var127.method_65();
                    } else {
                        var126 = null;
                        var127 = null;
                    }
                }
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).method_3663;

    // 783 obf: bootstrap.bwt._io
    var77.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 783 obf: bootstrap._khd
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._kgt
                    method_742: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._kgs
                    method_741: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._kga
                    getNear: () => number;

                    // 783 obf: bootstrap._kgd
                    getDistanceForLOD: () => number;

                    // 783 obf: bootstrap._kfx
                    method_743: () => number;

                    // 783 obf: bootstrap._kfy
                    method_744: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 783 obf: bootstrap.level
                    level: number;
                    // 783 obf: bootstrap._gqk
                    field_1452: number[];
                },
                arg4: number,
                arg5: {
                    // 783 obf: bootstrap.w
                    w: number;
                    // 783 obf: bootstrap._bwh
                    field_428: number;
                    // 783 obf: bootstrap.x
                    x: number;
                    // 783 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 783 obf: bootstrap.left
                    left: number;
                    // 783 obf: bootstrap._bsb
                    field_56: number;
                    // 783 obf: bootstrap.top
                    top: number;
                    // 783 obf: bootstrap._bsd
                    field_57: number;
                }
            ): number {
                let var1_2: unknown;

                var134 = var135;
                const var2_2 = arg1 - var120;
                var120 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.field_428;
                const var5_2 = var3_2 / var4_2;
                method_7685(var3_2, var4_2);
                var93 = arg4;
                var94 = arg3.level;
                var139 = 0;
                var131 = var133 = 0;
                (EffectManager.method_1056 as ((arg0: typeof var42) => void) & typeof EffectManager.method_1056)(var42);
                const var6_2 = var42.method_642(EffectId.field_379);
                (var6_2 as { method_923: (arg0: boolean) => void }).method_923(var125);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = var42.method_1053();
                const sceneScale = method_7684() || var7_2 ? 1 : var23.getSceneScale(var3_2, var4_2, var42.method_1051(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_3663 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_3663)(
                    var7_2,
                    var8_2.length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var91);
                arg2.method_742(var86);
                arg2.method_741(var87);
                const var9_2 = method_7684() ? var86[1] - 50 : arg2.getNear();
                const var10 = method_7684() ? var86[1] + 50 : arg2.getDistanceForLOD();
                if (var7_2) {
                    var123 = var124;
                    const var11 = var125 ? -0.5 : 0.5;
                    mat4.method_620(
                        var11,
                        var11,
                        var3_2 * var124,
                        var4_2 * var124,
                        arg2.method_743() / 2,
                        arg2.method_744(var3_2, var4_2),
                        var9_2,
                        var10,
                        var88
                    );
                    mat4.method_619(arg2.method_743() / 2, arg2.method_744(var3_2, var4_2), var9_2, var10, var89);
                } else {
                    var123 = 1;
                    mat4.method_619(arg2.method_743() / 2, arg2.method_744(var3_2, var4_2), var9_2, var10, var88);
                    var89 = var88;
                }
                var90.method_1497(var91, var88);
                mat4.method_598(var89, var91, var92);
                let var12 = arg1;
                if (SceneTimeOverride.method_3639() !== -1) {
                    var12 = SceneTimeOverride.method_3639();
                }
                const var13_2 = method_7704(arg0, arg3.field_1452, arg1);
                var144 = 0;
                var143[var144] = var90;
                var144++;
                let var14_2 = false;
                if (var61 !== undefined) {
                    if (var42.method_1051(EffectId.field_370)) {
                        method_7689(var23, arg2.method_743(), arg2.method_744(var3_2, var4_2), arg2.getNear());
                        var143[var144] = var101;
                        var144++;
                    }
                    if (ReflectionManager.method_939()) {
                        var14_2 = method_7694(renderWidth, renderHeight, var86, var2_2);
                        if (var14_2) {
                            var143[var144] = var116;
                            var144++;
                        }
                    }
                }
                var1.method_3631(arg0, var143 as { method_1287: (arg0: unknown) => void }[], undefined, var144, var140);
                (var146 as { minPoint: Float32Array }).minPoint[0] = arg3.field_1452[0] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[1] = arg3.field_1452[1] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[2] = arg3.field_1452[2] - var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_1452[0] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_1452[1] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_1452[2] + var145;
                (method_7688 as ((arg0: GraphNode | undefined) => void) & typeof method_7688)(var1.method_3630());
                const var15 = var42.method_642(EffectId.field_378);
                let var16 = false;
                if (var61 !== undefined) {
                    if (var42.method_1051(EffectId.field_378) && (var1.method_1253 as ((arg0_2: typeof var86, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.method_1253>) & typeof var1.method_1253)(var86, arg3.field_1452, arg0, 0)) {
                        vec3.set(arg3.field_1452, var35);
                        (
                            ScreenSpace.method_2271 as ((
                                arg0: typeof var35,
                                arg1: typeof var77,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_2271>) &
                                typeof ScreenSpace.method_2271
                        )(var35, var77, true);
                        var35[0] = ((var35[0] + 1) * var23.getCanvasWidth() * sceneScale) / 2;
                        var35[1] = ((var35[1] + 1) * var23.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_799: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_799(
                            var35[0],
                            var35[1],
                            100 * sceneScale,
                            var35[2]
                        );
                        var16 = true;
                    } else {
                        (var15 as { method_799: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_799(0, 0, 0, 0);
                    }
                    if (var42.method_1051(EffectId.field_370)) {
                        method_7690(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_939()) {
                        method_7695(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_7684()) {
                        method_7702(arg3, arg2.getNear(), arg2.getDistanceForLOD());
                    }
                }
                (var1.method_1428 as ((arg0_2: typeof arg0, arg1: typeof var90, arg2: number) => void) & typeof var1.method_1428)(
                    arg0,
                    var90,
                    var141
                );
                let var17_2:
                    | {
                          // 783 obf: bootstrap._il
                          method_1009: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 783 obf: bootstrap._vqv
                                  method_1051: (arg0: number) => unknown;

                                  // 783 obf: bootstrap._rq
                                  method_698: () => void;

                                  // 783 obf: bootstrap._kez
                                  method_642: (arg0: number) => unknown;

                                  // 783 obf: bootstrap._vqx
                                  method_1053: () => unknown[];

                                  // 783 obf: bootstrap._vqm
                                  method_1047: () => unknown;

                                  // 783 obf: bootstrap._mbl
                                  method_703: (
                                      arg0: number,
                                      arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                                  ) => void;

                                  // 783 obf: bootstrap._mbm
                                  method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 783 obf: bootstrap._vqc
                                  method_1042: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqf
                                  method_1043: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqg
                                  method_1044: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqi
                                  method_1045: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqk
                                  method_1046: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: {
                                  method_1497: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_1251: (arg0: unknown) => unknown;
                              },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 783 obf: bootstrap._dod
                          method_393: (
                              arg0: {
                                  // 783 obf: bootstrap._vqv
                                  method_1051: (arg0: number) => unknown;

                                  // 783 obf: bootstrap._rq
                                  method_698: () => void;

                                  // 783 obf: bootstrap._kez
                                  method_642: (arg0: number) => unknown;

                                  // 783 obf: bootstrap._vqx
                                  method_1053: () => unknown[];

                                  // 783 obf: bootstrap._vqm
                                  method_1047: () => unknown;

                                  // 783 obf: bootstrap._mbl
                                  method_703: (
                                      arg0: number,
                                      arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                                  ) => void;

                                  // 783 obf: bootstrap._mbm
                                  method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 783 obf: bootstrap._vqc
                                  method_1042: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqf
                                  method_1043: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqg
                                  method_1044: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqi
                                  method_1045: (arg0: Float32Array, arg1: number) => void;

                                  // 783 obf: bootstrap._vqk
                                  method_1046: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: {
                                  method_1497: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_1251: (arg0: unknown) => unknown;
                              },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_7684() && var42.method_1051(EffectId.field_375)) {
                    var17_2 = var42.method_642(EffectId.field_375) as
                        | {
                              // 783 obf: bootstrap._il
                              method_1009: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 783 obf: bootstrap._vqv
                                      method_1051: (arg0: number) => unknown;

                                      // 783 obf: bootstrap._rq
                                      method_698: () => void;

                                      // 783 obf: bootstrap._kez
                                      method_642: (arg0: number) => unknown;

                                      // 783 obf: bootstrap._vqx
                                      method_1053: () => unknown[];

                                      // 783 obf: bootstrap._vqm
                                      method_1047: () => unknown;

                                      // 783 obf: bootstrap._mbl
                                      method_703: (
                                          arg0: number,
                                          arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                                      ) => void;

                                      // 783 obf: bootstrap._mbm
                                      method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 783 obf: bootstrap._vqc
                                      method_1042: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqf
                                      method_1043: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqg
                                      method_1044: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqi
                                      method_1045: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqk
                                      method_1046: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      method_1497: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_1251: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 783 obf: bootstrap._dod
                              method_393: (
                                  arg0: {
                                      // 783 obf: bootstrap._vqv
                                      method_1051: (arg0: number) => unknown;

                                      // 783 obf: bootstrap._rq
                                      method_698: () => void;

                                      // 783 obf: bootstrap._kez
                                      method_642: (arg0: number) => unknown;

                                      // 783 obf: bootstrap._vqx
                                      method_1053: () => unknown[];

                                      // 783 obf: bootstrap._vqm
                                      method_1047: () => unknown;

                                      // 783 obf: bootstrap._mbl
                                      method_703: (
                                          arg0: number,
                                          arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                                      ) => void;

                                      // 783 obf: bootstrap._mbm
                                      method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 783 obf: bootstrap._vqc
                                      method_1042: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqf
                                      method_1043: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqg
                                      method_1044: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqi
                                      method_1045: (arg0: Float32Array, arg1: number) => void;

                                      // 783 obf: bootstrap._vqk
                                      method_1046: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      method_1497: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_1251: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_1056 as ((arg0: typeof var42) => void) & typeof EffectManager.method_1056)(var42);
                }
                const var18 = new ViewTransforms(var88, var91, var87, var86);
                const var19 = var42.method_1051(EffectId.field_369);
                const var20 = var42.method_1051(EffectId.field_380);
                const var21 = var42.method_1051(EffectId.field_381);
                if (var134) {
                    var137.method_3640(RenderPassType.field_1368);
                    var137.method_3633(RenderPassType.field_369, var19);
                    var137.method_3633(RenderPassType.field_380, var20);
                    var137.method_3633(RenderPassType.field_381, var21);
                    if (var17_2 !== undefined) {
                        var137.field_3757 = DrawableQueue.field_3751.field_935;
                        (
                            var17_2.method_1009 as ((
                                arg0: typeof var137,
                                arg1: typeof var42,
                                arg2: typeof var90,
                                arg3: typeof var86,
                                arg4: boolean
                            ) => void) &
                                typeof var17_2.method_1009
                        )(var137, var42, var90, var86, false);
                    }
                    method_4925(var137, arg0, arg3.field_1452, var18, var91, var88, var141, var12, arg4);
                    method_4924(var136[RenderPassType.field_1368]);
                }
                let var22;
                let var23_2:
                    | {
                          // 783 obf: bootstrap._efv
                          method_718: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 783 obf: bootstrap._efv
                          method_718: () => Texture2D | undefined;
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
                var23.method_710(0, 0, renderWidth, renderHeight);
                var23.gl.clear(var23.gl.COLOR_BUFFER_BIT | var23.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var23.method_1147();
                    var23.method_808(0, 0, renderWidth * var123, renderHeight * var123);
                }
                if (var134) {
                    method_4921(var136[RenderPassType.field_1368]);
                } else {
                    if (var17_2 !== undefined) {
                        (
                            var17_2.method_393 as ((arg0: typeof var42, arg1: typeof var90, arg2: typeof var86, arg3: boolean) => void) &
                                typeof var17_2.method_393
                        )(var42, var90, var86, false);
                    }
                    method_7700(arg0, arg3.field_1452, var18, var91, var88, var141, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_939() && var14_2) {
                    var23.method_1147();
                    ReflectionManager.method_942(var24 as { method_718: () => { method_180: () => unknown } });
                    (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                    var23.method_1148();
                }
                if (var134) {
                    method_4920(var136[RenderPassType.field_1368]);
                    var136[RenderPassType.field_1368].method_3635();
                } else {
                    method_7700(arg0, arg3.field_1452, var18, var91, var88, var141, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_7693(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var19) {
                    method_7691(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var20) {
                    method_7692(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.field_56;
                const var26 = var4_2 - arg6.top - arg6.field_57;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var23.method_1148();
                }
                if (var8_2.length === 0) {
                    (
                        var23.method_1560 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var23.method_1560
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while (var8_2.length > 0) {
                        const var29 = var8_2.shift();

                        if (var7_2) {
                            var1_2 = var23_2!.method_718();
                            var7_2 = false;
                        } else {
                            var1_2 = var8_2.length % 2 === 0 ? var128!.method_718() : var129!.method_718();
                        }
                        if (var8_2.length > 0) {
                            (var29 as { method_393: (arg0: unknown, arg1: Framebuffer | null) => void }).method_393(
                                var1_2,
                                var8_2.length % 2 === 0 ? var129 : var128
                            );
                        } else {
                            (var29 as { method_393: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).method_393(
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
    method_7688 = (arg0) => {
        const var1 = arg0.method_1438();
        if (var1 !== undefined && !var1.method_1251(var146 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.method_1441();
        if (var2_2 !== undefined && var2_2.method_1664 !== undefined) {
            var2_2.method_1664();
        }
        const var3 = arg0.method_1435();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_7688(
                    var3[var4] as {
                        // 783 obf: bootstrap._gra
                        method_1438: () => { method_1251: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 783 obf: bootstrap._gre
                        method_1441: () => { method_1664: () => void };

                        // 783 obf: bootstrap._gqx
                        method_1435: () => unknown[];
                    }
                );
            }
        }
    };
    const var167: unknown[] = [];
    method_7689 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.method_619(arg1 / 2, arg2, arg3, MapConstants.field_1598 * 0.5, var100);
        var102.method_1497(var91, var100);
        var102.method_1012(var105[0]);
        var102.method_1010(var105[1]);
        var102.method_1014(var105[2]);
        var102.method_1016(var105[3]);
        var102.method_1013(var105[4]);
        var102.method_1011(var105[5]);
        var102.method_1015(var105[6]);
        var102.method_1017(var105[7]);
        (vec3.method_590 as ((arg0: typeof var107) => number[]) & typeof vec3.method_590)(var107);
        for (let var1 = 0; var1 < var105.length; var1++) {
            (vec3.add as ((arg0: typeof var107, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(var107, var105[var1]);
        }
        (vec3.scale as ((arg0: typeof var107, arg1: number) => number[]) & typeof vec3.scale)(var107, 1 / 8);
        const var2 = var42.method_1047();
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof var108) => number[]) & typeof vec3.scale)(
            var2 as number[],
            MapConstants.field_1598,
            var108
        );
        (vec3.add as ((arg0: typeof var107, arg1: typeof var108, arg2: typeof var21) => unknown[]) & typeof vec3.add)(
            var107,
            var108,
            var21
        );
        mat4.method_621(var21, var107, var103, var99);
        mat4.inverse(var99);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var105.length; var9++) {
            const var10 = var105[var9];
            mat4.method_594(var99, var10, var109);
            var3 = var109[0] < var3 ? var109[0] : var3;
            var6 = var109[0] > var6 ? var109[0] : var6;
            var4 = var109[1] < var4 ? var109[1] : var4;
            var7 = var109[1] > var7 ? var109[1] : var7;
            var5 = var109[2] < var5 ? var109[2] : var5;
            var8 = var109[2] > var8 ? var109[2] : var8;
        }
        const var11 = var42.method_642(EffectId.field_370);
        var34[0] = Math.abs(var6 - var3) / (var11 as { method_978: () => number }).method_978();
        var34[1] = Math.abs(var7 - var4) / (var11 as { method_978: () => number }).method_978();
        var3 = Math.floor(var3 / var34[0]) * var34[0];
        var4 = Math.floor(var4 / var34[1]) * var34[1];
        var6 = Math.floor(var6 / var34[0]) * var34[0];
        var7 = Math.floor(var7 / var34[1]) * var34[1];
        if (var23.method_956()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.field_1598 * 2, var97);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_1599 * 2, var8 + MapConstants.field_1598 * 2, var97);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_1599 * 2, var8, var98);
        mat4.inverse(var99);
        mat4.scale(var99, var104);
        mat4.inverse(var99);
        var101.method_1497(var99, var98);
        (var11 as { method_981: (arg0: number) => void }).method_981(MapConstants.field_1598 * 0.4);
        (var11 as { method_983: (arg0: number) => void }).method_983(
            MapConstants.field_1598 * 0.5 - (var11 as { method_982: () => number }).method_982()
        );
    };

    method_7690 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.method_1428 as ((arg0_2: typeof arg0, arg1: typeof var101, arg2: number) => void) & typeof var1.method_1428)(
            arg0,
            var101,
            var141
        );
        var42.method_703(EffectId.field_370, {
            field_1185: var99,
            field_1186: var97
        });
        const var1_2 = new ViewTransforms(var97, var99, var87, var86);
        if (var134) {
            var137.method_3640(RenderPassType.field_1367);
            method_4925(var137, arg0, arg1.field_1452, var1_2, var91, var88, var141, arg2, MapConstants.field_373);
            method_4924(var136[RenderPassType.field_1367]);
            method_4922(var136[RenderPassType.field_1367], true, true, true);
            var136[RenderPassType.field_1367].method_3635();
        } else {
            method_7700(arg0, arg1.field_1452, var1_2, var91, var88, var141, arg2, MapConstants.field_373, true, true, true);
        }
        var42.method_705(EffectId.field_370);
    };

    method_7691 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_642(EffectId.field_369) as { method_1028: () => unknown }).method_1028();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1485: (arg0: unknown) => void }).method_1485(arg3);
        }
        var42.method_703(EffectId.field_369);
        if (var134) {
            method_4924(var136[RenderPassType.field_369]);
            method_4922(var136[RenderPassType.field_369], true, false, true);
            var136[RenderPassType.field_369].method_3635();
        } else {
            method_7700(arg0, arg1.field_1452, arg4, var91, var88, var141, arg2, MapConstants.field_373, true, false, true);
        }
        var42.method_705(EffectId.field_369, { projectionMatrix: var88 });
    };

    method_7692 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var121 = mat4.inverse(arg4.projectionMatrix, var121) as Float32Array<ArrayBuffer>;
        var42.method_703(EffectId.field_380, { field_1181: var121 });
        if (var134) {
            method_4924(var136[RenderPassType.field_380]);
            method_4922(var136[RenderPassType.field_380], true, true, true);
            var136[RenderPassType.field_380].method_3635();
        } else {
            method_7700(arg0, arg1.field_1452, arg4, var91, var88, var141, arg2, MapConstants.field_373, true, false, true);
        }
        var42.method_705(EffectId.field_380, { projectionMatrix: var88 });
    };

    method_7693 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_642(EffectId.field_381) as { method_717: () => unknown }).method_717();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1485: (arg0: unknown) => void }).method_1485(arg3);
        }
        var42.method_703(EffectId.field_381);
        if (var134) {
            method_4924(var136[RenderPassType.field_381]);
            method_4922(var136[RenderPassType.field_381], true, true, true);
            var136[RenderPassType.field_381].method_3635();
        } else {
            method_7700(arg0, arg1.field_1452, arg4, var91, var88, var141, arg2, MapConstants.field_373, true, false, true);
        }
        var42.method_705(EffectId.field_381, { projectionMatrix: var88 });
    };

    method_7694 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_936(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.field_1598) - var45;
        const var2 = Math.floor(arg2[2] / MapConstants.field_1598) - var46;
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
                const var14 = var13.method_3175();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_2728()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_2732();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_2729(var90, var91, arg2);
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
        var118 = mat4.method_623(var117, -var110);
        mat4.method_612(var118, var87, var115);
        mat4.method_594(var118, var86, var119);
        mat4.method_598(var91, var118, var114);
        var116.method_1497(var114, var88);
        return true;
    };

    method_7695 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_928(var110 - var111);
        ReflectionManager.method_930(var113);
        (var1.method_1428 as ((arg0_2: typeof arg0, arg1: typeof var116, arg2: number) => void) & typeof var1.method_1428)(
            arg0,
            var116,
            var141
        );
        ReflectionManager.method_940();
        let var1_2:
            | {
                  // 783 obf: bootstrap._syv
                  method_1008: (arg0: number | undefined) => void;

                  // 783 obf: bootstrap._il
                  method_1009: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 783 obf: bootstrap._vqv
                          method_1051: (arg0: number) => unknown;

                          // 783 obf: bootstrap._rq
                          method_698: () => void;

                          // 783 obf: bootstrap._kez
                          method_642: (arg0: number) => unknown;

                          // 783 obf: bootstrap._vqx
                          method_1053: () => unknown[];

                          // 783 obf: bootstrap._vqm
                          method_1047: () => unknown;

                          // 783 obf: bootstrap._mbl
                          method_703: (
                              arg0: number,
                              arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                          ) => void;

                          // 783 obf: bootstrap._mbm
                          method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 783 obf: bootstrap._vqc
                          method_1042: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqf
                          method_1043: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqg
                          method_1044: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqi
                          method_1045: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqk
                          method_1046: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: Frustum,
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 783 obf: bootstrap._dod
                  method_393: (
                      arg0: {
                          // 783 obf: bootstrap._vqv
                          method_1051: (arg0: number) => unknown;

                          // 783 obf: bootstrap._rq
                          method_698: () => void;

                          // 783 obf: bootstrap._kez
                          method_642: (arg0: number) => unknown;

                          // 783 obf: bootstrap._vqx
                          method_1053: () => unknown[];

                          // 783 obf: bootstrap._vqm
                          method_1047: () => unknown;

                          // 783 obf: bootstrap._mbl
                          method_703: (
                              arg0: number,
                              arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                          ) => void;

                          // 783 obf: bootstrap._mbm
                          method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 783 obf: bootstrap._vqc
                          method_1042: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqf
                          method_1043: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqg
                          method_1044: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqi
                          method_1045: (arg0: Float32Array, arg1: number) => void;

                          // 783 obf: bootstrap._vqk
                          method_1046: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: Frustum,
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var42.method_1051(EffectId.field_375)) {
            var1_2 = var42.method_642(EffectId.field_375) as
                | {
                      // 783 obf: bootstrap._syv
                      method_1008: (arg0: number | undefined) => void;

                      // 783 obf: bootstrap._il
                      method_1009: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 783 obf: bootstrap._vqv
                              method_1051: (arg0: number) => unknown;

                              // 783 obf: bootstrap._rq
                              method_698: () => void;

                              // 783 obf: bootstrap._kez
                              method_642: (arg0: number) => unknown;

                              // 783 obf: bootstrap._vqx
                              method_1053: () => unknown[];

                              // 783 obf: bootstrap._vqm
                              method_1047: () => unknown;

                              // 783 obf: bootstrap._mbl
                              method_703: (
                                  arg0: number,
                                  arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                              ) => void;

                              // 783 obf: bootstrap._mbm
                              method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 783 obf: bootstrap._vqc
                              method_1042: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqf
                              method_1043: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqg
                              method_1044: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqi
                              method_1045: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqk
                              method_1046: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1497: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 783 obf: bootstrap._dod
                      method_393: (
                          arg0: {
                              // 783 obf: bootstrap._vqv
                              method_1051: (arg0: number) => unknown;

                              // 783 obf: bootstrap._rq
                              method_698: () => void;

                              // 783 obf: bootstrap._kez
                              method_642: (arg0: number) => unknown;

                              // 783 obf: bootstrap._vqx
                              method_1053: () => unknown[];

                              // 783 obf: bootstrap._vqm
                              method_1047: () => unknown;

                              // 783 obf: bootstrap._mbl
                              method_703: (
                                  arg0: number,
                                  arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                              ) => void;

                              // 783 obf: bootstrap._mbm
                              method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 783 obf: bootstrap._vqc
                              method_1042: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqf
                              method_1043: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqg
                              method_1044: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqi
                              method_1045: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqk
                              method_1046: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1497: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var73 !== undefined && var73.method_3052() && var78 !== null && var79 !== null) {
                var2 = true;
                (var1_2!.method_1008 as (arg0: typeof var78) => void)(var78);
            }
        }
        const var3 = new ViewTransforms(var88, var114, var115, var86);
        if (var134) {
            var137.method_3640(RenderPassType.field_416);
            if (var1_2 !== undefined) {
                var137.field_3757 = DrawableQueue.field_3751.field_935;
                var1_2.method_1009(var137, var42, var116, var119, true);
            }
            method_4925(var137, arg0, arg1.field_1452, var3, var91, var88, var141, arg2, MapConstants.field_373);
            method_4924(var136[RenderPassType.field_416]);
            method_4922(var136[RenderPassType.field_416], true, true, true);
            var136[RenderPassType.field_416].method_3635();
        } else {
            if (var1_2 !== undefined) {
                var1_2.method_393(var42, var116, var119, true);
            }
            method_7700(arg0, arg1.field_1452, var3, var91, var88, var141, arg2, MapConstants.field_373, true, true, true);
        }
        if (var2) {
            var1_2 = var42.method_642(EffectId.field_375) as
                | {
                      // 783 obf: bootstrap._syv
                      method_1008: (arg0: number | undefined) => void;

                      // 783 obf: bootstrap._il
                      method_1009: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 783 obf: bootstrap._vqv
                              method_1051: (arg0: number) => unknown;

                              // 783 obf: bootstrap._rq
                              method_698: () => void;

                              // 783 obf: bootstrap._kez
                              method_642: (arg0: number) => unknown;

                              // 783 obf: bootstrap._vqx
                              method_1053: () => unknown[];

                              // 783 obf: bootstrap._vqm
                              method_1047: () => unknown;

                              // 783 obf: bootstrap._mbl
                              method_703: (
                                  arg0: number,
                                  arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                              ) => void;

                              // 783 obf: bootstrap._mbm
                              method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 783 obf: bootstrap._vqc
                              method_1042: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqf
                              method_1043: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqg
                              method_1044: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqi
                              method_1045: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqk
                              method_1046: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1497: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 783 obf: bootstrap._dod
                      method_393: (
                          arg0: {
                              // 783 obf: bootstrap._vqv
                              method_1051: (arg0: number) => unknown;

                              // 783 obf: bootstrap._rq
                              method_698: () => void;

                              // 783 obf: bootstrap._kez
                              method_642: (arg0: number) => unknown;

                              // 783 obf: bootstrap._vqx
                              method_1053: () => unknown[];

                              // 783 obf: bootstrap._vqm
                              method_1047: () => unknown;

                              // 783 obf: bootstrap._mbl
                              method_703: (
                                  arg0: number,
                                  arg1?: { field_1185: Float32Array; field_1186: Float32Array } | { field_1181: Float32Array }
                              ) => void;

                              // 783 obf: bootstrap._mbm
                              method_705: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 783 obf: bootstrap._vqc
                              method_1042: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqf
                              method_1043: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqg
                              method_1044: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqi
                              method_1045: (arg0: Float32Array, arg1: number) => void;

                              // 783 obf: bootstrap._vqk
                              method_1046: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1497: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_1008(undefined);
        }
        ReflectionManager.method_947(arg3, arg4);
    };

    var77.method_2010 = function method_4917(arg0): boolean {
        const var1 = arg0.method_1337().method_1438();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.field_1598);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.field_1598);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.field_1598);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.field_1598);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1655(var7);
        _tuy: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.method_3312(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.method_3175();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.method_2727();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as (| { method_65: () => void; method_2713: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_66: () => void; method_1009: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_1120: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { method_2716: () => unknown }).method_2716()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as (| { method_65: () => void; method_2713: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_66: () => void; method_1009: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_1120: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.method_1337().method_1438();
                    const var16 = (
                        method_7696 as ((
                            arg0: {
                                // 783 obf: bootstrap._bzb
                                maxPoint: number[];
                                // 783 obf: bootstrap._byz
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_7696
                    )(
                        var1 as {
                            // 783 obf: bootstrap._bzb
                            maxPoint: number[];
                            // 783 obf: bootstrap._byz
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.field_1586 * 20 * MapConstants.field_1586 * 20);
                    if (var7) {
                        break _tuy;
                    }
                }
            }
        }
        if (!var7 && var6) {
            return false;
        }
        (arg0.method_1655 as ((arg0: typeof var7) => void) & typeof arg0.method_1655)(var7);
        return true;
    };

    method_7696 = (arg0, arg1): number => {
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

    var77.method_3664 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var42.method_642(EffectId.field_370);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_1000: () => unknown }).method_1000();
            if (var6 !== null) {
                var23.field_215.method_1468(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var42.method_642(EffectId.field_369);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_1027: () => unknown }).method_1027();
            if (var8 !== null) {
                var23.field_215.method_771(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var42.method_642(EffectId.field_380);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_960: () => unknown }).method_960();
            if (var10 !== null) {
                var23.field_215.method_1468(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var42.method_642(EffectId.field_381);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_716: () => unknown }).method_716();
            if (var12 !== null) {
                var23.field_215.method_771(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_949();
        if (var13 !== null) {
            var23.field_215.method_771(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var42.method_642(EffectId.field_372);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_764: () => unknown }).method_764();
            if (var15 !== null) {
                var23.field_215.method_771(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_765: () => unknown }).method_765();
            if (var16 !== null) {
                var23.field_215.method_771(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_766: () => unknown }).method_766();
            if (var17 !== null) {
                var23.field_215.method_771(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_767: () => unknown }).method_767();
            if (var18 !== null) {
                var23.field_215.method_771(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_4918(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4919(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4920(arg0: DrawableQueue): void {
        method_4918(arg0);
        method_4919(arg0);
    }

    function method_4921(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4922(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_4921(arg0);
        }
        if (arg2) {
            method_4918(arg0);
        }
        if (arg3) {
            method_4919(arg0);
        }
    }

    function method_4923(
        arg0: DrawableQueueManager,
        arg1: {
            // 783 obf: bootstrap._gro
            method_1447: (arg0: number) => unknown;

            // 783 obf: bootstrap._gre
            method_1441: () => {
                mainDraw: unknown;
                method_1656: () => unknown;
                method_1630: () => unknown;
                method_1648: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1650: () => unknown;
                method_1652: () => unknown;
                method_1645: () => number;
                method_1009: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 783 obf: bootstrap._gsf
            method_1433: () => unknown;

            // 783 obf: bootstrap._gsh
            method_1455: (arg0: unknown) => void;

            // 783 obf: bootstrap._grg
            method_1442: () => unknown;

            // 783 obf: bootstrap._gqx
            method_1435: () => unknown[];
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
        if (arg1.method_1447(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.method_1441();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1943(var1.method_1656(), var1.method_1630(), arg9)) {
            const var2 = arg1.method_1433();
            arg1.method_1455(arg4.field_1357);
            var1.method_1648(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1650() && var1.method_1652()) {
                const var3 = var1.method_1645();
                arg0.drawEyeDepth = arg1.method_1442() as number;
                if ((var3 & DrawableSortFlags.field_2289) !== 0) {
                    const var4 = var1.method_1645();
                    arg0.field_3757 = DrawableQueue.field_3751.field_3753;
                    var1.method_1009(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_2290) === DrawableSortFlags.field_2290 ? undefined : AlphaMode.field_937
                    );
                } else if ((var3 & DrawableSortFlags.field_2288) !== 0) {
                    arg0.field_3757 = DrawableQueue.field_3751.field_3752;
                    var1.method_1009(arg0, arg4, var2, arg8, AlphaMode.field_937);
                }

                if ((var3 & DrawableSortFlags.field_2287) !== 0) {
                    arg0.field_3757 = DrawableQueue.field_3751.field_935;
                    var1.method_1009(arg0, arg4, var2, arg8, AlphaMode.field_935);
                }
            }
        }
        const var5 = arg1.method_1435();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_4923(
                    arg0,
                    var5[var6] as {
                        // 783 obf: bootstrap._gro
                        method_1447: (arg0: number) => unknown;

                        // 783 obf: bootstrap._gre
                        method_1441: () => {
                            mainDraw: unknown;
                            method_1656: () => unknown;
                            method_1630: () => unknown;
                            method_1648: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1650: () => unknown;
                            method_1652: () => unknown;
                            method_1645: () => number;
                            method_1009: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 783 obf: bootstrap._gsf
                        method_1433: () => unknown;

                        // 783 obf: bootstrap._gsh
                        method_1455: (arg0: unknown) => void;

                        // 783 obf: bootstrap._grg
                        method_1442: () => unknown;

                        // 783 obf: bootstrap._gqx
                        method_1435: () => unknown[];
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

    method_7697 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_912 !== arg1.field_912) {
            return arg0.field_912 - arg1.field_912;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_7698 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_1198 !== arg1.field_1198) {
            return arg0.field_1198 - arg1.field_1198;
        }
        if (arg0.field_1197 !== arg1.field_1197) {
            return arg0.field_1197 - arg1.field_1197;
        }
        if (arg0.field_1199 !== arg1.field_1199) {
            return arg0.field_1199 - arg1.field_1199;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_912 !== arg1.field_912) {
            return arg0.field_912 - arg1.field_912;
        }
        return 0;
    };

    function method_4924(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_7697) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_7697);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_7698) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_7698
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_7698) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_7698
        );
    }

    function method_4925(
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
            method_4923 as ((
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
                typeof method_4923
        )(arg0, var1.method_3630(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_7699 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.method_1442() - arg1.method_1442();
    };

    method_7700 = (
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
                method_7701 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_7701
            )(arg0, var1.method_3630(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var130.length = var131;
            (
                var130.sort as ((arg0: typeof method_7699) => {
                    method_1441: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    method_1433: () => unknown;
                }[]) &
                    typeof var130.sort
            )(method_7699);
            for (let var1_2 = 0; var1_2 < var131; var1_2++) {
                var130[var1_2].method_1441().mainDraw(arg2, var130[var1_2].method_1433(), arg6, AlphaMode.field_937);
            }
            var131 = 0;
        }
        if (arg10) {
            var132.length = var133;
            (
                var132.sort as ((arg0: typeof method_7699) => (
                    | {
                          method_1441: () =>
                              | { method_1645: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          method_1433: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var132.sort
            )(method_7699);
            for (let var2 = 0; var2 < var133; var2++) {
                const var3 = (
                    var132[var2]!.method_1441() as (
                        | { method_1645: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { method_1645: () => unknown }
                ).method_1645();
                (
                    var132[var2]!.method_1441() as (
                        | { method_1645: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var132[var2]!.method_1433(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_2290) === DrawableSortFlags.field_2290 ? undefined : AlphaMode.field_937
                );
            }
            var133 = 0;
        }
    };

    const method_7701 = (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gro
            method_1447: (arg0: number) => unknown;

            // 783 obf: bootstrap._gre
            method_1441: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1656: () => unknown;
                method_1630: () => unknown;
                method_1648: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1650: () => unknown;
                method_1652: () => unknown;
                method_1645: () => number;
            };

            // 783 obf: bootstrap._gsf
            method_1433: () => unknown;

            // 783 obf: bootstrap._gsh
            method_1455: (arg0: unknown) => void;

            // 783 obf: bootstrap._gqx
            method_1435: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.method_1447(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.method_1441();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1943(var1.method_1656(), var1.method_1630(), arg7)) {
            const var2 = arg1.method_1433();
            arg1.method_1455(arg2.field_1357);
            var1.method_1648(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1650() && var1.method_1652()) {
                const var3 = var1.method_1645();
                if ((var3 & DrawableSortFlags.field_2289) !== 0) {
                    var132[var133++] = arg1;
                } else if ((var3 & DrawableSortFlags.field_2288) !== 0) {
                    var130[var131++] = arg1;
                }

                if ((var3 & DrawableSortFlags.field_2287) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.field_935);
                }
            }
        }
        const var4 = arg1.method_1435();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_7701(
                    arg0,
                    var4[var5] as {
                        // 783 obf: bootstrap._gro
                        method_1447: (arg0: number) => unknown;

                        // 783 obf: bootstrap._gre
                        method_1441: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1656: () => unknown;
                            method_1630: () => unknown;
                            method_1648: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1650: () => unknown;
                            method_1652: () => unknown;
                            method_1645: () => number;
                        };

                        // 783 obf: bootstrap._gsf
                        method_1433: () => unknown;

                        // 783 obf: bootstrap._gsh
                        method_1455: (arg0: unknown) => void;

                        // 783 obf: bootstrap._gqx
                        method_1435: () => unknown[];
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

    var77.method_3549 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number) => {
        var43 = arg1;
        const var1 = var61!.method_3177();
        if (var1 === null) {
            return;
        }
        let var2 = (var1 as typeof var1 & { method_3064: (arg0: number, arg1: number) => unknown }).method_3064(
            Math.floor((arg0.field_1452[0] / MapConstants.field_1599) % MapConstants.field_1584),
            Math.floor((arg0.field_1452[2] / MapConstants.field_1599) % MapConstants.field_1584)
        );
        if (var2 === null) {
            return;
        }
        if (var43 !== undefined) {
            (var84.method_1560 as ((arg0: typeof var2) => void) & typeof var84.method_1560)(var2);
            var84.method_3062(
                var43 as {
                    method_3034: () => unknown;
                    method_859: () => number;
                    method_3035: () => number;
                    method_3036: () => number;
                    method_3037: () => number;
                    method_3038: () => unknown;
                    method_3039: () => number;
                    method_3040: () => number;
                    method_3041: () => number;
                    method_3042: () => unknown;
                    method_3043: () => unknown;
                    method_3044: () => unknown;
                    method_3045: () => number;
                    method_3046: (arg0: number) => number;
                    getColourWeighting: (arg0: number) => number;
                }
            );
            var2 = var84;
        }
        if (
            !(
                var2 as {
                    method_1759: (arg0: {
                        // 783 obf: bootstrap._fwx
                        method_3052: () => boolean;

                        // 783 obf: bootstrap._fxm
                        method_3061: (
                            arg0: {
                                method_307: (arg0: unknown) => boolean;
                                method_309: (arg0: unknown) => {
                                    method_572: (arg0: unknown) => unknown;
                                    method_564: (arg0: unknown) => unknown;
                                };
                                method_308: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number
                                ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                            },
                            arg1: undefined
                        ) => unknown;

                        // 783 obf: bootstrap._fww
                        method_3055: (
                            arg0: unknown,
                            arg1: {
                                method_307: (arg0: unknown) => boolean;
                                method_309: (arg0: unknown) => {
                                    method_572: (arg0: unknown) => unknown;
                                    method_564: (arg0: unknown) => unknown;
                                };
                                method_308: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: number
                                ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                            }
                        ) => unknown;

                        // 783 obf: bootstrap._fwm
                        method_3040: () => number;

                        // 783 obf: bootstrap._fwu
                        method_2997: (arg0: unknown) => void;
                    }) => unknown;
                }
            ).method_1759(var73)
        ) {
            (method_7703 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) & typeof method_7703)(
                var2,
                var73 === undefined,
                arg2,
                arg3,
                arg4
            );
            var73 = var2 as {
                // 783 obf: bootstrap._fwx
                method_3052: () => boolean;

                // 783 obf: bootstrap._fxm
                method_3061: (
                    arg0: {
                        method_307: (arg0: unknown) => boolean;
                        method_309: (arg0: unknown) => { method_572: (arg0: unknown) => unknown; method_564: (arg0: unknown) => unknown };
                        method_308: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number
                        ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                    },
                    arg1: undefined
                ) => unknown;

                // 783 obf: bootstrap._fww
                method_3055: (
                    arg0: unknown,
                    arg1: {
                        method_307: (arg0: unknown) => boolean;
                        method_309: (arg0: unknown) => { method_572: (arg0: unknown) => unknown; method_564: (arg0: unknown) => unknown };
                        method_308: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number
                        ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                    }
                ) => unknown;

                // 783 obf: bootstrap._fwm
                method_3040: () => number;

                // 783 obf: bootstrap._fwu
                method_2997: (arg0: unknown) => void;
            };
        }
    };

    method_7702 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var61!.method_3177();
        if (var1 !== null) {
            let var2 = (var1 as typeof var1 & { method_3064: (arg0: number, arg1: number) => unknown }).method_3064(
                Math.floor((arg0.field_1452[0] / MapConstants.field_1599) % MapConstants.field_1584),
                Math.floor((arg0.field_1452[2] / MapConstants.field_1599) % MapConstants.field_1584)
            );
            if (var2 !== null) {
                if (var43 !== undefined) {
                    (var84.method_1560 as ((arg0: typeof var2) => void) & typeof var84.method_1560)(var2);
                    var84.method_3062(
                        var43 as {
                            method_3034: () => unknown;
                            method_859: () => number;
                            method_3035: () => number;
                            method_3036: () => number;
                            method_3037: () => number;
                            method_3038: () => unknown;
                            method_3039: () => number;
                            method_3040: () => number;
                            method_3041: () => number;
                            method_3042: () => unknown;
                            method_3043: () => unknown;
                            method_3044: () => unknown;
                            method_3045: () => number;
                            method_3046: (arg0: number) => number;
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
                        method_1759: (arg0: {
                            // 783 obf: bootstrap._fwx
                            method_3052: () => boolean;

                            // 783 obf: bootstrap._fxm
                            method_3061: (
                                arg0: {
                                    method_307: (arg0: unknown) => boolean;
                                    method_309: (arg0: unknown) => {
                                        method_572: (arg0: unknown) => unknown;
                                        method_564: (arg0: unknown) => unknown;
                                    };
                                    method_308: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: number
                                    ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                                },
                                arg1: undefined
                            ) => unknown;

                            // 783 obf: bootstrap._fww
                            method_3055: (
                                arg0: unknown,
                                arg1: {
                                    method_307: (arg0: unknown) => boolean;
                                    method_309: (arg0: unknown) => {
                                        method_572: (arg0: unknown) => unknown;
                                        method_564: (arg0: unknown) => unknown;
                                    };
                                    method_308: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: number
                                    ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                                }
                            ) => unknown;

                            // 783 obf: bootstrap._fwm
                            method_3040: () => number;

                            // 783 obf: bootstrap._fwu
                            method_2997: (arg0: unknown) => void;
                        }) => unknown;
                    }
                ).method_1759(var73) ||
                    var74)
            ) {
                (
                    method_7703 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) &
                        typeof method_7703
                )(var2, var73 === undefined, var28, arg1, arg2);
                var73 = var2 as {
                    // 783 obf: bootstrap._fwx
                    method_3052: () => boolean;

                    // 783 obf: bootstrap._fxm
                    method_3061: (
                        arg0: {
                            method_307: (arg0: unknown) => boolean;
                            method_309: (arg0: unknown) => {
                                method_572: (arg0: unknown) => unknown;
                                method_564: (arg0: unknown) => unknown;
                            };
                            method_308: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number
                            ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 783 obf: bootstrap._fww
                    method_3055: (
                        arg0: unknown,
                        arg1: {
                            method_307: (arg0: unknown) => boolean;
                            method_309: (arg0: unknown) => {
                                method_572: (arg0: unknown) => unknown;
                                method_564: (arg0: unknown) => unknown;
                            };
                            method_308: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number
                            ) => { g4: () => unknown; method_171: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 783 obf: bootstrap._fwm
                    method_3040: () => number;

                    // 783 obf: bootstrap._fwu
                    method_2997: (arg0: unknown) => void;
                };
                var74 = false;
            }
        }
        if (var78 === null) {
            let var3: unknown = undefined;
            if (var44 !== undefined) {
                var3 = var44.method_2581();
            }
            var78 = (
                var73.method_3061 as ((arg0: typeof var24, arg1: typeof var3) => ReturnType<typeof var73.method_3061>) &
                    typeof var73.method_3061
            )(var24, var3);
            if (var78 !== null) {
                const var4 = var42.method_642(EffectId.field_150);
                (var4 as { method_1018: (arg0: {} | undefined) => void }).method_1018(var78);
            }
        }
        if (var79 === null) {
            var79 = (
                var73.method_3055 as ((arg0: typeof var25, arg1: typeof var24) => ReturnType<typeof var73.method_3055>) &
                    typeof var73.method_3055
            )(var25, var24) as null | undefined;
            if (var79 !== null) {
                const var5 = var42.method_642(EffectId.field_375);
                (var5 as { method_1007: (arg0: unknown, arg1: number) => void }).method_1007(var79, var28);
            }
        }
        var16(arg1, arg2);
    };

    method_7703 = (arg0, arg1: boolean, arg2: number, arg3: number, arg4: number): void => {
        if (arg1) {
            arg2 = 0;
        }
        const var1 = arg0.method_3048();
        var42.method_1042(
            new Float32Array([((var1 >> 24) & 255) / 255, ((var1 >> 16) & 255) / 255, ((var1 >> 8) & 255) / 255, (var1 & 255) / 255]),
            arg2
        );
        const var2 = arg0.method_881();
        let var3 = arg0.method_3047();
        var3 = (0.7 + 0.3) * var3;
        var42.method_1043(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var3,
                (((var2 >> 16) & 255) / 255) * var3,
                (((var2 >> 8) & 255) / 255) * var3
            ]),
            arg2
        );
        const var4 = arg0.method_3036();
        var42.method_1044(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var4,
                (((var2 >> 16) & 255) / 255) * var4,
                (((var2 >> 8) & 255) / 255) * var4
            ]),
            arg2
        );
        const var5 = arg0.method_3037();
        var42.method_1045(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var5,
                (((var2 >> 16) & 255) / 255) * var5,
                (((var2 >> 8) & 255) / 255) * var5
            ]),
            arg2
        );
        const var6 = arg0.method_3038();
        var42.method_1046(var6, arg2);
        const var7 = var42.method_642(EffectId.field_371);
        (var7 as { method_1023: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_1023(
            new Float32Array([0, 0, 0, 0]),
            arg2
        );
        (var7 as { method_1022: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_1022(
            LODConstants.method_2636(arg0.method_3040(), arg3, arg4),
            arg2
        );
        let var8: unknown = undefined;
        if (var44 !== undefined) {
            var8 = var44.method_2581();
        }
        var78 = (
            arg0.method_3061 as ((arg0_2: typeof var24, arg1: typeof var8) => ReturnType<typeof arg0.method_3061>) & typeof arg0.method_3061
        )(var24, var8);
        if (var78 !== null && var78 !== undefined) {
            const var9 = var42.method_642(EffectId.field_150);
            (var9 as { method_1018: (arg0: {}) => void }).method_1018(var78);
        }
        const var10 = var42.method_642(EffectId.field_372);
        (var10 as { method_768: (arg0: unknown[], arg1: number) => void }).method_768(
            [arg0.method_3043(), arg0.method_3042(), arg0.method_3049()],
            arg2
        );
        const var11 = var42.method_642(EffectId.field_373);
        (var11 as { method_800: (arg0: unknown[], arg1: number) => void }).method_800(
            [arg0.method_3056(), arg0.method_3057(), arg0.method_3058(), arg0.method_3059(), arg0.method_3060()],
            arg2
        );
        const var12 = var42.method_642(EffectId.field_374);
        (var12 as { method_1038: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_1038(
            arg0.method_3053(),
            arg0.method_3054(),
            arg2
        );
        var79 = (
            arg0.method_3055 as ((arg0_2: typeof var25, arg1: typeof var24) => ReturnType<typeof arg0.method_3055>) &
                typeof arg0.method_3055
        )(var25, var24) as null | undefined;
        if (var79 !== null) {
            const var13 = var42.method_642(EffectId.field_375);
            (var13 as { method_1007: (arg0: unknown, arg1: number) => void }).method_1007(var79, arg2);
        }
    };

    var77.method_2672 = (arg0: number, arg1: number): void => {
        const var1 = var42.method_642(EffectId.field_371);
        if (var73 !== undefined) {
            (var1 as { method_1022: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_1022(
                LODConstants.method_2636(var73.method_3040(), arg0, arg1),
                var28
            );
        } else {
            (var1 as { method_1022: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_1022(
                LODConstants.method_2636(0, arg0, arg1),
                var28
            );
        }
    };
    var16 = var77.method_2672;

    // 783 obf: bootstrap.bwt._tvg
    var77.method_3665 = (arg0: unknown): void => {
        if (var73 !== undefined) {
            var73.method_2997(arg0);
            var79 = null;
        }
    };

    // 783 obf: bootstrap.bwt._ihe
    var77.method_644 = (arg0: unknown, arg1: number, arg2: number[]): number => {
        return method_7704(arg0, arg2, arg1);
    };
    method_7704 = (arg0: unknown, arg1: number[], arg2: number) => {
        var49 = -1;
        var50 = -1;
        var51 = -1;
        var52 = -1;
        if (var41 === null && var24.method_307(Js5Archive.field_1009)) {
            const var1 = var24.method_309(Js5Archive.field_1009);
            const var2 = var1.method_572(var40.method_3252() + '_staticelements');
            if (var2 !== undefined) {
                const var3 = var24.method_308(Js5Archive.field_1009, var2);
                if (var3) {
                    const var4 = var1.method_564(var2);
                    var41 = new Array<{ field_2292: CoordGrid; field_3654: unknown; members: boolean }>(var4.length);
                    for (let var5 = 0; var5 < var4.length; var5++) {
                        const var6 = var24.getFile(Js5Archive.field_1009, var2, var4[var5], Js5FetchPriority.field_393);
                        var41[var5] = {
                            field_2292: new CoordGrid(var6.g4()),
                            field_3654: var6.method_171(),
                            members: var6.g1() === 1
                        };
                    }
                }
            } else {
                var41 = new Array<{ field_2292: CoordGrid; field_3654: unknown; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.field_1599);
        const var8 = Math.floor(arg1[2] / MapConstants.field_1599);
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
        const var13 = Math.floor(arg1[0] / MapConstants.field_1598) - var45;
        const var14 = Math.floor(arg1[2] / MapConstants.field_1598) - var46;
        const var15 = LODConstants.method_2631();
        let var16 = 0;
        if (var15 === LODLevel.field_1183) {
            var16 = Math.floor(LODConstants.method_2637() / MapConstants.field_1598);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.method_2638() / MapConstants.field_1598);
        } else if (var15 === LODLevel.field_960) {
            var16 = Math.floor(LODConstants.method_2639() / MapConstants.field_1598);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.method_2640() / MapConstants.field_1598);
        } else if (var15 === LODLevel.field_1503) {
            var16 = Math.floor(
                (LODConstants.getDistanceForMin as ((arg0: number) => number) & typeof LODConstants.getDistanceForMin)(arg1[1]) /
                    MapConstants.field_1598
            );
        }

        if (method_7684()) {
            var16 = Math.max(var57, var58);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58;
        if (var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58) {
            if (!method_7705(var13, var14, arg0, var23, var24, var25, var26, arg1, 0, var16, var45 + var13, var46 + var14, var9, arg2)) {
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
                    // 783 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 783 obf: bootstrap.textContent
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
        _tvm: for (let var19 = 1; var19 <= var16; var19++) {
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
                    if (!method_7705(var24_2, var14 + var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tvm;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var58) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_7705(var25_2, var14 - var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tvm;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var57) {
                for (let var26_2 = var22; var26_2 <= var23_2; var26_2++) {
                    if (!method_7705(var13 + var19, var26_2, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tvm;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var57) {
                for (let var27 = var22; var27 <= var23_2; var27++) {
                    if (!method_7705(var13 - var19, var27, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tvm;
                        }
                    }
                }
            }
        }
        for (let var28 = var52 + 1; var28 <= var56; var28++) {
            for (let var29 = var53; var29 <= var54; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var57 && var28 <= var58) {
                    method_7706(var60![var29][var28]);
                    var60![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var51 - 1; var30 >= var55; var30--) {
            for (let var31 = var53; var31 <= var54; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var57 && var30 <= var58) {
                    method_7706(var60![var31][var30]);
                    var60![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var50 + 1; var32 <= var54; var32++) {
            for (let var33 = var55; var33 <= var56; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var57 && var33 <= var58) {
                    method_7706(var60![var32][var33]);
                    var60![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var49 - 1; var34 >= var53; var34--) {
            for (let var35 = var55; var35 <= var56; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var57 && var35 <= var58) {
                    method_7706(var60![var34][var35]);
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
                        if (var41_2.method_1638()) {
                            var37++;
                        } else if (var41_2.method_1634() <= LODLevel.field_960) {
                            var38++;
                        }
                    }
                }
            }
        }
        var83 = false;
        if (method_7684()) {
            var80!.field_1177 = false;
        }
        if (var11 === var10 && var69 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var69) + 'ms';
                const var43: {
                    // 783 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 783 obf: bootstrap.textContent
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

    const method_7705 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._lqf
            method_1318: () => unknown;

            // 783 obf: bootstrap._ltw
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 783 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 783 obf: bootstrap._lsd
            getCanvasWidth: () => number;

            // 783 obf: bootstrap._lse
            getCanvasHeight: () => number;

            // 783 obf: bootstrap._lty
            bindOnscreenFramebuffer: (arg0: { method_1485: (arg0: null) => void } | null) => void;

            // 783 obf: bootstrap._lsm
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap._lsg
            method_1147: () => void;

            // 783 obf: bootstrap._lsu
            method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: bootstrap._lsi
            method_1148: () => void;

            // 783 obf: bootstrap._fxp
            method_1560: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 783 obf: bootstrap._lqh
            method_956: () => unknown;
            // 783 obf: bootstrap._lry
            field_215: {
                method_1468: (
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
                method_771: (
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
            // 783 obf: bootstrap._srz
            method_307: (arg0: unknown) => boolean;

            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown) => { method_572: (arg0: string) => unknown; method_564: (arg0: unknown) => unknown[] };

            // 783 obf: bootstrap._ssh
            method_308: (arg0: unknown, arg1: unknown) => unknown;

            // 783 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: number
            ) => { g4: () => number; method_171: () => unknown; g1: () => number };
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
                var3 = method_7687(var67, var45 + arg0, var46 + arg1);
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
            )(var1_2, var1.method_3630(), var77, var45 + arg0, var46 + arg1, var3);
            var1_2.method_1440(var2);
            var34[0] = (var45 + arg0) * MapConstants.field_1598;
            var34[1] = 0;
            var34[2] = (var46 + arg1) * MapConstants.field_1598;
            var1_2.method_1448(var34);
            (var1.method_3630()!.method_1444 as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.method_1444)(var1_2);
            if (method_7684()) {
                var2.method_3198(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.method_1337() as GraphNode;
        const var4 = var1_2.method_1438();
        let var5: number;
        if (method_7684()) {
            (var38 as { method_1245: (arg0: unknown) => void }).method_1245(var4);
            var38.scale(2);
            const var6 = var86[1] * var86[1];
            const var7 = !var90.method_1251(var38 as { method_1242: () => Float32Array; method_1243: () => Float32Array });
            var5 = LODConstants.getWorldMapLODForDistance(var6, var7);
        } else {
            var5 = LODConstants.getLODForDistance((var4 as { method_1257: (arg0: number[]) => number }).method_1257(arg7));
        }
        var2.method_1637(var5);
        if (!var2.method_1638() || arg12 || var83 || (method_7684() && var80!.field_1177 === true)) {
            const var8 = var2.method_2043(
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
                var70!.field_2652,
                var80
            );
            if (var8 && method_7684()) {
                var1_2.method_615(var34);
                var82.push({
                    field_3761: var2,
                    field_3762: var34[0],
                    field_3763: var34[2]
                });
                var2.method_3199();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_7706 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.method_68();
            const var1_2 = arg0.method_1337();
            (var1.method_3630()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 783 obf: bootstrap.bwt._tvr
    var77.method_3666 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1641: () => { method_1952: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var139; var1++) {
            const var2 = var138[var1]!.method_1641();
            if (var2.method_1952(arg0, arg1)) {
                arg2.push(var138[var1]);
            }
        }
    };

    // 783 obf: bootstrap.bwt._tvs
    var77.method_2117 = (
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: Float32Array;
            // 783 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3085: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_1452;
        if (arg2) {
            var1 = var86;
        }
        const var2 = Math.floor(var1[0] / MapConstants.field_1598) - var45;
        const var3 = Math.floor(var1[2] / MapConstants.field_1598) - var46;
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
        if (var1[0] % MapConstants.field_1598 > MapConstants.field_1598 - MapConstants.field_1586 * 8) {
            var6++;
        } else if (var1[0] % MapConstants.field_1598 < MapConstants.field_1586 * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.field_1598 > MapConstants.field_1598 - MapConstants.field_1586 * 8) {
            var8++;
        } else if (var1[2] % MapConstants.field_1598 < MapConstants.field_1586 * 8) {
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
                if (var11 === undefined || var11.method_1636() > LODLevel.LOW || var11.method_1636() > LODConstants.method_2631()) {
                    continue;
                }
                const var12 = var11.method_3174();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if ((method_7707 as ((arg0: typeof arg1, arg1_2: number, arg2_2: unknown, arg3: unknown, arg4: typeof var1, arg5: typeof arg2) => boolean) & typeof method_7707)(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_7707 = (
        arg0: { method_3085: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_3086(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_3085(var86);
            if (var1 >= (MapConstants.field_1598 / 2) * (MapConstants.field_1598 / 2)) {
                return false;
            }
            if (!var90.method_1251(arg2.method_1287() as { method_1242: () => Float32Array; method_1243: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_3084(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_3085(arg4);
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

    var77.method_2168 = (arg0?: number[]) => {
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

    method_7708 = (arg0) => {
        const var1 = arg0.method_1441();
        if (var1 !== undefined && var1.method_53() === EntityType.field_2299) {
            arg0.method_615(var34);
            (
                var82.push as ((arg0: { field_3761: { method_53: () => number }; field_3762: number; field_3763: number }) => number) &
                    typeof var82.push
            )({
                field_3761: var1,
                field_3762: var34[0],
                field_3763: var34[2]
            });
            return;
        }
        const var2 = arg0.method_1435();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_7708(
                    var2[var3] as {
                        // 783 obf: bootstrap._gre
                        method_1441: () => { method_53: () => number };

                        // 783 obf: bootstrap._grw
                        method_615: (arg0: Float32Array) => void;

                        // 783 obf: bootstrap._gqx
                        method_1435: () => unknown[];
                    }
                );
            }
        }
    };
    return var77;
};

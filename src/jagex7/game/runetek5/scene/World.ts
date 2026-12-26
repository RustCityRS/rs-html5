import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { SceneManager } from './SceneManager';
import type { class_90 } from '../../../unidentified/class_90';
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

// 854 obf: bootstrap.bsn
export interface World {
    // 854 obf: bootstrap.bsn._vff
    method_1840: () => { method_1704: () => unknown };

    // 854 obf: bootstrap.bsn._vfg
    method_1498: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        method_2191: () => string | null;
    };

    // 854 obf: bootstrap.bsn._vfh
    method_2192: () => { field_1577: CoordGrid; field_2682: unknown; members: boolean }[] | null;

    // 854 obf: bootstrap.bsn._vfj
    method_2193: () => unknown;

    // 854 obf: bootstrap.bsn._lrj
    method_2194: () => EffectState;

    // 854 obf: bootstrap.bsn._vfl
    method_2195: () => number;

    // 854 obf: bootstrap.bsn._vfn
    method_2196: () => number;

    // 854 obf: bootstrap.bsn._vfo
    method_2197: (arg0: number, arg1: number) => MapSquare | undefined;

    // 854 obf: bootstrap.bsn._vfp
    method_1957: () => number[];

    // 854 obf: bootstrap.bsn._hex
    method_1491: () => unknown;

    // 854 obf: bootstrap.bsn._vfr
    method_1489: () => unknown;

    // 854 obf: bootstrap.bsn._lsh
    method_1839: () => { field_1814: unknown } | undefined;

    // 854 obf: bootstrap.bsn._vft
    method_2198: () => boolean;

    // 854 obf: bootstrap.bsn._vfv
    method_2199: (arg0: boolean) => void;

    // 854 obf: bootstrap.bsn._vfx
    method_2200: () => boolean;

    // 854 obf: bootstrap.bsn._vfz
    method_2201: () => void;

    // 854 obf: bootstrap.bsn._vga
    method_1845: () => number;

    // 854 obf: bootstrap.bsn._vgb
    method_1988: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.bsn._vgd
    method_1989: (arg0: number) => void;

    // 854 obf: bootstrap.bsn._vge
    method_2202: (arg0: number) => unknown;

    // 854 obf: bootstrap.bsn._vgf
    method_1987: () => boolean;

    // 854 obf: bootstrap.bsn._vgh
    method_1950: (arg0: boolean) => void;

    // 854 obf: bootstrap.bsn._vgl
    method_2203: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 854 obf: bootstrap.bsn._vgn
    method_2204: () => { field_2683: MapSquare | undefined; field_2684: number; field_2685: number }[];

    // 854 obf: bootstrap.bsn._vgo
    method_2205: () => void;

    // 854 obf: bootstrap.bsn._ksf
    getNear: () => number;

    // 854 obf: bootstrap.bsn._vgp
    method_2206: () => Float32Array;

    // 854 obf: bootstrap.bsn._vgq
    method_2207: () => Float32Array;

    // 854 obf: bootstrap.bsn._vgs
    method_2091: () => Float32Array;

    // 854 obf: bootstrap.bsn._vgu
    method_2092: () => Float32Array;

    // 854 obf: bootstrap.bsn._vgv
    method_1838: () => unknown;

    // 854 obf: bootstrap.bsn._vgx
    method_1780: () => number;

    // 854 obf: bootstrap.bsn._vgy
    method_1711: () => number;

    // 854 obf: bootstrap.bsn._vgz
    method_1560: () => { width: number; height: number };

    // 854 obf: bootstrap.bsn._vha
    method_2208: (arg0: number) => void;

    // 854 obf: bootstrap.bsn._vhb
    method_2209: () => number;

    // 854 obf: bootstrap.bsn._vhd
    method_2210: () => void;

    // 854 obf: bootstrap.bsn._vhe
    method_2211: () => boolean;

    // 854 obf: bootstrap.bsn._vhf
    method_1562: (arg0: {
        // 854 obf: bootstrap._fvh
        method_1460: () => { method_1541: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 854 obf: bootstrap.bsn._cld
    method_1704: () => unknown;

    // 854 obf: bootstrap.bsn._vhg
    method_2212: (arg0?: unknown) => void;

    // 854 obf: bootstrap.bsn._vhi
    method_2213: () => boolean;

    // 854 obf: bootstrap.bsn._vhk
    method_2214: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 854 obf: bootstrap.bsn._vhm
    method_2215: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 854 obf: bootstrap.bsn._vho
    method_2216: (
        arg0: number[][][],
        arg1: {
            // 854 obf: bootstrap._xhw
            field_1814: unknown;
        }
    ) => void;

    // 854 obf: bootstrap.bsn._jl
    method_302: () => void;

    // 854 obf: bootstrap.bsn._beq
    method_64: () => void;

    // 854 obf: bootstrap.bsn._vhr
    method_2217: () => unknown;

    // 854 obf: bootstrap.bsn._rz
    method_291: () => void;

    // 854 obf: bootstrap.bsn._vhs
    method_2218: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: bootstrap.bsn._jg
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._ktk
            getViewMatrix: (arg0: Float32Array) => void;

            // 854 obf: bootstrap._ksz
            method_1239: (arg0: Float32Array) => void;

            // 854 obf: bootstrap._ksx
            method_1238: (arg0: Float32Array) => void;

            // 854 obf: bootstrap._ksf
            getNear: () => number;

            // 854 obf: bootstrap._ksh
            getDistanceForLOD: () => number;

            // 854 obf: bootstrap._ksc
            getFieldOfView: () => number;

            // 854 obf: bootstrap._ksd
            getAspectRatio: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 854 obf: bootstrap.level
            level: number;
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg4: number,
        arg5: {
            // 854 obf: bootstrap.w
            w: number;
            // 854 obf: bootstrap._bwu
            field_686: number;
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 854 obf: bootstrap.left
            left: number;
            // 854 obf: bootstrap._bsw
            field_684: number;
            // 854 obf: bootstrap.top
            top: number;
            // 854 obf: bootstrap._bsy
            field_685: number;
        }
    ) => number | undefined;

    // 854 obf: bootstrap.bsn._vhu
    method_1712: (arg0: {
        method_1079: () => { method_1561: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1474: (arg0: boolean) => void;
    }) => boolean;

    // 854 obf: bootstrap.bsn._vhx
    method_2219: () => void;

    // 854 obf: bootstrap.bsn._vhz
    method_2220: (
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number
    ) => undefined;

    // 854 obf: bootstrap.bsn._vid
    method_2221: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.bsn._vif
    method_2222: (arg0: unknown) => void;

    // 854 obf: bootstrap.bsn._ise
    method_2164: (arg0: unknown, arg1: number, arg2: number[]) => number | undefined;

    // 854 obf: bootstrap.bsn._vir
    method_2223: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1460: () => { method_1541: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 854 obf: bootstrap.bsn._vit
    method_1707: (
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: Float32Array;
            // 854 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_1844: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 854 obf: bootstrap.bsn._viv
    method_1795: (arg0?: number[]) => unknown[] | undefined;
}

// 854 obf: bootstrap.bsn
export const World = (arg0: {
    // 854 obf: bootstrap._clo
    sceneManager: typeof SceneManager;
    // 854 obf: bootstrap._bi
    field_261: {
        method_1237: () => unknown;
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { method_1277: (arg0: null) => void } | null) => void;
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1291: () => void;
        method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1293: () => void;
        method_1299: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        method_624: () => unknown;
        field_1369: {
            method_1254: (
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
            method_1253: (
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
    // 854 obf: bootstrap._bj
    js5ResourceProvider: {
        method_401: (arg0: unknown) => boolean;
        method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
        method_402: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_112: () => unknown; g4: () => number; g1: () => number };
    };
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._cli
    field_1679: typeof AssetBuilder;
    // 854 obf: bootstrap._irh
    field_2677: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        method_2191: () => unknown;
    };
    // 854 obf: bootstrap._efl
    field_732: {
        method_699: (arg0: number) => unknown;
        method_291: () => void;
        method_608: (arg0: number) => unknown;
        method_701: () => unknown;
        method_693: () => unknown;
        method_122: (arg0: number, arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }) => void;
        method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_688: (arg0: Float32Array, arg1: number) => void;
        method_689: (arg0: Float32Array, arg1: number) => void;
        method_690: (arg0: Float32Array, arg1: number) => void;
        method_691: (arg0: Float32Array, arg1: number) => void;
        method_692: (arg0: unknown, arg1: number) => void;
    };
    // 854 obf: bootstrap._irk
    field_2678: unknown;
    // 854 obf: bootstrap._clk
    field_2679: unknown;
    // 854 obf: bootstrap._iri
    field_2680: unknown;
    // 854 obf: bootstrap._irl
    field_2681: unknown;
}) => {
    let var1: SceneGraph;
    let method_7843: (arg0: {
        // 854 obf: bootstrap._gyb
        method_1561: () => { method_72: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 854 obf: bootstrap._gyd
        method_1762: () => { method_1483: () => void };

        // 854 obf: bootstrap._gxx
        method_853: () => unknown[];
    }) => void;
    let method_7844: (
        arg0: {
            // 854 obf: bootstrap._mfp
            method_1237: () => unknown;

            // 854 obf: bootstrap._mjh
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 854 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 854 obf: bootstrap._mhm
            getCanvasWidth: () => number;

            // 854 obf: bootstrap._mho
            getCanvasHeight: () => number;

            // 854 obf: bootstrap._mjl
            bindOnscreenFramebuffer: (arg0: { method_1277: (arg0: null) => void } | null) => void;

            // 854 obf: bootstrap._mhx
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap._mhq
            method_1291: () => void;

            // 854 obf: bootstrap._mif
            method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: bootstrap._mhs
            method_1293: () => void;

            // 854 obf: bootstrap._gbw
            method_1299: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 854 obf: bootstrap._mfq
            method_624: () => unknown;
            // 854 obf: bootstrap._mhi
            field_1369: {
                method_1254: (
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
                method_1253: (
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
    let method_7845: (
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg2: number
    ) => void;
    let method_7846: (
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7847: (
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7848: (
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7849: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_7850: (
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_7851: (
        arg0: {
            // 854 obf: bootstrap._bzm
            maxPoint: number[];
            // 854 obf: bootstrap._bzk
            minPoint: number[];
        },
        arg1: {
            // 854 obf: bootstrap._bzm
            maxPoint: number[];
            // 854 obf: bootstrap._bzk
            minPoint: number[];
        }
    ) => number;
    let method_7852: (
        arg0: {
            // 854 obf: bootstrap.priority
            priority: number;
            // 854 obf: bootstrap._bqp
            shaderTypeID: number;
            // 854 obf: bootstrap._duv
            field_399: number;
            // 854 obf: bootstrap._brv
            drawEyeDepth: number;
        },
        arg1: {
            // 854 obf: bootstrap.priority
            priority: number;
            // 854 obf: bootstrap._bqp
            shaderTypeID: number;
            // 854 obf: bootstrap._duv
            field_399: number;
            // 854 obf: bootstrap._brv
            drawEyeDepth: number;
        }
    ) => number;
    let method_7853: (
        arg0: {
            // 854 obf: bootstrap._brv
            drawEyeDepth: number;
            // 854 obf: bootstrap._ozw
            field_712: number;
            // 854 obf: bootstrap._gaj
            field_711: number;
            // 854 obf: bootstrap._gak
            field_713: number;
            // 854 obf: bootstrap._bqp
            shaderTypeID: number;
            // 854 obf: bootstrap._duv
            field_399: number;
        },
        arg1: {
            // 854 obf: bootstrap._brv
            drawEyeDepth: number;
            // 854 obf: bootstrap._ozw
            field_712: number;
            // 854 obf: bootstrap._gaj
            field_711: number;
            // 854 obf: bootstrap._gak
            field_713: number;
            // 854 obf: bootstrap._bqp
            shaderTypeID: number;
            // 854 obf: bootstrap._duv
            field_399: number;
        }
    ) => number;
    let method_7855: (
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
    let method_7857: (
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7858: (
        arg0: {
            method_1924: () => number;
            method_418: () => number;
            method_1923: () => number;
            method_1911: () => number;
            method_1912: () => number;
            method_1913: () => unknown;
            method_1915: () => number;
            method_1937: (
                arg0: {
                    method_401: (arg0: unknown) => boolean;
                    method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                    method_402: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                },
                arg1: undefined
            ) => unknown;
            method_1918: () => unknown;
            method_1917: () => unknown;
            method_1925: () => unknown;
            method_1930: () => unknown;
            method_1931: () => unknown;
            method_1932: () => unknown;
            method_1933: () => unknown;
            method_1934: () => unknown;
            method_1935: () => unknown;
            method_1936: () => unknown;
            method_1928: (
                arg0: unknown,
                arg1: {
                    method_401: (arg0: unknown) => boolean;
                    method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                    method_402: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                }
            ) => unknown;
        },
        arg1: boolean,
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let var16: (arg0: number, arg1: number) => void;
    let method_7859: (arg0: unknown, arg1: number[], arg2: number) => number | undefined;
    let method_7861: (arg0?: MapSquare) => void;
    let method_7862: (
        arg0: { method_1844: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_1526: (arg0: unknown) => unknown;
            method_1844: (arg0: Float32Array) => number;
            method_89: () => unknown;
            method_1843: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_7863: (arg0: {
        // 854 obf: bootstrap._gyd
        method_1762: () => { method_300: () => number };

        // 854 obf: bootstrap._gys
        method_48: (arg0: Float32Array) => void;

        // 854 obf: bootstrap._gxx
        method_853: () => unknown[];
    }) => void;

    let var21: Float32Array;

    let var22: {
        // 854 obf: bootstrap._cld
        method_1704: () => unknown;
    };

    let var23: {
        // 854 obf: bootstrap._mfp
        method_1237: () => unknown;

        // 854 obf: bootstrap._mjh
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 854 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 854 obf: bootstrap._mhm
        getCanvasWidth: () => number;

        // 854 obf: bootstrap._mho
        getCanvasHeight: () => number;

        // 854 obf: bootstrap._mjl
        bindOnscreenFramebuffer: (arg0: { method_1277: (arg0: null) => void } | null) => void;

        // 854 obf: bootstrap._mhx
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 854 obf: bootstrap._mhq
        method_1291: () => void;

        // 854 obf: bootstrap._mif
        method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 854 obf: bootstrap._mhs
        method_1293: () => void;

        // 854 obf: bootstrap._gbw
        method_1299: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 854 obf: bootstrap._mfq
        method_624: () => unknown;
        // 854 obf: bootstrap._mhi
        field_1369: {
            method_1254: (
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
            method_1253: (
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
        // 854 obf: bootstrap._uco
        method_401: (arg0: unknown) => boolean;

        // 854 obf: bootstrap._qix
        method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };

        // 854 obf: bootstrap._uct
        method_402: (arg0: unknown, arg1: unknown) => unknown;

        // 854 obf: bootstrap.getFile
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_112: () => unknown; g4: () => number; g1: () => number };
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
        // 854 obf: bootstrap._nzo
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 854 obf: bootstrap._wgg
        method_2191: () => unknown;
    };

    let var41: { field_1577: CoordGrid; field_2682: unknown; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var42: {
        // 854 obf: bootstrap._xkz
        method_699: (arg0: number) => unknown;

        // 854 obf: bootstrap._rz
        method_291: () => void;

        // 854 obf: bootstrap._krg
        method_608: (arg0: number) => unknown;

        // 854 obf: bootstrap._xlb
        method_701: () => unknown;

        // 854 obf: bootstrap._xkn
        method_693: () => unknown;

        // 854 obf: bootstrap._mqh
        method_122: (arg0: number, arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }) => void;

        // 854 obf: bootstrap._mqj
        method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 854 obf: bootstrap._xkf
        method_688: (arg0: Float32Array, arg1: number) => void;

        // 854 obf: bootstrap._xki
        method_689: (arg0: Float32Array, arg1: number) => void;

        // 854 obf: bootstrap._xkj
        method_690: (arg0: Float32Array, arg1: number) => void;

        // 854 obf: bootstrap._xkl
        method_691: (arg0: Float32Array, arg1: number) => void;

        // 854 obf: bootstrap._xkm
        method_692: (arg0: unknown, arg1: number) => void;
    };

    let var43: unknown;
    let var44:
        | {
              // 854 obf: bootstrap._ecp
              method_2224: () => unknown;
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
              // 854 obf: bootstrap._xhw
              field_1814: unknown;
          }
        | undefined = undefined;

    let var71 = false;

    let var72 = false;

    let var73: {
        // 854 obf: bootstrap._gbf
        method_1929: () => boolean;

        // 854 obf: bootstrap._gbt
        method_1937: (
            arg0: {
                method_401: (arg0: unknown) => boolean;
                method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                method_402: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 854 obf: bootstrap._gbe
        method_1928: (
            arg0: unknown,
            arg1: {
                method_401: (arg0: unknown) => boolean;
                method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                method_402: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 854 obf: bootstrap._gau
        method_1915: () => number;

        // 854 obf: bootstrap._gbc
        method_1927: (arg0: unknown) => void;
    };
    let var74 = false;
    let var75 = 0;

    const var76: Record<number, unknown> = {};

    const var77 = {
        // 854 obf: bootstrap.bsn._vff
        method_1840() {
            return var22;
        },

        // 854 obf: bootstrap.bsn._vfg
        method_1498() {
            return var40;
        },

        // 854 obf: bootstrap.bsn._vfh
        method_2192() {
            return var41;
        },

        // 854 obf: bootstrap.bsn._vfj
        method_2193() {
            return var1.method_2176();
        },

        // 854 obf: bootstrap.bsn._lrj
        method_2194() {
            return var42;
        },

        // 854 obf: bootstrap.bsn._vfl
        method_2195(): number {
            return var47;
        },

        // 854 obf: bootstrap.bsn._vfn
        method_2196(): number {
            return var48;
        },

        // 854 obf: bootstrap.bsn._vfo
        method_2197(arg0: number, arg1: number) {
            if (var60 === undefined || var60[arg0 - var45] === undefined) {
                return undefined;
            }
            return var60[arg0 - var45][arg1 - var46];
        },

        // 854 obf: bootstrap.bsn._vfp
        method_1957() {
            return var62;
        },

        // 854 obf: bootstrap.bsn._hex
        method_1491() {
            return var65;
        },

        // 854 obf: bootstrap.bsn._vfr
        method_1489() {
            return var66;
        },

        // 854 obf: bootstrap.bsn._lsh
        method_1839() {
            return var70;
        },

        // 854 obf: bootstrap.bsn._vft
        method_2198(): boolean {
            return var61 !== undefined && var61.method_1452() <= LODLevel.field_458;
        },

        // 854 obf: bootstrap.bsn._vfv
        method_2199(arg0: boolean): void {
            var71 = arg0;
        },

        // 854 obf: bootstrap.bsn._vfx
        method_2200(): boolean {
            return var71;
        },

        // 854 obf: bootstrap.bsn._vfz
        method_2201(): void {
            var72 = !var72;
        },

        // 854 obf: bootstrap.bsn._vga
        method_1845(): number {
            return var75++;
        },

        // 854 obf: bootstrap.bsn._vgb
        method_1988(arg0: number, arg1: unknown): void {
            var76[arg0] = arg1;
        },

        // 854 obf: bootstrap.bsn._vgd
        method_1989(arg0: number): void {
            var76[arg0] = undefined;
        },

        // 854 obf: bootstrap.bsn._vge
        method_2202(arg0: number) {
            return var76[arg0];
        }
    } as World;
    let var78: unknown = undefined;
    let var79: null | undefined = undefined;
    let var80:
        | {
              // 854 obf: bootstrap._vgi
              terrainLightingA: number;
              // 854 obf: bootstrap._vgk
              terrainLightingB: number;
              // 854 obf: bootstrap._bow
              worldMap3DViewLightingX: number;
              // 854 obf: bootstrap._boy
              worldMap3DViewLightingY: number;
              // 854 obf: bootstrap._bpa
              worldMap3DViewLightingZ: number;
              // 854 obf: bootstrap._tsb
              field_705: boolean;
          }
        | undefined = undefined;
    const method_7839 = (): boolean => {
        return var80 !== undefined;
    };

    const var82 = new Array<{ field_2683: MapSquare | undefined; field_2684: number; field_2685: number }>(0);

    let var83 = false;

    const var84 = MapEnvironmentSettings({ field_1868: true });
    const var85 = MapConstants.field_982 / 2;

    const var86 = vec3.create();
    const var87 = vec3.create();
    const var88 = mat4.create();
    let var89 = var88;
    const var90 = new Frustum();

    const var91 = mat4.create();

    const var92 = mat4.create();

    let var93 = MapConstants.field_91;

    let var94 = 0;

    const var95 = {
        width: -1,
        height: -1
    };
    const method_7840 = (arg0: number, arg1: number): void => {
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
        method_1762: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        method_1758: () => unknown;
    }>(50);
    let var131 = 0;
    const var132 = new Array<
        | {
              method_1762: () =>
                  | { method_1464: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              method_1758: () => unknown;
          }
        | undefined
    >(1e3);
    let var133 = 0;
    let var134 = true;
    let var135 = true;

    const var136 = Array<DrawableQueue>(RenderPassType.field_909);
    var136[RenderPassType.field_907] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_325] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_908] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_86] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_98] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_99] = new DrawableQueue(1e3, 50, 1e3);
    const var137 = new (
        DrawableQueueManager as (new (arg0: typeof var136, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var136, RenderPassType.field_908, DrawableQueue.field_2672.field_495);
    const var138 = new Array<{ method_1460: () => { method_1541: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var139 = 0;
    const var140 = 0;
    const var141 = 1;
    const var142 = 2;
    const var143 = new Array<unknown>(4);
    let var144 = 0;

    const var145 = MapConstants.field_982 * 16;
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

    const method_7841 = (): void => {
        const var1_2 = var1.method_2176();
        const var2 = var40.getBounds(var67 !== undefined);
        var45 = Math.floor(var2.displayMinX / MapConstants.field_993);
        var47 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.field_993);
        var57 = var47 - var45;
        var46 = Math.floor(var2.displayMinZ / MapConstants.field_993);
        var48 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.field_993);
        var58 = var48 - var46;
        if (var57 > var58) {
            var59 = var57;
        } else {
            var59 = var58;
        }
        var60 = new Array<(MapSquare | undefined)[]>(var57 + 1);
        var65 = new HeightMap({
            field_2667: var60,
            field_2668: var45,
            field_2669: var47,
            field_2670: var46,
            field_2671: var48
        });
        var66 = new LinkMap({
            field_2667: var60,
            field_2668: var45,
            field_2669: var47,
            field_2670: var46,
            field_2671: var48
        });
        for (let var3 = var45; var3 <= var47; var3++) {
            var60[var3 - var45] = new Array<MapSquare | undefined>(var58 + 1);
        }
    };

    const method_7842 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var40.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.field_91);
        for (let var3 = 0; var3 < MapConstants.field_91; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.field_980);
            for (let var4 = 0; var4 < MapConstants.field_980; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(MapConstants.field_980);
                for (let var5 = 0; var5 < MapConstants.field_980; var5++) {
                    const var6 = arg1 * MapConstants.field_980 + var4 - Math.floor(var1.displayMinX / MapConstants.field_981);
                    const var7 = arg2 * MapConstants.field_980 + var5 - Math.floor(var1.displayMinZ / MapConstants.field_981);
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
    if (arg0.sceneManager !== undefined && arg0.field_261 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_1662 !== undefined && arg0.field_1679 !== undefined && arg0.field_2677 !== undefined && arg0.field_732 !== undefined && arg0.field_2678 !== undefined) {
        var22 = arg0.sceneManager;
        var23 = arg0.field_261;
        var24 = arg0.js5ResourceProvider;
        var25 = arg0.field_1662;
        var26 = arg0.field_1679;
        var27 = arg0.field_2679;
        var40 = arg0.field_2677;
        var42 = arg0.field_732;
        var70 = arg0.field_2678 as
            | {
                  // 854 obf: bootstrap._xhw
                  field_1814: unknown;
              }
            | undefined;
        if (arg0.field_2680 !== undefined) {
            var67 = arg0.field_2680 as number[][][];
        }
        if (arg0.field_2681 !== undefined) {
            var44 = arg0.field_2681 as
                | {
                      // 854 obf: bootstrap._ecp
                      method_2224: () => unknown;
                  }
                | undefined;
        }
        method_7841();
    } else {
        throw new Error('1846 ');
    }

    var77.method_1987 = method_7839;

    // 854 obf: bootstrap.bsn._vgh
    var77.method_1950 = (arg0: boolean): void => {
        var82.length = 0;
        if (arg0 === true) {
            (var80 as
                | {
                      // 854 obf: bootstrap._vgi
                      terrainLightingA: number;
                      // 854 obf: bootstrap._vgk
                      terrainLightingB: number;
                      // 854 obf: bootstrap._bow
                      worldMap3DViewLightingX: number;
                      // 854 obf: bootstrap._boy
                      worldMap3DViewLightingY: number;
                      // 854 obf: bootstrap._bpa
                      worldMap3DViewLightingZ: number;
                      // 854 obf: bootstrap._tsb
                      field_705: boolean;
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
            (method_7863 as ((arg0: GraphNode | undefined) => void) & typeof method_7863)(var1.method_2176());
        } else {
            var80 = undefined;
        }
        LODConstants.method_1950(arg0);
        var74 = true;
        var83 = true;
    };

    // 854 obf: bootstrap.bsn._vgl
    var77.method_2203 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var80!.terrainLightingA = arg0;
        var80!.terrainLightingB = arg1;
        var80!.worldMap3DViewLightingX = arg2;
        var80!.worldMap3DViewLightingY = arg3;
        var80!.worldMap3DViewLightingZ = arg4;
        var80!.field_705 = true;
    };

    // 854 obf: bootstrap.bsn._vgn
    var77.method_2204 = () => {
        return var82;
    };

    // 854 obf: bootstrap.bsn._vgo
    var77.method_2205 = (): void => {
        var83 = true;
    };

    // 854 obf: bootstrap.bsn._ksf
    var77.getNear = (): number => {
        return var85;
    };

    // 854 obf: bootstrap.bsn._vgp
    var77.method_2206 = () => {
        return var88;
    };

    // 854 obf: bootstrap.bsn._vgq
    var77.method_2207 = () => {
        return var89;
    };

    // 854 obf: bootstrap.bsn._vgs
    var77.method_2091 = () => {
        return var91;
    };

    // 854 obf: bootstrap.bsn._vgu
    var77.method_2092 = () => {
        return var92;
    };

    // 854 obf: bootstrap.bsn._vgv
    var77.method_1838 = () => {
        return var90;
    };

    // 854 obf: bootstrap.bsn._vgx
    var77.method_1780 = (): number => {
        return var93;
    };

    // 854 obf: bootstrap.bsn._vgy
    var77.method_1711 = (): number => {
        return var94;
    };

    // 854 obf: bootstrap.bsn._vgz
    var77.method_1560 = () => {
        return var95;
    };

    // 854 obf: bootstrap.bsn._vha
    var77.method_2208 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var122 = arg0;
    };

    // 854 obf: bootstrap.bsn._vhb
    var77.method_2209 = (): number => {
        return var123;
    };

    // 854 obf: bootstrap.bsn._vhd
    var77.method_2210 = (): void => {
        var135 = !var135;
    };

    // 854 obf: bootstrap.bsn._vhe
    var77.method_2211 = (): boolean => {
        return var135;
    };

    // 854 obf: bootstrap.bsn._vhf
    var77.method_1562 = (arg0: {
        // 854 obf: bootstrap._fvh
        method_1460: () => { method_1541: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var138[var139++] = arg0;
    };

    // 854 obf: bootstrap.bsn._cld
    var77.method_1704 = () => {
        return var22.method_1704();
    };

    // 854 obf: bootstrap.bsn._vhg
    var77.method_2212 = (arg0?: unknown): void => {};

    // 854 obf: bootstrap.bsn._vhi
    var77.method_2213 = (): boolean => {
        return var147;
    };

    // 854 obf: bootstrap.bsn._vhk
    var77.method_2214 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var153 = arg0;
    };

    // 854 obf: bootstrap.bsn._vhm
    var77.method_2215 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var160 = arg0;
        var162 = arg3;
        var163 = arg4;
    };

    // 854 obf: bootstrap.bsn._vho
    var77.method_2216 = (
        arg0: number[][][],
        arg1: {
            // 854 obf: bootstrap._xhw
            field_1814: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('1844 ');
        }
        if (var67 === undefined) {
            throw new Error('1845 ');
        }
        var67 = arg0;
        var70 = arg1;
        for (let var1 = var45; var1 <= var47; var1++) {
            for (let var2 = var46; var2 <= var48; var2++) {
                const var3 = var60![var1 - var45][var2 - var46];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_7842(var67, var1, var2);
                if (!var3.method_1980(var4)) {
                    (var3.method_1982 as ((arg0: typeof var4) => void) & typeof var3.method_1982)(var4);
                }
            }
        }
    };

    // 854 obf: bootstrap.bsn._jl
    var77.method_302 = (): void => {
        var129?.method_128();
        var128?.method_128();
        var126?.method_128();
        var127?.method_128();
        var129 = var128 = var126 = var127 = null;
        for (let var1_2 = 0; var1_2 < var60!.length; var1_2++) {
            for (let var2 = 0; var2 < var60![var1_2].length; var2++) {
                if (var60![var1_2][var2] !== undefined) {
                    method_7861(var60![var1_2][var2]);
                }
            }
        }
        var60 = undefined;
        var1.method_64();
        for (let var3 = 0; var3 < var138.length; var3++) {
            var138[var3] = undefined;
        }
        var139 = 0;
        for (let var4 = 0; var4 < var132.length; var4++) {
            var132[var4] = undefined;
        }
        var131 = var133 = 0;
    };
    const var166 = var77.method_302;

    // 854 obf: bootstrap.bsn._beq
    var77.method_64 = (): void => {
        var166();
        method_7841();
    };

    // 854 obf: bootstrap.bsn._vhr
    var77.method_2217 = () => {
        const var1 = var42.method_699(EffectId.field_90);
        return var23.method_1237() && var1;
    };

    // 854 obf: bootstrap.bsn._rz
    var77.method_291 = (): void => {
        var42.method_291();
        if (!var77.method_2198()) {
            GameShell.method_1212(false);
        }
    };

    // 854 obf: bootstrap.bsn._vhs
    var77.method_2218 = (
        {
            method_2218(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_2217();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var129 === null || var129.getWidth() !== arg2 || var129.getHeight() !== arg3 || var129.method_1272() !== var1) {
                        if (var129 !== null) {
                            var129.method_128();
                        }
                        var129 = var23.method_320(arg2, arg3, true, false, var1);
                        var129.method_129();
                    }
                } else if (var129 !== null) {
                    var129.method_128();
                    var129 = null;
                }

                if (var128 === null || (arg0 && (var126 === null || var127 === null)) || var128.getWidth() !== arg2 || var128.getHeight() !== arg3 || var128.method_1272() !== var1) {
                    if (var128 !== null) {
                        var128.method_128();
                    }
                    if (var126 !== null) {
                        var126.method_128();
                    }
                    if (var127 !== null) {
                        var127.method_128();
                    }
                    var128 = var23.method_320(arg2, arg3, true, false, var1);
                    var128.method_129();
                    if (arg0) {
                        let var2 = arg2 * var124;
                        let var3 = arg3 * var124;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var126 = var23.method_320(var2, var3, true, false, var1);
                        var126.method_129();
                        var127 = var23.method_320(var2, var3, true, false, var1);
                        var127.method_129();
                    } else {
                        var126 = null;
                        var127 = null;
                    }
                }
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).method_2218;

    // 854 obf: bootstrap.bsn._jg
    var77.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 854 obf: bootstrap._ktk
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._ksz
                    method_1239: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._ksx
                    method_1238: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._ksf
                    getNear: () => number;

                    // 854 obf: bootstrap._ksh
                    getDistanceForLOD: () => number;

                    // 854 obf: bootstrap._ksc
                    getFieldOfView: () => number;

                    // 854 obf: bootstrap._ksd
                    getAspectRatio: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 854 obf: bootstrap.level
                    level: number;
                    // 854 obf: bootstrap._gxi
                    field_1468: number[];
                },
                arg4: number,
                arg5: {
                    // 854 obf: bootstrap.w
                    w: number;
                    // 854 obf: bootstrap._bwu
                    field_686: number;
                    // 854 obf: bootstrap.x
                    x: number;
                    // 854 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 854 obf: bootstrap.left
                    left: number;
                    // 854 obf: bootstrap._bsw
                    field_684: number;
                    // 854 obf: bootstrap.top
                    top: number;
                    // 854 obf: bootstrap._bsy
                    field_685: number;
                }
            ) {
                let var1_2: unknown;

                var134 = var135;
                const var2_2 = arg1 - var120;
                var120 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.field_686;
                const var5_2 = var3_2 / var4_2;
                method_7840(var3_2, var4_2);
                var93 = arg4;
                var94 = arg3.level;
                var139 = 0;
                var131 = var133 = 0;
                (EffectManager.method_704 as ((arg0: typeof var42) => void) & typeof EffectManager.method_704)(var42);
                const var6_2 = var42.method_608(EffectId.field_97);
                (var6_2 as { method_684: (arg0: boolean) => void }).method_684(var125);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = method_7839() ? new Array<unknown>(0) : var42.method_701();
                const sceneScale = method_7839() || var7_2 ? 1 : var23.getSceneScale(var3_2, var4_2, var42.method_699(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_2218 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_2218)(
                    var7_2,
                    (var8_2 as { length: number }).length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var91);
                arg2.method_1239(var86);
                arg2.method_1238(var87);
                const var9_2 = method_7839() ? var86[1] - 50 : arg2.getNear();
                const var10 = method_7839() ? var86[1] + 50 : arg2.getDistanceForLOD();
                if (var7_2) {
                    var123 = var124;
                    const var11 = var125 ? -0.5 : 0.5;
                    mat4.method_53(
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
                    mat4.method_52(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var89);
                } else {
                    var123 = 1;
                    mat4.method_52(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var88);
                    var89 = var88;
                }
                var90.method_87(var91, var88);
                mat4.method_24(var89, var91, var92);
                let var12 = arg1;
                if (SceneTimeOverride.method_2181() !== -1) {
                    var12 = SceneTimeOverride.method_2181();
                }
                const var13_2 = method_7859(arg0, arg3.field_1468, arg1);
                var144 = 0;
                var143[var144] = var90;
                var144++;
                let var14_2 = false;
                if (var61 !== undefined) {
                    if (var42.method_699(EffectId.field_87)) {
                        method_7844(var23, arg2.getFieldOfView(), arg2.getAspectRatio(var3_2, var4_2), arg2.getNear());
                        var143[var144] = var101;
                        var144++;
                    }
                    if (ReflectionManager.method_340()) {
                        var14_2 = method_7849(renderWidth, renderHeight, var86, var2_2);
                        if (var14_2) {
                            var143[var144] = var116;
                            var144++;
                        }
                    }
                }
                var1.method_2177(arg0, var143 as { method_89: (arg0: unknown) => void }[], undefined, var144, var140);
                (var146 as { minPoint: Float32Array }).minPoint[0] = arg3.field_1468[0] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[1] = arg3.field_1468[1] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[2] = arg3.field_1468[2] - var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_1468[0] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_1468[1] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_1468[2] + var145;
                (method_7843 as ((arg0: GraphNode | undefined) => void) & typeof method_7843)(var1.method_2176());
                const var15 = var42.method_608(EffectId.field_96);
                let var16 = false;
                if (var61 !== undefined) {
                    if (var42.method_699(EffectId.field_96) && (var1.method_74 as ((arg0_2: typeof var86, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.method_74>) & typeof var1.method_74)(var86, arg3.field_1468, arg0, 0)) {
                        vec3.set(arg3.field_1468, var35);
                        (
                            ScreenSpace.method_2089 as ((
                                arg0: typeof var35,
                                arg1: typeof var77,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_2089>) &
                                typeof ScreenSpace.method_2089
                        )(var35, var77, true);
                        var35[0] = ((var35[0] + 1) * var23.getCanvasWidth() * sceneScale) / 2;
                        var35[1] = ((var35[1] + 1) * var23.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_683: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_683(
                            var35[0],
                            var35[1],
                            100 * sceneScale,
                            var35[2]
                        );
                        var16 = true;
                    } else {
                        (var15 as { method_683: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_683(0, 0, 0, 0);
                    }
                    if (var42.method_699(EffectId.field_87)) {
                        method_7845(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_340()) {
                        method_7850(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_7839()) {
                        method_7857(arg3, arg2.getNear(), arg2.getDistanceForLOD());
                    }
                }
                (var1.method_1754 as ((arg0_2: typeof arg0, arg1: typeof var90, arg2: number) => void) & typeof var1.method_1754)(
                    arg0,
                    var90,
                    var141
                );
                let var17_2:
                    | {
                          // 854 obf: bootstrap._jf
                          method_612: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 854 obf: bootstrap._xkz
                                  method_699: (arg0: number) => unknown;

                                  // 854 obf: bootstrap._rz
                                  method_291: () => void;

                                  // 854 obf: bootstrap._krg
                                  method_608: (arg0: number) => unknown;

                                  // 854 obf: bootstrap._xlb
                                  method_701: () => unknown;

                                  // 854 obf: bootstrap._xkn
                                  method_693: () => unknown;

                                  // 854 obf: bootstrap._mqh
                                  method_122: (
                                      arg0: number,
                                      arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                                  ) => void;

                                  // 854 obf: bootstrap._mqj
                                  method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 854 obf: bootstrap._xkf
                                  method_688: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xki
                                  method_689: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xkj
                                  method_690: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xkl
                                  method_691: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xkm
                                  method_692: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: { method_87: (arg0: Float32Array, arg1: Float32Array) => void; method_72: (arg0: unknown) => unknown },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 854 obf: bootstrap._doq
                          method_512: (
                              arg0: {
                                  // 854 obf: bootstrap._xkz
                                  method_699: (arg0: number) => unknown;

                                  // 854 obf: bootstrap._rz
                                  method_291: () => void;

                                  // 854 obf: bootstrap._krg
                                  method_608: (arg0: number) => unknown;

                                  // 854 obf: bootstrap._xlb
                                  method_701: () => unknown;

                                  // 854 obf: bootstrap._xkn
                                  method_693: () => unknown;

                                  // 854 obf: bootstrap._mqh
                                  method_122: (
                                      arg0: number,
                                      arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                                  ) => void;

                                  // 854 obf: bootstrap._mqj
                                  method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 854 obf: bootstrap._xkf
                                  method_688: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xki
                                  method_689: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xkj
                                  method_690: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xkl
                                  method_691: (arg0: Float32Array, arg1: number) => void;

                                  // 854 obf: bootstrap._xkm
                                  method_692: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: { method_87: (arg0: Float32Array, arg1: Float32Array) => void; method_72: (arg0: unknown) => unknown },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_7839() && var42.method_699(EffectId.field_93)) {
                    var17_2 = var42.method_608(EffectId.field_93) as
                        | {
                              // 854 obf: bootstrap._jf
                              method_612: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 854 obf: bootstrap._xkz
                                      method_699: (arg0: number) => unknown;

                                      // 854 obf: bootstrap._rz
                                      method_291: () => void;

                                      // 854 obf: bootstrap._krg
                                      method_608: (arg0: number) => unknown;

                                      // 854 obf: bootstrap._xlb
                                      method_701: () => unknown;

                                      // 854 obf: bootstrap._xkn
                                      method_693: () => unknown;

                                      // 854 obf: bootstrap._mqh
                                      method_122: (
                                          arg0: number,
                                          arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                                      ) => void;

                                      // 854 obf: bootstrap._mqj
                                      method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 854 obf: bootstrap._xkf
                                      method_688: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xki
                                      method_689: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xkj
                                      method_690: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xkl
                                      method_691: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xkm
                                      method_692: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      method_87: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_72: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 854 obf: bootstrap._doq
                              method_512: (
                                  arg0: {
                                      // 854 obf: bootstrap._xkz
                                      method_699: (arg0: number) => unknown;

                                      // 854 obf: bootstrap._rz
                                      method_291: () => void;

                                      // 854 obf: bootstrap._krg
                                      method_608: (arg0: number) => unknown;

                                      // 854 obf: bootstrap._xlb
                                      method_701: () => unknown;

                                      // 854 obf: bootstrap._xkn
                                      method_693: () => unknown;

                                      // 854 obf: bootstrap._mqh
                                      method_122: (
                                          arg0: number,
                                          arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                                      ) => void;

                                      // 854 obf: bootstrap._mqj
                                      method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 854 obf: bootstrap._xkf
                                      method_688: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xki
                                      method_689: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xkj
                                      method_690: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xkl
                                      method_691: (arg0: Float32Array, arg1: number) => void;

                                      // 854 obf: bootstrap._xkm
                                      method_692: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      method_87: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_72: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_704 as ((arg0: typeof var42) => void) & typeof EffectManager.method_704)(var42);
                }
                const var18 = new ViewTransforms(var88, var91, var87, var86);
                const var19 = var42.method_699(EffectId.field_86);
                const var20 = var42.method_699(EffectId.field_98);
                const var21 = var42.method_699(EffectId.field_99);
                if (var134) {
                    var137.method_2185(RenderPassType.field_908);
                    var137.method_2182(RenderPassType.field_86, var19);
                    var137.method_2182(RenderPassType.field_98, var20);
                    var137.method_2182(RenderPassType.field_99, var21);
                    if (var17_2 !== undefined) {
                        var137.field_2666 = DrawableQueue.field_2672.field_495;
                        (
                            var17_2.method_612 as ((
                                arg0: typeof var137,
                                arg1: typeof var42,
                                arg2: typeof var90,
                                arg3: typeof var86,
                                arg4: boolean
                            ) => void) &
                                typeof var17_2.method_612
                        )(var137, var42, var90, var86, false);
                    }
                    method_4714(var137, arg0, arg3.field_1468, var18, var91, var88, var141, var12, arg4);
                    method_4713(var136[RenderPassType.field_908]);
                }
                let var22;
                let var23_2:
                    | {
                          // 854 obf: bootstrap._eio
                          method_322: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 854 obf: bootstrap._eio
                          method_322: () => Texture2D | undefined;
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
                var23.method_323(0, 0, renderWidth, renderHeight);
                var23.gl.clear(var23.gl.COLOR_BUFFER_BIT | var23.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var23.method_1291();
                    var23.method_432(0, 0, renderWidth * var123, renderHeight * var123);
                }
                if (var134) {
                    method_4710(var136[RenderPassType.field_908]);
                } else {
                    if (var17_2 !== undefined) {
                        (
                            var17_2.method_512 as ((arg0: typeof var42, arg1: typeof var90, arg2: typeof var86, arg3: boolean) => void) &
                                typeof var17_2.method_512
                        )(var42, var90, var86, false);
                    }
                    method_7855(arg0, arg3.field_1468, var18, var91, var88, var141, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_340() && var14_2) {
                    var23.method_1291();
                    ReflectionManager.method_343(var24 as { method_322: () => { method_130: () => unknown } });
                    (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                    var23.method_1293();
                }
                if (var134) {
                    method_4709(var136[RenderPassType.field_908]);
                    var136[RenderPassType.field_908].method_2189();
                } else {
                    method_7855(arg0, arg3.field_1468, var18, var91, var88, var141, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_7848(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var19) {
                    method_7846(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var20) {
                    method_7847(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.field_684;
                const var26 = var4_2 - arg6.top - arg6.field_685;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var23.method_1293();
                }
                if ((var8_2 as { length: number }).length === 0) {
                    (
                        var23.method_1299 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var23.method_1299
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while ((var8_2 as { length: number }).length > 0) {
                        const var29 = (var8_2 as { shift: () => unknown }).shift();

                        if (var7_2) {
                            var1_2 = var23_2!.method_322();
                            var7_2 = false;
                        } else {
                            var1_2 = (var8_2 as { length: number }).length % 2 === 0 ? var128!.method_322() : var129!.method_322();
                        }
                        if ((var8_2 as { length: number }).length > 0) {
                            (var29 as { method_512: (arg0: unknown, arg1: Framebuffer | null) => void }).method_512(
                                var1_2,
                                (var8_2 as { length: number }).length % 2 === 0 ? var129 : var128
                            );
                        } else {
                            (var29 as { method_512: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).method_512(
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
    method_7843 = (arg0) => {
        const var1 = arg0.method_1561();
        if (var1 !== undefined && !var1.method_72(var146 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.method_1762();
        if (var2_2 !== undefined && var2_2.method_1483 !== undefined) {
            var2_2.method_1483();
        }
        const var3 = arg0.method_853();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_7843(
                    var3[var4] as {
                        // 854 obf: bootstrap._gyb
                        method_1561: () => { method_72: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 854 obf: bootstrap._gyd
                        method_1762: () => { method_1483: () => void };

                        // 854 obf: bootstrap._gxx
                        method_853: () => unknown[];
                    }
                );
            }
        }
    };
    const var167: unknown[] = [];
    method_7844 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.method_52(arg1 / 2, arg2, arg3, MapConstants.field_994 * 0.5, var100);
        var102.method_87(var91, var100);
        var102.method_93(var105[0]);
        var102.method_92(var105[1]);
        var102.method_91(var105[2]);
        var102.method_90(var105[3]);
        var102.method_97(var105[4]);
        var102.method_96(var105[5]);
        var102.method_95(var105[6]);
        var102.method_94(var105[7]);
        (vec3.method_22 as ((arg0: typeof var107) => number[]) & typeof vec3.method_22)(var107);
        for (let var1 = 0; var1 < var105.length; var1++) {
            (vec3.add as ((arg0: typeof var107, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(var107, var105[var1]);
        }
        (vec3.scale as ((arg0: typeof var107, arg1: number) => number[]) & typeof vec3.scale)(var107, 1 / 8);
        const var2 = var42.method_693();
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof var108) => number[]) & typeof vec3.scale)(
            var2 as number[],
            MapConstants.field_994,
            var108
        );
        (vec3.add as ((arg0: typeof var107, arg1: typeof var108, arg2: typeof var21) => unknown[]) & typeof vec3.add)(
            var107,
            var108,
            var21
        );
        mat4.method_54(var21, var107, var103, var99);
        mat4.inverse(var99);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var105.length; var9++) {
            const var10 = var105[var9];
            mat4.method_40(var99, var10, var109);
            var3 = var109[0] < var3 ? var109[0] : var3;
            var6 = var109[0] > var6 ? var109[0] : var6;
            var4 = var109[1] < var4 ? var109[1] : var4;
            var7 = var109[1] > var7 ? var109[1] : var7;
            var5 = var109[2] < var5 ? var109[2] : var5;
            var8 = var109[2] > var8 ? var109[2] : var8;
        }
        const var11 = var42.method_608(EffectId.field_87);
        var34[0] = Math.abs(var6 - var3) / (var11 as { method_643: () => number }).method_643();
        var34[1] = Math.abs(var7 - var4) / (var11 as { method_643: () => number }).method_643();
        var3 = Math.floor(var3 / var34[0]) * var34[0];
        var4 = Math.floor(var4 / var34[1]) * var34[1];
        var6 = Math.floor(var6 / var34[0]) * var34[0];
        var7 = Math.floor(var7 / var34[1]) * var34[1];
        if (var23.method_624()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.field_994 * 2, var97);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_995 * 2, var8 + MapConstants.field_994 * 2, var97);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_995 * 2, var8, var98);
        mat4.inverse(var99);
        mat4.scale(var99, var104);
        mat4.inverse(var99);
        var101.method_87(var99, var98);
        (var11 as { method_646: (arg0: number) => void }).method_646(MapConstants.field_994 * 0.4);
        (var11 as { method_648: (arg0: number) => void }).method_648(
            MapConstants.field_994 * 0.5 - (var11 as { method_647: () => number }).method_647()
        );
    };

    method_7845 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.method_1754 as ((arg0_2: typeof arg0, arg1: typeof var101, arg2: number) => void) & typeof var1.method_1754)(
            arg0,
            var101,
            var141
        );
        var42.method_122(EffectId.field_87, {
            field_733: var99,
            field_734: var97
        });
        const var1_2 = new ViewTransforms(var97, var99, var87, var86);
        if (var134) {
            var137.method_2185(RenderPassType.field_907);
            method_4714(var137, arg0, arg1.field_1468, var1_2, var91, var88, var141, arg2, MapConstants.field_91);
            method_4713(var136[RenderPassType.field_907]);
            method_4711(var136[RenderPassType.field_907], true, true, true);
            var136[RenderPassType.field_907].method_2189();
        } else {
            method_7855(arg0, arg1.field_1468, var1_2, var91, var88, var141, arg2, MapConstants.field_91, true, true, true);
        }
        var42.method_124(EffectId.field_87);
    };

    method_7846 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_608(EffectId.field_86) as { method_679: () => unknown }).method_679();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1277: (arg0: unknown) => void }).method_1277(arg3);
        }
        var42.method_122(EffectId.field_86);
        if (var134) {
            method_4713(var136[RenderPassType.field_86]);
            method_4711(var136[RenderPassType.field_86], true, false, true);
            var136[RenderPassType.field_86].method_2189();
        } else {
            method_7855(arg0, arg1.field_1468, arg4, var91, var88, var141, arg2, MapConstants.field_91, true, false, true);
        }
        var42.method_124(EffectId.field_86, { projectionMatrix: var88 });
    };

    method_7847 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var121 = mat4.inverse(arg4.projectionMatrix, var121) as Float32Array<ArrayBuffer>;
        var42.method_122(EffectId.field_98, { field_731: var121 });
        if (var134) {
            method_4713(var136[RenderPassType.field_98]);
            method_4711(var136[RenderPassType.field_98], true, true, true);
            var136[RenderPassType.field_98].method_2189();
        } else {
            method_7855(arg0, arg1.field_1468, arg4, var91, var88, var141, arg2, MapConstants.field_91, true, false, true);
        }
        var42.method_124(EffectId.field_98, { projectionMatrix: var88 });
    };

    method_7848 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_608(EffectId.field_99) as { method_616: () => unknown }).method_616();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1277: (arg0: unknown) => void }).method_1277(arg3);
        }
        var42.method_122(EffectId.field_99);
        if (var134) {
            method_4713(var136[RenderPassType.field_99]);
            method_4711(var136[RenderPassType.field_99], true, true, true);
            var136[RenderPassType.field_99].method_2189();
        } else {
            method_7855(arg0, arg1.field_1468, arg4, var91, var88, var141, arg2, MapConstants.field_91, true, false, true);
        }
        var42.method_124(EffectId.field_99, { projectionMatrix: var88 });
    };

    method_7849 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_337(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.field_994) - var45;
        const var2 = Math.floor(arg2[2] / MapConstants.field_994) - var46;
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
                const var14 = var13.method_1962();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_1902()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_1906();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_1903(var90, var91, arg2);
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
        var118 = mat4.method_56(var117, -var110);
        mat4.method_45(var118, var87, var115);
        mat4.method_40(var118, var86, var119);
        mat4.method_24(var91, var118, var114);
        var116.method_87(var114, var88);
        return true;
    };

    method_7850 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_329(var110 - var111);
        ReflectionManager.method_331(var113);
        (var1.method_1754 as ((arg0_2: typeof arg0, arg1: typeof var116, arg2: number) => void) & typeof var1.method_1754)(
            arg0,
            var116,
            var141
        );
        ReflectionManager.method_341();
        let var1_2:
            | {
                  // 854 obf: bootstrap._uim
                  method_611: (arg0: number | undefined) => void;

                  // 854 obf: bootstrap._jf
                  method_612: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 854 obf: bootstrap._xkz
                          method_699: (arg0: number) => unknown;

                          // 854 obf: bootstrap._rz
                          method_291: () => void;

                          // 854 obf: bootstrap._krg
                          method_608: (arg0: number) => unknown;

                          // 854 obf: bootstrap._xlb
                          method_701: () => unknown;

                          // 854 obf: bootstrap._xkn
                          method_693: () => unknown;

                          // 854 obf: bootstrap._mqh
                          method_122: (
                              arg0: number,
                              arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                          ) => void;

                          // 854 obf: bootstrap._mqj
                          method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 854 obf: bootstrap._xkf
                          method_688: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xki
                          method_689: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xkj
                          method_690: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xkl
                          method_691: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xkm
                          method_692: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: Frustum,
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 854 obf: bootstrap._doq
                  method_512: (
                      arg0: {
                          // 854 obf: bootstrap._xkz
                          method_699: (arg0: number) => unknown;

                          // 854 obf: bootstrap._rz
                          method_291: () => void;

                          // 854 obf: bootstrap._krg
                          method_608: (arg0: number) => unknown;

                          // 854 obf: bootstrap._xlb
                          method_701: () => unknown;

                          // 854 obf: bootstrap._xkn
                          method_693: () => unknown;

                          // 854 obf: bootstrap._mqh
                          method_122: (
                              arg0: number,
                              arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                          ) => void;

                          // 854 obf: bootstrap._mqj
                          method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 854 obf: bootstrap._xkf
                          method_688: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xki
                          method_689: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xkj
                          method_690: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xkl
                          method_691: (arg0: Float32Array, arg1: number) => void;

                          // 854 obf: bootstrap._xkm
                          method_692: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: Frustum,
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var42.method_699(EffectId.field_93)) {
            var1_2 = var42.method_608(EffectId.field_93) as
                | {
                      // 854 obf: bootstrap._uim
                      method_611: (arg0: number | undefined) => void;

                      // 854 obf: bootstrap._jf
                      method_612: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 854 obf: bootstrap._xkz
                              method_699: (arg0: number) => unknown;

                              // 854 obf: bootstrap._rz
                              method_291: () => void;

                              // 854 obf: bootstrap._krg
                              method_608: (arg0: number) => unknown;

                              // 854 obf: bootstrap._xlb
                              method_701: () => unknown;

                              // 854 obf: bootstrap._xkn
                              method_693: () => unknown;

                              // 854 obf: bootstrap._mqh
                              method_122: (
                                  arg0: number,
                                  arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                              ) => void;

                              // 854 obf: bootstrap._mqj
                              method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 854 obf: bootstrap._xkf
                              method_688: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xki
                              method_689: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkj
                              method_690: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkl
                              method_691: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkm
                              method_692: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_87: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 854 obf: bootstrap._doq
                      method_512: (
                          arg0: {
                              // 854 obf: bootstrap._xkz
                              method_699: (arg0: number) => unknown;

                              // 854 obf: bootstrap._rz
                              method_291: () => void;

                              // 854 obf: bootstrap._krg
                              method_608: (arg0: number) => unknown;

                              // 854 obf: bootstrap._xlb
                              method_701: () => unknown;

                              // 854 obf: bootstrap._xkn
                              method_693: () => unknown;

                              // 854 obf: bootstrap._mqh
                              method_122: (
                                  arg0: number,
                                  arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                              ) => void;

                              // 854 obf: bootstrap._mqj
                              method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 854 obf: bootstrap._xkf
                              method_688: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xki
                              method_689: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkj
                              method_690: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkl
                              method_691: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkm
                              method_692: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_87: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var73 !== undefined && var73.method_1929() && var78 !== null && var79 !== null) {
                var2 = true;
                (var1_2!.method_611 as (arg0: typeof var78) => void)(var78);
            }
        }
        const var3 = new ViewTransforms(var88, var114, var115, var86);
        if (var134) {
            var137.method_2185(RenderPassType.field_325);
            if (var1_2 !== undefined) {
                var137.field_2666 = DrawableQueue.field_2672.field_495;
                var1_2.method_612(var137, var42, var116, var119, true);
            }
            method_4714(var137, arg0, arg1.field_1468, var3, var91, var88, var141, arg2, MapConstants.field_91);
            method_4713(var136[RenderPassType.field_325]);
            method_4711(var136[RenderPassType.field_325], true, true, true);
            var136[RenderPassType.field_325].method_2189();
        } else {
            if (var1_2 !== undefined) {
                var1_2.method_512(var42, var116, var119, true);
            }
            method_7855(arg0, arg1.field_1468, var3, var91, var88, var141, arg2, MapConstants.field_91, true, true, true);
        }
        if (var2) {
            var1_2 = var42.method_608(EffectId.field_93) as
                | {
                      // 854 obf: bootstrap._uim
                      method_611: (arg0: number | undefined) => void;

                      // 854 obf: bootstrap._jf
                      method_612: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 854 obf: bootstrap._xkz
                              method_699: (arg0: number) => unknown;

                              // 854 obf: bootstrap._rz
                              method_291: () => void;

                              // 854 obf: bootstrap._krg
                              method_608: (arg0: number) => unknown;

                              // 854 obf: bootstrap._xlb
                              method_701: () => unknown;

                              // 854 obf: bootstrap._xkn
                              method_693: () => unknown;

                              // 854 obf: bootstrap._mqh
                              method_122: (
                                  arg0: number,
                                  arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                              ) => void;

                              // 854 obf: bootstrap._mqj
                              method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 854 obf: bootstrap._xkf
                              method_688: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xki
                              method_689: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkj
                              method_690: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkl
                              method_691: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkm
                              method_692: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_87: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 854 obf: bootstrap._doq
                      method_512: (
                          arg0: {
                              // 854 obf: bootstrap._xkz
                              method_699: (arg0: number) => unknown;

                              // 854 obf: bootstrap._rz
                              method_291: () => void;

                              // 854 obf: bootstrap._krg
                              method_608: (arg0: number) => unknown;

                              // 854 obf: bootstrap._xlb
                              method_701: () => unknown;

                              // 854 obf: bootstrap._xkn
                              method_693: () => unknown;

                              // 854 obf: bootstrap._mqh
                              method_122: (
                                  arg0: number,
                                  arg1?: { field_733: Float32Array; field_734: Float32Array } | { field_731: Float32Array }
                              ) => void;

                              // 854 obf: bootstrap._mqj
                              method_124: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 854 obf: bootstrap._xkf
                              method_688: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xki
                              method_689: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkj
                              method_690: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkl
                              method_691: (arg0: Float32Array, arg1: number) => void;

                              // 854 obf: bootstrap._xkm
                              method_692: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_87: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_611(undefined);
        }
        ReflectionManager.method_348(arg3, arg4);
    };

    var77.method_1712 = function method_4706(arg0): boolean {
        const var1 = arg0.method_1079().method_1561();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.field_994);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.field_994);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.field_994);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.field_994);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1474(var7);
        _vhw: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.method_2197(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.method_1962();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.method_1887();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as (| { method_129: () => void; method_1889: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_128: () => void; method_612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_755: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { method_1892: () => unknown }).method_1892()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as (| { method_129: () => void; method_1889: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_128: () => void; method_612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_755: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.method_1079().method_1561();
                    const var16 = (
                        method_7851 as ((
                            arg0: {
                                // 854 obf: bootstrap._bzm
                                maxPoint: number[];
                                // 854 obf: bootstrap._bzk
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_7851
                    )(
                        var1 as {
                            // 854 obf: bootstrap._bzm
                            maxPoint: number[];
                            // 854 obf: bootstrap._bzk
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.field_982 * 20 * MapConstants.field_982 * 20);
                    if (var7) {
                        break _vhw;
                    }
                }
            }
        }
        if (!var7 && var6) {
            return false;
        }
        (arg0.method_1474 as ((arg0: typeof var7) => void) & typeof arg0.method_1474)(var7);
        return true;
    };

    method_7851 = (arg0, arg1): number => {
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

    var77.method_2219 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var42.method_608(EffectId.field_87);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_665: () => unknown }).method_665();
            if (var6 !== null) {
                var23.field_1369.method_1254(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var42.method_608(EffectId.field_86);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_678: () => unknown }).method_678();
            if (var8 !== null) {
                var23.field_1369.method_1253(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var42.method_608(EffectId.field_98);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_628: () => unknown }).method_628();
            if (var10 !== null) {
                var23.field_1369.method_1254(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var42.method_608(EffectId.field_99);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_615: () => unknown }).method_615();
            if (var12 !== null) {
                var23.field_1369.method_1253(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_350();
        if (var13 !== null) {
            var23.field_1369.method_1253(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var42.method_608(EffectId.field_90);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_507: () => unknown }).method_507();
            if (var15 !== null) {
                var23.field_1369.method_1253(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_508: () => unknown }).method_508();
            if (var16 !== null) {
                var23.field_1369.method_1253(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_509: () => unknown }).method_509();
            if (var17 !== null) {
                var23.field_1369.method_1253(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_510: () => unknown }).method_510();
            if (var18 !== null) {
                var23.field_1369.method_1253(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_4707(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4708(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4709(arg0: DrawableQueue): void {
        method_4707(arg0);
        method_4708(arg0);
    }

    function method_4710(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4711(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_4710(arg0);
        }
        if (arg2) {
            method_4707(arg0);
        }
        if (arg3) {
            method_4708(arg0);
        }
    }

    function method_4712(
        arg0: DrawableQueueManager,
        arg1: {
            // 854 obf: bootstrap._gyk
            method_1765: (arg0: number) => unknown;

            // 854 obf: bootstrap._gyd
            method_1762: () => {
                mainDraw: unknown;
                method_1475: () => unknown;
                method_1448: () => unknown;
                method_1467: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1469: () => unknown;
                method_1471: () => unknown;
                method_1464: () => number;
                method_612: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 854 obf: bootstrap._gza
            method_1758: () => unknown;

            // 854 obf: bootstrap._gzc
            method_1771: (arg0: unknown) => void;

            // 854 obf: bootstrap._gye
            method_1763: () => unknown;

            // 854 obf: bootstrap._gxx
            method_853: () => unknown[];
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
        if (arg1.method_1765(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.method_1762();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1753(var1.method_1475(), var1.method_1448(), arg9)) {
            const var2 = arg1.method_1758();
            arg1.method_1771(arg4.viewMatrix);
            var1.method_1467(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1469() && var1.method_1471()) {
                const var3 = var1.method_1464();
                arg0.drawEyeDepth = arg1.method_1763() as number;
                if ((var3 & DrawableSortFlags.field_1501) !== 0) {
                    const var4 = var1.method_1464();
                    arg0.field_2666 = DrawableQueue.field_2672.field_2674;
                    var1.method_612(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_1502) === DrawableSortFlags.field_1502 ? undefined : AlphaMode.field_497
                    );
                } else if ((var3 & DrawableSortFlags.field_1500) !== 0) {
                    arg0.field_2666 = DrawableQueue.field_2672.field_2673;
                    var1.method_612(arg0, arg4, var2, arg8, AlphaMode.field_497);
                }

                if ((var3 & DrawableSortFlags.field_1499) !== 0) {
                    arg0.field_2666 = DrawableQueue.field_2672.field_495;
                    var1.method_612(arg0, arg4, var2, arg8, AlphaMode.field_495);
                }
            }
        }
        const var5 = arg1.method_853();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_4712(
                    arg0,
                    var5[var6] as {
                        // 854 obf: bootstrap._gyk
                        method_1765: (arg0: number) => unknown;

                        // 854 obf: bootstrap._gyd
                        method_1762: () => {
                            mainDraw: unknown;
                            method_1475: () => unknown;
                            method_1448: () => unknown;
                            method_1467: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1469: () => unknown;
                            method_1471: () => unknown;
                            method_1464: () => number;
                            method_612: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 854 obf: bootstrap._gza
                        method_1758: () => unknown;

                        // 854 obf: bootstrap._gzc
                        method_1771: (arg0: unknown) => void;

                        // 854 obf: bootstrap._gye
                        method_1763: () => unknown;

                        // 854 obf: bootstrap._gxx
                        method_853: () => unknown[];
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

    method_7852 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_399 !== arg1.field_399) {
            return arg0.field_399 - arg1.field_399;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_7853 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_712 !== arg1.field_712) {
            return arg0.field_712 - arg1.field_712;
        }
        if (arg0.field_711 !== arg1.field_711) {
            return arg0.field_711 - arg1.field_711;
        }
        if (arg0.field_713 !== arg1.field_713) {
            return arg0.field_713 - arg1.field_713;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_399 !== arg1.field_399) {
            return arg0.field_399 - arg1.field_399;
        }
        return 0;
    };

    function method_4713(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_7852) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_7852);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_7853) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_7853
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_7853) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_7853
        );
    }

    function method_4714(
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
            method_4712 as ((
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
                typeof method_4712
        )(arg0, var1.method_2176(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_7854 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.method_1763() - arg1.method_1763();
    };

    method_7855 = (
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
                method_7856 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_7856
            )(arg0, var1.method_2176(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var130.length = var131;
            (
                var130.sort as ((arg0: typeof method_7854) => {
                    method_1762: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    method_1758: () => unknown;
                }[]) &
                    typeof var130.sort
            )(method_7854);
            for (let var1_2 = 0; var1_2 < var131; var1_2++) {
                var130[var1_2].method_1762().mainDraw(arg2, var130[var1_2].method_1758(), arg6, AlphaMode.field_497);
            }
            var131 = 0;
        }
        if (arg10) {
            var132.length = var133;
            (
                var132.sort as ((arg0: typeof method_7854) => (
                    | {
                          method_1762: () =>
                              | { method_1464: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          method_1758: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var132.sort
            )(method_7854);
            for (let var2 = 0; var2 < var133; var2++) {
                const var3 = (
                    var132[var2]!.method_1762() as (
                        | { method_1464: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { method_1464: () => unknown }
                ).method_1464();
                (
                    var132[var2]!.method_1762() as (
                        | { method_1464: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var132[var2]!.method_1758(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_1502) === DrawableSortFlags.field_1502 ? undefined : AlphaMode.field_497
                );
            }
            var133 = 0;
        }
    };

    const method_7856 = (
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gyk
            method_1765: (arg0: number) => unknown;

            // 854 obf: bootstrap._gyd
            method_1762: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1475: () => unknown;
                method_1448: () => unknown;
                method_1467: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1469: () => unknown;
                method_1471: () => unknown;
                method_1464: () => number;
            };

            // 854 obf: bootstrap._gza
            method_1758: () => unknown;

            // 854 obf: bootstrap._gzc
            method_1771: (arg0: unknown) => void;

            // 854 obf: bootstrap._gxx
            method_853: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.method_1765(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.method_1762();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1753(var1.method_1475(), var1.method_1448(), arg7)) {
            const var2 = arg1.method_1758();
            arg1.method_1771(arg2.viewMatrix);
            var1.method_1467(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1469() && var1.method_1471()) {
                const var3 = var1.method_1464();
                if ((var3 & DrawableSortFlags.field_1501) !== 0) {
                    var132[var133++] = arg1;
                } else if ((var3 & DrawableSortFlags.field_1500) !== 0) {
                    var130[var131++] = arg1;
                }

                if ((var3 & DrawableSortFlags.field_1499) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.field_495);
                }
            }
        }
        const var4 = arg1.method_853();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_7856(
                    arg0,
                    var4[var5] as {
                        // 854 obf: bootstrap._gyk
                        method_1765: (arg0: number) => unknown;

                        // 854 obf: bootstrap._gyd
                        method_1762: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1475: () => unknown;
                            method_1448: () => unknown;
                            method_1467: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1469: () => unknown;
                            method_1471: () => unknown;
                            method_1464: () => number;
                        };

                        // 854 obf: bootstrap._gza
                        method_1758: () => unknown;

                        // 854 obf: bootstrap._gzc
                        method_1771: (arg0: unknown) => void;

                        // 854 obf: bootstrap._gxx
                        method_853: () => unknown[];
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

    var77.method_2220 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number) => {
        var43 = arg1;
        if (var61 === undefined) {
            return;
        }
        const var1 = var61.method_1964();
        if (var1 === null) {
            return;
        }
        let var2 = (var1 as typeof var1 & { method_1943: (arg0: number, arg1: number) => unknown }).method_1943(
            Math.floor((arg0.field_1468[0] / MapConstants.field_995) % MapConstants.field_980),
            Math.floor((arg0.field_1468[2] / MapConstants.field_995) % MapConstants.field_980)
        );
        if (var2 === null) {
            return;
        }
        if (var43 !== undefined) {
            (var84.method_1299 as ((arg0: typeof var2) => void) & typeof var84.method_1299)(var2);
            var84.method_1938(var43 as class_90);
            var2 = var84;
        }
        if (
            !(
                var2 as {
                    method_1494: (arg0: {
                        // 854 obf: bootstrap._gbf
                        method_1929: () => boolean;

                        // 854 obf: bootstrap._gbt
                        method_1937: (
                            arg0: {
                                method_401: (arg0: unknown) => boolean;
                                method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                                method_402: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                            },
                            arg1: undefined
                        ) => unknown;

                        // 854 obf: bootstrap._gbe
                        method_1928: (
                            arg0: unknown,
                            arg1: {
                                method_401: (arg0: unknown) => boolean;
                                method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                                method_402: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                            }
                        ) => unknown;

                        // 854 obf: bootstrap._gau
                        method_1915: () => number;

                        // 854 obf: bootstrap._gbc
                        method_1927: (arg0: unknown) => void;
                    }) => unknown;
                }
            ).method_1494(var73)
        ) {
            (method_7858 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) & typeof method_7858)(
                var2,
                var73 === undefined,
                arg2,
                arg3,
                arg4
            );
            var73 = var2 as {
                // 854 obf: bootstrap._gbf
                method_1929: () => boolean;

                // 854 obf: bootstrap._gbt
                method_1937: (
                    arg0: {
                        method_401: (arg0: unknown) => boolean;
                        method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                        method_402: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                    },
                    arg1: undefined
                ) => unknown;

                // 854 obf: bootstrap._gbe
                method_1928: (
                    arg0: unknown,
                    arg1: {
                        method_401: (arg0: unknown) => boolean;
                        method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                        method_402: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                    }
                ) => unknown;

                // 854 obf: bootstrap._gau
                method_1915: () => number;

                // 854 obf: bootstrap._gbc
                method_1927: (arg0: unknown) => void;
            };
        }
    };

    method_7857 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var61!.method_1964();
        if (var1 !== null) {
            let var2 = (var1 as typeof var1 & { method_1943: (arg0: number, arg1: number) => unknown }).method_1943(
                Math.floor((arg0.field_1468[0] / MapConstants.field_995) % MapConstants.field_980),
                Math.floor((arg0.field_1468[2] / MapConstants.field_995) % MapConstants.field_980)
            );
            if (var2 !== null) {
                if (var43 !== undefined) {
                    (var84.method_1299 as ((arg0: typeof var2) => void) & typeof var84.method_1299)(var2);
                    var84.method_1938(var43 as class_90);
                    var2 = var84;
                }
            }
            if (
                var2 !== null &&
                (!(
                    var2 as typeof var2 & {
                        method_1494: (arg0: {
                            // 854 obf: bootstrap._gbf
                            method_1929: () => boolean;

                            // 854 obf: bootstrap._gbt
                            method_1937: (
                                arg0: {
                                    method_401: (arg0: unknown) => boolean;
                                    method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                                    method_402: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                                },
                                arg1: undefined
                            ) => unknown;

                            // 854 obf: bootstrap._gbe
                            method_1928: (
                                arg0: unknown,
                                arg1: {
                                    method_401: (arg0: unknown) => boolean;
                                    method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                                    method_402: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                                }
                            ) => unknown;

                            // 854 obf: bootstrap._gau
                            method_1915: () => number;

                            // 854 obf: bootstrap._gbc
                            method_1927: (arg0: unknown) => void;
                        }) => unknown;
                    }
                ).method_1494(var73) ||
                    var74)
            ) {
                (
                    method_7858 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) &
                        typeof method_7858
                )(var2, var73 === undefined, var28, arg1, arg2);
                var73 = var2 as {
                    // 854 obf: bootstrap._gbf
                    method_1929: () => boolean;

                    // 854 obf: bootstrap._gbt
                    method_1937: (
                        arg0: {
                            method_401: (arg0: unknown) => boolean;
                            method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                            method_402: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 854 obf: bootstrap._gbe
                    method_1928: (
                        arg0: unknown,
                        arg1: {
                            method_401: (arg0: unknown) => boolean;
                            method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };
                            method_402: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_112: () => unknown; g4: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 854 obf: bootstrap._gau
                    method_1915: () => number;

                    // 854 obf: bootstrap._gbc
                    method_1927: (arg0: unknown) => void;
                };
                var74 = false;
            }
        }
        if (var78 === null) {
            let var3: unknown = undefined;
            if (var44 !== undefined) {
                var3 = var44.method_2224();
            }
            var78 = (
                var73.method_1937 as ((arg0: typeof var24, arg1: typeof var3) => ReturnType<typeof var73.method_1937>) &
                    typeof var73.method_1937
            )(var24, var3);
            if (var78 !== null && var78 !== undefined) {
                const var4 = var42.method_608(EffectId.field_89);
                (var4 as { method_132: (arg0: {}) => void }).method_132(var78);
            }
        }
        if (var79 === null) {
            var79 = var73.method_1928(var25, var24) as null | undefined;
            if (var79 !== null && var79 !== undefined) {
                const var5 = var42.method_608(EffectId.field_93);
                (var5 as { method_610: (arg0: unknown, arg1: number) => void }).method_610(var79, var28);
            }
        }
        var16(arg1, arg2);
    };

    method_7858 = (arg0, arg1: boolean, arg2: number, arg3: number, arg4: number): void => {
        if (arg1) {
            arg2 = 0;
        }
        const var1 = arg0.method_1924();
        var42.method_688(
            new Float32Array([((var1 >> 24) & 255) / 255, ((var1 >> 16) & 255) / 255, ((var1 >> 8) & 255) / 255, (var1 & 255) / 255]),
            arg2
        );
        const var2 = arg0.method_418();
        let var3 = arg0.method_1923();
        var3 = (0.7 + 0.3) * var3;
        var42.method_689(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var3,
                (((var2 >> 16) & 255) / 255) * var3,
                (((var2 >> 8) & 255) / 255) * var3
            ]),
            arg2
        );
        const var4 = arg0.method_1911();
        var42.method_690(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var4,
                (((var2 >> 16) & 255) / 255) * var4,
                (((var2 >> 8) & 255) / 255) * var4
            ]),
            arg2
        );
        const var5 = arg0.method_1912();
        var42.method_691(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var5,
                (((var2 >> 16) & 255) / 255) * var5,
                (((var2 >> 8) & 255) / 255) * var5
            ]),
            arg2
        );
        const var6 = arg0.method_1913();
        var42.method_692(var6, arg2);
        const var7 = var42.method_608(EffectId.field_88);
        (var7 as { method_674: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_674(new Float32Array([0, 0, 0, 0]), arg2);
        (var7 as { method_673: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_673(
            LODConstants.method_1951(arg0.method_1915(), arg3, arg4),
            arg2
        );
        let var8: unknown = undefined;
        if (var44 !== undefined) {
            var8 = var44.method_2224();
        }
        var78 = (
            arg0.method_1937 as ((arg0_2: typeof var24, arg1: typeof var8) => ReturnType<typeof arg0.method_1937>) & typeof arg0.method_1937
        )(var24, var8);
        if (var78 !== null && var78 !== undefined) {
            const var9 = var42.method_608(EffectId.field_89);
            (var9 as { method_132: (arg0: {}) => void }).method_132(var78);
        }
        const var10 = var42.method_608(EffectId.field_90);
        (var10 as { method_511: (arg0: unknown[], arg1: number) => void }).method_511(
            [arg0.method_1918(), arg0.method_1917(), arg0.method_1925()],
            arg2
        );
        const var11 = var42.method_608(EffectId.field_91);
        (var11 as { method_671: (arg0: unknown[], arg1: number) => void }).method_671(
            [arg0.method_1930(), arg0.method_1931(), arg0.method_1932(), arg0.method_1933(), arg0.method_1934()],
            arg2
        );
        const var12 = var42.method_608(EffectId.field_92);
        (var12 as { method_621: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_621(
            arg0.method_1935(),
            arg0.method_1936(),
            arg2
        );
        var79 = arg0.method_1928(var25, var24) as null | undefined;
        if (var79 !== null && var79 !== undefined) {
            const var13 = var42.method_608(EffectId.field_93);
            (var13 as { method_610: (arg0: unknown, arg1: number) => void }).method_610(var79, arg2);
        }
    };

    var77.method_2221 = (arg0: number, arg1: number): void => {
        const var1 = var42.method_608(EffectId.field_88);
        if (var73 !== undefined) {
            (var1 as { method_673: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_673(
                LODConstants.method_1951(var73.method_1915(), arg0, arg1),
                var28
            );
        } else {
            (var1 as { method_673: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_673(
                LODConstants.method_1951(0, arg0, arg1),
                var28
            );
        }
    };
    var16 = var77.method_2221;

    // 854 obf: bootstrap.bsn._vif
    var77.method_2222 = (arg0: unknown): void => {
        if (var73 !== undefined) {
            var73.method_1927(arg0);
            var79 = null;
        }
    };

    // 854 obf: bootstrap.bsn._ise
    var77.method_2164 = (arg0: unknown, arg1: number, arg2: number[]) => {
        return method_7859(arg0, arg2, arg1);
    };
    method_7859 = (arg0: unknown, arg1: number[], arg2: number) => {
        if (arg1[0] === 0 && arg1[1] === 0 && arg1[2] === 0) {
            return;
        }
        var49 = -1;
        var50 = -1;
        var51 = -1;
        var52 = -1;
        if (var41 === null && var24.method_401(Js5Archive.field_681)) {
            const var1 = var24.method_403(Js5Archive.field_681);
            const var2 = var1.method_1013(var40.method_2191());
            if (var2 !== undefined) {
                const var3 = var24.method_402(Js5Archive.field_681, var2);
                if (var3) {
                    const var4 = var24.getFile(Js5Archive.field_681, var2, 0, Js5FetchPriority.field_463);
                    if (var4 !== undefined) {
                        const var5 = var4.method_112();
                        var41 = new Array<{ field_1577: CoordGrid; field_2682: unknown; members: boolean }>(
                            var5 as number | undefined as number
                        );
                        for (let var6 = 0; var6 < (var5 as number); var6++) {
                            var41[var6] = {
                                field_1577: new CoordGrid(var4.g4()),
                                field_2682: var4.method_112(),
                                members: var4.g1() === 1
                            };
                        }
                    }
                }
            } else {
                var41 = new Array<{ field_1577: CoordGrid; field_2682: unknown; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.field_995);
        const var8 = Math.floor(arg1[2] / MapConstants.field_995);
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
        const var13 = Math.floor(arg1[0] / MapConstants.field_994) - var45;
        const var14 = Math.floor(arg1[2] / MapConstants.field_994) - var46;
        const var15 = LODConstants.method_1946();
        let var16 = 0;
        if (var15 === LODLevel.field_729) {
            var16 = Math.floor(LODConstants.getDistanceForMax() / MapConstants.field_994);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.getDistanceForHigh() / MapConstants.field_994);
        } else if (var15 === LODLevel.field_458) {
            var16 = Math.floor(LODConstants.getDistanceForMedium() / MapConstants.field_994);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.getDistanceForLow() / MapConstants.field_994);
        } else if (var15 === LODLevel.field_975) {
            var16 = Math.floor(
                (LODConstants.getDistanceForMin as ((arg0: number) => number) & typeof LODConstants.getDistanceForMin)(arg1[1]) /
                    MapConstants.field_994
            );
        }

        if (method_7839()) {
            var16 = Math.max(var57, var58);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58;
        if (var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58) {
            if (!method_7860(var13, var14, arg0, var23, var24, var25, var26, arg1, 0, var16, var45 + var13, var46 + var14, var9, arg2)) {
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
                    // 854 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 854 obf: bootstrap.textContent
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
        _vik: for (let var19 = 1; var19 <= var16; var19++) {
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
                    if (!method_7860(var24_2, var14 + var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vik;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var58) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_7860(var25_2, var14 - var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vik;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var57) {
                for (let var26_2 = var22; var26_2 <= var23_2; var26_2++) {
                    if (!method_7860(var13 + var19, var26_2, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vik;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var57) {
                for (let var27 = var22; var27 <= var23_2; var27++) {
                    if (!method_7860(var13 - var19, var27, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vik;
                        }
                    }
                }
            }
        }
        for (let var28 = var52 + 1; var28 <= var56; var28++) {
            for (let var29 = var53; var29 <= var54; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var57 && var28 <= var58) {
                    method_7861(var60![var29][var28]);
                    var60![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var51 - 1; var30 >= var55; var30--) {
            for (let var31 = var53; var31 <= var54; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var57 && var30 <= var58) {
                    method_7861(var60![var31][var30]);
                    var60![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var50 + 1; var32 <= var54; var32++) {
            for (let var33 = var55; var33 <= var56; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var57 && var33 <= var58) {
                    method_7861(var60![var32][var33]);
                    var60![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var49 - 1; var34 >= var53; var34--) {
            for (let var35 = var55; var35 <= var56; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var57 && var35 <= var58) {
                    method_7861(var60![var34][var35]);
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
                        if (var41_2.method_1456()) {
                            var37++;
                        } else if (var41_2.method_1452() <= LODLevel.field_458) {
                            var38++;
                        }
                    }
                }
            }
        }
        var83 = false;
        if (method_7839()) {
            var80!.field_705 = false;
        }
        if (var11 === var10 && var69 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var69) + 'ms';
                const var43: {
                    // 854 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 854 obf: bootstrap.textContent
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

    const method_7860 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._mfp
            method_1237: () => unknown;

            // 854 obf: bootstrap._mjh
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 854 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 854 obf: bootstrap._mhm
            getCanvasWidth: () => number;

            // 854 obf: bootstrap._mho
            getCanvasHeight: () => number;

            // 854 obf: bootstrap._mjl
            bindOnscreenFramebuffer: (arg0: { method_1277: (arg0: null) => void } | null) => void;

            // 854 obf: bootstrap._mhx
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap._mhq
            method_1291: () => void;

            // 854 obf: bootstrap._mif
            method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: bootstrap._mhs
            method_1293: () => void;

            // 854 obf: bootstrap._gbw
            method_1299: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 854 obf: bootstrap._mfq
            method_624: () => unknown;
            // 854 obf: bootstrap._mhi
            field_1369: {
                method_1254: (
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
                method_1253: (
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
            // 854 obf: bootstrap._uco
            method_401: (arg0: unknown) => boolean;

            // 854 obf: bootstrap._qix
            method_403: (arg0: unknown) => { method_1013: (arg0: unknown) => unknown };

            // 854 obf: bootstrap._uct
            method_402: (arg0: unknown, arg1: unknown) => unknown;

            // 854 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2: number,
                arg3: number
            ) => { method_112: () => unknown; g4: () => number; g1: () => number };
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
                var3 = method_7842(var67, var45 + arg0, var46 + arg1);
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
            )(var1_2, var1.method_2176(), var77, var45 + arg0, var46 + arg1, var3);
            var1_2.method_1761(var2);
            var34[0] = (var45 + arg0) * MapConstants.field_994;
            var34[1] = 0;
            var34[2] = (var46 + arg1) * MapConstants.field_994;
            var1_2.method_1766(var34);
            (var1.method_2176()!.method_854 as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.method_854)(var1_2);
            if (method_7839()) {
                var2.method_1985(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.method_1079() as GraphNode;
        const var4 = var1_2.method_1561();
        let var5: number;
        if (method_7839()) {
            (var38 as { method_65: (arg0: unknown) => void }).method_65(var4);
            var38.scale(2);
            const var6 = var86[1] * var86[1];
            const var7 = !var90.method_72(var38 as { method_59: () => Float32Array; method_60: () => Float32Array });
            var5 = LODConstants.getWorldMapLODForDistance(var6, var7);
        } else {
            var5 = LODConstants.getLODForDistance((var4 as { method_78: (arg0: number[]) => number }).method_78(arg7));
        }
        var2.method_1455(var5);
        if (!var2.method_1456() || arg12 || var83 || (method_7839() && var80!.field_705 === true)) {
            const var8 = var2.method_1616(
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
                var70!.field_1814,
                var80
            );
            if (var8 && method_7839()) {
                var1_2.method_48(var34);
                var82.push({
                    field_2683: var2,
                    field_2684: var34[0],
                    field_2685: var34[2]
                });
                var2.method_1986();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_7861 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.method_302();
            const var1_2 = arg0.method_1079();
            (var1.method_2176()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 854 obf: bootstrap.bsn._vir
    var77.method_2223 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1460: () => { method_1541: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var139; var1++) {
            const var2 = var138[var1]!.method_1460();
            if (var2.method_1541(arg0, arg1)) {
                arg2.push(var138[var1]);
            }
        }
    };

    // 854 obf: bootstrap.bsn._vit
    var77.method_1707 = (
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: Float32Array;
            // 854 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_1844: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_1468;
        if (arg2) {
            var1 = var86;
        }
        const var2 = Math.floor(var1[0] / MapConstants.field_994) - var45;
        const var3 = Math.floor(var1[2] / MapConstants.field_994) - var46;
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
        if (var1[0] % MapConstants.field_994 > MapConstants.field_994 - MapConstants.field_982 * 8) {
            var6++;
        } else if (var1[0] % MapConstants.field_994 < MapConstants.field_982 * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.field_994 > MapConstants.field_994 - MapConstants.field_982 * 8) {
            var8++;
        } else if (var1[2] % MapConstants.field_994 < MapConstants.field_982 * 8) {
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
                if (var11 === undefined || var11.method_1454() > LODLevel.LOW || var11.method_1454() > LODConstants.method_1946()) {
                    continue;
                }
                const var12 = var11.method_1961();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if ((method_7862 as ((arg0: typeof arg1, arg1_2: number, arg2_2: unknown, arg3: unknown, arg4: typeof var1, arg5: typeof arg2) => boolean) & typeof method_7862)(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_7862 = (
        arg0: { method_1844: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_1526(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_1844(var86);
            if (var1 >= (MapConstants.field_994 / 2) * (MapConstants.field_994 / 2)) {
                return false;
            }
            if (!var90.method_72(arg2.method_89() as { method_59: () => Float32Array; method_60: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_1843(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_1844(arg4);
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

    var77.method_1795 = (arg0?: number[]) => {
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

    method_7863 = (arg0) => {
        const var1 = arg0.method_1762();
        if (var1 !== undefined && var1.method_300() === EntityType.field_1049) {
            arg0.method_48(var34);
            (
                var82.push as ((arg0: { field_2683: { method_300: () => number }; field_2684: number; field_2685: number }) => number) &
                    typeof var82.push
            )({
                field_2683: var1,
                field_2684: var34[0],
                field_2685: var34[2]
            });
            return;
        }
        const var2 = arg0.method_853();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_7863(
                    var2[var3] as {
                        // 854 obf: bootstrap._gyd
                        method_1762: () => { method_300: () => number };

                        // 854 obf: bootstrap._gys
                        method_48: (arg0: Float32Array) => void;

                        // 854 obf: bootstrap._gxx
                        method_853: () => unknown[];
                    }
                );
            }
        }
    };
    return var77;
};

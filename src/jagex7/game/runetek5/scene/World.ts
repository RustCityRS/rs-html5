import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { SceneManager } from './SceneManager';
import type { class_21 } from '../../../unidentified/class_21';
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

// 855 obf: bootstrap.bvw
export interface World {
    // 855 obf: bootstrap.bvw._vex
    method_2642: () => { method_1315: () => unknown };

    // 855 obf: bootstrap.bvw._vez
    method_2577: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        method_2785: () => string | null;
    };

    // 855 obf: bootstrap.bvw._vfb
    method_3193: () => { field_2091: CoordGrid; field_3416: unknown; members: boolean }[] | null;

    // 855 obf: bootstrap.bvw._vfd
    method_2376: () => unknown;

    // 855 obf: bootstrap.bvw._lro
    method_2387: () => EffectState;

    // 855 obf: bootstrap.bvw._vff
    method_3712: () => number;

    // 855 obf: bootstrap.bvw._vfg
    method_3713: () => number;

    // 855 obf: bootstrap.bvw._vfi
    method_2908: (arg0: number, arg1: number) => MapSquare | undefined;

    // 855 obf: bootstrap.bvw._vfk
    method_2585: () => number[];

    // 855 obf: bootstrap.bvw._hfj
    method_1330: () => unknown;

    // 855 obf: bootstrap.bvw._vfm
    method_1328: () => unknown;

    // 855 obf: bootstrap.bvw._lsj
    method_2399: () => { field_2466: unknown } | undefined;

    // 855 obf: bootstrap.bvw._vfo
    method_2488: () => boolean;

    // 855 obf: bootstrap.bvw._vfp
    method_3756: (arg0: boolean) => void;

    // 855 obf: bootstrap.bvw._vfr
    method_3933: () => boolean;

    // 855 obf: bootstrap.bvw._vft
    method_3934: () => void;

    // 855 obf: bootstrap.bvw._vfv
    method_2696: () => number;

    // 855 obf: bootstrap.bvw._vfx
    method_2757: (arg0: number, arg1: unknown) => void;

    // 855 obf: bootstrap.bvw._vfy
    method_2758: (arg0: number) => void;

    // 855 obf: bootstrap.bvw._vfz
    method_3935: (arg0: number) => unknown;

    // 855 obf: bootstrap.bvw._vga
    method_1324: () => boolean;

    // 855 obf: bootstrap.bvw._vgb
    method_2299: (arg0: boolean) => void;

    // 855 obf: bootstrap.bvw._vgg
    method_3757: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 855 obf: bootstrap.bvw._vgh
    method_3714: () => { field_3807: MapSquare | undefined; field_3808: number; field_3809: number }[];

    // 855 obf: bootstrap.bvw._vgi
    method_3558: () => void;

    // 855 obf: bootstrap.bvw._ksx
    getNear: () => number;

    // 855 obf: bootstrap.bvw._vgk
    method_1326: () => Float32Array;

    // 855 obf: bootstrap.bvw._vgl
    method_3936: () => Float32Array;

    // 855 obf: bootstrap.bvw._vgn
    method_1325: () => Float32Array;

    // 855 obf: bootstrap.bvw._vgo
    method_3664: () => Float32Array;

    // 855 obf: bootstrap.bvw._vgp
    method_2641: () => unknown;

    // 855 obf: bootstrap.bvw._vgq
    method_2584: () => number;

    // 855 obf: bootstrap.bvw._vgs
    method_1904: () => number;

    // 855 obf: bootstrap.bvw._vgu
    method_1905: () => { width: number; height: number };

    // 855 obf: bootstrap.bvw._vgv
    method_3937: (arg0: number) => void;

    // 855 obf: bootstrap.bvw._vgw
    method_3938: () => number;

    // 855 obf: bootstrap.bvw._vgx
    method_3939: () => void;

    // 855 obf: bootstrap.bvw._vgz
    method_3940: () => boolean;

    // 855 obf: bootstrap.bvw._vha
    method_1906: (arg0: {
        // 855 obf: bootstrap._fvj
        method_1824: () => { method_1799: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 855 obf: bootstrap.bvw._ckn
    method_1315: () => unknown;

    // 855 obf: bootstrap.bvw._vhc
    method_3941: (arg0?: unknown) => void;

    // 855 obf: bootstrap.bvw._vhd
    method_3942: () => boolean;

    // 855 obf: bootstrap.bvw._vhe
    method_3943: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 855 obf: bootstrap.bvw._vhg
    method_3944: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 855 obf: bootstrap.bvw._vhh
    method_3631: (
        arg0: number[][][],
        arg1: {
            // 855 obf: bootstrap._xhx
            field_2466: unknown;
        }
    ) => void;

    // 855 obf: bootstrap.bvw._jd
    method_93: () => void;

    // 855 obf: bootstrap.bvw._bel
    method_380: () => void;

    // 855 obf: bootstrap.bvw._vhm
    method_3945: () => unknown;

    // 855 obf: bootstrap.bvw._rw
    method_124: () => void;

    // 855 obf: bootstrap.bvw._vhn
    method_3946: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap.bvw._iu
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._kuc
            getViewMatrix: (arg0: Float32Array) => void;

            // 855 obf: bootstrap._ktt
            method_1513: (arg0: Float32Array) => void;

            // 855 obf: bootstrap._kts
            method_1512: (arg0: Float32Array) => void;

            // 855 obf: bootstrap._ksx
            getNear: () => number;

            // 855 obf: bootstrap._ktb
            getDistanceForLOD: () => number;

            // 855 obf: bootstrap._ksv
            getFieldOfView: () => number;

            // 855 obf: bootstrap._ksw
            getAspectRatio: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 855 obf: bootstrap.level
            level: number;
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg4: number,
        arg5: {
            // 855 obf: bootstrap.w
            w: number;
            // 855 obf: bootstrap._bwm
            field_134: number;
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 855 obf: bootstrap.left
            left: number;
            // 855 obf: bootstrap._bsj
            field_156: number;
            // 855 obf: bootstrap.top
            top: number;
            // 855 obf: bootstrap._bsk
            field_157: number;
        }
    ) => number | undefined;

    // 855 obf: bootstrap.bvw._vhr
    method_1907: (arg0: {
        method_1336: () => { method_1338: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1837: (arg0: boolean) => void;
    }) => boolean;

    // 855 obf: bootstrap.bvw._vhv
    method_3947: () => void;

    // 855 obf: bootstrap.bvw._vhw
    method_2377: (
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number
    ) => undefined;

    // 855 obf: bootstrap.bvw._via
    method_3559: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.bvw._vic
    method_3948: (arg0: unknown) => void;

    // 855 obf: bootstrap.bvw._isf
    method_2378: (arg0: unknown, arg1: number, arg2: number[]) => number | undefined;

    // 855 obf: bootstrap.bvw._vin
    method_1327: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1824: () => { method_1799: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 855 obf: bootstrap.bvw._vip
    method_1900: (
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: Float32Array;
            // 855 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_2695: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 855 obf: bootstrap.bvw._viq
    method_2603: (arg0?: number[]) => unknown[] | undefined;
}

// 855 obf: bootstrap.bvw
export const World = (arg0: {
    // 855 obf: bootstrap._ckv
    sceneManager: typeof SceneManager;
    // 855 obf: bootstrap._bi
    field_129: {
        method_1071: () => unknown;
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { method_1017: (arg0: null) => void } | null) => void;
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1083: () => void;
        method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1085: () => void;
        method_1091: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        method_513: () => unknown;
        field_1107: {
            method_479: (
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
            method_478: (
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
    // 855 obf: bootstrap._bj
    js5ResourceProvider: {
        method_153: (arg0: unknown) => boolean;
        method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
        method_154: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_142: () => unknown; g4: () => number; g1: () => number };
    };
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._ckr
    field_2016: typeof AssetBuilder;
    // 855 obf: bootstrap._irh
    field_4037: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        method_2785: () => unknown;
    };
    // 855 obf: bootstrap._eet
    field_822: {
        method_618: (arg0: number) => unknown;
        method_124: () => void;
        method_557: (arg0: number) => unknown;
        method_620: () => unknown;
        method_609: () => unknown;
        method_375: (arg0: number, arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }) => void;
        method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_604: (arg0: Float32Array, arg1: number) => void;
        method_605: (arg0: Float32Array, arg1: number) => void;
        method_606: (arg0: Float32Array, arg1: number) => void;
        method_607: (arg0: Float32Array, arg1: number) => void;
        method_608: (arg0: unknown, arg1: number) => void;
    };
    // 855 obf: bootstrap._irj
    field_4038: unknown;
    // 855 obf: bootstrap._cks
    field_3949: unknown;
    // 855 obf: bootstrap._iri
    field_3011: unknown;
    // 855 obf: bootstrap._irk
    field_4039: unknown;
}) => {
    let var1: SceneGraph;
    let method_7995: (arg0: {
        // 855 obf: bootstrap._gyd
        method_1338: () => { method_932: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 855 obf: bootstrap._gyg
        method_2191: () => { method_1846: () => void };

        // 855 obf: bootstrap._gxz
        method_1021: () => unknown[];
    }) => void;
    let method_7996: (
        arg0: {
            // 855 obf: bootstrap._mga
            method_1071: () => unknown;

            // 855 obf: bootstrap._mjo
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 855 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 855 obf: bootstrap._mhv
            getCanvasWidth: () => number;

            // 855 obf: bootstrap._mhw
            getCanvasHeight: () => number;

            // 855 obf: bootstrap._mjs
            bindOnscreenFramebuffer: (arg0: { method_1017: (arg0: null) => void } | null) => void;

            // 855 obf: bootstrap._mie
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap._mhy
            method_1083: () => void;

            // 855 obf: bootstrap._mil
            method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 855 obf: bootstrap._mhz
            method_1085: () => void;

            // 855 obf: bootstrap._gbw
            method_1091: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 855 obf: bootstrap._mgb
            method_513: () => unknown;
            // 855 obf: bootstrap._mhp
            field_1107: {
                method_479: (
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
                method_478: (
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
    let method_7997: (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg2: number
    ) => void;
    let method_7998: (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7999: (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_8000: (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_8001: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_8002: (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_8003: (
        arg0: {
            // 855 obf: bootstrap._bza
            maxPoint: number[];
            // 855 obf: bootstrap._byz
            minPoint: number[];
        },
        arg1: {
            // 855 obf: bootstrap._bza
            maxPoint: number[];
            // 855 obf: bootstrap._byz
            minPoint: number[];
        }
    ) => number;
    let method_8004: (
        arg0: {
            // 855 obf: bootstrap.priority
            priority: number;
            // 855 obf: bootstrap._bqi
            shaderTypeID: number;
            // 855 obf: bootstrap._dub
            field_749: number;
            // 855 obf: bootstrap._brl
            drawEyeDepth: number;
        },
        arg1: {
            // 855 obf: bootstrap.priority
            priority: number;
            // 855 obf: bootstrap._bqi
            shaderTypeID: number;
            // 855 obf: bootstrap._dub
            field_749: number;
            // 855 obf: bootstrap._brl
            drawEyeDepth: number;
        }
    ) => number;
    let method_8005: (
        arg0: {
            // 855 obf: bootstrap._brl
            drawEyeDepth: number;
            // 855 obf: bootstrap._paw
            field_812: number;
            // 855 obf: bootstrap._gaj
            field_811: number;
            // 855 obf: bootstrap._gak
            field_813: number;
            // 855 obf: bootstrap._bqi
            shaderTypeID: number;
            // 855 obf: bootstrap._dub
            field_749: number;
        },
        arg1: {
            // 855 obf: bootstrap._brl
            drawEyeDepth: number;
            // 855 obf: bootstrap._paw
            field_812: number;
            // 855 obf: bootstrap._gaj
            field_811: number;
            // 855 obf: bootstrap._gak
            field_813: number;
            // 855 obf: bootstrap._bqi
            shaderTypeID: number;
            // 855 obf: bootstrap._dub
            field_749: number;
        }
    ) => number;
    let method_8007: (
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
    let method_8009: (
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_8010: (
        arg0: {
            method_2712: () => number;
            method_68: () => number;
            method_2711: () => number;
            method_2699: () => number;
            method_2700: () => number;
            method_2701: () => unknown;
            method_2703: () => number;
            method_2724: (
                arg0: {
                    method_153: (arg0: unknown) => boolean;
                    method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                    method_154: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                },
                arg1: undefined
            ) => unknown;
            method_2706: () => unknown;
            method_2705: () => unknown;
            method_2713: () => unknown;
            method_2717: () => unknown;
            method_2718: () => unknown;
            method_2719: () => unknown;
            method_2720: () => unknown;
            method_2721: () => unknown;
            method_2722: () => unknown;
            method_2723: () => unknown;
            method_2715: (
                arg0: unknown,
                arg1: {
                    method_153: (arg0: unknown) => boolean;
                    method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                    method_154: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                }
            ) => unknown;
        },
        arg1: boolean,
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let var16: (arg0: number, arg1: number) => void;
    let method_8011: (arg0: unknown, arg1: number[], arg2: number) => number | undefined;
    let method_8013: (arg0?: MapSquare) => void;
    let method_8014: (
        arg0: { method_2695: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_2550: (arg0: unknown) => unknown;
            method_2695: (arg0: Float32Array) => number;
            method_976: () => unknown;
            method_2694: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_8015: (arg0: {
        // 855 obf: bootstrap._gyg
        method_2191: () => { method_89: () => number };

        // 855 obf: bootstrap._gzb
        method_343: (arg0: Float32Array) => void;

        // 855 obf: bootstrap._gxz
        method_1021: () => unknown[];
    }) => void;

    let var21: Float32Array;

    let var22: {
        // 855 obf: bootstrap._ckn
        method_1315: () => unknown;
    };

    let var23: {
        // 855 obf: bootstrap._mga
        method_1071: () => unknown;

        // 855 obf: bootstrap._mjo
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 855 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 855 obf: bootstrap._mhv
        getCanvasWidth: () => number;

        // 855 obf: bootstrap._mhw
        getCanvasHeight: () => number;

        // 855 obf: bootstrap._mjs
        bindOnscreenFramebuffer: (arg0: { method_1017: (arg0: null) => void } | null) => void;

        // 855 obf: bootstrap._mie
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 855 obf: bootstrap._mhy
        method_1083: () => void;

        // 855 obf: bootstrap._mil
        method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 855 obf: bootstrap._mhz
        method_1085: () => void;

        // 855 obf: bootstrap._gbw
        method_1091: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 855 obf: bootstrap._mgb
        method_513: () => unknown;
        // 855 obf: bootstrap._mhp
        field_1107: {
            method_479: (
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
            method_478: (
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
        // 855 obf: bootstrap._ucr
        method_153: (arg0: unknown) => boolean;

        // 855 obf: bootstrap._qjd
        method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };

        // 855 obf: bootstrap._ucw
        method_154: (arg0: unknown, arg1: unknown) => unknown;

        // 855 obf: bootstrap.getFile
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_142: () => unknown; g4: () => number; g1: () => number };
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
        // 855 obf: bootstrap._nzx
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 855 obf: bootstrap._wfr
        method_2785: () => unknown;
    };

    let var41: { field_2091: CoordGrid; field_3416: unknown; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var42: {
        // 855 obf: bootstrap._xlb
        method_618: (arg0: number) => unknown;

        // 855 obf: bootstrap._rw
        method_124: () => void;

        // 855 obf: bootstrap._krv
        method_557: (arg0: number) => unknown;

        // 855 obf: bootstrap._xld
        method_620: () => unknown;

        // 855 obf: bootstrap._xkr
        method_609: () => unknown;

        // 855 obf: bootstrap._mqu
        method_375: (arg0: number, arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }) => void;

        // 855 obf: bootstrap._mqw
        method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 855 obf: bootstrap._xkh
        method_604: (arg0: Float32Array, arg1: number) => void;

        // 855 obf: bootstrap._xkj
        method_605: (arg0: Float32Array, arg1: number) => void;

        // 855 obf: bootstrap._xkl
        method_606: (arg0: Float32Array, arg1: number) => void;

        // 855 obf: bootstrap._xkn
        method_607: (arg0: Float32Array, arg1: number) => void;

        // 855 obf: bootstrap._xkp
        method_608: (arg0: unknown, arg1: number) => void;
    };

    let var43: unknown;
    let var44:
        | {
              // 855 obf: bootstrap._ebz
              method_3542: () => unknown;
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
              // 855 obf: bootstrap._xhx
              field_2466: unknown;
          }
        | undefined = undefined;

    let var71 = false;

    let var72 = false;

    let var73: {
        // 855 obf: bootstrap._gbh
        method_2716: () => boolean;

        // 855 obf: bootstrap._gbt
        method_2724: (
            arg0: {
                method_153: (arg0: unknown) => boolean;
                method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                method_154: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 855 obf: bootstrap._gbf
        method_2715: (
            arg0: unknown,
            arg1: {
                method_153: (arg0: unknown) => boolean;
                method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                method_154: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 855 obf: bootstrap._gav
        method_2703: () => number;

        // 855 obf: bootstrap._gbd
        method_2248: (arg0: unknown) => void;
    };
    let var74 = false;
    let var75 = 0;

    const var76: Record<number, unknown> = {};

    const var77 = {
        // 855 obf: bootstrap.bvw._vex
        method_2642() {
            return var22;
        },

        // 855 obf: bootstrap.bvw._vez
        method_2577() {
            return var40;
        },

        // 855 obf: bootstrap.bvw._vfb
        method_3193() {
            return var41;
        },

        // 855 obf: bootstrap.bvw._vfd
        method_2376() {
            return var1.method_3931();
        },

        // 855 obf: bootstrap.bvw._lro
        method_2387() {
            return var42;
        },

        // 855 obf: bootstrap.bvw._vff
        method_3712(): number {
            return var47;
        },

        // 855 obf: bootstrap.bvw._vfg
        method_3713(): number {
            return var48;
        },

        // 855 obf: bootstrap.bvw._vfi
        method_2908(arg0: number, arg1: number) {
            if (var60 === undefined || var60[arg0 - var45] === undefined) {
                return undefined;
            }
            return var60[arg0 - var45][arg1 - var46];
        },

        // 855 obf: bootstrap.bvw._vfk
        method_2585() {
            return var62;
        },

        // 855 obf: bootstrap.bvw._hfj
        method_1330() {
            return var65;
        },

        // 855 obf: bootstrap.bvw._vfm
        method_1328() {
            return var66;
        },

        // 855 obf: bootstrap.bvw._lsj
        method_2399() {
            return var70;
        },

        // 855 obf: bootstrap.bvw._vfo
        method_2488(): boolean {
            return var61 !== undefined && var61.method_1816() <= LODLevel.field_84;
        },

        // 855 obf: bootstrap.bvw._vfp
        method_3756(arg0: boolean): void {
            var71 = arg0;
        },

        // 855 obf: bootstrap.bvw._vfr
        method_3933(): boolean {
            return var71;
        },

        // 855 obf: bootstrap.bvw._vft
        method_3934(): void {
            var72 = !var72;
        },

        // 855 obf: bootstrap.bvw._vfv
        method_2696(): number {
            return var75++;
        },

        // 855 obf: bootstrap.bvw._vfx
        method_2757(arg0: number, arg1: unknown): void {
            var76[arg0] = arg1;
        },

        // 855 obf: bootstrap.bvw._vfy
        method_2758(arg0: number): void {
            var76[arg0] = undefined;
        },

        // 855 obf: bootstrap.bvw._vfz
        method_3935(arg0: number) {
            return var76[arg0];
        }
    } as World;
    let var78: unknown = undefined;
    let var79: null | undefined = undefined;
    let var80:
        | {
              // 855 obf: bootstrap._vgd
              terrainLightingA: number;
              // 855 obf: bootstrap._vgf
              terrainLightingB: number;
              // 855 obf: bootstrap._boq
              worldMap3DViewLightingX: number;
              // 855 obf: bootstrap._bos
              worldMap3DViewLightingY: number;
              // 855 obf: bootstrap._bot
              worldMap3DViewLightingZ: number;
              // 855 obf: bootstrap._trh
              field_858: boolean;
          }
        | undefined = undefined;
    const method_7991 = (): boolean => {
        return var80 !== undefined;
    };

    const var82 = new Array<{ field_3807: MapSquare | undefined; field_3808: number; field_3809: number }>(0);

    let var83 = false;

    const var84 = MapEnvironmentSettings({ field_2971: true });
    const var85 = MapConstants.field_1418 / 2;

    const var86 = vec3.create();
    const var87 = vec3.create();
    const var88 = mat4.create();
    let var89 = var88;
    const var90 = new Frustum();

    const var91 = mat4.create();

    const var92 = mat4.create();

    let var93 = MapConstants.field_722;

    let var94 = 0;

    const var95 = {
        width: -1,
        height: -1
    };
    const method_7992 = (arg0: number, arg1: number): void => {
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
        method_2191: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        method_2187: () => unknown;
    }>(50);
    let var131 = 0;
    const var132 = new Array<
        | {
              method_2191: () =>
                  | { method_1828: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              method_2187: () => unknown;
          }
        | undefined
    >(1e3);
    let var133 = 0;
    let var134 = true;
    let var135 = true;

    const var136 = Array<DrawableQueue>(RenderPassType.field_998);
    var136[RenderPassType.field_996] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_644] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_997] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_628] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_724] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_649] = new DrawableQueue(1e3, 50, 1e3);
    const var137 = new (
        DrawableQueueManager as (new (arg0: typeof var136, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var136, RenderPassType.field_997, DrawableQueue.field_4027.field_45);
    const var138 = new Array<{ method_1824: () => { method_1799: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var139 = 0;
    const var140 = 0;
    const var141 = 1;
    const var142 = 2;
    const var143 = new Array<unknown>(4);
    let var144 = 0;

    const var145 = MapConstants.field_1418 * 16;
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

    const method_7993 = (): void => {
        const var1_2 = var1.method_3931();
        const var2 = var40.getBounds(var67 !== undefined);
        var45 = Math.floor(var2.displayMinX / MapConstants.field_1429);
        var47 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.field_1429);
        var57 = var47 - var45;
        var46 = Math.floor(var2.displayMinZ / MapConstants.field_1429);
        var48 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.field_1429);
        var58 = var48 - var46;
        if (var57 > var58) {
            var59 = var57;
        } else {
            var59 = var58;
        }
        var60 = new Array<(MapSquare | undefined)[]>(var57 + 1);
        var65 = new HeightMap({
            field_4032: var60,
            field_4033: var45,
            field_4034: var47,
            field_4035: var46,
            field_4036: var48
        });
        var66 = new LinkMap({
            field_4032: var60,
            field_4033: var45,
            field_4034: var47,
            field_4035: var46,
            field_4036: var48
        });
        for (let var3 = var45; var3 <= var47; var3++) {
            var60[var3 - var45] = new Array<MapSquare | undefined>(var58 + 1);
        }
    };

    const method_7994 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var40.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.field_722);
        for (let var3 = 0; var3 < MapConstants.field_722; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.field_1416);
            for (let var4 = 0; var4 < MapConstants.field_1416; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(MapConstants.field_1416);
                for (let var5 = 0; var5 < MapConstants.field_1416; var5++) {
                    const var6 = arg1 * MapConstants.field_1416 + var4 - Math.floor(var1.displayMinX / MapConstants.field_1417);
                    const var7 = arg2 * MapConstants.field_1416 + var5 - Math.floor(var1.displayMinZ / MapConstants.field_1417);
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
    if (arg0.sceneManager !== undefined && arg0.field_129 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_1634 !== undefined && arg0.field_2016 !== undefined && arg0.field_4037 !== undefined && arg0.field_822 !== undefined && arg0.field_4038 !== undefined) {
        var22 = arg0.sceneManager;
        var23 = arg0.field_129;
        var24 = arg0.js5ResourceProvider;
        var25 = arg0.field_1634;
        var26 = arg0.field_2016;
        var27 = arg0.field_3949;
        var40 = arg0.field_4037;
        var42 = arg0.field_822;
        var70 = arg0.field_4038 as
            | {
                  // 855 obf: bootstrap._xhx
                  field_2466: unknown;
              }
            | undefined;
        if (arg0.field_3011 !== undefined) {
            var67 = arg0.field_3011 as number[][][];
        }
        if (arg0.field_4039 !== undefined) {
            var44 = arg0.field_4039 as
                | {
                      // 855 obf: bootstrap._ebz
                      method_3542: () => unknown;
                  }
                | undefined;
        }
        method_7993();
    } else {
        throw new Error('1637 ');
    }

    var77.method_1324 = method_7991;

    // 855 obf: bootstrap.bvw._vgb
    var77.method_2299 = (arg0: boolean): void => {
        var82.length = 0;
        if (arg0 === true) {
            (var80 as
                | {
                      // 855 obf: bootstrap._vgd
                      terrainLightingA: number;
                      // 855 obf: bootstrap._vgf
                      terrainLightingB: number;
                      // 855 obf: bootstrap._boq
                      worldMap3DViewLightingX: number;
                      // 855 obf: bootstrap._bos
                      worldMap3DViewLightingY: number;
                      // 855 obf: bootstrap._bot
                      worldMap3DViewLightingZ: number;
                      // 855 obf: bootstrap._trh
                      field_858: boolean;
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
            (method_8015 as ((arg0: GraphNode | undefined) => void) & typeof method_8015)(var1.method_3931());
        } else {
            var80 = undefined;
        }
        LODConstants.method_2299(arg0);
        var74 = true;
        var83 = true;
    };

    // 855 obf: bootstrap.bvw._vgg
    var77.method_3757 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var80!.terrainLightingA = arg0;
        var80!.terrainLightingB = arg1;
        var80!.worldMap3DViewLightingX = arg2;
        var80!.worldMap3DViewLightingY = arg3;
        var80!.worldMap3DViewLightingZ = arg4;
        var80!.field_858 = true;
    };

    // 855 obf: bootstrap.bvw._vgh
    var77.method_3714 = () => {
        return var82;
    };

    // 855 obf: bootstrap.bvw._vgi
    var77.method_3558 = (): void => {
        var83 = true;
    };

    // 855 obf: bootstrap.bvw._ksx
    var77.getNear = (): number => {
        return var85;
    };

    // 855 obf: bootstrap.bvw._vgk
    var77.method_1326 = () => {
        return var88;
    };

    // 855 obf: bootstrap.bvw._vgl
    var77.method_3936 = () => {
        return var89;
    };

    // 855 obf: bootstrap.bvw._vgn
    var77.method_1325 = () => {
        return var91;
    };

    // 855 obf: bootstrap.bvw._vgo
    var77.method_3664 = () => {
        return var92;
    };

    // 855 obf: bootstrap.bvw._vgp
    var77.method_2641 = () => {
        return var90;
    };

    // 855 obf: bootstrap.bvw._vgq
    var77.method_2584 = (): number => {
        return var93;
    };

    // 855 obf: bootstrap.bvw._vgs
    var77.method_1904 = (): number => {
        return var94;
    };

    // 855 obf: bootstrap.bvw._vgu
    var77.method_1905 = () => {
        return var95;
    };

    // 855 obf: bootstrap.bvw._vgv
    var77.method_3937 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var122 = arg0;
    };

    // 855 obf: bootstrap.bvw._vgw
    var77.method_3938 = (): number => {
        return var123;
    };

    // 855 obf: bootstrap.bvw._vgx
    var77.method_3939 = (): void => {
        var135 = !var135;
    };

    // 855 obf: bootstrap.bvw._vgz
    var77.method_3940 = (): boolean => {
        return var135;
    };

    // 855 obf: bootstrap.bvw._vha
    var77.method_1906 = (arg0: {
        // 855 obf: bootstrap._fvj
        method_1824: () => { method_1799: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var138[var139++] = arg0;
    };

    // 855 obf: bootstrap.bvw._ckn
    var77.method_1315 = () => {
        return var22.method_1315();
    };

    // 855 obf: bootstrap.bvw._vhc
    var77.method_3941 = (arg0?: unknown): void => {};

    // 855 obf: bootstrap.bvw._vhd
    var77.method_3942 = (): boolean => {
        return var147;
    };

    // 855 obf: bootstrap.bvw._vhe
    var77.method_3943 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var153 = arg0;
    };

    // 855 obf: bootstrap.bvw._vhg
    var77.method_3944 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var160 = arg0;
        var162 = arg3;
        var163 = arg4;
    };

    // 855 obf: bootstrap.bvw._vhh
    var77.method_3631 = (
        arg0: number[][][],
        arg1: {
            // 855 obf: bootstrap._xhx
            field_2466: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('1635 ');
        }
        if (var67 === undefined) {
            throw new Error('1636 ');
        }
        var67 = arg0;
        var70 = arg1;
        for (let var1 = var45; var1 <= var47; var1++) {
            for (let var2 = var46; var2 <= var48; var2++) {
                const var3 = var60![var1 - var45][var2 - var46];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_7994(var67, var1, var2);
                if (!var3.method_2750(var4)) {
                    (var3.method_2752 as ((arg0: typeof var4) => void) & typeof var3.method_2752)(var4);
                }
            }
        }
    };

    // 855 obf: bootstrap.bvw._jd
    var77.method_93 = (): void => {
        var129?.method_91();
        var128?.method_91();
        var126?.method_91();
        var127?.method_91();
        var129 = var128 = var126 = var127 = null;
        for (let var1_2 = 0; var1_2 < var60!.length; var1_2++) {
            for (let var2 = 0; var2 < var60![var1_2].length; var2++) {
                if (var60![var1_2][var2] !== undefined) {
                    method_8013(var60![var1_2][var2]);
                }
            }
        }
        var60 = undefined;
        var1.method_380();
        for (let var3 = 0; var3 < var138.length; var3++) {
            var138[var3] = undefined;
        }
        var139 = 0;
        for (let var4 = 0; var4 < var132.length; var4++) {
            var132[var4] = undefined;
        }
        var131 = var133 = 0;
    };
    const var166 = var77.method_93;

    // 855 obf: bootstrap.bvw._bel
    var77.method_380 = (): void => {
        var166();
        method_7993();
    };

    // 855 obf: bootstrap.bvw._vhm
    var77.method_3945 = () => {
        const var1 = var42.method_618(EffectId.field_744);
        return var23.method_1071() && var1;
    };

    // 855 obf: bootstrap.bvw._rw
    var77.method_124 = (): void => {
        var42.method_124();
        if (!var77.method_2488()) {
            GameShell.method_300(false);
        }
    };

    // 855 obf: bootstrap.bvw._vhn
    var77.method_3946 = (
        {
            method_3946(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_3945();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var129 === null || var129.getWidth() !== arg2 || var129.getHeight() !== arg3 || var129.method_1012() !== var1) {
                        if (var129 !== null) {
                            var129.method_91();
                        }
                        var129 = var23.method_180(arg2, arg3, true, false, var1);
                        var129.method_90();
                    }
                } else if (var129 !== null) {
                    var129.method_91();
                    var129 = null;
                }

                if (var128 === null || (arg0 && (var126 === null || var127 === null)) || var128.getWidth() !== arg2 || var128.getHeight() !== arg3 || var128.method_1012() !== var1) {
                    if (var128 !== null) {
                        var128.method_91();
                    }
                    if (var126 !== null) {
                        var126.method_91();
                    }
                    if (var127 !== null) {
                        var127.method_91();
                    }
                    var128 = var23.method_180(arg2, arg3, true, false, var1);
                    var128.method_90();
                    if (arg0) {
                        let var2 = arg2 * var124;
                        let var3 = arg3 * var124;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var126 = var23.method_180(var2, var3, true, false, var1);
                        var126.method_90();
                        var127 = var23.method_180(var2, var3, true, false, var1);
                        var127.method_90();
                    } else {
                        var126 = null;
                        var127 = null;
                    }
                }
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).method_3946;

    // 855 obf: bootstrap.bvw._iu
    var77.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 855 obf: bootstrap._kuc
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._ktt
                    method_1513: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._kts
                    method_1512: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._ksx
                    getNear: () => number;

                    // 855 obf: bootstrap._ktb
                    getDistanceForLOD: () => number;

                    // 855 obf: bootstrap._ksv
                    getFieldOfView: () => number;

                    // 855 obf: bootstrap._ksw
                    getAspectRatio: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 855 obf: bootstrap.level
                    level: number;
                    // 855 obf: bootstrap._gxm
                    field_1638: number[];
                },
                arg4: number,
                arg5: {
                    // 855 obf: bootstrap.w
                    w: number;
                    // 855 obf: bootstrap._bwm
                    field_134: number;
                    // 855 obf: bootstrap.x
                    x: number;
                    // 855 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 855 obf: bootstrap.left
                    left: number;
                    // 855 obf: bootstrap._bsj
                    field_156: number;
                    // 855 obf: bootstrap.top
                    top: number;
                    // 855 obf: bootstrap._bsk
                    field_157: number;
                }
            ) {
                let var1_2: unknown;

                var134 = var135;
                const var2_2 = arg1 - var120;
                var120 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.field_134;
                const var5_2 = var3_2 / var4_2;
                method_7992(var3_2, var4_2);
                var93 = arg4;
                var94 = arg3.level;
                var139 = 0;
                var131 = var133 = 0;
                (EffectManager.method_754 as ((arg0: typeof var42) => void) & typeof EffectManager.method_754)(var42);
                const var6_2 = var42.method_557(EffectId.field_715);
                (var6_2 as { method_586: (arg0: boolean) => void }).method_586(var125);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = method_7991() ? new Array<unknown>(0) : var42.method_620();
                const sceneScale = method_7991() || var7_2 ? 1 : var23.getSceneScale(var3_2, var4_2, var42.method_618(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_3946 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_3946)(
                    var7_2,
                    (var8_2 as { length: number }).length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var91);
                arg2.method_1513(var86);
                arg2.method_1512(var87);
                const var9_2 = method_7991() ? var86[1] - 50 : arg2.getNear();
                const var10 = method_7991() ? var86[1] + 50 : arg2.getDistanceForLOD();
                if (var7_2) {
                    var123 = var124;
                    const var11 = var125 ? -0.5 : 0.5;
                    mat4.method_348(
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
                    mat4.method_347(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var89);
                } else {
                    var123 = 1;
                    mat4.method_347(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var88);
                    var89 = var88;
                }
                var90.method_356(var91, var88);
                mat4.method_326(var89, var91, var92);
                let var12 = arg1;
                if (SceneTimeOverride.method_3864() !== -1) {
                    var12 = SceneTimeOverride.method_3864();
                }
                const var13_2 = method_8011(arg0, arg3.field_1638, arg1);
                var144 = 0;
                var143[var144] = var90;
                var144++;
                let var14_2 = false;
                if (var61 !== undefined) {
                    if (var42.method_618(EffectId.field_742)) {
                        method_7996(var23, arg2.getFieldOfView(), arg2.getAspectRatio(var3_2, var4_2), arg2.getNear());
                        var143[var144] = var101;
                        var144++;
                    }
                    if (ReflectionManager.method_613()) {
                        var14_2 = method_8001(renderWidth, renderHeight, var86, var2_2);
                        if (var14_2) {
                            var143[var144] = var116;
                            var144++;
                        }
                    }
                }
                var1.method_3932(arg0, var143 as { method_976: (arg0: unknown) => void }[], undefined, var144, var140);
                (var146 as { minPoint: Float32Array }).minPoint[0] = arg3.field_1638[0] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[1] = arg3.field_1638[1] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[2] = arg3.field_1638[2] - var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_1638[0] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_1638[1] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_1638[2] + var145;
                (method_7995 as ((arg0: GraphNode | undefined) => void) & typeof method_7995)(var1.method_3931());
                const var15 = var42.method_557(EffectId.field_634);
                let var16 = false;
                if (var61 !== undefined) {
                    if (var42.method_618(EffectId.field_634) && (var1.method_934 as ((arg0_2: typeof var86, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.method_934>) & typeof var1.method_934)(var86, arg3.field_1638, arg0, 0)) {
                        vec3.set(arg3.field_1638, var35);
                        (
                            ScreenSpace.method_3662 as ((
                                arg0: typeof var35,
                                arg1: typeof var77,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_3662>) &
                                typeof ScreenSpace.method_3662
                        )(var35, var77, true);
                        var35[0] = ((var35[0] + 1) * var23.getCanvasWidth() * sceneScale) / 2;
                        var35[1] = ((var35[1] + 1) * var23.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_588: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_588(
                            var35[0],
                            var35[1],
                            100 * sceneScale,
                            var35[2]
                        );
                        var16 = true;
                    } else {
                        (var15 as { method_588: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_588(0, 0, 0, 0);
                    }
                    if (var42.method_618(EffectId.field_742)) {
                        method_7997(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_613()) {
                        method_8002(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_7991()) {
                        method_8009(arg3, arg2.getNear(), arg2.getDistanceForLOD());
                    }
                }
                (var1.method_2183 as ((arg0_2: typeof arg0, arg1: typeof var90, arg2: number) => void) & typeof var1.method_2183)(
                    arg0,
                    var90,
                    var141
                );
                let var17_2:
                    | {
                          // 855 obf: bootstrap._it
                          method_561: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 855 obf: bootstrap._xlb
                                  method_618: (arg0: number) => unknown;

                                  // 855 obf: bootstrap._rw
                                  method_124: () => void;

                                  // 855 obf: bootstrap._krv
                                  method_557: (arg0: number) => unknown;

                                  // 855 obf: bootstrap._xld
                                  method_620: () => unknown;

                                  // 855 obf: bootstrap._xkr
                                  method_609: () => unknown;

                                  // 855 obf: bootstrap._mqu
                                  method_375: (
                                      arg0: number,
                                      arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                                  ) => void;

                                  // 855 obf: bootstrap._mqw
                                  method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 855 obf: bootstrap._xkh
                                  method_604: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkj
                                  method_605: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkl
                                  method_606: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkn
                                  method_607: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkp
                                  method_608: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: {
                                  method_356: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_932: (arg0: unknown) => unknown;
                              },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 855 obf: bootstrap._dnx
                          method_442: (
                              arg0: {
                                  // 855 obf: bootstrap._xlb
                                  method_618: (arg0: number) => unknown;

                                  // 855 obf: bootstrap._rw
                                  method_124: () => void;

                                  // 855 obf: bootstrap._krv
                                  method_557: (arg0: number) => unknown;

                                  // 855 obf: bootstrap._xld
                                  method_620: () => unknown;

                                  // 855 obf: bootstrap._xkr
                                  method_609: () => unknown;

                                  // 855 obf: bootstrap._mqu
                                  method_375: (
                                      arg0: number,
                                      arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                                  ) => void;

                                  // 855 obf: bootstrap._mqw
                                  method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 855 obf: bootstrap._xkh
                                  method_604: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkj
                                  method_605: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkl
                                  method_606: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkn
                                  method_607: (arg0: Float32Array, arg1: number) => void;

                                  // 855 obf: bootstrap._xkp
                                  method_608: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: {
                                  method_356: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_932: (arg0: unknown) => unknown;
                              },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_7991() && var42.method_618(EffectId.field_710)) {
                    var17_2 = var42.method_557(EffectId.field_710) as
                        | {
                              // 855 obf: bootstrap._it
                              method_561: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 855 obf: bootstrap._xlb
                                      method_618: (arg0: number) => unknown;

                                      // 855 obf: bootstrap._rw
                                      method_124: () => void;

                                      // 855 obf: bootstrap._krv
                                      method_557: (arg0: number) => unknown;

                                      // 855 obf: bootstrap._xld
                                      method_620: () => unknown;

                                      // 855 obf: bootstrap._xkr
                                      method_609: () => unknown;

                                      // 855 obf: bootstrap._mqu
                                      method_375: (
                                          arg0: number,
                                          arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                                      ) => void;

                                      // 855 obf: bootstrap._mqw
                                      method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 855 obf: bootstrap._xkh
                                      method_604: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkj
                                      method_605: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkl
                                      method_606: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkn
                                      method_607: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkp
                                      method_608: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      method_356: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_932: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 855 obf: bootstrap._dnx
                              method_442: (
                                  arg0: {
                                      // 855 obf: bootstrap._xlb
                                      method_618: (arg0: number) => unknown;

                                      // 855 obf: bootstrap._rw
                                      method_124: () => void;

                                      // 855 obf: bootstrap._krv
                                      method_557: (arg0: number) => unknown;

                                      // 855 obf: bootstrap._xld
                                      method_620: () => unknown;

                                      // 855 obf: bootstrap._xkr
                                      method_609: () => unknown;

                                      // 855 obf: bootstrap._mqu
                                      method_375: (
                                          arg0: number,
                                          arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                                      ) => void;

                                      // 855 obf: bootstrap._mqw
                                      method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 855 obf: bootstrap._xkh
                                      method_604: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkj
                                      method_605: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkl
                                      method_606: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkn
                                      method_607: (arg0: Float32Array, arg1: number) => void;

                                      // 855 obf: bootstrap._xkp
                                      method_608: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      method_356: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_932: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_754 as ((arg0: typeof var42) => void) & typeof EffectManager.method_754)(var42);
                }
                const var18 = new ViewTransforms(var88, var91, var87, var86);
                const var19 = var42.method_618(EffectId.field_628);
                const var20 = var42.method_618(EffectId.field_724);
                const var21 = var42.method_618(EffectId.field_649);
                if (var134) {
                    var137.method_3930(RenderPassType.field_997);
                    var137.method_3925(RenderPassType.field_628, var19);
                    var137.method_3925(RenderPassType.field_724, var20);
                    var137.method_3925(RenderPassType.field_649, var21);
                    if (var17_2 !== undefined) {
                        var137.drawSortMode = DrawableQueue.field_4027.field_45;
                        (
                            var17_2.method_561 as ((
                                arg0: typeof var137,
                                arg1: typeof var42,
                                arg2: typeof var90,
                                arg3: typeof var86,
                                arg4: boolean
                            ) => void) &
                                typeof var17_2.method_561
                        )(var137, var42, var90, var86, false);
                    }
                    method_5302(var137, arg0, arg3.field_1638, var18, var91, var88, var141, var12, arg4);
                    method_5301(var136[RenderPassType.field_997]);
                }
                let var22;
                let var23_2:
                    | {
                          // 855 obf: bootstrap._eht
                          method_428: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 855 obf: bootstrap._eht
                          method_428: () => Texture2D | undefined;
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
                var23.method_203(0, 0, renderWidth, renderHeight);
                var23.gl.clear(var23.gl.COLOR_BUFFER_BIT | var23.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var23.method_1083();
                    var23.method_185(0, 0, renderWidth * var123, renderHeight * var123);
                }
                if (var134) {
                    method_5298(var136[RenderPassType.field_997]);
                } else {
                    if (var17_2 !== undefined) {
                        (
                            var17_2.method_442 as ((arg0: typeof var42, arg1: typeof var90, arg2: typeof var86, arg3: boolean) => void) &
                                typeof var17_2.method_442
                        )(var42, var90, var86, false);
                    }
                    method_8007(arg0, arg3.field_1638, var18, var91, var88, var141, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_613() && var14_2) {
                    var23.method_1083();
                    ReflectionManager.method_909(var24 as { method_428: () => { method_101: () => unknown } });
                    (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                    var23.method_1085();
                }
                if (var134) {
                    method_5297(var136[RenderPassType.field_997]);
                    var136[RenderPassType.field_997].method_3927();
                } else {
                    method_8007(arg0, arg3.field_1638, var18, var91, var88, var141, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_8000(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var19) {
                    method_7998(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var20) {
                    method_7999(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.field_156;
                const var26 = var4_2 - arg6.top - arg6.field_157;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var23.method_1085();
                }
                if ((var8_2 as { length: number }).length === 0) {
                    (
                        var23.method_1091 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var23.method_1091
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while ((var8_2 as { length: number }).length > 0) {
                        const var29 = (var8_2 as { shift: () => unknown }).shift();

                        if (var7_2) {
                            var1_2 = var23_2!.method_428();
                            var7_2 = false;
                        } else {
                            var1_2 = (var8_2 as { length: number }).length % 2 === 0 ? var128!.method_428() : var129!.method_428();
                        }
                        if ((var8_2 as { length: number }).length > 0) {
                            (var29 as { method_442: (arg0: unknown, arg1: Framebuffer | null) => void }).method_442(
                                var1_2,
                                (var8_2 as { length: number }).length % 2 === 0 ? var129 : var128
                            );
                        } else {
                            (var29 as { method_442: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).method_442(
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
    method_7995 = (arg0) => {
        const var1 = arg0.method_1338();
        if (var1 !== undefined && !var1.method_932(var146 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.method_2191();
        if (var2_2 !== undefined && var2_2.method_1846 !== undefined) {
            var2_2.method_1846();
        }
        const var3 = arg0.method_1021();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_7995(
                    var3[var4] as {
                        // 855 obf: bootstrap._gyd
                        method_1338: () => { method_932: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 855 obf: bootstrap._gyg
                        method_2191: () => { method_1846: () => void };

                        // 855 obf: bootstrap._gxz
                        method_1021: () => unknown[];
                    }
                );
            }
        }
    };
    const var167: unknown[] = [];
    method_7996 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.method_347(arg1 / 2, arg2, arg3, MapConstants.field_1430 * 0.5, var100);
        var102.method_356(var91, var100);
        var102.method_564(var105[0]);
        var102.method_562(var105[1]);
        var102.method_566(var105[2]);
        var102.method_568(var105[3]);
        var102.method_565(var105[4]);
        var102.method_563(var105[5]);
        var102.method_567(var105[6]);
        var102.method_569(var105[7]);
        (vec3.method_316 as ((arg0: typeof var107) => number[]) & typeof vec3.method_316)(var107);
        for (let var1 = 0; var1 < var105.length; var1++) {
            (vec3.add as ((arg0: typeof var107, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(var107, var105[var1]);
        }
        (vec3.scale as ((arg0: typeof var107, arg1: number) => number[]) & typeof vec3.scale)(var107, 1 / 8);
        const var2 = var42.method_609();
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof var108) => number[]) & typeof vec3.scale)(
            var2 as number[],
            MapConstants.field_1430,
            var108
        );
        (vec3.add as ((arg0: typeof var107, arg1: typeof var108, arg2: typeof var21) => unknown[]) & typeof vec3.add)(
            var107,
            var108,
            var21
        );
        mat4.method_349(var21, var107, var103, var99);
        mat4.inverse(var99);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var105.length; var9++) {
            const var10 = var105[var9];
            mat4.method_322(var99, var10, var109);
            var3 = var109[0] < var3 ? var109[0] : var3;
            var6 = var109[0] > var6 ? var109[0] : var6;
            var4 = var109[1] < var4 ? var109[1] : var4;
            var7 = var109[1] > var7 ? var109[1] : var7;
            var5 = var109[2] < var5 ? var109[2] : var5;
            var8 = var109[2] > var8 ? var109[2] : var8;
        }
        const var11 = var42.method_557(EffectId.field_742);
        var34[0] = Math.abs(var6 - var3) / (var11 as { method_514: () => number }).method_514();
        var34[1] = Math.abs(var7 - var4) / (var11 as { method_514: () => number }).method_514();
        var3 = Math.floor(var3 / var34[0]) * var34[0];
        var4 = Math.floor(var4 / var34[1]) * var34[1];
        var6 = Math.floor(var6 / var34[0]) * var34[0];
        var7 = Math.floor(var7 / var34[1]) * var34[1];
        if (var23.method_513()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.field_1430 * 2, var97);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_1431 * 2, var8 + MapConstants.field_1430 * 2, var97);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_1431 * 2, var8, var98);
        mat4.inverse(var99);
        mat4.scale(var99, var104);
        mat4.inverse(var99);
        var101.method_356(var99, var98);
        (var11 as { method_517: (arg0: number) => void }).method_517(MapConstants.field_1430 * 0.4);
        (var11 as { method_519: (arg0: number) => void }).method_519(
            MapConstants.field_1430 * 0.5 - (var11 as { method_518: () => number }).method_518()
        );
    };

    method_7997 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.method_2183 as ((arg0_2: typeof arg0, arg1: typeof var101, arg2: number) => void) & typeof var1.method_2183)(
            arg0,
            var101,
            var141
        );
        var42.method_375(EffectId.field_742, {
            field_823: var99,
            field_824: var97
        });
        const var1_2 = new ViewTransforms(var97, var99, var87, var86);
        if (var134) {
            var137.method_3930(RenderPassType.field_996);
            method_5302(var137, arg0, arg1.field_1638, var1_2, var91, var88, var141, arg2, MapConstants.field_722);
            method_5301(var136[RenderPassType.field_996]);
            method_5299(var136[RenderPassType.field_996], true, true, true);
            var136[RenderPassType.field_996].method_3927();
        } else {
            method_8007(arg0, arg1.field_1638, var1_2, var91, var88, var141, arg2, MapConstants.field_722, true, true, true);
        }
        var42.method_377(EffectId.field_742);
    };

    method_7998 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_557(EffectId.field_628) as { method_435: () => unknown }).method_435();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1017: (arg0: unknown) => void }).method_1017(arg3);
        }
        var42.method_375(EffectId.field_628);
        if (var134) {
            method_5301(var136[RenderPassType.field_628]);
            method_5299(var136[RenderPassType.field_628], true, false, true);
            var136[RenderPassType.field_628].method_3927();
        } else {
            method_8007(arg0, arg1.field_1638, arg4, var91, var88, var141, arg2, MapConstants.field_722, true, false, true);
        }
        var42.method_377(EffectId.field_628, { projectionMatrix: var88 });
    };

    method_7999 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var121 = mat4.inverse(arg4.projectionMatrix, var121) as Float32Array<ArrayBuffer>;
        var42.method_375(EffectId.field_724, { field_829: var121 });
        if (var134) {
            method_5301(var136[RenderPassType.field_724]);
            method_5299(var136[RenderPassType.field_724], true, true, true);
            var136[RenderPassType.field_724].method_3927();
        } else {
            method_8007(arg0, arg1.field_1638, arg4, var91, var88, var141, arg2, MapConstants.field_722, true, false, true);
        }
        var42.method_377(EffectId.field_724, { projectionMatrix: var88 });
    };

    method_8000 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_557(EffectId.field_649) as { method_507: () => unknown }).method_507();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1017: (arg0: unknown) => void }).method_1017(arg3);
        }
        var42.method_375(EffectId.field_649);
        if (var134) {
            method_5301(var136[RenderPassType.field_649]);
            method_5299(var136[RenderPassType.field_649], true, true, true);
            var136[RenderPassType.field_649].method_3927();
        } else {
            method_8007(arg0, arg1.field_1638, arg4, var91, var88, var141, arg2, MapConstants.field_722, true, false, true);
        }
        var42.method_377(EffectId.field_649, { projectionMatrix: var88 });
    };

    method_8001 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_906(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.field_1430) - var45;
        const var2 = Math.floor(arg2[2] / MapConstants.field_1430) - var46;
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
                const var14 = var13.method_2732();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_2683()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_2687();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_2684(var90, var91, arg2);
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
        var118 = mat4.method_351(var117, -var110);
        mat4.method_340(var118, var87, var115);
        mat4.method_322(var118, var86, var119);
        mat4.method_326(var91, var118, var114);
        var116.method_356(var114, var88);
        return true;
    };

    method_8002 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_898(var110 - var111);
        ReflectionManager.method_900(var113);
        (var1.method_2183 as ((arg0_2: typeof arg0, arg1: typeof var116, arg2: number) => void) & typeof var1.method_2183)(
            arg0,
            var116,
            var141
        );
        ReflectionManager.method_907();
        let var1_2:
            | {
                  // 855 obf: bootstrap._uii
                  method_560: (arg0: number | undefined) => void;

                  // 855 obf: bootstrap._it
                  method_561: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 855 obf: bootstrap._xlb
                          method_618: (arg0: number) => unknown;

                          // 855 obf: bootstrap._rw
                          method_124: () => void;

                          // 855 obf: bootstrap._krv
                          method_557: (arg0: number) => unknown;

                          // 855 obf: bootstrap._xld
                          method_620: () => unknown;

                          // 855 obf: bootstrap._xkr
                          method_609: () => unknown;

                          // 855 obf: bootstrap._mqu
                          method_375: (
                              arg0: number,
                              arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                          ) => void;

                          // 855 obf: bootstrap._mqw
                          method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 855 obf: bootstrap._xkh
                          method_604: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkj
                          method_605: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkl
                          method_606: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkn
                          method_607: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkp
                          method_608: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: Frustum,
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 855 obf: bootstrap._dnx
                  method_442: (
                      arg0: {
                          // 855 obf: bootstrap._xlb
                          method_618: (arg0: number) => unknown;

                          // 855 obf: bootstrap._rw
                          method_124: () => void;

                          // 855 obf: bootstrap._krv
                          method_557: (arg0: number) => unknown;

                          // 855 obf: bootstrap._xld
                          method_620: () => unknown;

                          // 855 obf: bootstrap._xkr
                          method_609: () => unknown;

                          // 855 obf: bootstrap._mqu
                          method_375: (
                              arg0: number,
                              arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                          ) => void;

                          // 855 obf: bootstrap._mqw
                          method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 855 obf: bootstrap._xkh
                          method_604: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkj
                          method_605: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkl
                          method_606: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkn
                          method_607: (arg0: Float32Array, arg1: number) => void;

                          // 855 obf: bootstrap._xkp
                          method_608: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: Frustum,
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var42.method_618(EffectId.field_710)) {
            var1_2 = var42.method_557(EffectId.field_710) as
                | {
                      // 855 obf: bootstrap._uii
                      method_560: (arg0: number | undefined) => void;

                      // 855 obf: bootstrap._it
                      method_561: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 855 obf: bootstrap._xlb
                              method_618: (arg0: number) => unknown;

                              // 855 obf: bootstrap._rw
                              method_124: () => void;

                              // 855 obf: bootstrap._krv
                              method_557: (arg0: number) => unknown;

                              // 855 obf: bootstrap._xld
                              method_620: () => unknown;

                              // 855 obf: bootstrap._xkr
                              method_609: () => unknown;

                              // 855 obf: bootstrap._mqu
                              method_375: (
                                  arg0: number,
                                  arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                              ) => void;

                              // 855 obf: bootstrap._mqw
                              method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 855 obf: bootstrap._xkh
                              method_604: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkj
                              method_605: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkl
                              method_606: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkn
                              method_607: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkp
                              method_608: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_356: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 855 obf: bootstrap._dnx
                      method_442: (
                          arg0: {
                              // 855 obf: bootstrap._xlb
                              method_618: (arg0: number) => unknown;

                              // 855 obf: bootstrap._rw
                              method_124: () => void;

                              // 855 obf: bootstrap._krv
                              method_557: (arg0: number) => unknown;

                              // 855 obf: bootstrap._xld
                              method_620: () => unknown;

                              // 855 obf: bootstrap._xkr
                              method_609: () => unknown;

                              // 855 obf: bootstrap._mqu
                              method_375: (
                                  arg0: number,
                                  arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                              ) => void;

                              // 855 obf: bootstrap._mqw
                              method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 855 obf: bootstrap._xkh
                              method_604: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkj
                              method_605: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkl
                              method_606: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkn
                              method_607: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkp
                              method_608: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_356: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var73 !== undefined && var73.method_2716() && var78 !== null && var79 !== null) {
                var2 = true;
                (var1_2!.method_560 as (arg0: typeof var78) => void)(var78);
            }
        }
        const var3 = new ViewTransforms(var88, var114, var115, var86);
        if (var134) {
            var137.method_3930(RenderPassType.field_644);
            if (var1_2 !== undefined) {
                var137.drawSortMode = DrawableQueue.field_4027.field_45;
                var1_2.method_561(var137, var42, var116, var119, true);
            }
            method_5302(var137, arg0, arg1.field_1638, var3, var91, var88, var141, arg2, MapConstants.field_722);
            method_5301(var136[RenderPassType.field_644]);
            method_5299(var136[RenderPassType.field_644], true, true, true);
            var136[RenderPassType.field_644].method_3927();
        } else {
            if (var1_2 !== undefined) {
                var1_2.method_442(var42, var116, var119, true);
            }
            method_8007(arg0, arg1.field_1638, var3, var91, var88, var141, arg2, MapConstants.field_722, true, true, true);
        }
        if (var2) {
            var1_2 = var42.method_557(EffectId.field_710) as
                | {
                      // 855 obf: bootstrap._uii
                      method_560: (arg0: number | undefined) => void;

                      // 855 obf: bootstrap._it
                      method_561: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 855 obf: bootstrap._xlb
                              method_618: (arg0: number) => unknown;

                              // 855 obf: bootstrap._rw
                              method_124: () => void;

                              // 855 obf: bootstrap._krv
                              method_557: (arg0: number) => unknown;

                              // 855 obf: bootstrap._xld
                              method_620: () => unknown;

                              // 855 obf: bootstrap._xkr
                              method_609: () => unknown;

                              // 855 obf: bootstrap._mqu
                              method_375: (
                                  arg0: number,
                                  arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                              ) => void;

                              // 855 obf: bootstrap._mqw
                              method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 855 obf: bootstrap._xkh
                              method_604: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkj
                              method_605: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkl
                              method_606: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkn
                              method_607: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkp
                              method_608: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_356: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 855 obf: bootstrap._dnx
                      method_442: (
                          arg0: {
                              // 855 obf: bootstrap._xlb
                              method_618: (arg0: number) => unknown;

                              // 855 obf: bootstrap._rw
                              method_124: () => void;

                              // 855 obf: bootstrap._krv
                              method_557: (arg0: number) => unknown;

                              // 855 obf: bootstrap._xld
                              method_620: () => unknown;

                              // 855 obf: bootstrap._xkr
                              method_609: () => unknown;

                              // 855 obf: bootstrap._mqu
                              method_375: (
                                  arg0: number,
                                  arg1?: { field_823: Float32Array; field_824: Float32Array } | { field_829: Float32Array }
                              ) => void;

                              // 855 obf: bootstrap._mqw
                              method_377: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 855 obf: bootstrap._xkh
                              method_604: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkj
                              method_605: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkl
                              method_606: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkn
                              method_607: (arg0: Float32Array, arg1: number) => void;

                              // 855 obf: bootstrap._xkp
                              method_608: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_356: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_560(undefined);
        }
        ReflectionManager.method_914(arg3, arg4);
    };

    var77.method_1907 = function method_5294(arg0): boolean {
        const var1 = arg0.method_1336().method_1338();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.field_1430);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.field_1430);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.field_1430);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.field_1430);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1837(var7);
        _vht: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.method_2908(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.method_2732();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.method_2679();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as (| { method_90: () => void; method_2521: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_91: () => void; method_561: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_485: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { method_2522: () => unknown }).method_2522()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as (| { method_90: () => void; method_2521: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_91: () => void; method_561: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_485: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.method_1336().method_1338();
                    const var16 = (
                        method_8003 as ((
                            arg0: {
                                // 855 obf: bootstrap._bza
                                maxPoint: number[];
                                // 855 obf: bootstrap._byz
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_8003
                    )(
                        var1 as {
                            // 855 obf: bootstrap._bza
                            maxPoint: number[];
                            // 855 obf: bootstrap._byz
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.field_1418 * 20 * MapConstants.field_1418 * 20);
                    if (var7) {
                        break _vht;
                    }
                }
            }
        }
        if (!var7 && var6) {
            return false;
        }
        (arg0.method_1837 as ((arg0: typeof var7) => void) & typeof arg0.method_1837)(var7);
        return true;
    };

    method_8003 = (arg0, arg1): number => {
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

    var77.method_3947 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var42.method_557(EffectId.field_742);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_536: () => unknown }).method_536();
            if (var6 !== null) {
                var23.field_1107.method_479(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var42.method_557(EffectId.field_628);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_434: () => unknown }).method_434();
            if (var8 !== null) {
                var23.field_1107.method_478(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var42.method_557(EffectId.field_724);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_540: () => unknown }).method_540();
            if (var10 !== null) {
                var23.field_1107.method_479(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var42.method_557(EffectId.field_649);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_506: () => unknown }).method_506();
            if (var12 !== null) {
                var23.field_1107.method_478(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_916();
        if (var13 !== null) {
            var23.field_1107.method_478(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var42.method_557(EffectId.field_744);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_581: () => unknown }).method_581();
            if (var15 !== null) {
                var23.field_1107.method_478(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_582: () => unknown }).method_582();
            if (var16 !== null) {
                var23.field_1107.method_478(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_583: () => unknown }).method_583();
            if (var17 !== null) {
                var23.field_1107.method_478(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_584: () => unknown }).method_584();
            if (var18 !== null) {
                var23.field_1107.method_478(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_5295(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5296(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5297(arg0: DrawableQueue): void {
        method_5295(arg0);
        method_5296(arg0);
    }

    function method_5298(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_5299(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_5298(arg0);
        }
        if (arg2) {
            method_5295(arg0);
        }
        if (arg3) {
            method_5296(arg0);
        }
    }

    function method_5300(
        arg0: DrawableQueueManager,
        arg1: {
            // 855 obf: bootstrap._gys
            method_2193: (arg0: number) => unknown;

            // 855 obf: bootstrap._gyg
            method_2191: () => {
                mainDraw: unknown;
                method_1838: () => unknown;
                method_1812: () => unknown;
                method_1736: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1832: () => unknown;
                method_1834: () => unknown;
                method_1828: () => number;
                method_561: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 855 obf: bootstrap._gzl
            method_2187: () => unknown;

            // 855 obf: bootstrap._gzn
            method_2199: (arg0: unknown) => void;

            // 855 obf: bootstrap._gyh
            method_1337: () => unknown;

            // 855 obf: bootstrap._gxz
            method_1021: () => unknown[];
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
        if (arg1.method_2193(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.method_2191();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1176(var1.method_1838(), var1.method_1812(), arg9)) {
            const var2 = arg1.method_2187();
            arg1.method_2199(arg4.viewMatrix);
            var1.method_1736(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1832() && var1.method_1834()) {
                const var3 = var1.method_1828();
                arg0.drawEyeDepth = arg1.method_1337() as number;
                if ((var3 & DrawableSortFlags.field_1998) !== 0) {
                    const var4 = var1.method_1828();
                    arg0.drawSortMode = DrawableQueue.field_4027.field_4029;
                    var1.method_561(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_1999) === DrawableSortFlags.field_1999 ? undefined : AlphaMode.field_47
                    );
                } else if ((var3 & DrawableSortFlags.field_1997) !== 0) {
                    arg0.drawSortMode = DrawableQueue.field_4027.field_4028;
                    var1.method_561(arg0, arg4, var2, arg8, AlphaMode.field_47);
                }

                if ((var3 & DrawableSortFlags.field_1996) !== 0) {
                    arg0.drawSortMode = DrawableQueue.field_4027.field_45;
                    var1.method_561(arg0, arg4, var2, arg8, AlphaMode.field_45);
                }
            }
        }
        const var5 = arg1.method_1021();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_5300(
                    arg0,
                    var5[var6] as {
                        // 855 obf: bootstrap._gys
                        method_2193: (arg0: number) => unknown;

                        // 855 obf: bootstrap._gyg
                        method_2191: () => {
                            mainDraw: unknown;
                            method_1838: () => unknown;
                            method_1812: () => unknown;
                            method_1736: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1832: () => unknown;
                            method_1834: () => unknown;
                            method_1828: () => number;
                            method_561: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 855 obf: bootstrap._gzl
                        method_2187: () => unknown;

                        // 855 obf: bootstrap._gzn
                        method_2199: (arg0: unknown) => void;

                        // 855 obf: bootstrap._gyh
                        method_1337: () => unknown;

                        // 855 obf: bootstrap._gxz
                        method_1021: () => unknown[];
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

    method_8004 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_749 !== arg1.field_749) {
            return arg0.field_749 - arg1.field_749;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_8005 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_812 !== arg1.field_812) {
            return arg0.field_812 - arg1.field_812;
        }
        if (arg0.field_811 !== arg1.field_811) {
            return arg0.field_811 - arg1.field_811;
        }
        if (arg0.field_813 !== arg1.field_813) {
            return arg0.field_813 - arg1.field_813;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_749 !== arg1.field_749) {
            return arg0.field_749 - arg1.field_749;
        }
        return 0;
    };

    function method_5301(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_8004) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_8004);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_8005) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_8005
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_8005) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_8005
        );
    }

    function method_5302(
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
            method_5300 as ((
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
                typeof method_5300
        )(arg0, var1.method_3931(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_8006 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.method_1337() - arg1.method_1337();
    };

    method_8007 = (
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
                method_8008 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_8008
            )(arg0, var1.method_3931(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var130.length = var131;
            (
                var130.sort as ((arg0: typeof method_8006) => {
                    method_2191: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    method_2187: () => unknown;
                }[]) &
                    typeof var130.sort
            )(method_8006);
            for (let var1_2 = 0; var1_2 < var131; var1_2++) {
                var130[var1_2].method_2191().mainDraw(arg2, var130[var1_2].method_2187(), arg6, AlphaMode.field_47);
            }
            var131 = 0;
        }
        if (arg10) {
            var132.length = var133;
            (
                var132.sort as ((arg0: typeof method_8006) => (
                    | {
                          method_2191: () =>
                              | { method_1828: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          method_2187: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var132.sort
            )(method_8006);
            for (let var2 = 0; var2 < var133; var2++) {
                const var3 = (
                    var132[var2]!.method_2191() as (
                        | { method_1828: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { method_1828: () => unknown }
                ).method_1828();
                (
                    var132[var2]!.method_2191() as (
                        | { method_1828: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var132[var2]!.method_2187(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_1999) === DrawableSortFlags.field_1999 ? undefined : AlphaMode.field_47
                );
            }
            var133 = 0;
        }
    };

    const method_8008 = (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gys
            method_2193: (arg0: number) => unknown;

            // 855 obf: bootstrap._gyg
            method_2191: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1838: () => unknown;
                method_1812: () => unknown;
                method_1736: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1832: () => unknown;
                method_1834: () => unknown;
                method_1828: () => number;
            };

            // 855 obf: bootstrap._gzl
            method_2187: () => unknown;

            // 855 obf: bootstrap._gzn
            method_2199: (arg0: unknown) => void;

            // 855 obf: bootstrap._gxz
            method_1021: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.method_2193(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.method_2191();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1176(var1.method_1838(), var1.method_1812(), arg7)) {
            const var2 = arg1.method_2187();
            arg1.method_2199(arg2.viewMatrix);
            var1.method_1736(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1832() && var1.method_1834()) {
                const var3 = var1.method_1828();
                if ((var3 & DrawableSortFlags.field_1998) !== 0) {
                    var132[var133++] = arg1;
                } else if ((var3 & DrawableSortFlags.field_1997) !== 0) {
                    var130[var131++] = arg1;
                }

                if ((var3 & DrawableSortFlags.field_1996) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.field_45);
                }
            }
        }
        const var4 = arg1.method_1021();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_8008(
                    arg0,
                    var4[var5] as {
                        // 855 obf: bootstrap._gys
                        method_2193: (arg0: number) => unknown;

                        // 855 obf: bootstrap._gyg
                        method_2191: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1838: () => unknown;
                            method_1812: () => unknown;
                            method_1736: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1832: () => unknown;
                            method_1834: () => unknown;
                            method_1828: () => number;
                        };

                        // 855 obf: bootstrap._gzl
                        method_2187: () => unknown;

                        // 855 obf: bootstrap._gzn
                        method_2199: (arg0: unknown) => void;

                        // 855 obf: bootstrap._gxz
                        method_1021: () => unknown[];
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

    var77.method_2377 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number) => {
        var43 = arg1;
        if (var61 === undefined) {
            return;
        }
        const var1 = var61.method_2734();
        if (var1 === null) {
            return;
        }
        let var2 = (var1 as typeof var1 & { method_2727: (arg0: number, arg1: number) => unknown }).method_2727(
            Math.floor((arg0.field_1638[0] / MapConstants.field_1431) % MapConstants.field_1416),
            Math.floor((arg0.field_1638[2] / MapConstants.field_1431) % MapConstants.field_1416)
        );
        if (var2 === null) {
            return;
        }
        if (var43 !== undefined) {
            (var84.method_1091 as ((arg0: typeof var2) => void) & typeof var84.method_1091)(var2);
            var84.method_2725(var43 as class_21);
            var2 = var84;
        }
        if (
            !(
                var2 as {
                    method_1781: (arg0: {
                        // 855 obf: bootstrap._gbh
                        method_2716: () => boolean;

                        // 855 obf: bootstrap._gbt
                        method_2724: (
                            arg0: {
                                method_153: (arg0: unknown) => boolean;
                                method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                                method_154: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                            },
                            arg1: undefined
                        ) => unknown;

                        // 855 obf: bootstrap._gbf
                        method_2715: (
                            arg0: unknown,
                            arg1: {
                                method_153: (arg0: unknown) => boolean;
                                method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                                method_154: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                            }
                        ) => unknown;

                        // 855 obf: bootstrap._gav
                        method_2703: () => number;

                        // 855 obf: bootstrap._gbd
                        method_2248: (arg0: unknown) => void;
                    }) => unknown;
                }
            ).method_1781(var73)
        ) {
            (method_8010 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) & typeof method_8010)(
                var2,
                var73 === undefined,
                arg2,
                arg3,
                arg4
            );
            var73 = var2 as {
                // 855 obf: bootstrap._gbh
                method_2716: () => boolean;

                // 855 obf: bootstrap._gbt
                method_2724: (
                    arg0: {
                        method_153: (arg0: unknown) => boolean;
                        method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                        method_154: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                    },
                    arg1: undefined
                ) => unknown;

                // 855 obf: bootstrap._gbf
                method_2715: (
                    arg0: unknown,
                    arg1: {
                        method_153: (arg0: unknown) => boolean;
                        method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                        method_154: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                    }
                ) => unknown;

                // 855 obf: bootstrap._gav
                method_2703: () => number;

                // 855 obf: bootstrap._gbd
                method_2248: (arg0: unknown) => void;
            };
        }
    };

    method_8009 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var61!.method_2734();
        if (var1 !== null) {
            let var2 = (var1 as typeof var1 & { method_2727: (arg0: number, arg1: number) => unknown }).method_2727(
                Math.floor((arg0.field_1638[0] / MapConstants.field_1431) % MapConstants.field_1416),
                Math.floor((arg0.field_1638[2] / MapConstants.field_1431) % MapConstants.field_1416)
            );
            if (var2 !== null) {
                if (var43 !== undefined) {
                    (var84.method_1091 as ((arg0: typeof var2) => void) & typeof var84.method_1091)(var2);
                    var84.method_2725(var43 as class_21);
                    var2 = var84;
                }
            }
            if (
                var2 !== null &&
                (!(
                    var2 as typeof var2 & {
                        method_1781: (arg0: {
                            // 855 obf: bootstrap._gbh
                            method_2716: () => boolean;

                            // 855 obf: bootstrap._gbt
                            method_2724: (
                                arg0: {
                                    method_153: (arg0: unknown) => boolean;
                                    method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                                    method_154: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                                },
                                arg1: undefined
                            ) => unknown;

                            // 855 obf: bootstrap._gbf
                            method_2715: (
                                arg0: unknown,
                                arg1: {
                                    method_153: (arg0: unknown) => boolean;
                                    method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                                    method_154: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                                }
                            ) => unknown;

                            // 855 obf: bootstrap._gav
                            method_2703: () => number;

                            // 855 obf: bootstrap._gbd
                            method_2248: (arg0: unknown) => void;
                        }) => unknown;
                    }
                ).method_1781(var73) ||
                    var74)
            ) {
                (
                    method_8010 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) &
                        typeof method_8010
                )(var2, var73 === undefined, var28, arg1, arg2);
                var73 = var2 as {
                    // 855 obf: bootstrap._gbh
                    method_2716: () => boolean;

                    // 855 obf: bootstrap._gbt
                    method_2724: (
                        arg0: {
                            method_153: (arg0: unknown) => boolean;
                            method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                            method_154: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 855 obf: bootstrap._gbf
                    method_2715: (
                        arg0: unknown,
                        arg1: {
                            method_153: (arg0: unknown) => boolean;
                            method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };
                            method_154: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_142: () => unknown; g4: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 855 obf: bootstrap._gav
                    method_2703: () => number;

                    // 855 obf: bootstrap._gbd
                    method_2248: (arg0: unknown) => void;
                };
                var74 = false;
            }
        }
        if (var78 === null) {
            let var3: unknown = undefined;
            if (var44 !== undefined) {
                var3 = var44.method_3542();
            }
            var78 = (
                var73.method_2724 as ((arg0: typeof var24, arg1: typeof var3) => ReturnType<typeof var73.method_2724>) &
                    typeof var73.method_2724
            )(var24, var3);
            if (var78 !== null && var78 !== undefined) {
                const var4 = var42.method_557(EffectId.field_102);
                (var4 as { method_590: (arg0: {}) => void }).method_590(var78);
            }
        }
        if (var79 === null) {
            var79 = var73.method_2715(var25, var24) as null | undefined;
            if (var79 !== null && var79 !== undefined) {
                const var5 = var42.method_557(EffectId.field_710);
                (var5 as { method_559: (arg0: unknown, arg1: number) => void }).method_559(var79, var28);
            }
        }
        var16(arg1, arg2);
    };

    method_8010 = (arg0, arg1: boolean, arg2: number, arg3: number, arg4: number): void => {
        if (arg1) {
            arg2 = 0;
        }
        const var1 = arg0.method_2712();
        var42.method_604(
            new Float32Array([((var1 >> 24) & 255) / 255, ((var1 >> 16) & 255) / 255, ((var1 >> 8) & 255) / 255, (var1 & 255) / 255]),
            arg2
        );
        const var2 = arg0.method_68();
        let var3 = arg0.method_2711();
        var3 = (0.7 + 0.3) * var3;
        var42.method_605(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var3,
                (((var2 >> 16) & 255) / 255) * var3,
                (((var2 >> 8) & 255) / 255) * var3
            ]),
            arg2
        );
        const var4 = arg0.method_2699();
        var42.method_606(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var4,
                (((var2 >> 16) & 255) / 255) * var4,
                (((var2 >> 8) & 255) / 255) * var4
            ]),
            arg2
        );
        const var5 = arg0.method_2700();
        var42.method_607(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var5,
                (((var2 >> 16) & 255) / 255) * var5,
                (((var2 >> 8) & 255) / 255) * var5
            ]),
            arg2
        );
        const var6 = arg0.method_2701();
        var42.method_608(var6, arg2);
        const var7 = var42.method_557(EffectId.field_743);
        (var7 as { method_572: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_572(new Float32Array([0, 0, 0, 0]), arg2);
        (var7 as { method_571: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_571(
            LODConstants.method_2300(arg0.method_2703(), arg3, arg4),
            arg2
        );
        let var8: unknown = undefined;
        if (var44 !== undefined) {
            var8 = var44.method_3542();
        }
        var78 = (
            arg0.method_2724 as ((arg0_2: typeof var24, arg1: typeof var8) => ReturnType<typeof arg0.method_2724>) & typeof arg0.method_2724
        )(var24, var8);
        if (var78 !== null && var78 !== undefined) {
            const var9 = var42.method_557(EffectId.field_102);
            (var9 as { method_590: (arg0: {}) => void }).method_590(var78);
        }
        const var10 = var42.method_557(EffectId.field_744);
        (var10 as { method_585: (arg0: unknown[], arg1: number) => void }).method_585(
            [arg0.method_2706(), arg0.method_2705(), arg0.method_2713()],
            arg2
        );
        const var11 = var42.method_557(EffectId.field_722);
        (var11 as { method_498: (arg0: unknown[], arg1: number) => void }).method_498(
            [arg0.method_2717(), arg0.method_2718(), arg0.method_2719(), arg0.method_2720(), arg0.method_2721()],
            arg2
        );
        const var12 = var42.method_557(EffectId.field_745);
        (var12 as { method_589: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_589(
            arg0.method_2722(),
            arg0.method_2723(),
            arg2
        );
        var79 = arg0.method_2715(var25, var24) as null | undefined;
        if (var79 !== null && var79 !== undefined) {
            const var13 = var42.method_557(EffectId.field_710);
            (var13 as { method_559: (arg0: unknown, arg1: number) => void }).method_559(var79, arg2);
        }
    };

    var77.method_3559 = (arg0: number, arg1: number): void => {
        const var1 = var42.method_557(EffectId.field_743);
        if (var73 !== undefined) {
            (var1 as { method_571: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_571(
                LODConstants.method_2300(var73.method_2703(), arg0, arg1),
                var28
            );
        } else {
            (var1 as { method_571: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_571(
                LODConstants.method_2300(0, arg0, arg1),
                var28
            );
        }
    };
    var16 = var77.method_3559;

    // 855 obf: bootstrap.bvw._vic
    var77.method_3948 = (arg0: unknown): void => {
        if (var73 !== undefined) {
            var73.method_2248(arg0);
            var79 = null;
        }
    };

    // 855 obf: bootstrap.bvw._isf
    var77.method_2378 = (arg0: unknown, arg1: number, arg2: number[]) => {
        return method_8011(arg0, arg2, arg1);
    };
    method_8011 = (arg0: unknown, arg1: number[], arg2: number) => {
        if (arg1[0] === 0 && arg1[1] === 0 && arg1[2] === 0) {
            return;
        }
        var49 = -1;
        var50 = -1;
        var51 = -1;
        var52 = -1;
        if (var41 === null && var24.method_153(Js5Archive.field_420)) {
            const var1 = var24.method_155(Js5Archive.field_420);
            const var2 = var1.method_1554(var40.method_2785());
            if (var2 !== undefined) {
                const var3 = var24.method_154(Js5Archive.field_420, var2);
                if (var3) {
                    const var4 = var24.getFile(Js5Archive.field_420, var2, 0, Js5FetchPriority.field_324);
                    if (var4 !== undefined) {
                        const var5 = var4.method_142();
                        var41 = new Array<{ field_2091: CoordGrid; field_3416: unknown; members: boolean }>(
                            var5 as number | undefined as number
                        );
                        for (let var6 = 0; var6 < (var5 as number); var6++) {
                            var41[var6] = {
                                field_2091: new CoordGrid(var4.g4()),
                                field_3416: var4.method_142(),
                                members: var4.g1() === 1
                            };
                        }
                    }
                }
            } else {
                var41 = new Array<{ field_2091: CoordGrid; field_3416: unknown; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.field_1431);
        const var8 = Math.floor(arg1[2] / MapConstants.field_1431);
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
        const var13 = Math.floor(arg1[0] / MapConstants.field_1430) - var45;
        const var14 = Math.floor(arg1[2] / MapConstants.field_1430) - var46;
        const var15 = LODConstants.method_2295();
        let var16 = 0;
        if (var15 === LODLevel.field_821) {
            var16 = Math.floor(LODConstants.getDistanceForMax() / MapConstants.field_1430);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.getDistanceForHigh() / MapConstants.field_1430);
        } else if (var15 === LODLevel.field_84) {
            var16 = Math.floor(LODConstants.getDistanceForMedium() / MapConstants.field_1430);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.getDistanceForLow() / MapConstants.field_1430);
        } else if (var15 === LODLevel.field_1883) {
            var16 = Math.floor(
                (LODConstants.getDistanceForMin as ((arg0: number) => number) & typeof LODConstants.getDistanceForMin)(arg1[1]) /
                    MapConstants.field_1430
            );
        }

        if (method_7991()) {
            var16 = Math.max(var57, var58);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58;
        if (var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58) {
            if (!method_8012(var13, var14, arg0, var23, var24, var25, var26, arg1, 0, var16, var45 + var13, var46 + var14, var9, arg2)) {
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
                    // 855 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 855 obf: bootstrap.textContent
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
        _vii: for (let var19 = 1; var19 <= var16; var19++) {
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
                    if (!method_8012(var24_2, var14 + var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vii;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var58) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_8012(var25_2, var14 - var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vii;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var57) {
                for (let var26_2 = var22; var26_2 <= var23_2; var26_2++) {
                    if (!method_8012(var13 + var19, var26_2, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vii;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var57) {
                for (let var27 = var22; var27 <= var23_2; var27++) {
                    if (!method_8012(var13 - var19, var27, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vii;
                        }
                    }
                }
            }
        }
        for (let var28 = var52 + 1; var28 <= var56; var28++) {
            for (let var29 = var53; var29 <= var54; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var57 && var28 <= var58) {
                    method_8013(var60![var29][var28]);
                    var60![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var51 - 1; var30 >= var55; var30--) {
            for (let var31 = var53; var31 <= var54; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var57 && var30 <= var58) {
                    method_8013(var60![var31][var30]);
                    var60![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var50 + 1; var32 <= var54; var32++) {
            for (let var33 = var55; var33 <= var56; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var57 && var33 <= var58) {
                    method_8013(var60![var32][var33]);
                    var60![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var49 - 1; var34 >= var53; var34--) {
            for (let var35 = var55; var35 <= var56; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var57 && var35 <= var58) {
                    method_8013(var60![var34][var35]);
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
                        if (var41_2.method_1820()) {
                            var37++;
                        } else if (var41_2.method_1816() <= LODLevel.field_84) {
                            var38++;
                        }
                    }
                }
            }
        }
        var83 = false;
        if (method_7991()) {
            var80!.field_858 = false;
        }
        if (var11 === var10 && var69 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var69) + 'ms';
                const var43: {
                    // 855 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 855 obf: bootstrap.textContent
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

    const method_8012 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._mga
            method_1071: () => unknown;

            // 855 obf: bootstrap._mjo
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 855 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 855 obf: bootstrap._mhv
            getCanvasWidth: () => number;

            // 855 obf: bootstrap._mhw
            getCanvasHeight: () => number;

            // 855 obf: bootstrap._mjs
            bindOnscreenFramebuffer: (arg0: { method_1017: (arg0: null) => void } | null) => void;

            // 855 obf: bootstrap._mie
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap._mhy
            method_1083: () => void;

            // 855 obf: bootstrap._mil
            method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 855 obf: bootstrap._mhz
            method_1085: () => void;

            // 855 obf: bootstrap._gbw
            method_1091: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 855 obf: bootstrap._mgb
            method_513: () => unknown;
            // 855 obf: bootstrap._mhp
            field_1107: {
                method_479: (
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
                method_478: (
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
            // 855 obf: bootstrap._ucr
            method_153: (arg0: unknown) => boolean;

            // 855 obf: bootstrap._qjd
            method_155: (arg0: unknown) => { method_1554: (arg0: unknown) => unknown };

            // 855 obf: bootstrap._ucw
            method_154: (arg0: unknown, arg1: unknown) => unknown;

            // 855 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2: number,
                arg3: number
            ) => { method_142: () => unknown; g4: () => number; g1: () => number };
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
                var3 = method_7994(var67, var45 + arg0, var46 + arg1);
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
            )(var1_2, var1.method_3931(), var77, var45 + arg0, var46 + arg1, var3);
            var1_2.method_2190(var2);
            var34[0] = (var45 + arg0) * MapConstants.field_1430;
            var34[1] = 0;
            var34[2] = (var46 + arg1) * MapConstants.field_1430;
            var1_2.method_2194(var34);
            (var1.method_3931()!.method_1022 as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.method_1022)(var1_2);
            if (method_7991()) {
                var2.method_2755(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.method_1336() as GraphNode;
        const var4 = var1_2.method_1338();
        let var5: number;
        if (method_7991()) {
            (var38 as { method_926: (arg0: unknown) => void }).method_926(var4);
            var38.scale(2);
            const var6 = var86[1] * var86[1];
            const var7 = !var90.method_932(var38 as { method_923: () => Float32Array; method_924: () => Float32Array });
            var5 = LODConstants.getWorldMapLODForDistance(var6, var7);
        } else {
            var5 = LODConstants.getLODForDistance((var4 as { method_938: (arg0: number[]) => number }).method_938(arg7));
        }
        var2.method_1819(var5);
        if (!var2.method_1820() || arg12 || var83 || (method_7991() && var80!.field_858 === true)) {
            const var8 = var2.method_1712(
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
                var70!.field_2466,
                var80
            );
            if (var8 && method_7991()) {
                var1_2.method_343(var34);
                var82.push({
                    field_3807: var2,
                    field_3808: var34[0],
                    field_3809: var34[2]
                });
                var2.method_2756();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_8013 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.method_93();
            const var1_2 = arg0.method_1336();
            (var1.method_3931()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 855 obf: bootstrap.bvw._vin
    var77.method_1327 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1824: () => { method_1799: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var139; var1++) {
            const var2 = var138[var1]!.method_1824();
            if (var2.method_1799(arg0, arg1)) {
                arg2.push(var138[var1]);
            }
        }
    };

    // 855 obf: bootstrap.bvw._vip
    var77.method_1900 = (
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: Float32Array;
            // 855 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_2695: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_1638;
        if (arg2) {
            var1 = var86;
        }
        const var2 = Math.floor(var1[0] / MapConstants.field_1430) - var45;
        const var3 = Math.floor(var1[2] / MapConstants.field_1430) - var46;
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
        if (var1[0] % MapConstants.field_1430 > MapConstants.field_1430 - MapConstants.field_1418 * 8) {
            var6++;
        } else if (var1[0] % MapConstants.field_1430 < MapConstants.field_1418 * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.field_1430 > MapConstants.field_1430 - MapConstants.field_1418 * 8) {
            var8++;
        } else if (var1[2] % MapConstants.field_1430 < MapConstants.field_1418 * 8) {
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
                if (var11 === undefined || var11.method_1818() > LODLevel.LOW || var11.method_1818() > LODConstants.method_2295()) {
                    continue;
                }
                const var12 = var11.method_2731();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if ((method_8014 as ((arg0: typeof arg1, arg1_2: number, arg2_2: unknown, arg3: unknown, arg4: typeof var1, arg5: typeof arg2) => boolean) & typeof method_8014)(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_8014 = (
        arg0: { method_2695: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_2550(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_2695(var86);
            if (var1 >= (MapConstants.field_1430 / 2) * (MapConstants.field_1430 / 2)) {
                return false;
            }
            if (!var90.method_932(arg2.method_976() as { method_923: () => Float32Array; method_924: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_2694(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_2695(arg4);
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

    var77.method_2603 = (arg0?: number[]) => {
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

    method_8015 = (arg0) => {
        const var1 = arg0.method_2191();
        if (var1 !== undefined && var1.method_89() === EntityType.field_1626) {
            arg0.method_343(var34);
            (
                var82.push as ((arg0: { field_3807: { method_89: () => number }; field_3808: number; field_3809: number }) => number) &
                    typeof var82.push
            )({
                field_3807: var1,
                field_3808: var34[0],
                field_3809: var34[2]
            });
            return;
        }
        const var2 = arg0.method_1021();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_8015(
                    var2[var3] as {
                        // 855 obf: bootstrap._gyg
                        method_2191: () => { method_89: () => number };

                        // 855 obf: bootstrap._gzb
                        method_343: (arg0: Float32Array) => void;

                        // 855 obf: bootstrap._gxz
                        method_1021: () => unknown[];
                    }
                );
            }
        }
    };
    return var77;
};

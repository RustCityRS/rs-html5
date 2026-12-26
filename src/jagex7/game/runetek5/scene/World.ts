import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { SceneManager } from './SceneManager';
import type { class_14 } from '../../../unidentified/class_14';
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

// 831 obf: bootstrap.jo
export interface World {
    // 831 obf: bootstrap.jo._vcq
    method_3444: () => { method_2743: () => unknown };

    // 831 obf: bootstrap.jo._vcs
    method_2429: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        method_3211: () => string | null;
    };

    // 831 obf: bootstrap.jo._vcu
    method_2428: () => { field_2171: CoordGrid; field_2901: unknown; members: boolean }[] | null;

    // 831 obf: bootstrap.jo._vcv
    method_1812: () => unknown;

    // 831 obf: bootstrap.jo._lsp
    method_2744: () => EffectState;

    // 831 obf: bootstrap.jo._vcw
    method_2426: () => number;

    // 831 obf: bootstrap.jo._vcy
    method_2427: () => number;

    // 831 obf: bootstrap.jo._vda
    method_2425: (arg0: number, arg1: number) => MapSquare | undefined;

    // 831 obf: bootstrap.jo._vdc
    method_2836: () => number[];

    // 831 obf: bootstrap.jo._hgx
    method_1681: () => unknown;

    // 831 obf: bootstrap.jo._vdd
    method_1679: () => unknown;

    // 831 obf: bootstrap.jo._ltg
    method_2671: () => { field_3142: unknown } | undefined;

    // 831 obf: bootstrap.jo._vde
    method_3480: () => boolean;

    // 831 obf: bootstrap.jo._vdf
    method_3481: (arg0: boolean) => void;

    // 831 obf: bootstrap.jo._vdh
    method_3482: () => boolean;

    // 831 obf: bootstrap.jo._vdi
    method_3483: () => void;

    // 831 obf: bootstrap.jo._vdk
    method_3450: () => number;

    // 831 obf: bootstrap.jo._vdm
    method_3477: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.jo._vdo
    method_3478: (arg0: number) => void;

    // 831 obf: bootstrap.jo._vdp
    method_3484: (arg0: number) => unknown;

    // 831 obf: bootstrap.jo._vdr
    method_1819: () => boolean;

    // 831 obf: bootstrap.jo._vdt
    method_2851: (arg0: boolean) => void;

    // 831 obf: bootstrap.jo._vdy
    method_3485: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 831 obf: bootstrap.jo._vea
    method_2432: () => { field_2902: MapSquare | undefined; field_2903: number; field_2904: number }[];

    // 831 obf: bootstrap.jo._veb
    method_3486: () => void;

    // 831 obf: bootstrap.jo._kue
    getNear: () => number;

    // 831 obf: bootstrap.jo._ved
    method_3487: () => Float32Array;

    // 831 obf: bootstrap.jo._vef
    method_3488: () => Float32Array;

    // 831 obf: bootstrap.jo._veg
    method_2421: () => Float32Array;

    // 831 obf: bootstrap.jo._vei
    method_2422: () => Float32Array;

    // 831 obf: bootstrap.jo._vej
    method_3443: () => unknown;

    // 831 obf: bootstrap.jo._vel
    method_2834: () => number;

    // 831 obf: bootstrap.jo._vem
    method_2835: () => number;

    // 831 obf: bootstrap.jo._ven
    method_1820: () => { width: number; height: number };

    // 831 obf: bootstrap.jo._vep
    method_3489: (arg0: number) => void;

    // 831 obf: bootstrap.jo._ver
    method_2806: () => number;

    // 831 obf: bootstrap.jo._vet
    method_3490: () => void;

    // 831 obf: bootstrap.jo._vev
    method_3491: () => boolean;

    // 831 obf: bootstrap.jo._vex
    method_1822: (arg0: {
        // 831 obf: bootstrap._fxz
        method_1651: () => { method_1702: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 831 obf: bootstrap.jo._clk
    method_2743: () => unknown;

    // 831 obf: bootstrap.jo._vey
    method_3492: (arg0?: unknown) => void;

    // 831 obf: bootstrap.jo._vfa
    method_3493: () => boolean;

    // 831 obf: bootstrap.jo._vfb
    method_3494: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 831 obf: bootstrap.jo._vfd
    method_3495: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 831 obf: bootstrap.jo._vff
    method_3496: (
        arg0: number[][][],
        arg1: {
            // 831 obf: bootstrap._xdu
            field_3142: unknown;
        }
    ) => void;

    // 831 obf: bootstrap.jo._je
    method_420: () => void;

    // 831 obf: bootstrap.jo._bfn
    method_154: () => void;

    // 831 obf: bootstrap.jo._vfj
    method_3497: () => unknown;

    // 831 obf: bootstrap.jo._sg
    method_434: () => void;

    // 831 obf: bootstrap.jo._vfk
    method_3498: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: bootstrap.jo._iv
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 831 obf: bootstrap._kvg
            getViewMatrix: (arg0: Float32Array) => void;

            // 831 obf: bootstrap._kuw
            method_1278: (arg0: Float32Array) => void;

            // 831 obf: bootstrap._kuv
            method_1277: (arg0: Float32Array) => void;

            // 831 obf: bootstrap._kue
            getNear: () => number;

            // 831 obf: bootstrap._kug
            getDistanceForLOD: () => number;

            // 831 obf: bootstrap._kub
            getFieldOfView: () => number;

            // 831 obf: bootstrap._kud
            getAspectRatio: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 831 obf: bootstrap.level
            level: number;
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg4: number,
        arg5: {
            // 831 obf: bootstrap.w
            w: number;
            // 831 obf: bootstrap._bxn
            field_1253: number;
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 831 obf: bootstrap.left
            left: number;
            // 831 obf: bootstrap._btj
            field_856: number;
            // 831 obf: bootstrap.top
            top: number;
            // 831 obf: bootstrap._btk
            field_857: number;
        }
    ) => number | undefined;

    // 831 obf: bootstrap.jo._vfm
    method_1872: (arg0: {
        method_1290: () => { method_1821: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1664: (arg0: boolean) => void;
    }) => boolean;

    // 831 obf: bootstrap.jo._vfp
    method_3499: () => void;

    // 831 obf: bootstrap.jo._vfq
    method_3066: (
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number
    ) => undefined;

    // 831 obf: bootstrap.jo._vft
    method_3500: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.jo._vfv
    method_3501: (arg0: unknown) => void;

    // 831 obf: bootstrap.jo._iuf
    method_140: (arg0: unknown, arg1: number, arg2: number[]) => number | undefined;

    // 831 obf: bootstrap.jo._vgi
    method_3502: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1651: () => { method_1702: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 831 obf: bootstrap.jo._vgk
    method_1828: (
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: Float32Array;
            // 831 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3449: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 831 obf: bootstrap.jo._vgm
    method_3396: (arg0?: number[]) => unknown[] | undefined;
}

// 831 obf: bootstrap.jo
export const World = (arg0: {
    // 831 obf: bootstrap._clu
    sceneManager: typeof SceneManager;
    // 831 obf: bootstrap._bh
    field_936: {
        method_1101: () => unknown;
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { method_626: (arg0: null) => void } | null) => void;
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1112: () => void;
        method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1114: () => void;
        method_1120: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        method_521: () => unknown;
        field_1543: {
            method_1073: (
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
            method_1072: (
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
    // 831 obf: bootstrap._bi
    js5ResourceProvider: {
        method_667: (arg0: unknown) => boolean;
        method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
        method_668: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_226: () => unknown; g4: () => number; g1: () => number };
    };
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._clp
    field_1973: typeof AssetBuilder;
    // 831 obf: bootstrap._iti
    field_3835: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        method_3211: () => unknown;
    };
    // 831 obf: bootstrap._eig
    field_1108: {
        method_602: (arg0: number) => unknown;
        method_434: () => void;
        method_144: (arg0: number) => unknown;
        method_604: () => unknown;
        method_593: () => unknown;
        method_352: (arg0: number, arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }) => void;
        method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_585: (arg0: Float32Array, arg1: number) => void;
        method_586: (arg0: Float32Array, arg1: number) => void;
        method_587: (arg0: Float32Array, arg1: number) => void;
        method_588: (arg0: Float32Array, arg1: number) => void;
        method_589: (arg0: unknown, arg1: number) => void;
    };
    // 831 obf: bootstrap._itl
    field_3836: unknown;
    // 831 obf: bootstrap._clq
    field_3837: unknown;
    // 831 obf: bootstrap._itk
    field_3614: unknown;
    // 831 obf: bootstrap._itm
    field_3838: unknown;
}) => {
    let var1: SceneGraph;
    let method_7943: (arg0: {
        // 831 obf: bootstrap._gzv
        method_1821: () => { method_998: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 831 obf: bootstrap._gzy
        method_1887: () => { method_1673: () => void };

        // 831 obf: bootstrap._gzr
        method_1058: () => unknown[];
    }) => void;
    let method_7944: (
        arg0: {
            // 831 obf: bootstrap._mgv
            method_1101: () => unknown;

            // 831 obf: bootstrap._mko
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 831 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 831 obf: bootstrap._miy
            getCanvasWidth: () => number;

            // 831 obf: bootstrap._mja
            getCanvasHeight: () => number;

            // 831 obf: bootstrap._mkr
            bindOnscreenFramebuffer: (arg0: { method_626: (arg0: null) => void } | null) => void;

            // 831 obf: bootstrap._mji
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap._mjb
            method_1112: () => void;

            // 831 obf: bootstrap._mjp
            method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: bootstrap._mjd
            method_1114: () => void;

            // 831 obf: bootstrap._gee
            method_1120: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 831 obf: bootstrap._mgw
            method_521: () => unknown;
            // 831 obf: bootstrap._mit
            field_1543: {
                method_1073: (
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
                method_1072: (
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
    let method_7945: (
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg2: number
    ) => void;
    let method_7946: (
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7947: (
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7948: (
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7949: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_7950: (
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_7951: (
        arg0: {
            // 831 obf: bootstrap._cag
            maxPoint: number[];
            // 831 obf: bootstrap._caf
            minPoint: number[];
        },
        arg1: {
            // 831 obf: bootstrap._cag
            maxPoint: number[];
            // 831 obf: bootstrap._caf
            minPoint: number[];
        }
    ) => number;
    let method_7952: (
        arg0: {
            // 831 obf: bootstrap.priority
            priority: number;
            // 831 obf: bootstrap._brf
            shaderTypeID: number;
            // 831 obf: bootstrap._dxl
            field_1023: number;
            // 831 obf: bootstrap._bsk
            drawEyeDepth: number;
        },
        arg1: {
            // 831 obf: bootstrap.priority
            priority: number;
            // 831 obf: bootstrap._brf
            shaderTypeID: number;
            // 831 obf: bootstrap._dxl
            field_1023: number;
            // 831 obf: bootstrap._bsk
            drawEyeDepth: number;
        }
    ) => number;
    let method_7953: (
        arg0: {
            // 831 obf: bootstrap._bsk
            drawEyeDepth: number;
            // 831 obf: bootstrap._pah
            field_1106: number;
            // 831 obf: bootstrap._gcr
            field_1105: number;
            // 831 obf: bootstrap._gct
            field_1107: number;
            // 831 obf: bootstrap._brf
            shaderTypeID: number;
            // 831 obf: bootstrap._dxl
            field_1023: number;
        },
        arg1: {
            // 831 obf: bootstrap._bsk
            drawEyeDepth: number;
            // 831 obf: bootstrap._pah
            field_1106: number;
            // 831 obf: bootstrap._gcr
            field_1105: number;
            // 831 obf: bootstrap._gct
            field_1107: number;
            // 831 obf: bootstrap._brf
            shaderTypeID: number;
            // 831 obf: bootstrap._dxl
            field_1023: number;
        }
    ) => number;
    let method_7955: (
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
    let method_7957: (
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7958: (
        arg0: {
            method_3398: () => number;
            method_746: () => number;
            method_3397: () => number;
            method_2110: () => number;
            method_2111: () => number;
            method_2112: () => unknown;
            method_2114: () => number;
            method_3411: (
                arg0: {
                    method_667: (arg0: unknown) => boolean;
                    method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                    method_668: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                },
                arg1: undefined
            ) => unknown;
            method_2117: () => unknown;
            method_2116: () => unknown;
            method_3399: () => unknown;
            method_3403: () => unknown;
            method_3404: () => unknown;
            method_3405: () => unknown;
            method_3406: () => unknown;
            method_3407: () => unknown;
            method_3408: () => unknown;
            method_3409: () => unknown;
            method_3401: (
                arg0: unknown,
                arg1: {
                    method_667: (arg0: unknown) => boolean;
                    method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                    method_668: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                }
            ) => unknown;
        },
        arg1: boolean,
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let var16: (arg0: number, arg1: number) => void;
    let method_7959: (arg0: unknown, arg1: number[], arg2: number) => number | undefined;
    let method_7961: (arg0?: MapSquare) => void;
    let method_7962: (
        arg0: { method_3449: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_3370: (arg0: unknown) => unknown;
            method_3449: (arg0: Float32Array) => number;
            method_1024: () => unknown;
            method_3448: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_7963: (arg0: {
        // 831 obf: bootstrap._gzy
        method_1887: () => { method_181: () => number };

        // 831 obf: bootstrap._har
        method_375: (arg0: Float32Array) => void;

        // 831 obf: bootstrap._gzr
        method_1058: () => unknown[];
    }) => void;

    let var21: Float32Array;

    let var22: {
        // 831 obf: bootstrap._clk
        method_2743: () => unknown;
    };

    let var23: {
        // 831 obf: bootstrap._mgv
        method_1101: () => unknown;

        // 831 obf: bootstrap._mko
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 831 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 831 obf: bootstrap._miy
        getCanvasWidth: () => number;

        // 831 obf: bootstrap._mja
        getCanvasHeight: () => number;

        // 831 obf: bootstrap._mkr
        bindOnscreenFramebuffer: (arg0: { method_626: (arg0: null) => void } | null) => void;

        // 831 obf: bootstrap._mji
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 831 obf: bootstrap._mjb
        method_1112: () => void;

        // 831 obf: bootstrap._mjp
        method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 831 obf: bootstrap._mjd
        method_1114: () => void;

        // 831 obf: bootstrap._gee
        method_1120: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 831 obf: bootstrap._mgw
        method_521: () => unknown;
        // 831 obf: bootstrap._mit
        field_1543: {
            method_1073: (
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
            method_1072: (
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
        // 831 obf: bootstrap._uap
        method_667: (arg0: unknown) => boolean;

        // 831 obf: bootstrap._qhg
        method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };

        // 831 obf: bootstrap._uaw
        method_668: (arg0: unknown, arg1: unknown) => unknown;

        // 831 obf: bootstrap.getFile
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => { method_226: () => unknown; g4: () => number; g1: () => number };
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
        // 831 obf: bootstrap._oam
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 831 obf: bootstrap._wcs
        method_3211: () => unknown;
    };

    let var41: { field_2171: CoordGrid; field_2901: unknown; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var42: {
        // 831 obf: bootstrap._xgv
        method_602: (arg0: number) => unknown;

        // 831 obf: bootstrap._sg
        method_434: () => void;

        // 831 obf: bootstrap._kte
        method_144: (arg0: number) => unknown;

        // 831 obf: bootstrap._xgy
        method_604: () => unknown;

        // 831 obf: bootstrap._xgl
        method_593: () => unknown;

        // 831 obf: bootstrap._msn
        method_352: (arg0: number, arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }) => void;

        // 831 obf: bootstrap._msp
        method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 831 obf: bootstrap._xgc
        method_585: (arg0: Float32Array, arg1: number) => void;

        // 831 obf: bootstrap._xgf
        method_586: (arg0: Float32Array, arg1: number) => void;

        // 831 obf: bootstrap._xgg
        method_587: (arg0: Float32Array, arg1: number) => void;

        // 831 obf: bootstrap._xgh
        method_588: (arg0: Float32Array, arg1: number) => void;

        // 831 obf: bootstrap._xgj
        method_589: (arg0: unknown, arg1: number) => void;
    };

    let var43: unknown;
    let var44:
        | {
              // 831 obf: bootstrap._efj
              method_3503: () => unknown;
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
              // 831 obf: bootstrap._xdu
              field_3142: unknown;
          }
        | undefined = undefined;

    let var71 = false;

    let var72 = false;

    let var73: {
        // 831 obf: bootstrap._gdn
        method_3402: () => boolean;

        // 831 obf: bootstrap._geb
        method_3411: (
            arg0: {
                method_667: (arg0: unknown) => boolean;
                method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                method_668: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 831 obf: bootstrap._gdm
        method_3401: (
            arg0: unknown,
            arg1: {
                method_667: (arg0: unknown) => boolean;
                method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                method_668: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 831 obf: bootstrap._gdc
        method_2114: () => number;

        // 831 obf: bootstrap._gdl
        method_2530: (arg0: unknown) => void;
    };
    let var74 = false;
    let var75 = 0;

    const var76: Record<number, unknown> = {};

    const var77 = {
        // 831 obf: bootstrap.jo._vcq
        method_3444() {
            return var22;
        },

        // 831 obf: bootstrap.jo._vcs
        method_2429() {
            return var40;
        },

        // 831 obf: bootstrap.jo._vcu
        method_2428() {
            return var41;
        },

        // 831 obf: bootstrap.jo._vcv
        method_1812() {
            return var1.getRootNode();
        },

        // 831 obf: bootstrap.jo._lsp
        method_2744() {
            return var42;
        },

        // 831 obf: bootstrap.jo._vcw
        method_2426(): number {
            return var47;
        },

        // 831 obf: bootstrap.jo._vcy
        method_2427(): number {
            return var48;
        },

        // 831 obf: bootstrap.jo._vda
        method_2425(arg0: number, arg1: number) {
            if (var60 === undefined || var60[arg0 - var45] === undefined) {
                return undefined;
            }
            return var60[arg0 - var45][arg1 - var46];
        },

        // 831 obf: bootstrap.jo._vdc
        method_2836() {
            return var62;
        },

        // 831 obf: bootstrap.jo._hgx
        method_1681() {
            return var65;
        },

        // 831 obf: bootstrap.jo._vdd
        method_1679() {
            return var66;
        },

        // 831 obf: bootstrap.jo._ltg
        method_2671() {
            return var70;
        },

        // 831 obf: bootstrap.jo._vde
        method_3480(): boolean {
            return var61 !== undefined && var61.method_1643() <= LODLevel.field_891;
        },

        // 831 obf: bootstrap.jo._vdf
        method_3481(arg0: boolean): void {
            var71 = arg0;
        },

        // 831 obf: bootstrap.jo._vdh
        method_3482(): boolean {
            return var71;
        },

        // 831 obf: bootstrap.jo._vdi
        method_3483(): void {
            var72 = !var72;
        },

        // 831 obf: bootstrap.jo._vdk
        method_3450(): number {
            return var75++;
        },

        // 831 obf: bootstrap.jo._vdm
        method_3477(arg0: number, arg1: unknown): void {
            var76[arg0] = arg1;
        },

        // 831 obf: bootstrap.jo._vdo
        method_3478(arg0: number): void {
            var76[arg0] = undefined;
        },

        // 831 obf: bootstrap.jo._vdp
        method_3484(arg0: number) {
            return var76[arg0];
        }
    } as World;
    let var78: unknown = undefined;
    let var79: null | undefined = undefined;
    let var80:
        | {
              // 831 obf: bootstrap._vdv
              terrainLightingA: number;
              // 831 obf: bootstrap._vdw
              terrainLightingB: number;
              // 831 obf: bootstrap._bpr
              worldMap3DViewLightingX: number;
              // 831 obf: bootstrap._bps
              worldMap3DViewLightingY: number;
              // 831 obf: bootstrap._bpt
              worldMap3DViewLightingZ: number;
              // 831 obf: bootstrap._tqa
              field_1329: boolean;
          }
        | undefined = undefined;
    const method_7939 = (): boolean => {
        return var80 !== undefined;
    };

    const var82 = new Array<{ field_2902: MapSquare | undefined; field_2903: number; field_2904: number }>(0);

    let var83 = false;

    const var84 = MapEnvironmentSettings({ field_3801: true });
    const var85 = MapConstants.field_912 / 2;

    const var86 = vec3.create();
    const var87 = vec3.create();
    const var88 = mat4.create();
    let var89 = var88;
    const var90 = new Frustum();

    const var91 = mat4.create();

    const var92 = mat4.create();

    let var93 = MapConstants.field_649;

    let var94 = 0;

    const var95 = {
        width: -1,
        height: -1
    };
    const method_7940 = (arg0: number, arg1: number): void => {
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
        method_1887: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        method_1883: () => unknown;
    }>(50);
    let var131 = 0;
    const var132 = new Array<
        | {
              method_1887: () =>
                  | { method_1655: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              method_1883: () => unknown;
          }
        | undefined
    >(1e3);
    let var133 = 0;
    let var134 = true;
    let var135 = true;

    const var136 = Array<DrawableQueue>(RenderPassType.field_1126);
    var136[RenderPassType.field_1124] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_683] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_1125] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_644] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_656] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_657] = new DrawableQueue(1e3, 50, 1e3);
    const var137 = new (
        DrawableQueueManager as (new (arg0: typeof var136, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var136, RenderPassType.field_1125, DrawableQueue.field_3365.field_1159);
    const var138 = new Array<{ method_1651: () => { method_1702: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var139 = 0;
    const var140 = 0;
    const var141 = 1;
    const var142 = 2;
    const var143 = new Array<unknown>(4);
    let var144 = 0;

    const var145 = MapConstants.field_912 * 16;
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

    const method_7941 = (): void => {
        const var1_2 = var1.getRootNode();
        const var2 = var40.getBounds(var67 !== undefined);
        var45 = Math.floor(var2.displayMinX / MapConstants.field_923);
        var47 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.field_923);
        var57 = var47 - var45;
        var46 = Math.floor(var2.displayMinZ / MapConstants.field_923);
        var48 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.field_923);
        var58 = var48 - var46;
        if (var57 > var58) {
            var59 = var57;
        } else {
            var59 = var58;
        }
        var60 = new Array<(MapSquare | undefined)[]>(var57 + 1);
        var65 = new HeightMap({
            field_3687: var60,
            field_3688: var45,
            field_3689: var47,
            field_3690: var46,
            field_3691: var48
        });
        var66 = new LinkMap({
            field_3687: var60,
            field_3688: var45,
            field_3689: var47,
            field_3690: var46,
            field_3691: var48
        });
        for (let var3 = var45; var3 <= var47; var3++) {
            var60[var3 - var45] = new Array<MapSquare | undefined>(var58 + 1);
        }
    };

    const method_7942 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var40.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.field_649);
        for (let var3 = 0; var3 < MapConstants.field_649; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.field_910);
            for (let var4 = 0; var4 < MapConstants.field_910; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(MapConstants.field_910);
                for (let var5 = 0; var5 < MapConstants.field_910; var5++) {
                    const var6 = arg1 * MapConstants.field_910 + var4 - Math.floor(var1.displayMinX / MapConstants.field_911);
                    const var7 = arg2 * MapConstants.field_910 + var5 - Math.floor(var1.displayMinZ / MapConstants.field_911);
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
    if (arg0.sceneManager !== undefined && arg0.field_936 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_1946 !== undefined && arg0.field_1973 !== undefined && arg0.field_3835 !== undefined && arg0.field_1108 !== undefined && arg0.field_3836 !== undefined) {
        var22 = arg0.sceneManager;
        var23 = arg0.field_936;
        var24 = arg0.js5ResourceProvider;
        var25 = arg0.field_1946;
        var26 = arg0.field_1973;
        var27 = arg0.field_3837;
        var40 = arg0.field_3835;
        var42 = arg0.field_1108;
        var70 = arg0.field_3836 as
            | {
                  // 831 obf: bootstrap._xdu
                  field_3142: unknown;
              }
            | undefined;
        if (arg0.field_3614 !== undefined) {
            var67 = arg0.field_3614 as number[][][];
        }
        if (arg0.field_3838 !== undefined) {
            var44 = arg0.field_3838 as
                | {
                      // 831 obf: bootstrap._efj
                      method_3503: () => unknown;
                  }
                | undefined;
        }
        method_7941();
    } else {
        throw new Error('829 ');
    }

    var77.method_1819 = method_7939;

    // 831 obf: bootstrap.jo._vdt
    var77.method_2851 = (arg0: boolean): void => {
        var82.length = 0;
        if (arg0 === true) {
            (var80 as
                | {
                      // 831 obf: bootstrap._vdv
                      terrainLightingA: number;
                      // 831 obf: bootstrap._vdw
                      terrainLightingB: number;
                      // 831 obf: bootstrap._bpr
                      worldMap3DViewLightingX: number;
                      // 831 obf: bootstrap._bps
                      worldMap3DViewLightingY: number;
                      // 831 obf: bootstrap._bpt
                      worldMap3DViewLightingZ: number;
                      // 831 obf: bootstrap._tqa
                      field_1329: boolean;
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
            (method_7963 as ((arg0: GraphNode | undefined) => void) & typeof method_7963)(var1.getRootNode());
        } else {
            var80 = undefined;
        }
        LODConstants.method_2851(arg0);
        var74 = true;
        var83 = true;
    };

    // 831 obf: bootstrap.jo._vdy
    var77.method_3485 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var80!.terrainLightingA = arg0;
        var80!.terrainLightingB = arg1;
        var80!.worldMap3DViewLightingX = arg2;
        var80!.worldMap3DViewLightingY = arg3;
        var80!.worldMap3DViewLightingZ = arg4;
        var80!.field_1329 = true;
    };

    // 831 obf: bootstrap.jo._vea
    var77.method_2432 = () => {
        return var82;
    };

    // 831 obf: bootstrap.jo._veb
    var77.method_3486 = (): void => {
        var83 = true;
    };

    // 831 obf: bootstrap.jo._kue
    var77.getNear = (): number => {
        return var85;
    };

    // 831 obf: bootstrap.jo._ved
    var77.method_3487 = () => {
        return var88;
    };

    // 831 obf: bootstrap.jo._vef
    var77.method_3488 = () => {
        return var89;
    };

    // 831 obf: bootstrap.jo._veg
    var77.method_2421 = () => {
        return var91;
    };

    // 831 obf: bootstrap.jo._vei
    var77.method_2422 = () => {
        return var92;
    };

    // 831 obf: bootstrap.jo._vej
    var77.method_3443 = () => {
        return var90;
    };

    // 831 obf: bootstrap.jo._vel
    var77.method_2834 = (): number => {
        return var93;
    };

    // 831 obf: bootstrap.jo._vem
    var77.method_2835 = (): number => {
        return var94;
    };

    // 831 obf: bootstrap.jo._ven
    var77.method_1820 = () => {
        return var95;
    };

    // 831 obf: bootstrap.jo._vep
    var77.method_3489 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var122 = arg0;
    };

    // 831 obf: bootstrap.jo._ver
    var77.method_2806 = (): number => {
        return var123;
    };

    // 831 obf: bootstrap.jo._vet
    var77.method_3490 = (): void => {
        var135 = !var135;
    };

    // 831 obf: bootstrap.jo._vev
    var77.method_3491 = (): boolean => {
        return var135;
    };

    // 831 obf: bootstrap.jo._vex
    var77.method_1822 = (arg0: {
        // 831 obf: bootstrap._fxz
        method_1651: () => { method_1702: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var138[var139++] = arg0;
    };

    // 831 obf: bootstrap.jo._clk
    var77.method_2743 = () => {
        return var22.method_2743();
    };

    // 831 obf: bootstrap.jo._vey
    var77.method_3492 = (arg0?: unknown): void => {};

    // 831 obf: bootstrap.jo._vfa
    var77.method_3493 = (): boolean => {
        return var147;
    };

    // 831 obf: bootstrap.jo._vfb
    var77.method_3494 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var153 = arg0;
    };

    // 831 obf: bootstrap.jo._vfd
    var77.method_3495 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var160 = arg0;
        var162 = arg3;
        var163 = arg4;
    };

    // 831 obf: bootstrap.jo._vff
    var77.method_3496 = (
        arg0: number[][][],
        arg1: {
            // 831 obf: bootstrap._xdu
            field_3142: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('827 ');
        }
        if (var67 === undefined) {
            throw new Error('828 ');
        }
        var67 = arg0;
        var70 = arg1;
        for (let var1 = var45; var1 <= var47; var1++) {
            for (let var2 = var46; var2 <= var48; var2++) {
                const var3 = var60![var1 - var45][var2 - var46];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_7942(var67, var1, var2);
                if (!var3.method_3470(var4)) {
                    (var3.method_3472 as ((arg0: typeof var4) => void) & typeof var3.method_3472)(var4);
                }
            }
        }
    };

    // 831 obf: bootstrap.jo._je
    var77.method_420 = (): void => {
        var129?.method_418();
        var128?.method_418();
        var126?.method_418();
        var127?.method_418();
        var129 = var128 = var126 = var127 = null;
        for (let var1_2 = 0; var1_2 < var60!.length; var1_2++) {
            for (let var2 = 0; var2 < var60![var1_2].length; var2++) {
                if (var60![var1_2][var2] !== undefined) {
                    method_7961(var60![var1_2][var2]);
                }
            }
        }
        var60 = undefined;
        var1.method_154();
        for (let var3 = 0; var3 < var138.length; var3++) {
            var138[var3] = undefined;
        }
        var139 = 0;
        for (let var4 = 0; var4 < var132.length; var4++) {
            var132[var4] = undefined;
        }
        var131 = var133 = 0;
    };
    const var166 = var77.method_420;

    // 831 obf: bootstrap.jo._bfn
    var77.method_154 = (): void => {
        var166();
        method_7941();
    };

    // 831 obf: bootstrap.jo._vfj
    var77.method_3497 = () => {
        const var1 = var42.method_602(EffectId.field_648);
        return var23.method_1101() && var1;
    };

    // 831 obf: bootstrap.jo._sg
    var77.method_434 = (): void => {
        var42.method_434();
        if (!var77.method_3480()) {
            GameShell.method_131(false);
        }
    };

    // 831 obf: bootstrap.jo._vfk
    var77.method_3498 = (
        {
            method_3498(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_3497();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var129 === null || var129.getWidth() !== arg2 || var129.getHeight() !== arg3 || var129.method_620() !== var1) {
                        if (var129 !== null) {
                            var129.method_418();
                        }
                        var129 = var23.method_450(arg2, arg3, true, false, var1);
                        var129.method_417();
                    }
                } else if (var129 !== null) {
                    var129.method_418();
                    var129 = null;
                }

                if (var128 === null || (arg0 && (var126 === null || var127 === null)) || var128.getWidth() !== arg2 || var128.getHeight() !== arg3 || var128.method_620() !== var1) {
                    if (var128 !== null) {
                        var128.method_418();
                    }
                    if (var126 !== null) {
                        var126.method_418();
                    }
                    if (var127 !== null) {
                        var127.method_418();
                    }
                    var128 = var23.method_450(arg2, arg3, true, false, var1);
                    var128.method_417();
                    if (arg0) {
                        let var2 = arg2 * var124;
                        let var3 = arg3 * var124;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var126 = var23.method_450(var2, var3, true, false, var1);
                        var126.method_417();
                        var127 = var23.method_450(var2, var3, true, false, var1);
                        var127.method_417();
                    } else {
                        var126 = null;
                        var127 = null;
                    }
                }
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).method_3498;

    // 831 obf: bootstrap.jo._iv
    var77.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 831 obf: bootstrap._kvg
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._kuw
                    method_1278: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._kuv
                    method_1277: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._kue
                    getNear: () => number;

                    // 831 obf: bootstrap._kug
                    getDistanceForLOD: () => number;

                    // 831 obf: bootstrap._kub
                    getFieldOfView: () => number;

                    // 831 obf: bootstrap._kud
                    getAspectRatio: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 831 obf: bootstrap.level
                    level: number;
                    // 831 obf: bootstrap._gzb
                    field_1920: number[];
                },
                arg4: number,
                arg5: {
                    // 831 obf: bootstrap.w
                    w: number;
                    // 831 obf: bootstrap._bxn
                    field_1253: number;
                    // 831 obf: bootstrap.x
                    x: number;
                    // 831 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 831 obf: bootstrap.left
                    left: number;
                    // 831 obf: bootstrap._btj
                    field_856: number;
                    // 831 obf: bootstrap.top
                    top: number;
                    // 831 obf: bootstrap._btk
                    field_857: number;
                }
            ) {
                let var1_2: unknown;

                var134 = var135;
                const var2_2 = arg1 - var120;
                var120 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.field_1253;
                const var5_2 = var3_2 / var4_2;
                method_7940(var3_2, var4_2);
                var93 = arg4;
                var94 = arg3.level;
                var139 = 0;
                var131 = var133 = 0;
                (EffectManager.method_759 as ((arg0: typeof var42) => void) & typeof EffectManager.method_759)(var42);
                const var6_2 = var42.method_144(EffectId.field_655);
                (var6_2 as { method_517: (arg0: boolean) => void }).method_517(var125);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = method_7939() ? new Array<unknown>(0) : var42.method_604();
                const sceneScale = method_7939() || var7_2 ? 1 : var23.getSceneScale(var3_2, var4_2, var42.method_602(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_3498 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_3498)(
                    var7_2,
                    (var8_2 as { length: number }).length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var91);
                arg2.method_1278(var86);
                arg2.method_1277(var87);
                const var9_2 = method_7939() ? var86[1] - 50 : arg2.getNear();
                const var10 = method_7939() ? var86[1] + 50 : arg2.getDistanceForLOD();
                if (var7_2) {
                    var123 = var124;
                    const var11 = var125 ? -0.5 : 0.5;
                    mat4.method_380(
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
                    mat4.method_379(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var89);
                } else {
                    var123 = 1;
                    mat4.method_379(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var88);
                    var89 = var88;
                }
                var90.method_1367(var91, var88);
                mat4.method_185(var89, var91, var92);
                let var12 = arg1;
                if (SceneTimeOverride.method_3345() !== -1) {
                    var12 = SceneTimeOverride.method_3345();
                }
                const var13_2 = method_7959(arg0, arg3.field_1920, arg1);
                var144 = 0;
                var143[var144] = var90;
                var144++;
                let var14_2 = false;
                if (var61 !== undefined) {
                    if (var42.method_602(EffectId.field_645)) {
                        method_7944(var23, arg2.getFieldOfView(), arg2.getAspectRatio(var3_2, var4_2), arg2.getNear());
                        var143[var144] = var101;
                        var144++;
                    }
                    if (ReflectionManager.method_597()) {
                        var14_2 = method_7949(renderWidth, renderHeight, var86, var2_2);
                        if (var14_2) {
                            var143[var144] = var116;
                            var144++;
                        }
                    }
                }
                var1.visibilityTestFrustums(arg0, var143 as { method_1024: (arg0: unknown) => void }[], undefined, var144, var140);
                (var146 as { minPoint: Float32Array }).minPoint[0] = arg3.field_1920[0] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[1] = arg3.field_1920[1] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[2] = arg3.field_1920[2] - var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_1920[0] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_1920[1] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_1920[2] + var145;
                (method_7943 as ((arg0: GraphNode | undefined) => void) & typeof method_7943)(var1.getRootNode());
                const var15 = var42.method_144(EffectId.field_654);
                let var16 = false;
                if (var61 !== undefined) {
                    if (var42.method_602(EffectId.field_654) && (var1.intersectLine as ((arg0_2: typeof var86, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.intersectLine>) & typeof var1.intersectLine)(var86, arg3.field_1920, arg0, 0)) {
                        vec3.set(arg3.field_1920, var35);
                        (
                            ScreenSpace.method_2419 as ((
                                arg0: typeof var35,
                                arg1: typeof var77,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_2419>) &
                                typeof ScreenSpace.method_2419
                        )(var35, var77, true);
                        var35[0] = ((var35[0] + 1) * var23.getCanvasWidth() * sceneScale) / 2;
                        var35[1] = ((var35[1] + 1) * var23.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_499: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_499(
                            var35[0],
                            var35[1],
                            100 * sceneScale,
                            var35[2]
                        );
                        var16 = true;
                    } else {
                        (var15 as { method_499: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_499(0, 0, 0, 0);
                    }
                    if (var42.method_602(EffectId.field_645)) {
                        method_7945(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_597()) {
                        method_7950(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_7939()) {
                        method_7957(arg3, arg2.getNear(), arg2.getDistanceForLOD());
                    }
                }
                (var1.visibilityTest2 as ((arg0_2: typeof arg0, arg1: typeof var90, arg2: number) => void) & typeof var1.visibilityTest2)(
                    arg0,
                    var90,
                    var141
                );
                let var17_2:
                    | {
                          // 831 obf: bootstrap._it
                          method_569: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 831 obf: bootstrap._xgv
                                  method_602: (arg0: number) => unknown;

                                  // 831 obf: bootstrap._sg
                                  method_434: () => void;

                                  // 831 obf: bootstrap._kte
                                  method_144: (arg0: number) => unknown;

                                  // 831 obf: bootstrap._xgy
                                  method_604: () => unknown;

                                  // 831 obf: bootstrap._xgl
                                  method_593: () => unknown;

                                  // 831 obf: bootstrap._msn
                                  method_352: (
                                      arg0: number,
                                      arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                                  ) => void;

                                  // 831 obf: bootstrap._msp
                                  method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 831 obf: bootstrap._xgc
                                  method_585: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgf
                                  method_586: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgg
                                  method_587: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgh
                                  method_588: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgj
                                  method_589: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: {
                                  method_1367: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_998: (arg0: unknown) => unknown;
                              },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 831 obf: bootstrap._dqv
                          method_481: (
                              arg0: {
                                  // 831 obf: bootstrap._xgv
                                  method_602: (arg0: number) => unknown;

                                  // 831 obf: bootstrap._sg
                                  method_434: () => void;

                                  // 831 obf: bootstrap._kte
                                  method_144: (arg0: number) => unknown;

                                  // 831 obf: bootstrap._xgy
                                  method_604: () => unknown;

                                  // 831 obf: bootstrap._xgl
                                  method_593: () => unknown;

                                  // 831 obf: bootstrap._msn
                                  method_352: (
                                      arg0: number,
                                      arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                                  ) => void;

                                  // 831 obf: bootstrap._msp
                                  method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 831 obf: bootstrap._xgc
                                  method_585: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgf
                                  method_586: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgg
                                  method_587: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgh
                                  method_588: (arg0: Float32Array, arg1: number) => void;

                                  // 831 obf: bootstrap._xgj
                                  method_589: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: {
                                  method_1367: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_998: (arg0: unknown) => unknown;
                              },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_7939() && var42.method_602(EffectId.field_651)) {
                    var17_2 = var42.method_144(EffectId.field_651) as
                        | {
                              // 831 obf: bootstrap._it
                              method_569: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 831 obf: bootstrap._xgv
                                      method_602: (arg0: number) => unknown;

                                      // 831 obf: bootstrap._sg
                                      method_434: () => void;

                                      // 831 obf: bootstrap._kte
                                      method_144: (arg0: number) => unknown;

                                      // 831 obf: bootstrap._xgy
                                      method_604: () => unknown;

                                      // 831 obf: bootstrap._xgl
                                      method_593: () => unknown;

                                      // 831 obf: bootstrap._msn
                                      method_352: (
                                          arg0: number,
                                          arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                                      ) => void;

                                      // 831 obf: bootstrap._msp
                                      method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 831 obf: bootstrap._xgc
                                      method_585: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgf
                                      method_586: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgg
                                      method_587: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgh
                                      method_588: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgj
                                      method_589: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      method_1367: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_998: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 831 obf: bootstrap._dqv
                              method_481: (
                                  arg0: {
                                      // 831 obf: bootstrap._xgv
                                      method_602: (arg0: number) => unknown;

                                      // 831 obf: bootstrap._sg
                                      method_434: () => void;

                                      // 831 obf: bootstrap._kte
                                      method_144: (arg0: number) => unknown;

                                      // 831 obf: bootstrap._xgy
                                      method_604: () => unknown;

                                      // 831 obf: bootstrap._xgl
                                      method_593: () => unknown;

                                      // 831 obf: bootstrap._msn
                                      method_352: (
                                          arg0: number,
                                          arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                                      ) => void;

                                      // 831 obf: bootstrap._msp
                                      method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 831 obf: bootstrap._xgc
                                      method_585: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgf
                                      method_586: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgg
                                      method_587: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgh
                                      method_588: (arg0: Float32Array, arg1: number) => void;

                                      // 831 obf: bootstrap._xgj
                                      method_589: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      method_1367: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_998: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_759 as ((arg0: typeof var42) => void) & typeof EffectManager.method_759)(var42);
                }
                const var18 = new ViewTransforms(var88, var91, var87, var86);
                const var19 = var42.method_602(EffectId.field_644);
                const var20 = var42.method_602(EffectId.field_656);
                const var21 = var42.method_602(EffectId.field_657);
                if (var134) {
                    var137.method_3479(RenderPassType.field_1125);
                    var137.method_2798(RenderPassType.field_644, var19);
                    var137.method_2798(RenderPassType.field_656, var20);
                    var137.method_2798(RenderPassType.field_657, var21);
                    if (var17_2 !== undefined) {
                        var137.field_3834 = DrawableQueue.field_3365.field_1159;
                        (
                            var17_2.method_569 as ((
                                arg0: typeof var137,
                                arg1: typeof var42,
                                arg2: typeof var90,
                                arg3: typeof var86,
                                arg4: boolean
                            ) => void) &
                                typeof var17_2.method_569
                        )(var137, var42, var90, var86, false);
                    }
                    method_4891(var137, arg0, arg3.field_1920, var18, var91, var88, var141, var12, arg4);
                    method_4890(var136[RenderPassType.field_1125]);
                }
                let var22;
                let var23_2:
                    | {
                          // 831 obf: bootstrap._elg
                          method_451: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 831 obf: bootstrap._elg
                          method_451: () => Texture2D | undefined;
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
                var23.method_452(0, 0, renderWidth, renderHeight);
                var23.gl.clear(var23.gl.COLOR_BUFFER_BIT | var23.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var23.method_1112();
                    var23.method_766(0, 0, renderWidth * var123, renderHeight * var123);
                }
                if (var134) {
                    method_4887(var136[RenderPassType.field_1125]);
                } else {
                    if (var17_2 !== undefined) {
                        (
                            var17_2.method_481 as ((arg0: typeof var42, arg1: typeof var90, arg2: typeof var86, arg3: boolean) => void) &
                                typeof var17_2.method_481
                        )(var42, var90, var86, false);
                    }
                    method_7955(arg0, arg3.field_1920, var18, var91, var88, var141, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_597() && var14_2) {
                    var23.method_1112();
                    ReflectionManager.method_913(var24 as { method_451: () => { method_442: () => unknown } });
                    (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                    var23.method_1114();
                }
                if (var134) {
                    method_4886(var136[RenderPassType.field_1125]);
                    var136[RenderPassType.field_1125].method_2800();
                } else {
                    method_7955(arg0, arg3.field_1920, var18, var91, var88, var141, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_7948(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var19) {
                    method_7946(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var20) {
                    method_7947(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.field_856;
                const var26 = var4_2 - arg6.top - arg6.field_857;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var23.method_1114();
                }
                if ((var8_2 as { length: number }).length === 0) {
                    (
                        var23.method_1120 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var23.method_1120
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while ((var8_2 as { length: number }).length > 0) {
                        const var29 = (var8_2 as { shift: () => unknown }).shift();

                        if (var7_2) {
                            var1_2 = var23_2!.method_451();
                            var7_2 = false;
                        } else {
                            var1_2 = (var8_2 as { length: number }).length % 2 === 0 ? var128!.method_451() : var129!.method_451();
                        }
                        if ((var8_2 as { length: number }).length > 0) {
                            (var29 as { method_481: (arg0: unknown, arg1: Framebuffer | null) => void }).method_481(
                                var1_2,
                                (var8_2 as { length: number }).length % 2 === 0 ? var129 : var128
                            );
                        } else {
                            (var29 as { method_481: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).method_481(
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
    method_7943 = (arg0) => {
        const var1 = arg0.method_1821();
        if (var1 !== undefined && !var1.method_998(var146 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.method_1887();
        if (var2_2 !== undefined && var2_2.method_1673 !== undefined) {
            var2_2.method_1673();
        }
        const var3 = arg0.method_1058();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_7943(
                    var3[var4] as {
                        // 831 obf: bootstrap._gzv
                        method_1821: () => { method_998: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 831 obf: bootstrap._gzy
                        method_1887: () => { method_1673: () => void };

                        // 831 obf: bootstrap._gzr
                        method_1058: () => unknown[];
                    }
                );
            }
        }
    };
    const var167: unknown[] = [];
    method_7944 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.method_379(arg1 / 2, arg2, arg3, MapConstants.field_924 * 0.5, var100);
        var102.method_1367(var91, var100);
        var102.method_572(var105[0]);
        var102.method_570(var105[1]);
        var102.method_574(var105[2]);
        var102.method_576(var105[3]);
        var102.method_573(var105[4]);
        var102.method_571(var105[5]);
        var102.method_575(var105[6]);
        var102.method_577(var105[7]);
        (vec3.method_168 as ((arg0: typeof var107) => number[]) & typeof vec3.method_168)(var107);
        for (let var1 = 0; var1 < var105.length; var1++) {
            (vec3.add as ((arg0: typeof var107, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(var107, var105[var1]);
        }
        (vec3.scale as ((arg0: typeof var107, arg1: number) => number[]) & typeof vec3.scale)(var107, 1 / 8);
        const var2 = var42.method_593();
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof var108) => number[]) & typeof vec3.scale)(
            var2 as number[],
            MapConstants.field_924,
            var108
        );
        (vec3.add as ((arg0: typeof var107, arg1: typeof var108, arg2: typeof var21) => unknown[]) & typeof vec3.add)(
            var107,
            var108,
            var21
        );
        mat4.method_381(var21, var107, var103, var99);
        mat4.inverse(var99);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var105.length; var9++) {
            const var10 = var105[var9];
            mat4.method_368(var99, var10, var109);
            var3 = var109[0] < var3 ? var109[0] : var3;
            var6 = var109[0] > var6 ? var109[0] : var6;
            var4 = var109[1] < var4 ? var109[1] : var4;
            var7 = var109[1] > var7 ? var109[1] : var7;
            var5 = var109[2] < var5 ? var109[2] : var5;
            var8 = var109[2] > var8 ? var109[2] : var8;
        }
        const var11 = var42.method_144(EffectId.field_645);
        var34[0] = Math.abs(var6 - var3) / (var11 as { method_522: () => number }).method_522();
        var34[1] = Math.abs(var7 - var4) / (var11 as { method_522: () => number }).method_522();
        var3 = Math.floor(var3 / var34[0]) * var34[0];
        var4 = Math.floor(var4 / var34[1]) * var34[1];
        var6 = Math.floor(var6 / var34[0]) * var34[0];
        var7 = Math.floor(var7 / var34[1]) * var34[1];
        if (var23.method_521()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.field_924 * 2, var97);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_925 * 2, var8 + MapConstants.field_924 * 2, var97);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_925 * 2, var8, var98);
        mat4.inverse(var99);
        mat4.scale(var99, var104);
        mat4.inverse(var99);
        var101.method_1367(var99, var98);
        (var11 as { method_525: (arg0: number) => void }).method_525(MapConstants.field_924 * 0.4);
        (var11 as { method_527: (arg0: number) => void }).method_527(
            MapConstants.field_924 * 0.5 - (var11 as { method_526: () => number }).method_526()
        );
    };

    method_7945 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.visibilityTest2 as ((arg0_2: typeof arg0, arg1: typeof var101, arg2: number) => void) & typeof var1.visibilityTest2)(
            arg0,
            var101,
            var141
        );
        var42.method_352(EffectId.field_645, {
            field_1109: var99,
            field_1110: var97
        });
        const var1_2 = new ViewTransforms(var97, var99, var87, var86);
        if (var134) {
            var137.method_3479(RenderPassType.field_1124);
            method_4891(var137, arg0, arg1.field_1920, var1_2, var91, var88, var141, arg2, MapConstants.field_649);
            method_4890(var136[RenderPassType.field_1124]);
            method_4888(var136[RenderPassType.field_1124], true, true, true);
            var136[RenderPassType.field_1124].method_2800();
        } else {
            method_7955(arg0, arg1.field_1920, var1_2, var91, var88, var141, arg2, MapConstants.field_649, true, true, true);
        }
        var42.method_354(EffectId.field_645);
    };

    method_7946 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_144(EffectId.field_644) as { method_510: () => unknown }).method_510();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_626: (arg0: unknown) => void }).method_626(arg3);
        }
        var42.method_352(EffectId.field_644);
        if (var134) {
            method_4890(var136[RenderPassType.field_644]);
            method_4888(var136[RenderPassType.field_644], true, false, true);
            var136[RenderPassType.field_644].method_2800();
        } else {
            method_7955(arg0, arg1.field_1920, arg4, var91, var88, var141, arg2, MapConstants.field_649, true, false, true);
        }
        var42.method_354(EffectId.field_644, { projectionMatrix: var88 });
    };

    method_7947 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var121 = mat4.inverse(arg4.projectionMatrix, var121) as Float32Array<ArrayBuffer>;
        var42.method_352(EffectId.field_656, { field_1115: var121 });
        if (var134) {
            method_4890(var136[RenderPassType.field_656]);
            method_4888(var136[RenderPassType.field_656], true, true, true);
            var136[RenderPassType.field_656].method_2800();
        } else {
            method_7955(arg0, arg1.field_1920, arg4, var91, var88, var141, arg2, MapConstants.field_649, true, false, true);
        }
        var42.method_354(EffectId.field_656, { projectionMatrix: var88 });
    };

    method_7948 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.method_144(EffectId.field_657) as { method_581: () => unknown }).method_581();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_626: (arg0: unknown) => void }).method_626(arg3);
        }
        var42.method_352(EffectId.field_657);
        if (var134) {
            method_4890(var136[RenderPassType.field_657]);
            method_4888(var136[RenderPassType.field_657], true, true, true);
            var136[RenderPassType.field_657].method_2800();
        } else {
            method_7955(arg0, arg1.field_1920, arg4, var91, var88, var141, arg2, MapConstants.field_649, true, false, true);
        }
        var42.method_354(EffectId.field_657, { projectionMatrix: var88 });
    };

    method_7949 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_910(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.field_924) - var45;
        const var2 = Math.floor(arg2[2] / MapConstants.field_924) - var46;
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
                const var14 = var13.method_2861();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_2593()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_2597();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_2594(var90, var91, arg2);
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
        var118 = mat4.method_383(var117, -var110);
        mat4.method_372(var118, var87, var115);
        mat4.method_368(var118, var86, var119);
        mat4.method_185(var91, var118, var114);
        var116.method_1367(var114, var88);
        return true;
    };

    method_7950 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_902(var110 - var111);
        ReflectionManager.method_904(var113);
        (var1.visibilityTest2 as ((arg0_2: typeof arg0, arg1: typeof var116, arg2: number) => void) & typeof var1.visibilityTest2)(
            arg0,
            var116,
            var141
        );
        ReflectionManager.method_911();
        let var1_2:
            | {
                  // 831 obf: bootstrap._uih
                  method_568: (arg0: number | undefined) => void;

                  // 831 obf: bootstrap._it
                  method_569: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 831 obf: bootstrap._xgv
                          method_602: (arg0: number) => unknown;

                          // 831 obf: bootstrap._sg
                          method_434: () => void;

                          // 831 obf: bootstrap._kte
                          method_144: (arg0: number) => unknown;

                          // 831 obf: bootstrap._xgy
                          method_604: () => unknown;

                          // 831 obf: bootstrap._xgl
                          method_593: () => unknown;

                          // 831 obf: bootstrap._msn
                          method_352: (
                              arg0: number,
                              arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                          ) => void;

                          // 831 obf: bootstrap._msp
                          method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 831 obf: bootstrap._xgc
                          method_585: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgf
                          method_586: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgg
                          method_587: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgh
                          method_588: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgj
                          method_589: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: Frustum,
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 831 obf: bootstrap._dqv
                  method_481: (
                      arg0: {
                          // 831 obf: bootstrap._xgv
                          method_602: (arg0: number) => unknown;

                          // 831 obf: bootstrap._sg
                          method_434: () => void;

                          // 831 obf: bootstrap._kte
                          method_144: (arg0: number) => unknown;

                          // 831 obf: bootstrap._xgy
                          method_604: () => unknown;

                          // 831 obf: bootstrap._xgl
                          method_593: () => unknown;

                          // 831 obf: bootstrap._msn
                          method_352: (
                              arg0: number,
                              arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                          ) => void;

                          // 831 obf: bootstrap._msp
                          method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 831 obf: bootstrap._xgc
                          method_585: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgf
                          method_586: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgg
                          method_587: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgh
                          method_588: (arg0: Float32Array, arg1: number) => void;

                          // 831 obf: bootstrap._xgj
                          method_589: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: Frustum,
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var42.method_602(EffectId.field_651)) {
            var1_2 = var42.method_144(EffectId.field_651) as
                | {
                      // 831 obf: bootstrap._uih
                      method_568: (arg0: number | undefined) => void;

                      // 831 obf: bootstrap._it
                      method_569: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 831 obf: bootstrap._xgv
                              method_602: (arg0: number) => unknown;

                              // 831 obf: bootstrap._sg
                              method_434: () => void;

                              // 831 obf: bootstrap._kte
                              method_144: (arg0: number) => unknown;

                              // 831 obf: bootstrap._xgy
                              method_604: () => unknown;

                              // 831 obf: bootstrap._xgl
                              method_593: () => unknown;

                              // 831 obf: bootstrap._msn
                              method_352: (
                                  arg0: number,
                                  arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                              ) => void;

                              // 831 obf: bootstrap._msp
                              method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 831 obf: bootstrap._xgc
                              method_585: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgf
                              method_586: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgg
                              method_587: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgh
                              method_588: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgj
                              method_589: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1367: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 831 obf: bootstrap._dqv
                      method_481: (
                          arg0: {
                              // 831 obf: bootstrap._xgv
                              method_602: (arg0: number) => unknown;

                              // 831 obf: bootstrap._sg
                              method_434: () => void;

                              // 831 obf: bootstrap._kte
                              method_144: (arg0: number) => unknown;

                              // 831 obf: bootstrap._xgy
                              method_604: () => unknown;

                              // 831 obf: bootstrap._xgl
                              method_593: () => unknown;

                              // 831 obf: bootstrap._msn
                              method_352: (
                                  arg0: number,
                                  arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                              ) => void;

                              // 831 obf: bootstrap._msp
                              method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 831 obf: bootstrap._xgc
                              method_585: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgf
                              method_586: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgg
                              method_587: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgh
                              method_588: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgj
                              method_589: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1367: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var73 !== undefined && var73.method_3402() && var78 !== null && var79 !== null) {
                var2 = true;
                (var1_2!.method_568 as (arg0: typeof var78) => void)(var78);
            }
        }
        const var3 = new ViewTransforms(var88, var114, var115, var86);
        if (var134) {
            var137.method_3479(RenderPassType.field_683);
            if (var1_2 !== undefined) {
                var137.field_3834 = DrawableQueue.field_3365.field_1159;
                var1_2.method_569(var137, var42, var116, var119, true);
            }
            method_4891(var137, arg0, arg1.field_1920, var3, var91, var88, var141, arg2, MapConstants.field_649);
            method_4890(var136[RenderPassType.field_683]);
            method_4888(var136[RenderPassType.field_683], true, true, true);
            var136[RenderPassType.field_683].method_2800();
        } else {
            if (var1_2 !== undefined) {
                var1_2.method_481(var42, var116, var119, true);
            }
            method_7955(arg0, arg1.field_1920, var3, var91, var88, var141, arg2, MapConstants.field_649, true, true, true);
        }
        if (var2) {
            var1_2 = var42.method_144(EffectId.field_651) as
                | {
                      // 831 obf: bootstrap._uih
                      method_568: (arg0: number | undefined) => void;

                      // 831 obf: bootstrap._it
                      method_569: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 831 obf: bootstrap._xgv
                              method_602: (arg0: number) => unknown;

                              // 831 obf: bootstrap._sg
                              method_434: () => void;

                              // 831 obf: bootstrap._kte
                              method_144: (arg0: number) => unknown;

                              // 831 obf: bootstrap._xgy
                              method_604: () => unknown;

                              // 831 obf: bootstrap._xgl
                              method_593: () => unknown;

                              // 831 obf: bootstrap._msn
                              method_352: (
                                  arg0: number,
                                  arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                              ) => void;

                              // 831 obf: bootstrap._msp
                              method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 831 obf: bootstrap._xgc
                              method_585: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgf
                              method_586: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgg
                              method_587: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgh
                              method_588: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgj
                              method_589: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_1367: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 831 obf: bootstrap._dqv
                      method_481: (
                          arg0: {
                              // 831 obf: bootstrap._xgv
                              method_602: (arg0: number) => unknown;

                              // 831 obf: bootstrap._sg
                              method_434: () => void;

                              // 831 obf: bootstrap._kte
                              method_144: (arg0: number) => unknown;

                              // 831 obf: bootstrap._xgy
                              method_604: () => unknown;

                              // 831 obf: bootstrap._xgl
                              method_593: () => unknown;

                              // 831 obf: bootstrap._msn
                              method_352: (
                                  arg0: number,
                                  arg1?: { field_1109: Float32Array; field_1110: Float32Array } | { field_1115: Float32Array }
                              ) => void;

                              // 831 obf: bootstrap._msp
                              method_354: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 831 obf: bootstrap._xgc
                              method_585: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgf
                              method_586: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgg
                              method_587: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgh
                              method_588: (arg0: Float32Array, arg1: number) => void;

                              // 831 obf: bootstrap._xgj
                              method_589: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_1367: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_568(undefined);
        }
        ReflectionManager.method_918(arg3, arg4);
    };

    var77.method_1872 = function method_4883(arg0): boolean {
        const var1 = arg0.method_1290().method_1821();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.field_924);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.field_924);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.field_924);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.field_924);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1664(var7);
        _vfn: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.method_2425(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.method_2861();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.method_2592();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as (| { method_417: () => void; method_2578: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_418: () => void; method_569: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_844: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { method_2579: () => unknown }).method_2579()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as (| { method_417: () => void; method_2578: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_418: () => void; method_569: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_844: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.method_1290().method_1821();
                    const var16 = (
                        method_7951 as ((
                            arg0: {
                                // 831 obf: bootstrap._cag
                                maxPoint: number[];
                                // 831 obf: bootstrap._caf
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_7951
                    )(
                        var1 as {
                            // 831 obf: bootstrap._cag
                            maxPoint: number[];
                            // 831 obf: bootstrap._caf
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.field_912 * 20 * MapConstants.field_912 * 20);
                    if (var7) {
                        break _vfn;
                    }
                }
            }
        }
        if (!var7 && var6) {
            return false;
        }
        (arg0.method_1664 as ((arg0: typeof var7) => void) & typeof arg0.method_1664)(var7);
        return true;
    };

    method_7951 = (arg0, arg1): number => {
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

    var77.method_3499 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var42.method_144(EffectId.field_645);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_544: () => unknown }).method_544();
            if (var6 !== null) {
                var23.field_1543.method_1073(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var42.method_144(EffectId.field_644);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_509: () => unknown }).method_509();
            if (var8 !== null) {
                var23.field_1543.method_1072(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var42.method_144(EffectId.field_656);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_550: () => unknown }).method_550();
            if (var10 !== null) {
                var23.field_1543.method_1073(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var42.method_144(EffectId.field_657);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_580: () => unknown }).method_580();
            if (var12 !== null) {
                var23.field_1543.method_1072(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_920();
        if (var13 !== null) {
            var23.field_1543.method_1072(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var42.method_144(EffectId.field_648);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_490: () => unknown }).method_490();
            if (var15 !== null) {
                var23.field_1543.method_1072(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_491: () => unknown }).method_491();
            if (var16 !== null) {
                var23.field_1543.method_1072(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_492: () => unknown }).method_492();
            if (var17 !== null) {
                var23.field_1543.method_1072(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_493: () => unknown }).method_493();
            if (var18 !== null) {
                var23.field_1543.method_1072(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_4884(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4885(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4886(arg0: DrawableQueue): void {
        method_4884(arg0);
        method_4885(arg0);
    }

    function method_4887(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4888(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_4887(arg0);
        }
        if (arg2) {
            method_4884(arg0);
        }
        if (arg3) {
            method_4885(arg0);
        }
    }

    function method_4889(
        arg0: DrawableQueueManager,
        arg1: {
            // 831 obf: bootstrap._haj
            method_1889: (arg0: number) => unknown;

            // 831 obf: bootstrap._gzy
            method_1887: () => {
                mainDraw: unknown;
                method_1665: () => unknown;
                method_1639: () => unknown;
                method_1369: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1659: () => unknown;
                method_1661: () => unknown;
                method_1655: () => number;
                method_569: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 831 obf: bootstrap._hbb
            method_1883: () => unknown;

            // 831 obf: bootstrap._hbc
            method_1894: (arg0: unknown) => void;

            // 831 obf: bootstrap._haa
            method_1888: () => unknown;

            // 831 obf: bootstrap._gzr
            method_1058: () => unknown[];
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
        if (arg1.method_1889(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.method_1887();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1181(var1.method_1665(), var1.method_1639(), arg9)) {
            const var2 = arg1.method_1883();
            arg1.method_1894(arg4.field_1500);
            var1.method_1369(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1659() && var1.method_1661()) {
                const var3 = var1.method_1655();
                arg0.drawEyeDepth = arg1.method_1888() as number;
                if ((var3 & DrawableSortFlags.field_1833) !== 0) {
                    const var4 = var1.method_1655();
                    arg0.field_3834 = DrawableQueue.field_3365.field_3367;
                    var1.method_569(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_1834) === DrawableSortFlags.field_1834 ? undefined : AlphaMode.field_1161
                    );
                } else if ((var3 & DrawableSortFlags.field_1832) !== 0) {
                    arg0.field_3834 = DrawableQueue.field_3365.field_3366;
                    var1.method_569(arg0, arg4, var2, arg8, AlphaMode.field_1161);
                }

                if ((var3 & DrawableSortFlags.field_1831) !== 0) {
                    arg0.field_3834 = DrawableQueue.field_3365.field_1159;
                    var1.method_569(arg0, arg4, var2, arg8, AlphaMode.field_1159);
                }
            }
        }
        const var5 = arg1.method_1058();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_4889(
                    arg0,
                    var5[var6] as {
                        // 831 obf: bootstrap._haj
                        method_1889: (arg0: number) => unknown;

                        // 831 obf: bootstrap._gzy
                        method_1887: () => {
                            mainDraw: unknown;
                            method_1665: () => unknown;
                            method_1639: () => unknown;
                            method_1369: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1659: () => unknown;
                            method_1661: () => unknown;
                            method_1655: () => number;
                            method_569: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 831 obf: bootstrap._hbb
                        method_1883: () => unknown;

                        // 831 obf: bootstrap._hbc
                        method_1894: (arg0: unknown) => void;

                        // 831 obf: bootstrap._haa
                        method_1888: () => unknown;

                        // 831 obf: bootstrap._gzr
                        method_1058: () => unknown[];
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

    method_7952 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_1023 !== arg1.field_1023) {
            return arg0.field_1023 - arg1.field_1023;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_7953 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_1106 !== arg1.field_1106) {
            return arg0.field_1106 - arg1.field_1106;
        }
        if (arg0.field_1105 !== arg1.field_1105) {
            return arg0.field_1105 - arg1.field_1105;
        }
        if (arg0.field_1107 !== arg1.field_1107) {
            return arg0.field_1107 - arg1.field_1107;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_1023 !== arg1.field_1023) {
            return arg0.field_1023 - arg1.field_1023;
        }
        return 0;
    };

    function method_4890(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_7952) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_7952);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_7953) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_7953
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_7953) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_7953
        );
    }

    function method_4891(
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
            method_4889 as ((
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
                typeof method_4889
        )(arg0, var1.getRootNode(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_7954 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.method_1888() - arg1.method_1888();
    };

    method_7955 = (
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
                method_7956 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_7956
            )(arg0, var1.getRootNode(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var130.length = var131;
            (
                var130.sort as ((arg0: typeof method_7954) => {
                    method_1887: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    method_1883: () => unknown;
                }[]) &
                    typeof var130.sort
            )(method_7954);
            for (let var1_2 = 0; var1_2 < var131; var1_2++) {
                var130[var1_2].method_1887().mainDraw(arg2, var130[var1_2].method_1883(), arg6, AlphaMode.field_1161);
            }
            var131 = 0;
        }
        if (arg10) {
            var132.length = var133;
            (
                var132.sort as ((arg0: typeof method_7954) => (
                    | {
                          method_1887: () =>
                              | { method_1655: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          method_1883: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var132.sort
            )(method_7954);
            for (let var2 = 0; var2 < var133; var2++) {
                const var3 = (
                    var132[var2]!.method_1887() as (
                        | { method_1655: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { method_1655: () => unknown }
                ).method_1655();
                (
                    var132[var2]!.method_1887() as (
                        | { method_1655: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var132[var2]!.method_1883(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_1834) === DrawableSortFlags.field_1834 ? undefined : AlphaMode.field_1161
                );
            }
            var133 = 0;
        }
    };

    const method_7956 = (
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._haj
            method_1889: (arg0: number) => unknown;

            // 831 obf: bootstrap._gzy
            method_1887: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1665: () => unknown;
                method_1639: () => unknown;
                method_1369: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1659: () => unknown;
                method_1661: () => unknown;
                method_1655: () => number;
            };

            // 831 obf: bootstrap._hbb
            method_1883: () => unknown;

            // 831 obf: bootstrap._hbc
            method_1894: (arg0: unknown) => void;

            // 831 obf: bootstrap._gzr
            method_1058: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.method_1889(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.method_1887();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1181(var1.method_1665(), var1.method_1639(), arg7)) {
            const var2 = arg1.method_1883();
            arg1.method_1894(arg2.field_1500);
            var1.method_1369(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1659() && var1.method_1661()) {
                const var3 = var1.method_1655();
                if ((var3 & DrawableSortFlags.field_1833) !== 0) {
                    var132[var133++] = arg1;
                } else if ((var3 & DrawableSortFlags.field_1832) !== 0) {
                    var130[var131++] = arg1;
                }

                if ((var3 & DrawableSortFlags.field_1831) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.field_1159);
                }
            }
        }
        const var4 = arg1.method_1058();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_7956(
                    arg0,
                    var4[var5] as {
                        // 831 obf: bootstrap._haj
                        method_1889: (arg0: number) => unknown;

                        // 831 obf: bootstrap._gzy
                        method_1887: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1665: () => unknown;
                            method_1639: () => unknown;
                            method_1369: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1659: () => unknown;
                            method_1661: () => unknown;
                            method_1655: () => number;
                        };

                        // 831 obf: bootstrap._hbb
                        method_1883: () => unknown;

                        // 831 obf: bootstrap._hbc
                        method_1894: (arg0: unknown) => void;

                        // 831 obf: bootstrap._gzr
                        method_1058: () => unknown[];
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

    var77.method_3066 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number) => {
        var43 = arg1;
        if (var61 === undefined) {
            return;
        }
        const var1 = var61.method_3456();
        if (var1 === null) {
            return;
        }
        let var2 = (var1 as typeof var1 & { method_3451: (arg0: number, arg1: number) => unknown }).method_3451(
            Math.floor((arg0.field_1920[0] / MapConstants.field_925) % MapConstants.field_910),
            Math.floor((arg0.field_1920[2] / MapConstants.field_925) % MapConstants.field_910)
        );
        if (var2 === null) {
            return;
        }
        if (var43 !== undefined) {
            (var84.method_1120 as ((arg0: typeof var2) => void) & typeof var84.method_1120)(var2);
            var84.method_3412(var43 as class_14);
            var2 = var84;
        }
        if (
            !(
                var2 as {
                    method_336: (arg0: {
                        // 831 obf: bootstrap._gdn
                        method_3402: () => boolean;

                        // 831 obf: bootstrap._geb
                        method_3411: (
                            arg0: {
                                method_667: (arg0: unknown) => boolean;
                                method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                                method_668: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                            },
                            arg1: undefined
                        ) => unknown;

                        // 831 obf: bootstrap._gdm
                        method_3401: (
                            arg0: unknown,
                            arg1: {
                                method_667: (arg0: unknown) => boolean;
                                method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                                method_668: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                            }
                        ) => unknown;

                        // 831 obf: bootstrap._gdc
                        method_2114: () => number;

                        // 831 obf: bootstrap._gdl
                        method_2530: (arg0: unknown) => void;
                    }) => unknown;
                }
            ).method_336(var73)
        ) {
            (method_7958 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) & typeof method_7958)(
                var2,
                var73 === undefined,
                arg2,
                arg3,
                arg4
            );
            var73 = var2 as {
                // 831 obf: bootstrap._gdn
                method_3402: () => boolean;

                // 831 obf: bootstrap._geb
                method_3411: (
                    arg0: {
                        method_667: (arg0: unknown) => boolean;
                        method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                        method_668: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                    },
                    arg1: undefined
                ) => unknown;

                // 831 obf: bootstrap._gdm
                method_3401: (
                    arg0: unknown,
                    arg1: {
                        method_667: (arg0: unknown) => boolean;
                        method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                        method_668: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                    }
                ) => unknown;

                // 831 obf: bootstrap._gdc
                method_2114: () => number;

                // 831 obf: bootstrap._gdl
                method_2530: (arg0: unknown) => void;
            };
        }
    };

    method_7957 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var61!.method_3456();
        if (var1 !== null) {
            let var2 = (var1 as typeof var1 & { method_3451: (arg0: number, arg1: number) => unknown }).method_3451(
                Math.floor((arg0.field_1920[0] / MapConstants.field_925) % MapConstants.field_910),
                Math.floor((arg0.field_1920[2] / MapConstants.field_925) % MapConstants.field_910)
            );
            if (var2 !== null) {
                if (var43 !== undefined) {
                    (var84.method_1120 as ((arg0: typeof var2) => void) & typeof var84.method_1120)(var2);
                    var84.method_3412(var43 as class_14);
                    var2 = var84;
                }
            }
            if (
                var2 !== null &&
                (!(
                    var2 as typeof var2 & {
                        method_336: (arg0: {
                            // 831 obf: bootstrap._gdn
                            method_3402: () => boolean;

                            // 831 obf: bootstrap._geb
                            method_3411: (
                                arg0: {
                                    method_667: (arg0: unknown) => boolean;
                                    method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                                    method_668: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                                },
                                arg1: undefined
                            ) => unknown;

                            // 831 obf: bootstrap._gdm
                            method_3401: (
                                arg0: unknown,
                                arg1: {
                                    method_667: (arg0: unknown) => boolean;
                                    method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                                    method_668: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                                }
                            ) => unknown;

                            // 831 obf: bootstrap._gdc
                            method_2114: () => number;

                            // 831 obf: bootstrap._gdl
                            method_2530: (arg0: unknown) => void;
                        }) => unknown;
                    }
                ).method_336(var73) ||
                    var74)
            ) {
                (
                    method_7958 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) &
                        typeof method_7958
                )(var2, var73 === undefined, var28, arg1, arg2);
                var73 = var2 as {
                    // 831 obf: bootstrap._gdn
                    method_3402: () => boolean;

                    // 831 obf: bootstrap._geb
                    method_3411: (
                        arg0: {
                            method_667: (arg0: unknown) => boolean;
                            method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                            method_668: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 831 obf: bootstrap._gdm
                    method_3401: (
                        arg0: unknown,
                        arg1: {
                            method_667: (arg0: unknown) => boolean;
                            method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };
                            method_668: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { method_226: () => unknown; g4: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 831 obf: bootstrap._gdc
                    method_2114: () => number;

                    // 831 obf: bootstrap._gdl
                    method_2530: (arg0: unknown) => void;
                };
                var74 = false;
            }
        }
        if (var78 === null) {
            let var3: unknown = undefined;
            if (var44 !== undefined) {
                var3 = var44.method_3503();
            }
            var78 = (
                var73.method_3411 as ((arg0: typeof var24, arg1: typeof var3) => ReturnType<typeof var73.method_3411>) &
                    typeof var73.method_3411
            )(var24, var3);
            if (var78 !== null) {
                const var4 = var42.method_144(EffectId.field_647);
                (var4 as { method_547: (arg0: {} | undefined) => void }).method_547(var78);
            }
        }
        if (var79 === null) {
            var79 = var73.method_3401(var25, var24) as null | undefined;
            if (var79 !== null) {
                const var5 = var42.method_144(EffectId.field_651);
                (var5 as { method_567: (arg0: unknown, arg1: number) => void }).method_567(var79, var28);
            }
        }
        var16(arg1, arg2);
    };

    method_7958 = (arg0, arg1: boolean, arg2: number, arg3: number, arg4: number): void => {
        if (arg1) {
            arg2 = 0;
        }
        const var1 = arg0.method_3398();
        var42.method_585(
            new Float32Array([((var1 >> 24) & 255) / 255, ((var1 >> 16) & 255) / 255, ((var1 >> 8) & 255) / 255, (var1 & 255) / 255]),
            arg2
        );
        const var2 = arg0.method_746();
        let var3 = arg0.method_3397();
        var3 = (0.7 + 0.3) * var3;
        var42.method_586(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var3,
                (((var2 >> 16) & 255) / 255) * var3,
                (((var2 >> 8) & 255) / 255) * var3
            ]),
            arg2
        );
        const var4 = arg0.method_2110();
        var42.method_587(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var4,
                (((var2 >> 16) & 255) / 255) * var4,
                (((var2 >> 8) & 255) / 255) * var4
            ]),
            arg2
        );
        const var5 = arg0.method_2111();
        var42.method_588(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var5,
                (((var2 >> 16) & 255) / 255) * var5,
                (((var2 >> 8) & 255) / 255) * var5
            ]),
            arg2
        );
        const var6 = arg0.method_2112();
        var42.method_589(var6, arg2);
        const var7 = var42.method_144(EffectId.field_646);
        (var7 as { method_497: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_497(new Float32Array([0, 0, 0, 0]), arg2);
        (var7 as { method_496: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_496(
            LODConstants.method_2852(arg0.method_2114(), arg3, arg4),
            arg2
        );
        let var8: unknown = undefined;
        if (var44 !== undefined) {
            var8 = var44.method_3503();
        }
        var78 = (
            arg0.method_3411 as ((arg0_2: typeof var24, arg1: typeof var8) => ReturnType<typeof arg0.method_3411>) & typeof arg0.method_3411
        )(var24, var8);
        if (var78 !== null && var78 !== undefined) {
            const var9 = var42.method_144(EffectId.field_647);
            (var9 as { method_547: (arg0: {}) => void }).method_547(var78);
        }
        const var10 = var42.method_144(EffectId.field_648);
        (var10 as { method_494: (arg0: unknown[], arg1: number) => void }).method_494(
            [arg0.method_2117(), arg0.method_2116(), arg0.method_3399()],
            arg2
        );
        const var11 = var42.method_144(EffectId.field_649);
        (var11 as { method_563: (arg0: unknown[], arg1: number) => void }).method_563(
            [arg0.method_3403(), arg0.method_3404(), arg0.method_3405(), arg0.method_3406(), arg0.method_3407()],
            arg2
        );
        const var12 = var42.method_144(EffectId.field_650);
        (var12 as { method_480: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_480(
            arg0.method_3408(),
            arg0.method_3409(),
            arg2
        );
        var79 = arg0.method_3401(var25, var24) as null | undefined;
        if (var79 !== null) {
            const var13 = var42.method_144(EffectId.field_651);
            (var13 as { method_567: (arg0: unknown, arg1: number) => void }).method_567(var79, arg2);
        }
    };

    var77.method_3500 = (arg0: number, arg1: number): void => {
        const var1 = var42.method_144(EffectId.field_646);
        if (var73 !== undefined) {
            (var1 as { method_496: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_496(
                LODConstants.method_2852(var73.method_2114(), arg0, arg1),
                var28
            );
        } else {
            (var1 as { method_496: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_496(
                LODConstants.method_2852(0, arg0, arg1),
                var28
            );
        }
    };
    var16 = var77.method_3500;

    // 831 obf: bootstrap.jo._vfv
    var77.method_3501 = (arg0: unknown): void => {
        if (var73 !== undefined) {
            var73.method_2530(arg0);
            var79 = null;
        }
    };

    // 831 obf: bootstrap.jo._iuf
    var77.method_140 = (arg0: unknown, arg1: number, arg2: number[]) => {
        return method_7959(arg0, arg2, arg1);
    };
    method_7959 = (arg0: unknown, arg1: number[], arg2: number) => {
        if (arg1[0] === 0 && arg1[1] === 0 && arg1[2] === 0) {
            return;
        }
        var49 = -1;
        var50 = -1;
        var51 = -1;
        var52 = -1;
        if (var41 === null && var24.method_667(Js5Archive.field_1091)) {
            const var1 = var24.method_669(Js5Archive.field_1091);
            const var2 = var1.method_1252(var40.method_3211());
            if (var2 !== undefined) {
                const var3 = var24.method_668(Js5Archive.field_1091, var2);
                if (var3) {
                    const var4 = var24.getFile(Js5Archive.field_1091, var2, 0, Js5FetchPriority.field_1050);
                    if (var4 !== undefined) {
                        const var5 = var4.method_226();
                        var41 = new Array<{ field_2171: CoordGrid; field_2901: unknown; members: boolean }>(
                            var5 as number | undefined as number
                        );
                        for (let var6 = 0; var6 < (var5 as number); var6++) {
                            var41[var6] = {
                                field_2171: new CoordGrid(var4.g4()),
                                field_2901: var4.method_226(),
                                members: var4.g1() === 1
                            };
                        }
                    }
                }
            } else {
                var41 = new Array<{ field_2171: CoordGrid; field_2901: unknown; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.field_925);
        const var8 = Math.floor(arg1[2] / MapConstants.field_925);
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
        const var13 = Math.floor(arg1[0] / MapConstants.field_924) - var45;
        const var14 = Math.floor(arg1[2] / MapConstants.field_924) - var46;
        const var15 = LODConstants.method_2847();
        let var16 = 0;
        if (var15 === LODLevel.field_660) {
            var16 = Math.floor(LODConstants.method_2854() / MapConstants.field_924);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.method_2855() / MapConstants.field_924);
        } else if (var15 === LODLevel.field_891) {
            var16 = Math.floor(LODConstants.method_2856() / MapConstants.field_924);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.method_2857() / MapConstants.field_924);
        } else if (var15 === LODLevel.field_1624) {
            var16 = Math.floor(
                (LODConstants.method_2838 as ((arg0: number) => number) & typeof LODConstants.method_2838)(arg1[1]) / MapConstants.field_924
            );
        }

        if (method_7939()) {
            var16 = Math.max(var57, var58);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58;
        if (var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58) {
            if (!method_7960(var13, var14, arg0, var23, var24, var25, var26, arg1, 0, var16, var45 + var13, var46 + var14, var9, arg2)) {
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
                    // 831 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 831 obf: bootstrap.textContent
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
        _vgc: for (let var19 = 1; var19 <= var16; var19++) {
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
                    if (!method_7960(var24_2, var14 + var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vgc;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var58) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_7960(var25_2, var14 - var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vgc;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var57) {
                for (let var26_2 = var22; var26_2 <= var23_2; var26_2++) {
                    if (!method_7960(var13 + var19, var26_2, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vgc;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var57) {
                for (let var27 = var22; var27 <= var23_2; var27++) {
                    if (!method_7960(var13 - var19, var27, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vgc;
                        }
                    }
                }
            }
        }
        for (let var28 = var52 + 1; var28 <= var56; var28++) {
            for (let var29 = var53; var29 <= var54; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var57 && var28 <= var58) {
                    method_7961(var60![var29][var28]);
                    var60![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var51 - 1; var30 >= var55; var30--) {
            for (let var31 = var53; var31 <= var54; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var57 && var30 <= var58) {
                    method_7961(var60![var31][var30]);
                    var60![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var50 + 1; var32 <= var54; var32++) {
            for (let var33 = var55; var33 <= var56; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var57 && var33 <= var58) {
                    method_7961(var60![var32][var33]);
                    var60![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var49 - 1; var34 >= var53; var34--) {
            for (let var35 = var55; var35 <= var56; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var57 && var35 <= var58) {
                    method_7961(var60![var34][var35]);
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
                        if (var41_2.method_1647()) {
                            var37++;
                        } else if (var41_2.method_1643() <= LODLevel.field_891) {
                            var38++;
                        }
                    }
                }
            }
        }
        var83 = false;
        if (method_7939()) {
            var80!.field_1329 = false;
        }
        if (var11 === var10 && var69 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var69) + 'ms';
                const var43: {
                    // 831 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 831 obf: bootstrap.textContent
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

    const method_7960 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._mgv
            method_1101: () => unknown;

            // 831 obf: bootstrap._mko
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 831 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 831 obf: bootstrap._miy
            getCanvasWidth: () => number;

            // 831 obf: bootstrap._mja
            getCanvasHeight: () => number;

            // 831 obf: bootstrap._mkr
            bindOnscreenFramebuffer: (arg0: { method_626: (arg0: null) => void } | null) => void;

            // 831 obf: bootstrap._mji
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap._mjb
            method_1112: () => void;

            // 831 obf: bootstrap._mjp
            method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: bootstrap._mjd
            method_1114: () => void;

            // 831 obf: bootstrap._gee
            method_1120: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 831 obf: bootstrap._mgw
            method_521: () => unknown;
            // 831 obf: bootstrap._mit
            field_1543: {
                method_1073: (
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
                method_1072: (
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
            // 831 obf: bootstrap._uap
            method_667: (arg0: unknown) => boolean;

            // 831 obf: bootstrap._qhg
            method_669: (arg0: unknown) => { method_1252: (arg0: unknown) => unknown };

            // 831 obf: bootstrap._uaw
            method_668: (arg0: unknown, arg1: unknown) => unknown;

            // 831 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2: number,
                arg3: number
            ) => { method_226: () => unknown; g4: () => number; g1: () => number };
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
                var3 = method_7942(var67, var45 + arg0, var46 + arg1);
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
            )(var1_2, var1.getRootNode(), var77, var45 + arg0, var46 + arg1, var3);
            var1_2.method_1886(var2);
            var34[0] = (var45 + arg0) * MapConstants.field_924;
            var34[1] = 0;
            var34[2] = (var46 + arg1) * MapConstants.field_924;
            var1_2.method_1823(var34);
            (var1.getRootNode()!.method_1059 as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.method_1059)(var1_2);
            if (method_7939()) {
                var2.method_3475(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.method_1290() as GraphNode;
        const var4 = var1_2.method_1821();
        let var5: number;
        if (method_7939()) {
            (var38 as { method_992: (arg0: unknown) => void }).method_992(var4);
            var38.scale(2);
            const var6 = var86[1] * var86[1];
            const var7 = !var90.method_998(var38 as { method_989: () => Float32Array; method_990: () => Float32Array });
            var5 = LODConstants.method_2858(var6, var7);
        } else {
            var5 = LODConstants.method_2853((var4 as { method_1003: (arg0: number[]) => number }).method_1003(arg7));
        }
        var2.method_1646(var5);
        if (!var2.method_1647() || arg12 || var83 || (method_7939() && var80!.field_1329 === true)) {
            const var8 = var2.method_1507(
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
                var70!.field_3142,
                var80
            );
            if (var8 && method_7939()) {
                var1_2.method_375(var34);
                var82.push({
                    field_2902: var2,
                    field_2903: var34[0],
                    field_2904: var34[2]
                });
                var2.method_3476();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_7961 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.method_420();
            const var1_2 = arg0.method_1290();
            (var1.getRootNode()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 831 obf: bootstrap.jo._vgi
    var77.method_3502 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1651: () => { method_1702: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var139; var1++) {
            const var2 = var138[var1]!.method_1651();
            if (var2.method_1702(arg0, arg1)) {
                arg2.push(var138[var1]);
            }
        }
    };

    // 831 obf: bootstrap.jo._vgk
    var77.method_1828 = (
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: Float32Array;
            // 831 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3449: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_1920;
        if (arg2) {
            var1 = var86;
        }
        const var2 = Math.floor(var1[0] / MapConstants.field_924) - var45;
        const var3 = Math.floor(var1[2] / MapConstants.field_924) - var46;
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
        if (var1[0] % MapConstants.field_924 > MapConstants.field_924 - MapConstants.field_912 * 8) {
            var6++;
        } else if (var1[0] % MapConstants.field_924 < MapConstants.field_912 * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.field_924 > MapConstants.field_924 - MapConstants.field_912 * 8) {
            var8++;
        } else if (var1[2] % MapConstants.field_924 < MapConstants.field_912 * 8) {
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
                if (var11 === undefined || var11.method_1645() > LODLevel.LOW || var11.method_1645() > LODConstants.method_2847()) {
                    continue;
                }
                const var12 = var11.method_3455();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if ((method_7962 as ((arg0: typeof arg1, arg1_2: number, arg2_2: unknown, arg3: unknown, arg4: typeof var1, arg5: typeof arg2) => boolean) & typeof method_7962)(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_7962 = (
        arg0: { method_3449: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_3370(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_3449(var86);
            if (var1 >= (MapConstants.field_924 / 2) * (MapConstants.field_924 / 2)) {
                return false;
            }
            if (!var90.method_998(arg2.method_1024() as { method_989: () => Float32Array; method_990: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_3448(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_3449(arg4);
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

    var77.method_3396 = (arg0?: number[]) => {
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

    method_7963 = (arg0) => {
        const var1 = arg0.method_1887();
        if (var1 !== undefined && var1.method_181() === EntityType.field_2085) {
            arg0.method_375(var34);
            (
                var82.push as ((arg0: { field_2902: { method_181: () => number }; field_2903: number; field_2904: number }) => number) &
                    typeof var82.push
            )({
                field_2902: var1,
                field_2903: var34[0],
                field_2904: var34[2]
            });
            return;
        }
        const var2 = arg0.method_1058();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_7963(
                    var2[var3] as {
                        // 831 obf: bootstrap._gzy
                        method_1887: () => { method_181: () => number };

                        // 831 obf: bootstrap._har
                        method_375: (arg0: Float32Array) => void;

                        // 831 obf: bootstrap._gzr
                        method_1058: () => unknown[];
                    }
                );
            }
        }
    };
    return var77;
};

import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { SceneManager } from './SceneManager';
import type { EnvironmentOverride } from './EnvironmentOverride';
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

// 858 obf: bootstrap.bgh
export interface World {
    // 858 obf: bootstrap.bgh._vdv
    method_1341: () => { getOptions: () => unknown };

    // 858 obf: bootstrap.bgh._vdw
    getCurrentWorldMapArea: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        getDebugName: () => string | null;
    };

    // 858 obf: bootstrap.bgh._vdx
    method_2036: () => { field_854: CoordGrid; field_1778: number; members: boolean }[] | null;

    // 858 obf: bootstrap.bgh._vdy
    getSceneRootNode: () => unknown;

    // 858 obf: bootstrap.bgh._lrd
    method_1433: () => {
        // 858 obf: bootstrap._xke
        isEffectEnabled: (arg0: number) => boolean;

        // 858 obf: bootstrap._rv
        mainLogic: () => void;

        // 858 obf: bootstrap._krk
        getEffect: (arg0: number) => unknown;

        // 858 obf: bootstrap._xki
        method_447: () => unknown;

        // 858 obf: bootstrap._xjr
        method_442: () => Float32Array<ArrayBufferLike>;

        // 858 obf: bootstrap._mqq
        method_181: (
            arg0: number,
            arg1?: { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
        ) => void;

        // 858 obf: bootstrap._mqs
        method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 858 obf: bootstrap._xjh
        method_437: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjk
        method_438: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjm
        method_439: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjn
        method_440: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjp
        method_441: (arg0: Float32Array<ArrayBufferLike>, arg1: number) => void;
    };

    // 858 obf: bootstrap.bgh._vea
    method_2037: () => number;

    // 858 obf: bootstrap.bgh._ved
    method_2038: () => number;

    // 858 obf: bootstrap.bgh._vef
    getSquare: (arg0: number, arg1: number) => MapSquare | undefined;

    // 858 obf: bootstrap.bgh._veg
    method_1383: () => number[];

    // 858 obf: bootstrap.bgh._hek
    getHeightMap: () => unknown;

    // 858 obf: bootstrap.bgh._vei
    method_1125: () => unknown;

    // 858 obf: bootstrap.bgh._lsa
    method_1340: () => { field_1301: unknown } | undefined;

    // 858 obf: bootstrap.bgh._vej
    method_2039: () => boolean;

    // 858 obf: bootstrap.bgh._vek
    setWorldMapWorld: (arg0: boolean) => void;

    // 858 obf: bootstrap.bgh._vel
    isWorldMapWorld: () => boolean;

    // 858 obf: bootstrap.bgh._vem
    method_2040: () => void;

    // 858 obf: bootstrap.bgh._ven
    method_1363: () => number;

    // 858 obf: bootstrap.bgh._vep
    method_1422: (arg0: number, arg1: unknown) => void;

    // 858 obf: bootstrap.bgh._veq
    method_1423: (arg0: number) => void;

    // 858 obf: bootstrap.bgh._ves
    method_2041: (arg0: number) => unknown;

    // 858 obf: bootstrap.bgh._vet
    method_1421: () => boolean;

    // 858 obf: bootstrap.bgh._vev
    method_1398: (arg0: boolean) => void;

    // 858 obf: bootstrap.bgh._vfa
    setWorldMap3DViewLighting: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 858 obf: bootstrap.bgh._vfc
    method_2042: () => { field_1779: MapSquare | undefined; field_1780: number; field_1781: number }[];

    // 858 obf: bootstrap.bgh._vfe
    method_2043: () => void;

    // 858 obf: bootstrap.bgh._ksi
    getNear: () => number;

    // 858 obf: bootstrap.bgh._vff
    method_2044: () => Float32Array;

    // 858 obf: bootstrap.bgh._vfh
    method_2045: () => Float32Array;

    // 858 obf: bootstrap.bgh._vfj
    method_2034: () => Float32Array;

    // 858 obf: bootstrap.bgh._vfk
    method_2035: () => Float32Array;

    // 858 obf: bootstrap.bgh._vfl
    getFrustum: () => unknown;

    // 858 obf: bootstrap.bgh._vfn
    method_1152: () => number;

    // 858 obf: bootstrap.bgh._vfp
    method_1153: () => number;

    // 858 obf: bootstrap.bgh._vfq
    method_1137: () => { width: number; height: number };

    // 858 obf: bootstrap.bgh._vfr
    method_2046: (arg0: number) => void;

    // 858 obf: bootstrap.bgh._vft
    method_2047: () => number;

    // 858 obf: bootstrap.bgh._vfu
    method_2048: () => void;

    // 858 obf: bootstrap.bgh._vfw
    method_2049: () => boolean;

    // 858 obf: bootstrap.bgh._vfy
    method_1138: (arg0: {
        // 858 obf: bootstrap._fuw
        method_1102: () => { method_1127: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 858 obf: bootstrap.bgh._clx
    getOptions: () => unknown;

    // 858 obf: bootstrap.bgh._vfz
    method_2050: (arg0?: unknown) => void;

    // 858 obf: bootstrap.bgh._vgb
    method_2051: () => boolean;

    // 858 obf: bootstrap.bgh._vgd
    method_2052: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 858 obf: bootstrap.bgh._vgf
    method_2053: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 858 obf: bootstrap.bgh._vgg
    method_2054: (
        arg0: number[][][],
        arg1: {
            // 858 obf: bootstrap._xhf
            field_1301: unknown;
        }
    ) => void;

    // 858 obf: bootstrap.bgh._iv
    destroy: () => void;

    // 858 obf: bootstrap.bgh._bff
    reset: () => void;

    // 858 obf: bootstrap.bgh._vgk
    method_2055: () => unknown;

    // 858 obf: bootstrap.bgh._rv
    mainLogic: () => void;

    // 858 obf: bootstrap.bgh._vgl
    method_2056: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap.bgh._il
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._ktp
            getViewMatrix: (arg0: Float32Array) => void;

            // 858 obf: bootstrap._ktg
            method_916: (arg0: Float32Array) => void;

            // 858 obf: bootstrap._kte
            method_915: (arg0: Float32Array) => void;

            // 858 obf: bootstrap._ksi
            getNear: () => number;

            // 858 obf: bootstrap._ksm
            getDistanceForLOD: () => number;

            // 858 obf: bootstrap._ksg
            getFieldOfView: () => number;

            // 858 obf: bootstrap._ksh
            getAspectRatio: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg4: number,
        arg5: {
            // 858 obf: bootstrap.w
            w: number;
            // 858 obf: bootstrap._bxp
            h: number;
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 858 obf: bootstrap.left
            left: number;
            // 858 obf: bootstrap._bti
            right: number;
            // 858 obf: bootstrap.top
            top: number;
            // 858 obf: bootstrap._btj
            bottom: number;
        }
    ) => number | undefined;

    // 858 obf: bootstrap.bgh._vgo
    method_1151: (arg0: {
        getNode: () => { getWorldBoundingBox: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1114: (arg0: boolean) => void;
    }) => boolean;

    // 858 obf: bootstrap.bgh._vgr
    method_2057: () => void;

    // 858 obf: bootstrap.bgh._vgs
    method_2058: (
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number
    ) => undefined;

    // 858 obf: bootstrap.bgh._vgu
    method_2059: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bgh._vgv
    method_2060: (arg0: unknown) => void;

    // 858 obf: bootstrap.bgh._isb
    method_1432: (arg0: unknown, arg1: number, arg2: number[]) => number | undefined;

    // 858 obf: bootstrap.bgh._vhj
    method_2061: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1102: () => { method_1127: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 858 obf: bootstrap.bgh._vhl
    method_1273: (
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: Float32Array;
            // 858 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_1360: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 858 obf: bootstrap.bgh._vhm
    method_1288: (arg0?: number[]) => unknown[] | undefined;
}

// 858 obf: bootstrap.bgh
export const World = (arg0: {
    // 858 obf: bootstrap._cmi
    sceneManager: typeof SceneManager;
    // 858 obf: bootstrap._bg
    field_33: {
        isColourBufferFloatSupported: () => unknown;
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { setDepthRenderbuffer: (arg0: null) => void } | null) => void;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        pushViewportClipping: () => void;
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        popViewportClipping: () => void;
        method_696: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        isDepthTextureSupported: () => unknown;
        field_930: {
            method_986: (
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
            method_882: (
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
    // 858 obf: bootstrap._bi
    js5ResourceProvider: {
        indexReady: (arg0: unknown) => boolean;
        getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
        groupReady: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { g2: () => number; g4: () => number; g1: () => number };
    };
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._cmc
    field_1194: typeof AssetBuilder;
    // 858 obf: bootstrap._ire
    field_1776: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        getDebugName: () => unknown;
    };
    // 858 obf: bootstrap._efh
    field_350: {
        isEffectEnabled: (arg0: number) => unknown;
        mainLogic: () => void;
        getEffect: (arg0: number) => unknown;
        method_447: () => unknown;
        method_442: () => Float32Array | Float64Array | number[];
        method_181: (
            arg0: number,
            arg1?: { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
        ) => void;
        method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_437: (arg0: Float32Array, arg1: number) => void;
        method_438: (arg0: Float32Array, arg1: number) => void;
        method_439: (arg0: Float32Array, arg1: number) => void;
        method_440: (arg0: Float32Array, arg1: number) => void;
        method_441: (arg0: unknown, arg1: number) => void;
    };
    // 858 obf: bootstrap._irh
    rebuildType: unknown;
    // 858 obf: bootstrap._cme
    field_1777: unknown;
    // 858 obf: bootstrap._irg
    field_1450: unknown;
    // 858 obf: bootstrap._iri
    mapDefaults: unknown;
}) => {
    let var1: SceneGraph;
    let method_6593: (arg0: {
        // 858 obf: bootstrap._gwy
        getWorldBoundingBox: () => { intersectsBox: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 858 obf: bootstrap._gxc
        getEntity: () => { method_1122: () => void };

        // 858 obf: bootstrap._gwu
        getChildren: () => unknown[];
    }) => void;
    let method_6594: (
        arg0: {
            // 858 obf: bootstrap._mfo
            isColourBufferFloatSupported: () => unknown;

            // 858 obf: bootstrap._mjd
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 858 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 858 obf: bootstrap._mhk
            getCanvasWidth: () => number;

            // 858 obf: bootstrap._mhm
            getCanvasHeight: () => number;

            // 858 obf: bootstrap._mjh
            bindOnscreenFramebuffer: (arg0: { setDepthRenderbuffer: (arg0: null) => void } | null) => void;

            // 858 obf: bootstrap._mhu
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap._mho
            pushViewportClipping: () => void;

            // 858 obf: bootstrap._mic
            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 858 obf: bootstrap._mhq
            popViewportClipping: () => void;

            // 858 obf: bootstrap._gbc
            method_696: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 858 obf: bootstrap._mfp
            isDepthTextureSupported: () => unknown;
            // 858 obf: bootstrap._mhf
            field_930: {
                method_986: (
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
                method_882: (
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
    let method_6595: (
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg2: number
    ) => void;
    let method_6596: (
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_6597: (
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_6598: (
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_6599: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_6600: (
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_6601: (
        arg0: {
            // 858 obf: bootstrap._caj
            maxPoint: number[];
            // 858 obf: bootstrap._cai
            minPoint: number[];
        },
        arg1: {
            // 858 obf: bootstrap._caj
            maxPoint: number[];
            // 858 obf: bootstrap._cai
            minPoint: number[];
        }
    ) => number;
    let method_6602: (
        arg0: {
            // 858 obf: bootstrap.priority
            priority: number;
            // 858 obf: bootstrap._brb
            shaderTypeID: number;
            // 858 obf: bootstrap._duv
            field_312: number;
            // 858 obf: bootstrap._bsf
            drawEyeDepth: number;
        },
        arg1: {
            // 858 obf: bootstrap.priority
            priority: number;
            // 858 obf: bootstrap._brb
            shaderTypeID: number;
            // 858 obf: bootstrap._duv
            field_312: number;
            // 858 obf: bootstrap._bsf
            drawEyeDepth: number;
        }
    ) => number;
    let method_6603: (
        arg0: {
            // 858 obf: bootstrap._bsf
            drawEyeDepth: number;
            // 858 obf: bootstrap._ozu
            field_413: number;
            // 858 obf: bootstrap._fzp
            field_412: number;
            // 858 obf: bootstrap._fzr
            field_414: number;
            // 858 obf: bootstrap._brb
            shaderTypeID: number;
            // 858 obf: bootstrap._duv
            field_312: number;
        },
        arg1: {
            // 858 obf: bootstrap._bsf
            drawEyeDepth: number;
            // 858 obf: bootstrap._ozu
            field_413: number;
            // 858 obf: bootstrap._fzp
            field_412: number;
            // 858 obf: bootstrap._fzr
            field_414: number;
            // 858 obf: bootstrap._brb
            shaderTypeID: number;
            // 858 obf: bootstrap._duv
            field_312: number;
        }
    ) => number;
    let method_6605: (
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
    let method_6607: (
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_6608: (
        arg0: {
            method_681: () => number;
            method_251: () => number;
            method_680: () => number;
            method_669: () => number;
            method_670: () => number;
            getSunDir: () => unknown;
            method_672: () => number;
            method_694: (
                arg0: {
                    indexReady: (arg0: unknown) => boolean;
                    getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                    groupReady: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                },
                arg1: undefined
            ) => unknown;
            method_675: () => unknown;
            method_674: () => unknown;
            method_682: () => unknown;
            method_689: () => unknown;
            method_690: () => unknown;
            method_691: () => unknown;
            method_692: () => unknown;
            method_693: () => unknown;
            method_685: () => unknown;
            method_686: () => unknown;
            method_688: (
                arg0: unknown,
                arg1: {
                    indexReady: (arg0: unknown) => boolean;
                    getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                    groupReady: (arg0: unknown, arg1: unknown) => unknown;
                    getFile: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number
                    ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                }
            ) => unknown;
        },
        arg1: boolean,
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let var16: (arg0: number, arg1: number) => void;
    let method_6609: (arg0: unknown, arg1: number[], arg2: number) => number | undefined;
    let method_6611: (arg0?: MapSquare) => void;
    let method_6612: (
        arg0: { method_1360: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_1361: (arg0: unknown) => unknown;
            method_1360: (arg0: Float32Array) => number;
            getAABB: () => unknown;
            method_1359: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_6613: (arg0: {
        // 858 obf: bootstrap._gxc
        getEntity: () => { getEntityType: () => number };

        // 858 obf: bootstrap._gxu
        getTranslation: (arg0: Float32Array) => void;

        // 858 obf: bootstrap._gwu
        getChildren: () => unknown[];
    }) => void;

    let var21: Float32Array;

    let var22: {
        // 858 obf: bootstrap._clx
        getOptions: () => unknown;
    };

    let var23: {
        // 858 obf: bootstrap._mfo
        isColourBufferFloatSupported: () => unknown;

        // 858 obf: bootstrap._mjd
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 858 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 858 obf: bootstrap._mhk
        getCanvasWidth: () => number;

        // 858 obf: bootstrap._mhm
        getCanvasHeight: () => number;

        // 858 obf: bootstrap._mjh
        bindOnscreenFramebuffer: (arg0: { setDepthRenderbuffer: (arg0: null) => void } | null) => void;

        // 858 obf: bootstrap._mhu
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 858 obf: bootstrap._mho
        pushViewportClipping: () => void;

        // 858 obf: bootstrap._mic
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 858 obf: bootstrap._mhq
        popViewportClipping: () => void;

        // 858 obf: bootstrap._gbc
        method_696: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 858 obf: bootstrap._mfp
        isDepthTextureSupported: () => unknown;
        // 858 obf: bootstrap._mhf
        field_930: {
            method_986: (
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
            method_882: (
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
        // 858 obf: bootstrap._ubg
        indexReady: (arg0: unknown) => boolean;

        // 858 obf: bootstrap._qia
        getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };

        // 858 obf: bootstrap._ubm
        groupReady: (arg0: unknown, arg1: unknown) => unknown;

        // 858 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { g2: () => number; g4: () => number; g1: () => number };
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
        // 858 obf: bootstrap._nzp
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 858 obf: bootstrap._wfe
        getDebugName: () => unknown;
    };

    let var41: { field_854: CoordGrid; field_1778: number; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var42: {
        // 858 obf: bootstrap._xke
        isEffectEnabled: (arg0: number) => unknown;

        // 858 obf: bootstrap._rv
        mainLogic: () => void;

        // 858 obf: bootstrap._krk
        getEffect: (arg0: number) => unknown;

        // 858 obf: bootstrap._xki
        method_447: () => unknown;

        // 858 obf: bootstrap._xjr
        method_442: () => Float32Array | Float64Array | number[];

        // 858 obf: bootstrap._mqq
        method_181: (
            arg0: number,
            arg1?: { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
        ) => void;

        // 858 obf: bootstrap._mqs
        method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 858 obf: bootstrap._xjh
        method_437: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjk
        method_438: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjm
        method_439: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjn
        method_440: (arg0: Float32Array, arg1: number) => void;

        // 858 obf: bootstrap._xjp
        method_441: (arg0: unknown, arg1: number) => void;
    };

    let var43: unknown;
    let var44:
        | {
              // 858 obf: bootstrap._ecu
              method_1458: () => unknown;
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
              // 858 obf: bootstrap._xhf
              field_1301: unknown;
          }
        | undefined = undefined;

    let var71 = false;

    let var72 = false;

    let var73: {
        // 858 obf: bootstrap._gam
        method_684: () => boolean;

        // 858 obf: bootstrap._gaz
        method_694: (
            arg0: {
                indexReady: (arg0: unknown) => boolean;
                getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                groupReady: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 858 obf: bootstrap._gak
        method_688: (
            arg0: unknown,
            arg1: {
                indexReady: (arg0: unknown) => boolean;
                getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                groupReady: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number
                ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 858 obf: bootstrap._gab
        method_672: () => number;

        // 858 obf: bootstrap._gaj
        method_687: (arg0: unknown) => void;
    };
    let var74 = false;
    let var75 = 0;

    const var76: Record<number, unknown> = {};

    const var77 = {
        // 858 obf: bootstrap.bgh._vdv
        method_1341() {
            return var22;
        },

        // 858 obf: bootstrap.bgh._vdw
        getCurrentWorldMapArea() {
            return var40;
        },

        // 858 obf: bootstrap.bgh._vdx
        method_2036() {
            return var41;
        },

        // 858 obf: bootstrap.bgh._vdy
        getSceneRootNode() {
            return var1.getRootNode();
        },

        // 858 obf: bootstrap.bgh._lrd
        method_1433() {
            return var42;
        },

        // 858 obf: bootstrap.bgh._vea
        method_2037(): number {
            return var47;
        },

        // 858 obf: bootstrap.bgh._ved
        method_2038(): number {
            return var48;
        },

        // 858 obf: bootstrap.bgh._vef
        getSquare(arg0: number, arg1: number) {
            if (var60 === undefined || var60[arg0 - var45] === undefined) {
                return undefined;
            }
            return var60[arg0 - var45][arg1 - var46];
        },

        // 858 obf: bootstrap.bgh._veg
        method_1383() {
            return var62;
        },

        // 858 obf: bootstrap.bgh._hek
        getHeightMap() {
            return var65;
        },

        // 858 obf: bootstrap.bgh._vei
        method_1125() {
            return var66;
        },

        // 858 obf: bootstrap.bgh._lsa
        method_1340() {
            return var70;
        },

        // 858 obf: bootstrap.bgh._vej
        method_2039(): boolean {
            return var61 !== undefined && var61.method_1096() <= LODLevel.MEDIUM;
        },

        // 858 obf: bootstrap.bgh._vek
        setWorldMapWorld(arg0: boolean): void {
            var71 = arg0;
        },

        // 858 obf: bootstrap.bgh._vel
        isWorldMapWorld(): boolean {
            return var71;
        },

        // 858 obf: bootstrap.bgh._vem
        method_2040(): void {
            var72 = !var72;
        },

        // 858 obf: bootstrap.bgh._ven
        method_1363(): number {
            return var75++;
        },

        // 858 obf: bootstrap.bgh._vep
        method_1422(arg0: number, arg1: unknown): void {
            var76[arg0] = arg1;
        },

        // 858 obf: bootstrap.bgh._veq
        method_1423(arg0: number): void {
            var76[arg0] = undefined;
        },

        // 858 obf: bootstrap.bgh._ves
        method_2041(arg0: number) {
            return var76[arg0];
        }
    } as World;
    let var78: unknown = undefined;
    let var79: null | undefined = undefined;
    let var80:
        | {
              // 858 obf: bootstrap._vew
              terrainLightingA: number;
              // 858 obf: bootstrap._vey
              terrainLightingB: number;
              // 858 obf: bootstrap._bpi
              worldMap3DViewLightingX: number;
              // 858 obf: bootstrap._bpk
              worldMap3DViewLightingY: number;
              // 858 obf: bootstrap._bpl
              worldMap3DViewLightingZ: number;
              // 858 obf: bootstrap._tqs
              field_482: boolean;
          }
        | undefined = undefined;
    const method_6589 = (): boolean => {
        return var80 !== undefined;
    };

    const var82 = new Array<{ field_1779: MapSquare | undefined; field_1780: number; field_1781: number }>(0);

    let var83 = false;

    const var84 = MapEnvironmentSettings({ field_792: true });
    const var85 = MapConstants.FINE_PER_TILE / 2;

    const var86 = vec3.create();
    const var87 = vec3.create();
    const var88 = mat4.create();
    let var89 = var88;
    const var90 = new Frustum();

    const var91 = mat4.create();

    const var92 = mat4.create();

    let var93 = MapConstants.LEVELS;

    let var94 = 0;

    const var95 = {
        width: -1,
        height: -1
    };
    const method_6590 = (arg0: number, arg1: number): void => {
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
        getEntity: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        getWorldTransform: () => unknown;
    }>(50);
    let var131 = 0;
    const var132 = new Array<
        | {
              getEntity: () =>
                  | { getDrawSortMode: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              getWorldTransform: () => unknown;
          }
        | undefined
    >(1e3);
    let var133 = 0;
    let var134 = true;
    let var135 = true;

    const var136 = Array<DrawableQueue>(RenderPassType.ENUM_SIZE);
    var136[RenderPassType.field_247] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.GLOBAL_ENVIRONMENTMAPPING] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_248] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_209] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_249] = new DrawableQueue(1e3, 50, 1e3);
    var136[RenderPassType.field_223] = new DrawableQueue(1e3, 50, 1e3);
    const var137 = new (
        DrawableQueueManager as (new (arg0: typeof var136, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var136, RenderPassType.field_248, DrawableQueue.DrawableGroup.OPAQUE);
    const var138 = new Array<{ method_1102: () => { method_1127: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var139 = 0;
    const var140 = 0;
    const var141 = 1;
    const var142 = 2;
    const var143 = new Array<unknown>(4);
    let var144 = 0;

    const var145 = MapConstants.FINE_PER_TILE * 16;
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

    const method_6591 = (): void => {
        const var1_2 = var1.getRootNode();
        const var2 = var40.getBounds(var67 !== undefined);
        var45 = Math.floor(var2.displayMinX / MapConstants.TILES_PER_SQUARE);
        var47 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.TILES_PER_SQUARE);
        var57 = var47 - var45;
        var46 = Math.floor(var2.displayMinZ / MapConstants.TILES_PER_SQUARE);
        var48 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.TILES_PER_SQUARE);
        var58 = var48 - var46;
        if (var57 > var58) {
            var59 = var57;
        } else {
            var59 = var58;
        }
        var60 = new Array<(MapSquare | undefined)[]>(var57 + 1);
        var65 = new HeightMap({
            squares: var60,
            squaresMinX: var45,
            squaresMaxX: var47,
            squaresMinZ: var46,
            squaresMaxZ: var48
        });
        var66 = new LinkMap({
            squares: var60,
            squaresMinX: var45,
            squaresMaxX: var47,
            squaresMinZ: var46,
            squaresMaxZ: var48
        });
        for (let var3 = var45; var3 <= var47; var3++) {
            var60[var3 - var45] = new Array<MapSquare | undefined>(var58 + 1);
        }
    };

    const method_6592 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var40.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.LEVELS);
        for (let var3 = 0; var3 < MapConstants.LEVELS; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.ZONES_PER_SQUARE);
            for (let var4 = 0; var4 < MapConstants.ZONES_PER_SQUARE; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(
                    MapConstants.ZONES_PER_SQUARE
                );
                for (let var5 = 0; var5 < MapConstants.ZONES_PER_SQUARE; var5++) {
                    const var6 = arg1 * MapConstants.ZONES_PER_SQUARE + var4 - Math.floor(var1.displayMinX / MapConstants.TILES_PER_ZONE);
                    const var7 = arg2 * MapConstants.ZONES_PER_SQUARE + var5 - Math.floor(var1.displayMinZ / MapConstants.TILES_PER_ZONE);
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
    if (arg0.sceneManager !== undefined && arg0.field_33 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.configProvider !== undefined && arg0.field_1194 !== undefined && arg0.field_1776 !== undefined && arg0.field_350 !== undefined && arg0.rebuildType !== undefined) {
        var22 = arg0.sceneManager;
        var23 = arg0.field_33;
        var24 = arg0.js5ResourceProvider;
        var25 = arg0.configProvider;
        var26 = arg0.field_1194;
        var27 = arg0.field_1777;
        var40 = arg0.field_1776;
        var42 = arg0.field_350;
        var70 = arg0.rebuildType as
            | {
                  // 858 obf: bootstrap._xhf
                  field_1301: unknown;
              }
            | undefined;
        if (arg0.field_1450 !== undefined) {
            var67 = arg0.field_1450 as number[][][];
        }
        if (arg0.mapDefaults !== undefined) {
            var44 = arg0.mapDefaults as
                | {
                      // 858 obf: bootstrap._ecu
                      method_1458: () => unknown;
                  }
                | undefined;
        }
        method_6591();
    } else {
        throw new Error('1710 ');
    }

    var77.method_1421 = method_6589;

    // 858 obf: bootstrap.bgh._vev
    var77.method_1398 = (arg0: boolean): void => {
        var82.length = 0;
        if (arg0 === true) {
            (var80 as
                | {
                      // 858 obf: bootstrap._vew
                      terrainLightingA: number;
                      // 858 obf: bootstrap._vey
                      terrainLightingB: number;
                      // 858 obf: bootstrap._bpi
                      worldMap3DViewLightingX: number;
                      // 858 obf: bootstrap._bpk
                      worldMap3DViewLightingY: number;
                      // 858 obf: bootstrap._bpl
                      worldMap3DViewLightingZ: number;
                      // 858 obf: bootstrap._tqs
                      field_482: boolean;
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
            (method_6613 as ((arg0: GraphNode | undefined) => void) & typeof method_6613)(var1.getRootNode());
        } else {
            var80 = undefined;
        }
        LODConstants.method_1398(arg0);
        var74 = true;
        var83 = true;
    };

    // 858 obf: bootstrap.bgh._vfa
    var77.setWorldMap3DViewLighting = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var80!.terrainLightingA = arg0;
        var80!.terrainLightingB = arg1;
        var80!.worldMap3DViewLightingX = arg2;
        var80!.worldMap3DViewLightingY = arg3;
        var80!.worldMap3DViewLightingZ = arg4;
        var80!.field_482 = true;
    };

    // 858 obf: bootstrap.bgh._vfc
    var77.method_2042 = () => {
        return var82;
    };

    // 858 obf: bootstrap.bgh._vfe
    var77.method_2043 = (): void => {
        var83 = true;
    };

    // 858 obf: bootstrap.bgh._ksi
    var77.getNear = (): number => {
        return var85;
    };

    // 858 obf: bootstrap.bgh._vff
    var77.method_2044 = () => {
        return var88;
    };

    // 858 obf: bootstrap.bgh._vfh
    var77.method_2045 = () => {
        return var89;
    };

    // 858 obf: bootstrap.bgh._vfj
    var77.method_2034 = () => {
        return var91;
    };

    // 858 obf: bootstrap.bgh._vfk
    var77.method_2035 = () => {
        return var92;
    };

    // 858 obf: bootstrap.bgh._vfl
    var77.getFrustum = () => {
        return var90;
    };

    // 858 obf: bootstrap.bgh._vfn
    var77.method_1152 = (): number => {
        return var93;
    };

    // 858 obf: bootstrap.bgh._vfp
    var77.method_1153 = (): number => {
        return var94;
    };

    // 858 obf: bootstrap.bgh._vfq
    var77.method_1137 = () => {
        return var95;
    };

    // 858 obf: bootstrap.bgh._vfr
    var77.method_2046 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var122 = arg0;
    };

    // 858 obf: bootstrap.bgh._vft
    var77.method_2047 = (): number => {
        return var123;
    };

    // 858 obf: bootstrap.bgh._vfu
    var77.method_2048 = (): void => {
        var135 = !var135;
    };

    // 858 obf: bootstrap.bgh._vfw
    var77.method_2049 = (): boolean => {
        return var135;
    };

    // 858 obf: bootstrap.bgh._vfy
    var77.method_1138 = (arg0: {
        // 858 obf: bootstrap._fuw
        method_1102: () => { method_1127: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var138[var139++] = arg0;
    };

    // 858 obf: bootstrap.bgh._clx
    var77.getOptions = () => {
        return var22.getOptions();
    };

    // 858 obf: bootstrap.bgh._vfz
    var77.method_2050 = (arg0?: unknown): void => {};

    // 858 obf: bootstrap.bgh._vgb
    var77.method_2051 = (): boolean => {
        return var147;
    };

    // 858 obf: bootstrap.bgh._vgd
    var77.method_2052 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var153 = arg0;
    };

    // 858 obf: bootstrap.bgh._vgf
    var77.method_2053 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var160 = arg0;
        var162 = arg3;
        var163 = arg4;
    };

    // 858 obf: bootstrap.bgh._vgg
    var77.method_2054 = (
        arg0: number[][][],
        arg1: {
            // 858 obf: bootstrap._xhf
            field_1301: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('1708 ');
        }
        if (var67 === undefined) {
            throw new Error('1709 ');
        }
        var67 = arg0;
        var70 = arg1;
        for (let var1 = var45; var1 <= var47; var1++) {
            for (let var2 = var46; var2 <= var48; var2++) {
                const var3 = var60![var1 - var45][var2 - var46];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_6592(var67, var1, var2);
                if (!var3.method_1416(var4)) {
                    (var3.method_1418 as ((arg0: typeof var4) => void) & typeof var3.method_1418)(var4);
                }
            }
        }
    };

    // 858 obf: bootstrap.bgh._iv
    var77.destroy = (): void => {
        var129?.decRefCount();
        var128?.decRefCount();
        var126?.decRefCount();
        var127?.decRefCount();
        var129 = var128 = var126 = var127 = null;
        for (let var1_2 = 0; var1_2 < var60!.length; var1_2++) {
            for (let var2 = 0; var2 < var60![var1_2].length; var2++) {
                if (var60![var1_2][var2] !== undefined) {
                    method_6611(var60![var1_2][var2]);
                }
            }
        }
        var60 = undefined;
        var1.reset();
        for (let var3 = 0; var3 < var138.length; var3++) {
            var138[var3] = undefined;
        }
        var139 = 0;
        for (let var4 = 0; var4 < var132.length; var4++) {
            var132[var4] = undefined;
        }
        var131 = var133 = 0;
    };
    const var166 = var77.destroy;

    // 858 obf: bootstrap.bgh._bff
    var77.reset = (): void => {
        var166();
        method_6591();
    };

    // 858 obf: bootstrap.bgh._vgk
    var77.method_2055 = () => {
        const var1 = var42.isEffectEnabled(EffectId.field_345);
        return var23.isColourBufferFloatSupported() && var1;
    };

    // 858 obf: bootstrap.bgh._rv
    var77.mainLogic = (): void => {
        var42.mainLogic();
        if (!var77.method_2039()) {
            GameShell.method_870(false);
        }
    };

    // 858 obf: bootstrap.bgh._vgl
    var77.method_2056 = (
        {
            method_2056(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_2055();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var129 === null || var129.getWidth() !== arg2 || var129.getHeight() !== arg3 || var129.isFramebufferFloat() !== var1) {
                        if (var129 !== null) {
                            var129.decRefCount();
                        }
                        var129 = var23.method_193(arg2, arg3, true, false, var1);
                        var129.incRefCount();
                    }
                } else if (var129 !== null) {
                    var129.decRefCount();
                    var129 = null;
                }

                if (var128 === null || (arg0 && (var126 === null || var127 === null)) || var128.getWidth() !== arg2 || var128.getHeight() !== arg3 || var128.isFramebufferFloat() !== var1) {
                    if (var128 !== null) {
                        var128.decRefCount();
                    }
                    if (var126 !== null) {
                        var126.decRefCount();
                    }
                    if (var127 !== null) {
                        var127.decRefCount();
                    }
                    var128 = var23.method_193(arg2, arg3, true, false, var1);
                    var128.incRefCount();
                    if (arg0) {
                        let var2 = arg2 * var124;
                        let var3 = arg3 * var124;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var126 = var23.method_193(var2, var3, true, false, var1);
                        var126.incRefCount();
                        var127 = var23.method_193(var2, var3, true, false, var1);
                        var127.incRefCount();
                    } else {
                        var126 = null;
                        var127 = null;
                    }
                }
            }
        } satisfies Partial<typeof var77> & ThisType<typeof var77>
    ).method_2056;

    // 858 obf: bootstrap.bgh._il
    var77.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 858 obf: bootstrap._ktp
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 858 obf: bootstrap._ktg
                    method_916: (arg0: Float32Array) => void;

                    // 858 obf: bootstrap._kte
                    method_915: (arg0: Float32Array) => void;

                    // 858 obf: bootstrap._ksi
                    getNear: () => number;

                    // 858 obf: bootstrap._ksm
                    getDistanceForLOD: () => number;

                    // 858 obf: bootstrap._ksg
                    getFieldOfView: () => number;

                    // 858 obf: bootstrap._ksh
                    getAspectRatio: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 858 obf: bootstrap.level
                    level: number;
                    // 858 obf: bootstrap._gwe
                    field_851: number[];
                },
                arg4: number,
                arg5: {
                    // 858 obf: bootstrap.w
                    w: number;
                    // 858 obf: bootstrap._bxp
                    h: number;
                    // 858 obf: bootstrap.x
                    x: number;
                    // 858 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 858 obf: bootstrap.left
                    left: number;
                    // 858 obf: bootstrap._bti
                    right: number;
                    // 858 obf: bootstrap.top
                    top: number;
                    // 858 obf: bootstrap._btj
                    bottom: number;
                }
            ) {
                let var1_2: unknown;

                var134 = var135;
                const var2_2 = arg1 - var120;
                var120 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.h;
                const var5_2 = var3_2 / var4_2;
                method_6590(var3_2, var4_2);
                var93 = arg4;
                var94 = arg3.level;
                var139 = 0;
                var131 = var133 = 0;
                (EffectManager.method_449 as ((arg0: typeof var42) => void) & typeof EffectManager.method_449)(var42);
                const var6_2 = var42.getEffect(EffectId.field_306);
                (var6_2 as { method_285: (arg0: boolean) => void }).method_285(var125);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = method_6589() ? new Array<unknown>(0) : var42.method_447();
                const sceneScale = method_6589() || var7_2 ? 1 : var23.getSceneScale(var3_2, var4_2, var42.isEffectEnabled(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_2056 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_2056)(
                    var7_2,
                    (var8_2 as { length: number }).length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var91);
                arg2.method_916(var86);
                arg2.method_915(var87);
                const var9_2 = method_6589() ? var86[1] - 50 : arg2.getNear();
                const var10 = method_6589() ? var86[1] + 50 : arg2.getDistanceForLOD();
                if (var7_2) {
                    var123 = var124;
                    const var11 = var125 ? -0.5 : 0.5;
                    mat4.method_147(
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
                    mat4.perspective(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var89);
                } else {
                    var123 = 1;
                    mat4.perspective(arg2.getFieldOfView() / 2, arg2.getAspectRatio(var3_2, var4_2), var9_2, var10, var88);
                    var89 = var88;
                }
                var90.update(var91, var88);
                mat4.multiply(var89, var91, var92);
                let var12 = arg1;
                if (SceneTimeOverride.method_2029() !== -1) {
                    var12 = SceneTimeOverride.method_2029();
                }
                const var13_2 = method_6609(arg0, arg3.field_851, arg1);
                var144 = 0;
                var143[var144] = var90;
                var144++;
                let var14_2 = false;
                if (var61 !== undefined) {
                    if (var42.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                        method_6594(var23, arg2.getFieldOfView(), arg2.getAspectRatio(var3_2, var4_2), arg2.getNear());
                        var143[var144] = var101;
                        var144++;
                    }
                    if (ReflectionManager.method_272()) {
                        var14_2 = method_6599(renderWidth, renderHeight, var86, var2_2);
                        if (var14_2) {
                            var143[var144] = var116;
                            var144++;
                        }
                    }
                }
                var1.visibilityTestFrustums(arg0, var143 as { getAABB: (arg0: unknown) => void }[], undefined, var144, var140);
                (var146 as { minPoint: Float32Array }).minPoint[0] = arg3.field_851[0] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[1] = arg3.field_851[1] - var145;
                (var146 as { minPoint: Float32Array }).minPoint[2] = arg3.field_851[2] - var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_851[0] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_851[1] + var145;
                (var146 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_851[2] + var145;
                (method_6593 as ((arg0: GraphNode | undefined) => void) & typeof method_6593)(var1.getRootNode());
                const var15 = var42.getEffect(EffectId.field_211);
                let var16 = false;
                if (var61 !== undefined) {
                    if (var42.isEffectEnabled(EffectId.field_211) && (var1.intersectLine as ((arg0_2: typeof var86, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.intersectLine>) & typeof var1.intersectLine)(var86, arg3.field_851, arg0, 0)) {
                        vec3.set(arg3.field_851, var35);
                        (
                            ScreenSpace.method_2032 as ((
                                arg0: typeof var35,
                                arg1: typeof var77,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_2032>) &
                                typeof ScreenSpace.method_2032
                        )(var35, var77, true);
                        var35[0] = ((var35[0] + 1) * var23.getCanvasWidth() * sceneScale) / 2;
                        var35[1] = ((var35[1] + 1) * var23.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_387: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_387(
                            var35[0],
                            var35[1],
                            100 * sceneScale,
                            var35[2]
                        );
                        var16 = true;
                    } else {
                        (var15 as { method_387: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_387(0, 0, 0, 0);
                    }
                    if (var42.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                        method_6595(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_272()) {
                        method_6600(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_6589()) {
                        method_6607(arg3, arg2.getNear(), arg2.getDistanceForLOD());
                    }
                }
                (var1.visibilityTest2 as ((arg0_2: typeof arg0, arg1: typeof var90, arg2: number) => void) & typeof var1.visibilityTest2)(
                    arg0,
                    var90,
                    var141
                );
                let var17_2:
                    | {
                          // 858 obf: bootstrap._ij
                          gatherDrawCommands: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 858 obf: bootstrap._xke
                                  isEffectEnabled: (arg0: number) => unknown;

                                  // 858 obf: bootstrap._rv
                                  mainLogic: () => void;

                                  // 858 obf: bootstrap._krk
                                  getEffect: (arg0: number) => unknown;

                                  // 858 obf: bootstrap._xki
                                  method_447: () => unknown;

                                  // 858 obf: bootstrap._xjr
                                  method_442: () => unknown;

                                  // 858 obf: bootstrap._mqq
                                  method_181: (
                                      arg0: number,
                                      arg1?:
                                          | { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array }
                                          | { field_392: Float32Array }
                                  ) => void;

                                  // 858 obf: bootstrap._mqs
                                  method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 858 obf: bootstrap._xjh
                                  method_437: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjk
                                  method_438: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjm
                                  method_439: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjn
                                  method_440: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjp
                                  method_441: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: { update: (arg0: Float32Array, arg1: Float32Array) => void; intersectsBox: (arg0: unknown) => unknown },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 858 obf: bootstrap._dou
                          perform: (
                              arg0: {
                                  // 858 obf: bootstrap._xke
                                  isEffectEnabled: (arg0: number) => unknown;

                                  // 858 obf: bootstrap._rv
                                  mainLogic: () => void;

                                  // 858 obf: bootstrap._krk
                                  getEffect: (arg0: number) => unknown;

                                  // 858 obf: bootstrap._xki
                                  method_447: () => unknown;

                                  // 858 obf: bootstrap._xjr
                                  method_442: () => unknown;

                                  // 858 obf: bootstrap._mqq
                                  method_181: (
                                      arg0: number,
                                      arg1?:
                                          | { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array }
                                          | { field_392: Float32Array }
                                  ) => void;

                                  // 858 obf: bootstrap._mqs
                                  method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 858 obf: bootstrap._xjh
                                  method_437: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjk
                                  method_438: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjm
                                  method_439: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjn
                                  method_440: (arg0: Float32Array, arg1: number) => void;

                                  // 858 obf: bootstrap._xjp
                                  method_441: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: { update: (arg0: Float32Array, arg1: Float32Array) => void; intersectsBox: (arg0: unknown) => unknown },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_6589() && var42.isEffectEnabled(EffectId.SKYBOX)) {
                    var17_2 = var42.getEffect(EffectId.SKYBOX) as
                        | {
                              // 858 obf: bootstrap._ij
                              gatherDrawCommands: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 858 obf: bootstrap._xke
                                      isEffectEnabled: (arg0: number) => unknown;

                                      // 858 obf: bootstrap._rv
                                      mainLogic: () => void;

                                      // 858 obf: bootstrap._krk
                                      getEffect: (arg0: number) => unknown;

                                      // 858 obf: bootstrap._xki
                                      method_447: () => unknown;

                                      // 858 obf: bootstrap._xjr
                                      method_442: () => unknown;

                                      // 858 obf: bootstrap._mqq
                                      method_181: (
                                          arg0: number,
                                          arg1?:
                                              | { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array }
                                              | { field_392: Float32Array }
                                      ) => void;

                                      // 858 obf: bootstrap._mqs
                                      method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 858 obf: bootstrap._xjh
                                      method_437: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjk
                                      method_438: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjm
                                      method_439: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjn
                                      method_440: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjp
                                      method_441: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      update: (arg0: Float32Array, arg1: Float32Array) => void;
                                      intersectsBox: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 858 obf: bootstrap._dou
                              perform: (
                                  arg0: {
                                      // 858 obf: bootstrap._xke
                                      isEffectEnabled: (arg0: number) => unknown;

                                      // 858 obf: bootstrap._rv
                                      mainLogic: () => void;

                                      // 858 obf: bootstrap._krk
                                      getEffect: (arg0: number) => unknown;

                                      // 858 obf: bootstrap._xki
                                      method_447: () => unknown;

                                      // 858 obf: bootstrap._xjr
                                      method_442: () => unknown;

                                      // 858 obf: bootstrap._mqq
                                      method_181: (
                                          arg0: number,
                                          arg1?:
                                              | { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array }
                                              | { field_392: Float32Array }
                                      ) => void;

                                      // 858 obf: bootstrap._mqs
                                      method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 858 obf: bootstrap._xjh
                                      method_437: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjk
                                      method_438: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjm
                                      method_439: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjn
                                      method_440: (arg0: Float32Array, arg1: number) => void;

                                      // 858 obf: bootstrap._xjp
                                      method_441: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      update: (arg0: Float32Array, arg1: Float32Array) => void;
                                      intersectsBox: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_449 as ((arg0: typeof var42) => void) & typeof EffectManager.method_449)(var42);
                }
                const var18 = new ViewTransforms(var88, var91, var87, var86);
                const var19 = var42.isEffectEnabled(EffectId.field_209);
                const var20 = var42.isEffectEnabled(EffectId.field_249);
                const var21 = var42.isEffectEnabled(EffectId.field_223);
                if (var134) {
                    var137.method_2031(RenderPassType.field_248);
                    var137.method_2025(RenderPassType.field_209, var19);
                    var137.method_2025(RenderPassType.field_249, var20);
                    var137.method_2025(RenderPassType.field_223, var21);
                    if (var17_2 !== undefined) {
                        var137.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                        (
                            var17_2.gatherDrawCommands as ((
                                arg0: typeof var137,
                                arg1: typeof var42,
                                arg2: typeof var90,
                                arg3: typeof var86,
                                arg4: boolean
                            ) => void) &
                                typeof var17_2.gatherDrawCommands
                        )(var137, var42, var90, var86, false);
                    }
                    method_3690(var137, arg0, arg3.field_851, var18, var91, var88, var141, var12, arg4);
                    method_3689(var136[RenderPassType.field_248]);
                }
                let var22;
                let var23_2:
                    | {
                          // 858 obf: bootstrap._eii
                          getColorTexture: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 858 obf: bootstrap._eii
                          getColorTexture: () => Texture2D | undefined;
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
                var23.setViewport(0, 0, renderWidth, renderHeight);
                var23.gl.clear(var23.gl.COLOR_BUFFER_BIT | var23.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var23.pushViewportClipping();
                    var23.setClipping(0, 0, renderWidth * var123, renderHeight * var123);
                }
                if (var134) {
                    method_3686(var136[RenderPassType.field_248]);
                } else {
                    if (var17_2 !== undefined) {
                        (
                            var17_2.perform as ((arg0: typeof var42, arg1: typeof var90, arg2: typeof var86, arg3: boolean) => void) &
                                typeof var17_2.perform
                        )(var42, var90, var86, false);
                    }
                    method_6605(arg0, arg3.field_851, var18, var91, var88, var141, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_272() && var14_2) {
                    var23.pushViewportClipping();
                    ReflectionManager.method_275(var24 as { getColorTexture: () => { getTextureId: () => unknown } });
                    (var23.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var23.bindOnscreenFramebuffer)(var24);
                    var23.popViewportClipping();
                }
                if (var134) {
                    method_3685(var136[RenderPassType.field_248]);
                    var136[RenderPassType.field_248].clearAllGroups();
                } else {
                    method_6605(arg0, arg3.field_851, var18, var91, var88, var141, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_6598(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var19) {
                    method_6596(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                if (var20) {
                    method_6597(arg0, arg3, var12, var7_2 ? var23_2 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.right;
                const var26 = var4_2 - arg6.top - arg6.bottom;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var23.popViewportClipping();
                }
                if ((var8_2 as { length: number }).length === 0) {
                    (
                        var23.method_696 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var23.method_696
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while ((var8_2 as { length: number }).length > 0) {
                        const var29 = (var8_2 as { shift: () => unknown }).shift();

                        if (var7_2) {
                            var1_2 = var23_2!.getColorTexture();
                            var7_2 = false;
                        } else {
                            var1_2 =
                                (var8_2 as { length: number }).length % 2 === 0 ? var128!.getColorTexture() : var129!.getColorTexture();
                        }
                        if ((var8_2 as { length: number }).length > 0) {
                            (var29 as { perform: (arg0: unknown, arg1: Framebuffer | null) => void }).perform(
                                var1_2,
                                (var8_2 as { length: number }).length % 2 === 0 ? var129 : var128
                            );
                        } else {
                            (var29 as { perform: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).perform(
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
    method_6593 = (arg0) => {
        const var1 = arg0.getWorldBoundingBox();
        if (var1 !== undefined && !var1.intersectsBox(var146 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.getEntity();
        if (var2_2 !== undefined && var2_2.method_1122 !== undefined) {
            var2_2.method_1122();
        }
        const var3 = arg0.getChildren();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_6593(
                    var3[var4] as {
                        // 858 obf: bootstrap._gwy
                        getWorldBoundingBox: () => { intersectsBox: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 858 obf: bootstrap._gxc
                        getEntity: () => { method_1122: () => void };

                        // 858 obf: bootstrap._gwu
                        getChildren: () => unknown[];
                    }
                );
            }
        }
    };
    const var167: unknown[] = [];
    method_6594 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.perspective(arg1 / 2, arg2, arg3, MapConstants.FINE_PER_SQUARE * 0.5, var100);
        var102.update(var91, var100);
        var102.getNearBottomLeftCorner(var105[0]);
        var102.getNearBottomRightCorner(var105[1]);
        var102.getNearTopLeftCorner(var105[2]);
        var102.getNearTopRightCorner(var105[3]);
        var102.getFarBottomLeftCorner(var105[4]);
        var102.getFarBottomRightCorner(var105[5]);
        var102.getFarTopLeftCorner(var105[6]);
        var102.getFarTopRightCorner(var105[7]);
        vec3.identity(var107);
        for (let var1 = 0; var1 < var105.length; var1++) {
            vec3.add(var107, var105[var1]);
        }
        vec3.scale(var107, 1 / 8);
        const var2 = var42.method_442();
        vec3.scale(var2, MapConstants.FINE_PER_SQUARE, var108);
        vec3.add(var107, var108, var21);
        mat4.lookAt(var21, var107, var103, var99);
        mat4.inverse(var99);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var105.length; var9++) {
            const var10 = var105[var9];
            mat4.multiplyVec3(var99, var10, var109);
            var3 = var109[0] < var3 ? var109[0] : var3;
            var6 = var109[0] > var6 ? var109[0] : var6;
            var4 = var109[1] < var4 ? var109[1] : var4;
            var7 = var109[1] > var7 ? var109[1] : var7;
            var5 = var109[2] < var5 ? var109[2] : var5;
            var8 = var109[2] > var8 ? var109[2] : var8;
        }
        const var11 = var42.getEffect(EffectId.SUNLIGHT_SHADOWS);
        var34[0] = Math.abs(var6 - var3) / (var11 as { getShadowMapResolution: () => number }).getShadowMapResolution();
        var34[1] = Math.abs(var7 - var4) / (var11 as { getShadowMapResolution: () => number }).getShadowMapResolution();
        var3 = Math.floor(var3 / var34[0]) * var34[0];
        var4 = Math.floor(var4 / var34[1]) * var34[1];
        var6 = Math.floor(var6 / var34[0]) * var34[0];
        var7 = Math.floor(var7 / var34[1]) * var34[1];
        if (var23.isDepthTextureSupported()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.FINE_PER_SQUARE * 2, var97);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.FINE_PER_ZONE * 2, var8 + MapConstants.FINE_PER_SQUARE * 2, var97);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.FINE_PER_ZONE * 2, var8, var98);
        mat4.inverse(var99);
        mat4.scale(var99, var104);
        mat4.inverse(var99);
        var101.update(var99, var98);
        (var11 as { method_208: (arg0: number) => void }).method_208(MapConstants.FINE_PER_SQUARE * 0.4);
        (var11 as { method_210: (arg0: number) => void }).method_210(
            MapConstants.FINE_PER_SQUARE * 0.5 - (var11 as { method_209: () => number }).method_209()
        );
    };

    method_6595 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.visibilityTest2 as ((arg0_2: typeof arg0, arg1: typeof var101, arg2: number) => void) & typeof var1.visibilityTest2)(
            arg0,
            var101,
            var141
        );
        var42.method_181(EffectId.SUNLIGHT_SHADOWS, {
            shadowMapViewMatrix: var99,
            shadowMapProjMatrix: var97
        });
        const var1_2 = new ViewTransforms(var97, var99, var87, var86);
        if (var134) {
            var137.method_2031(RenderPassType.field_247);
            method_3690(var137, arg0, arg1.field_851, var1_2, var91, var88, var141, arg2, MapConstants.LEVELS);
            method_3689(var136[RenderPassType.field_247]);
            method_3687(var136[RenderPassType.field_247], true, true, true);
            var136[RenderPassType.field_247].clearAllGroups();
        } else {
            method_6605(arg0, arg1.field_851, var1_2, var91, var88, var141, arg2, MapConstants.LEVELS, true, true, true);
        }
        var42.method_183(EffectId.SUNLIGHT_SHADOWS);
    };

    method_6596 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.getEffect(EffectId.field_209) as { method_198: () => unknown }).method_198();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { setDepthRenderbuffer: (arg0: unknown) => void }).setDepthRenderbuffer(arg3);
        }
        var42.method_181(EffectId.field_209);
        if (var134) {
            method_3689(var136[RenderPassType.field_209]);
            method_3687(var136[RenderPassType.field_209], true, false, true);
            var136[RenderPassType.field_209].clearAllGroups();
        } else {
            method_6605(arg0, arg1.field_851, arg4, var91, var88, var141, arg2, MapConstants.LEVELS, true, false, true);
        }
        var42.method_183(EffectId.field_209, { projectionMatrix: var88 });
    };

    method_6597 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var121 = mat4.inverse(arg4.projectionMatrix, var121) as Float32Array<ArrayBuffer>;
        var42.method_181(EffectId.field_249, { field_392: var121 });
        if (var134) {
            method_3689(var136[RenderPassType.field_249]);
            method_3687(var136[RenderPassType.field_249], true, true, true);
            var136[RenderPassType.field_249].clearAllGroups();
        } else {
            method_6605(arg0, arg1.field_851, arg4, var91, var88, var141, arg2, MapConstants.LEVELS, true, false, true);
        }
        var42.method_183(EffectId.field_249, { projectionMatrix: var88 });
    };

    method_6598 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var42.getEffect(EffectId.field_223) as { method_234: () => unknown }).method_234();
        if (var1 !== null) {
            (var23.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var23.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { setDepthRenderbuffer: (arg0: unknown) => void }).setDepthRenderbuffer(arg3);
        }
        var42.method_181(EffectId.field_223);
        if (var134) {
            method_3689(var136[RenderPassType.field_223]);
            method_3687(var136[RenderPassType.field_223], true, true, true);
            var136[RenderPassType.field_223].clearAllGroups();
        } else {
            method_6605(arg0, arg1.field_851, arg4, var91, var88, var141, arg2, MapConstants.LEVELS, true, false, true);
        }
        var42.method_183(EffectId.field_223, { projectionMatrix: var88 });
    };

    method_6599 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_269(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.FINE_PER_SQUARE) - var45;
        const var2 = Math.floor(arg2[2] / MapConstants.FINE_PER_SQUARE) - var46;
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
                const var14 = var13.getWaterContainer();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_1347()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_1351();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_1348(var90, var91, arg2);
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
        var118 = mat4.method_148(var117, -var110);
        mat4.method_144(var118, var87, var115);
        mat4.multiplyVec3(var118, var86, var119);
        mat4.multiply(var91, var118, var114);
        var116.update(var114, var88);
        return true;
    };

    method_6600 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_261(var110 - var111);
        ReflectionManager.method_263(var113);
        (var1.visibilityTest2 as ((arg0_2: typeof arg0, arg1: typeof var116, arg2: number) => void) & typeof var1.visibilityTest2)(
            arg0,
            var116,
            var141
        );
        ReflectionManager.method_273();
        let var1_2:
            | {
                  // 858 obf: bootstrap._ugt
                  method_434: (arg0: number | undefined) => void;

                  // 858 obf: bootstrap._ij
                  gatherDrawCommands: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 858 obf: bootstrap._xke
                          isEffectEnabled: (arg0: number) => unknown;

                          // 858 obf: bootstrap._rv
                          mainLogic: () => void;

                          // 858 obf: bootstrap._krk
                          getEffect: (arg0: number) => unknown;

                          // 858 obf: bootstrap._xki
                          method_447: () => unknown;

                          // 858 obf: bootstrap._xjr
                          method_442: () => unknown;

                          // 858 obf: bootstrap._mqq
                          method_181: (
                              arg0: number,
                              arg1?: { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
                          ) => void;

                          // 858 obf: bootstrap._mqs
                          method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 858 obf: bootstrap._xjh
                          method_437: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjk
                          method_438: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjm
                          method_439: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjn
                          method_440: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjp
                          method_441: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: { update: (arg0: Float32Array, arg1: Float32Array) => void },
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 858 obf: bootstrap._dou
                  perform: (
                      arg0: {
                          // 858 obf: bootstrap._xke
                          isEffectEnabled: (arg0: number) => unknown;

                          // 858 obf: bootstrap._rv
                          mainLogic: () => void;

                          // 858 obf: bootstrap._krk
                          getEffect: (arg0: number) => unknown;

                          // 858 obf: bootstrap._xki
                          method_447: () => unknown;

                          // 858 obf: bootstrap._xjr
                          method_442: () => unknown;

                          // 858 obf: bootstrap._mqq
                          method_181: (
                              arg0: number,
                              arg1?: { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
                          ) => void;

                          // 858 obf: bootstrap._mqs
                          method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 858 obf: bootstrap._xjh
                          method_437: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjk
                          method_438: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjm
                          method_439: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjn
                          method_440: (arg0: Float32Array, arg1: number) => void;

                          // 858 obf: bootstrap._xjp
                          method_441: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: { update: (arg0: Float32Array, arg1: Float32Array) => void },
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var42.isEffectEnabled(EffectId.SKYBOX)) {
            var1_2 = var42.getEffect(EffectId.SKYBOX) as
                | {
                      // 858 obf: bootstrap._ugt
                      method_434: (arg0: number | undefined) => void;

                      // 858 obf: bootstrap._ij
                      gatherDrawCommands: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 858 obf: bootstrap._xke
                              isEffectEnabled: (arg0: number) => unknown;

                              // 858 obf: bootstrap._rv
                              mainLogic: () => void;

                              // 858 obf: bootstrap._krk
                              getEffect: (arg0: number) => unknown;

                              // 858 obf: bootstrap._xki
                              method_447: () => unknown;

                              // 858 obf: bootstrap._xjr
                              method_442: () => unknown;

                              // 858 obf: bootstrap._mqq
                              method_181: (
                                  arg0: number,
                                  arg1?:
                                      { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
                              ) => void;

                              // 858 obf: bootstrap._mqs
                              method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 858 obf: bootstrap._xjh
                              method_437: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjk
                              method_438: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjm
                              method_439: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjn
                              method_440: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjp
                              method_441: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { update: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 858 obf: bootstrap._dou
                      perform: (
                          arg0: {
                              // 858 obf: bootstrap._xke
                              isEffectEnabled: (arg0: number) => unknown;

                              // 858 obf: bootstrap._rv
                              mainLogic: () => void;

                              // 858 obf: bootstrap._krk
                              getEffect: (arg0: number) => unknown;

                              // 858 obf: bootstrap._xki
                              method_447: () => unknown;

                              // 858 obf: bootstrap._xjr
                              method_442: () => unknown;

                              // 858 obf: bootstrap._mqq
                              method_181: (
                                  arg0: number,
                                  arg1?:
                                      { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
                              ) => void;

                              // 858 obf: bootstrap._mqs
                              method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 858 obf: bootstrap._xjh
                              method_437: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjk
                              method_438: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjm
                              method_439: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjn
                              method_440: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjp
                              method_441: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { update: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var73 !== undefined && var73.method_684() && var78 !== null && var79 !== null) {
                var2 = true;
                (var1_2!.method_434 as (arg0: typeof var78) => void)(var78);
            }
        }
        const var3 = new ViewTransforms(var88, var114, var115, var86);
        if (var134) {
            var137.method_2031(RenderPassType.GLOBAL_ENVIRONMENTMAPPING);
            if (var1_2 !== undefined) {
                var137.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                var1_2.gatherDrawCommands(var137, var42, var116, var119, true);
            }
            method_3690(var137, arg0, arg1.field_851, var3, var91, var88, var141, arg2, MapConstants.LEVELS);
            method_3689(var136[RenderPassType.GLOBAL_ENVIRONMENTMAPPING]);
            method_3687(var136[RenderPassType.GLOBAL_ENVIRONMENTMAPPING], true, true, true);
            var136[RenderPassType.GLOBAL_ENVIRONMENTMAPPING].clearAllGroups();
        } else {
            if (var1_2 !== undefined) {
                var1_2.perform(var42, var116, var119, true);
            }
            method_6605(arg0, arg1.field_851, var3, var91, var88, var141, arg2, MapConstants.LEVELS, true, true, true);
        }
        if (var2) {
            var1_2 = var42.getEffect(EffectId.SKYBOX) as
                | {
                      // 858 obf: bootstrap._ugt
                      method_434: (arg0: number | undefined) => void;

                      // 858 obf: bootstrap._ij
                      gatherDrawCommands: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 858 obf: bootstrap._xke
                              isEffectEnabled: (arg0: number) => unknown;

                              // 858 obf: bootstrap._rv
                              mainLogic: () => void;

                              // 858 obf: bootstrap._krk
                              getEffect: (arg0: number) => unknown;

                              // 858 obf: bootstrap._xki
                              method_447: () => unknown;

                              // 858 obf: bootstrap._xjr
                              method_442: () => unknown;

                              // 858 obf: bootstrap._mqq
                              method_181: (
                                  arg0: number,
                                  arg1?:
                                      { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
                              ) => void;

                              // 858 obf: bootstrap._mqs
                              method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 858 obf: bootstrap._xjh
                              method_437: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjk
                              method_438: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjm
                              method_439: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjn
                              method_440: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjp
                              method_441: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { update: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 858 obf: bootstrap._dou
                      perform: (
                          arg0: {
                              // 858 obf: bootstrap._xke
                              isEffectEnabled: (arg0: number) => unknown;

                              // 858 obf: bootstrap._rv
                              mainLogic: () => void;

                              // 858 obf: bootstrap._krk
                              getEffect: (arg0: number) => unknown;

                              // 858 obf: bootstrap._xki
                              method_447: () => unknown;

                              // 858 obf: bootstrap._xjr
                              method_442: () => unknown;

                              // 858 obf: bootstrap._mqq
                              method_181: (
                                  arg0: number,
                                  arg1?:
                                      { shadowMapViewMatrix: Float32Array; shadowMapProjMatrix: Float32Array } | { field_392: Float32Array }
                              ) => void;

                              // 858 obf: bootstrap._mqs
                              method_183: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 858 obf: bootstrap._xjh
                              method_437: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjk
                              method_438: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjm
                              method_439: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjn
                              method_440: (arg0: Float32Array, arg1: number) => void;

                              // 858 obf: bootstrap._xjp
                              method_441: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { update: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_434(undefined);
        }
        ReflectionManager.method_280(arg3, arg4);
    };

    var77.method_1151 = function method_3682(arg0): boolean {
        const var1 = arg0.getNode().getWorldBoundingBox();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.FINE_PER_SQUARE);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.FINE_PER_SQUARE);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.FINE_PER_SQUARE);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.FINE_PER_SQUARE);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1114(var7);
        _vgq: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.getSquare(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.getWaterContainer();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.getWaterPatches();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as typeof var14.patchData & { method_1293: () => unknown }).method_1293()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as typeof var14.patchData & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.getNode().getWorldBoundingBox();
                    const var16 = (
                        method_6601 as ((
                            arg0: {
                                // 858 obf: bootstrap._caj
                                maxPoint: number[];
                                // 858 obf: bootstrap._cai
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_6601
                    )(
                        var1 as {
                            // 858 obf: bootstrap._caj
                            maxPoint: number[];
                            // 858 obf: bootstrap._cai
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.FINE_PER_TILE * 20 * MapConstants.FINE_PER_TILE * 20);
                    if (var7) {
                        break _vgq;
                    }
                }
            }
        }
        if (!var7 && var6) {
            return false;
        }
        (arg0.method_1114 as ((arg0: typeof var7) => void) & typeof arg0.method_1114)(var7);
        return true;
    };

    method_6601 = (arg0, arg1): number => {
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

    var77.method_2057 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var42.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_227: () => unknown }).method_227();
            if (var6 !== null) {
                var23.field_930.method_986(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var42.getEffect(EffectId.field_209);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_197: () => unknown }).method_197();
            if (var8 !== null) {
                var23.field_930.method_882(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var42.getEffect(EffectId.field_249);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_294: () => unknown }).method_294();
            if (var10 !== null) {
                var23.field_930.method_986(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var42.getEffect(EffectId.field_223);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_233: () => unknown }).method_233();
            if (var12 !== null) {
                var23.field_930.method_882(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_282();
        if (var13 !== null) {
            var23.field_930.method_882(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var42.getEffect(EffectId.field_345);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_422: () => unknown }).method_422();
            if (var15 !== null) {
                var23.field_930.method_882(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_423: () => unknown }).method_423();
            if (var16 !== null) {
                var23.field_930.method_882(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_424: () => unknown }).method_424();
            if (var17 !== null) {
                var23.field_930.method_882(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_425: () => unknown }).method_425();
            if (var18 !== null) {
                var23.field_930.method_882(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_3683(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_3684(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_3685(arg0: DrawableQueue): void {
        method_3683(arg0);
        method_3684(arg0);
    }

    function method_3686(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_3687(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_3686(arg0);
        }
        if (arg2) {
            method_3683(arg0);
        }
        if (arg3) {
            method_3684(arg0);
        }
    }

    function method_3688(
        arg0: DrawableQueueManager,
        arg1: {
            // 858 obf: bootstrap._gxn
            getVisibilityTestCycle: (arg0: number) => unknown;

            // 858 obf: bootstrap._gxc
            getEntity: () => {
                mainDraw: unknown;
                method_1115: () => unknown;
                method_1094: () => unknown;
                method_806: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1109: () => unknown;
                method_1111: () => unknown;
                getDrawSortMode: () => number;
                gatherDrawCommands: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 858 obf: bootstrap._gyc
            getWorldTransform: () => unknown;

            // 858 obf: bootstrap._gye
            computeEyeDepth: (arg0: unknown) => void;

            // 858 obf: bootstrap._gxe
            getEyeDepth: () => unknown;

            // 858 obf: bootstrap._gwu
            getChildren: () => unknown[];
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
        if (arg1.getVisibilityTestCycle(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.getEntity();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1140(var1.method_1115(), var1.method_1094(), arg9)) {
            const var2 = arg1.getWorldTransform();
            arg1.computeEyeDepth(arg4.viewMatrix);
            var1.method_806(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1109() && var1.method_1111()) {
                const var3 = var1.getDrawSortMode();
                arg0.drawEyeDepth = arg1.getEyeDepth() as number;
                if ((var3 & DrawableSortFlags.FLAG_ALPHA_LAST) !== 0) {
                    const var4 = var1.getDrawSortMode();
                    arg0.drawSortMode = DrawableQueue.DrawableGroup.ALPHA_LAST;
                    var1.gatherDrawCommands(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_1117) === DrawableSortFlags.field_1117 ? undefined : AlphaMode.BLENDED
                    );
                } else if ((var3 & DrawableSortFlags.FLAG_ALPHA_FIRST) !== 0) {
                    arg0.drawSortMode = DrawableQueue.DrawableGroup.ALPHA_FIRST;
                    var1.gatherDrawCommands(arg0, arg4, var2, arg8, AlphaMode.BLENDED);
                }

                if ((var3 & DrawableSortFlags.FLAG_OPAQUE) !== 0) {
                    arg0.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                    var1.gatherDrawCommands(arg0, arg4, var2, arg8, AlphaMode.OPAQUE);
                }
            }
        }
        const var5 = arg1.getChildren();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_3688(
                    arg0,
                    var5[var6] as {
                        // 858 obf: bootstrap._gxn
                        getVisibilityTestCycle: (arg0: number) => unknown;

                        // 858 obf: bootstrap._gxc
                        getEntity: () => {
                            mainDraw: unknown;
                            method_1115: () => unknown;
                            method_1094: () => unknown;
                            method_806: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1109: () => unknown;
                            method_1111: () => unknown;
                            getDrawSortMode: () => number;
                            gatherDrawCommands: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 858 obf: bootstrap._gyc
                        getWorldTransform: () => unknown;

                        // 858 obf: bootstrap._gye
                        computeEyeDepth: (arg0: unknown) => void;

                        // 858 obf: bootstrap._gxe
                        getEyeDepth: () => unknown;

                        // 858 obf: bootstrap._gwu
                        getChildren: () => unknown[];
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

    method_6602 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_312 !== arg1.field_312) {
            return arg0.field_312 - arg1.field_312;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_6603 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_413 !== arg1.field_413) {
            return arg0.field_413 - arg1.field_413;
        }
        if (arg0.field_412 !== arg1.field_412) {
            return arg0.field_412 - arg1.field_412;
        }
        if (arg0.field_414 !== arg1.field_414) {
            return arg0.field_414 - arg1.field_414;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_312 !== arg1.field_312) {
            return arg0.field_312 - arg1.field_312;
        }
        return 0;
    };

    function method_3689(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_6602) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_6602);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_6603) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_6603
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_6603) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_6603
        );
    }

    function method_3690(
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
            method_3688 as ((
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
                typeof method_3688
        )(arg0, var1.getRootNode(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_6604 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.getEyeDepth() - arg1.getEyeDepth();
    };

    method_6605 = (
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
                method_6606 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_6606
            )(arg0, var1.getRootNode(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var130.length = var131;
            (
                var130.sort as ((arg0: typeof method_6604) => {
                    getEntity: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    getWorldTransform: () => unknown;
                }[]) &
                    typeof var130.sort
            )(method_6604);
            for (let var1_2 = 0; var1_2 < var131; var1_2++) {
                var130[var1_2].getEntity().mainDraw(arg2, var130[var1_2].getWorldTransform(), arg6, AlphaMode.BLENDED);
            }
            var131 = 0;
        }
        if (arg10) {
            var132.length = var133;
            (
                var132.sort as ((arg0: typeof method_6604) => (
                    | {
                          getEntity: () =>
                              | { getDrawSortMode: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          getWorldTransform: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var132.sort
            )(method_6604);
            for (let var2 = 0; var2 < var133; var2++) {
                const var3 = (
                    var132[var2]!.getEntity() as (
                        | { getDrawSortMode: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { getDrawSortMode: () => unknown }
                ).getDrawSortMode();
                (
                    var132[var2]!.getEntity() as (
                        | { getDrawSortMode: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var132[var2]!.getWorldTransform(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_1117) === DrawableSortFlags.field_1117 ? undefined : AlphaMode.BLENDED
                );
            }
            var133 = 0;
        }
    };

    const method_6606 = (
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gxn
            getVisibilityTestCycle: (arg0: number) => unknown;

            // 858 obf: bootstrap._gxc
            getEntity: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1115: () => unknown;
                method_1094: () => unknown;
                method_806: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1109: () => unknown;
                method_1111: () => unknown;
                getDrawSortMode: () => number;
            };

            // 858 obf: bootstrap._gyc
            getWorldTransform: () => unknown;

            // 858 obf: bootstrap._gye
            computeEyeDepth: (arg0: unknown) => void;

            // 858 obf: bootstrap._gwu
            getChildren: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.getVisibilityTestCycle(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.getEntity();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_1140(var1.method_1115(), var1.method_1094(), arg7)) {
            const var2 = arg1.getWorldTransform();
            arg1.computeEyeDepth(arg2.viewMatrix);
            var1.method_806(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1109() && var1.method_1111()) {
                const var3 = var1.getDrawSortMode();
                if ((var3 & DrawableSortFlags.FLAG_ALPHA_LAST) !== 0) {
                    var132[var133++] = arg1;
                } else if ((var3 & DrawableSortFlags.FLAG_ALPHA_FIRST) !== 0) {
                    var130[var131++] = arg1;
                }

                if ((var3 & DrawableSortFlags.FLAG_OPAQUE) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.OPAQUE);
                }
            }
        }
        const var4 = arg1.getChildren();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_6606(
                    arg0,
                    var4[var5] as {
                        // 858 obf: bootstrap._gxn
                        getVisibilityTestCycle: (arg0: number) => unknown;

                        // 858 obf: bootstrap._gxc
                        getEntity: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1115: () => unknown;
                            method_1094: () => unknown;
                            method_806: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1109: () => unknown;
                            method_1111: () => unknown;
                            getDrawSortMode: () => number;
                        };

                        // 858 obf: bootstrap._gyc
                        getWorldTransform: () => unknown;

                        // 858 obf: bootstrap._gye
                        computeEyeDepth: (arg0: unknown) => void;

                        // 858 obf: bootstrap._gwu
                        getChildren: () => unknown[];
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

    var77.method_2058 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number) => {
        var43 = arg1;
        if (var61 === undefined) {
            return;
        }
        const var1 = var61.method_1401();
        if (var1 === null) {
            return;
        }
        let var2 = (var1 as typeof var1 & { method_698: (arg0: number, arg1: number) => unknown }).method_698(
            Math.floor((arg0.field_851[0] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE),
            Math.floor((arg0.field_851[2] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE)
        );
        if (var2 === null) {
            return;
        }
        if (var43 !== undefined) {
            (var84.method_696 as ((arg0: typeof var2) => void) & typeof var84.method_696)(var2);
            var84.method_695(var43 as EnvironmentOverride);
            var2 = var84;
        }
        if (
            !(
                var2 as {
                    equals: (arg0: {
                        // 858 obf: bootstrap._gam
                        method_684: () => boolean;

                        // 858 obf: bootstrap._gaz
                        method_694: (
                            arg0: {
                                indexReady: (arg0: unknown) => boolean;
                                getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                                groupReady: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                            },
                            arg1: undefined
                        ) => unknown;

                        // 858 obf: bootstrap._gak
                        method_688: (
                            arg0: unknown,
                            arg1: {
                                indexReady: (arg0: unknown) => boolean;
                                getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                                groupReady: (arg0: unknown, arg1: unknown) => unknown;
                                getFile: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number
                                ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                            }
                        ) => unknown;

                        // 858 obf: bootstrap._gab
                        method_672: () => number;

                        // 858 obf: bootstrap._gaj
                        method_687: (arg0: unknown) => void;
                    }) => unknown;
                }
            ).equals(var73)
        ) {
            (method_6608 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) & typeof method_6608)(
                var2,
                var73 === undefined,
                arg2,
                arg3,
                arg4
            );
            var73 = var2 as {
                // 858 obf: bootstrap._gam
                method_684: () => boolean;

                // 858 obf: bootstrap._gaz
                method_694: (
                    arg0: {
                        indexReady: (arg0: unknown) => boolean;
                        getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                        groupReady: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                    },
                    arg1: undefined
                ) => unknown;

                // 858 obf: bootstrap._gak
                method_688: (
                    arg0: unknown,
                    arg1: {
                        indexReady: (arg0: unknown) => boolean;
                        getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                        groupReady: (arg0: unknown, arg1: unknown) => unknown;
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: number
                        ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                    }
                ) => unknown;

                // 858 obf: bootstrap._gab
                method_672: () => number;

                // 858 obf: bootstrap._gaj
                method_687: (arg0: unknown) => void;
            };
        }
    };

    method_6607 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var61!.method_1401();
        if (var1 !== null) {
            let var2 = (var1 as typeof var1 & { method_698: (arg0: number, arg1: number) => unknown }).method_698(
                Math.floor((arg0.field_851[0] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE),
                Math.floor((arg0.field_851[2] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE)
            );
            if (var2 !== null) {
                if (var43 !== undefined) {
                    (var84.method_696 as ((arg0: typeof var2) => void) & typeof var84.method_696)(var2);
                    var84.method_695(var43 as EnvironmentOverride);
                    var2 = var84;
                }
            }
            if (
                var2 !== null &&
                (!(
                    var2 as typeof var2 & {
                        equals: (arg0: {
                            // 858 obf: bootstrap._gam
                            method_684: () => boolean;

                            // 858 obf: bootstrap._gaz
                            method_694: (
                                arg0: {
                                    indexReady: (arg0: unknown) => boolean;
                                    getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                                    groupReady: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                                },
                                arg1: undefined
                            ) => unknown;

                            // 858 obf: bootstrap._gak
                            method_688: (
                                arg0: unknown,
                                arg1: {
                                    indexReady: (arg0: unknown) => boolean;
                                    getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                                    groupReady: (arg0: unknown, arg1: unknown) => unknown;
                                    getFile: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number
                                    ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                                }
                            ) => unknown;

                            // 858 obf: bootstrap._gab
                            method_672: () => number;

                            // 858 obf: bootstrap._gaj
                            method_687: (arg0: unknown) => void;
                        }) => unknown;
                    }
                ).equals(var73) ||
                    var74)
            ) {
                (
                    method_6608 as ((arg0: typeof var2, arg1: boolean, arg2: number, arg3: number, arg4: number) => void) &
                        typeof method_6608
                )(var2, var73 === undefined, var28, arg1, arg2);
                var73 = var2 as {
                    // 858 obf: bootstrap._gam
                    method_684: () => boolean;

                    // 858 obf: bootstrap._gaz
                    method_694: (
                        arg0: {
                            indexReady: (arg0: unknown) => boolean;
                            getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                            groupReady: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 858 obf: bootstrap._gak
                    method_688: (
                        arg0: unknown,
                        arg1: {
                            indexReady: (arg0: unknown) => boolean;
                            getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };
                            groupReady: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number
                            ) => { g2: () => unknown; g4: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 858 obf: bootstrap._gab
                    method_672: () => number;

                    // 858 obf: bootstrap._gaj
                    method_687: (arg0: unknown) => void;
                };
                var74 = false;
            }
        }
        if (var78 === null) {
            let var3: unknown = undefined;
            if (var44 !== undefined) {
                var3 = var44.method_1458();
            }
            var78 = (
                var73.method_694 as ((arg0: typeof var24, arg1: typeof var3) => ReturnType<typeof var73.method_694>) &
                    typeof var73.method_694
            )(var24, var3);
            if (var78 !== null && var78 !== undefined) {
                const var4 = var42.getEffect(EffectId.field_324);
                (var4 as { method_284: (arg0: {}) => void }).method_284(var78);
            }
        }
        if (var79 === null) {
            var79 = var73.method_688(var25, var24) as null | undefined;
            if (var79 !== null && var79 !== undefined) {
                const var5 = var42.getEffect(EffectId.SKYBOX);
                (var5 as { method_433: (arg0: unknown, arg1: number) => void }).method_433(var79, var28);
            }
        }
        var16(arg1, arg2);
    };

    method_6608 = (arg0, arg1: boolean, arg2: number, arg3: number, arg4: number): void => {
        if (arg1) {
            arg2 = 0;
        }
        const var1 = arg0.method_681();
        var42.method_437(
            new Float32Array([((var1 >> 24) & 255) / 255, ((var1 >> 16) & 255) / 255, ((var1 >> 8) & 255) / 255, (var1 & 255) / 255]),
            arg2
        );
        const var2 = arg0.method_251();
        let var3 = arg0.method_680();
        var3 = (0.7 + 0.3) * var3;
        var42.method_438(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var3,
                (((var2 >> 16) & 255) / 255) * var3,
                (((var2 >> 8) & 255) / 255) * var3
            ]),
            arg2
        );
        const var4 = arg0.method_669();
        var42.method_439(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var4,
                (((var2 >> 16) & 255) / 255) * var4,
                (((var2 >> 8) & 255) / 255) * var4
            ]),
            arg2
        );
        const var5 = arg0.method_670();
        var42.method_440(
            new Float32Array([
                (((var2 >> 24) & 255) / 255) * var5,
                (((var2 >> 16) & 255) / 255) * var5,
                (((var2 >> 8) & 255) / 255) * var5
            ]),
            arg2
        );
        const var6 = arg0.getSunDir();
        var42.method_441(var6, arg2);
        const var7 = var42.getEffect(EffectId.field_344);
        (var7 as { method_390: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_390(new Float32Array([0, 0, 0, 0]), arg2);
        (var7 as { method_389: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_389(
            LODConstants.method_1399(arg0.method_672(), arg3, arg4),
            arg2
        );
        let var8: unknown = undefined;
        if (var44 !== undefined) {
            var8 = var44.method_1458();
        }
        var78 = (
            arg0.method_694 as ((arg0_2: typeof var24, arg1: typeof var8) => ReturnType<typeof arg0.method_694>) & typeof arg0.method_694
        )(var24, var8);
        if (var78 !== null && var78 !== undefined) {
            const var9 = var42.getEffect(EffectId.field_324);
            (var9 as { method_284: (arg0: {}) => void }).method_284(var78);
        }
        const var10 = var42.getEffect(EffectId.field_345);
        (var10 as { method_426: (arg0: unknown[], arg1: number) => void }).method_426(
            [arg0.method_675(), arg0.method_674(), arg0.method_682()],
            arg2
        );
        const var11 = var42.getEffect(EffectId.LEVELS);
        (var11 as { method_230: (arg0: unknown[], arg1: number) => void }).method_230(
            [arg0.method_689(), arg0.method_690(), arg0.method_691(), arg0.method_692(), arg0.method_693()],
            arg2
        );
        const var12 = var42.getEffect(EffectId.field_346);
        (var12 as { method_416: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_416(
            arg0.method_685(),
            arg0.method_686(),
            arg2
        );
        var79 = arg0.method_688(var25, var24) as null | undefined;
        if (var79 !== null && var79 !== undefined) {
            const var13 = var42.getEffect(EffectId.SKYBOX);
            (var13 as { method_433: (arg0: unknown, arg1: number) => void }).method_433(var79, arg2);
        }
    };

    var77.method_2059 = (arg0: number, arg1: number): void => {
        const var1 = var42.getEffect(EffectId.field_344);
        if (var73 !== undefined) {
            (var1 as { method_389: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_389(
                LODConstants.method_1399(var73.method_672(), arg0, arg1),
                var28
            );
        } else {
            (var1 as { method_389: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_389(
                LODConstants.method_1399(0, arg0, arg1),
                var28
            );
        }
    };
    var16 = var77.method_2059;

    // 858 obf: bootstrap.bgh._vgv
    var77.method_2060 = (arg0: unknown): void => {
        if (var73 !== undefined) {
            var73.method_687(arg0);
            var79 = null;
        }
    };

    // 858 obf: bootstrap.bgh._isb
    var77.method_1432 = (arg0: unknown, arg1: number, arg2: number[]) => {
        return method_6609(arg0, arg2, arg1);
    };
    method_6609 = (arg0: unknown, arg1: number[], arg2: number) => {
        if (arg1[0] === 0 && arg1[1] === 0 && arg1[2] === 0) {
            return;
        }
        var49 = -1;
        var50 = -1;
        var51 = -1;
        var52 = -1;
        if (var41 === null && var24.indexReady(Js5Archive.JS5_WORLDMAPLABELS)) {
            const var1 = var24.getIndex(Js5Archive.JS5_WORLDMAPLABELS);
            const var2 = var1.getGroupId(var40.getDebugName());
            if (var2 !== undefined) {
                const var3 = var24.groupReady(Js5Archive.JS5_WORLDMAPLABELS, var2);
                if (var3) {
                    const var4 = var24.getFile(Js5Archive.JS5_WORLDMAPLABELS, var2, 0, Js5FetchPriority.SHARED);
                    if (var4 !== undefined) {
                        const var5 = var4.g2();
                        var41 = new Array<{ field_854: CoordGrid; field_1778: number; members: boolean }>(var5);
                        for (let var6 = 0; var6 < var5; var6++) {
                            var41[var6] = {
                                field_854: new CoordGrid(var4.g4()),
                                field_1778: var4.g2(),
                                members: var4.g1() === 1
                            };
                        }
                    }
                }
            } else {
                var41 = new Array<{ field_854: CoordGrid; field_1778: number; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.FINE_PER_ZONE);
        const var8 = Math.floor(arg1[2] / MapConstants.FINE_PER_ZONE);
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
        const var13 = Math.floor(arg1[0] / MapConstants.FINE_PER_SQUARE) - var45;
        const var14 = Math.floor(arg1[2] / MapConstants.FINE_PER_SQUARE) - var46;
        const var15 = LODConstants.method_1394();
        let var16 = 0;
        if (var15 === LODLevel.MAX) {
            var16 = Math.floor(LODConstants.getDistanceForMax() / MapConstants.FINE_PER_SQUARE);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.getDistanceForHigh() / MapConstants.FINE_PER_SQUARE);
        } else if (var15 === LODLevel.MEDIUM) {
            var16 = Math.floor(LODConstants.getDistanceForMedium() / MapConstants.FINE_PER_SQUARE);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.getDistanceForLow() / MapConstants.FINE_PER_SQUARE);
        } else if (var15 === LODLevel.MIN) {
            var16 = Math.floor(
                (LODConstants.getDistanceForMin as ((arg0: number) => number) & typeof LODConstants.getDistanceForMin)(arg1[1]) /
                    MapConstants.FINE_PER_SQUARE
            );
        }

        if (method_6589()) {
            var16 = Math.max(var57, var58);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58;
        if (var13 >= 0 && var13 <= var57 && var14 >= 0 && var14 <= var58) {
            if (!method_6610(var13, var14, arg0, var23, var24, var25, var26, arg1, 0, var16, var45 + var13, var46 + var14, var9, arg2)) {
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
                    // 858 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 858 obf: bootstrap.textContent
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
        _vhc: for (let var19 = 1; var19 <= var16; var19++) {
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
                    if (!method_6610(var24_2, var14 + var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vhc;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var58) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_6610(var25_2, var14 - var19, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vhc;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var57) {
                for (let var26_2 = var22; var26_2 <= var23_2; var26_2++) {
                    if (!method_6610(var13 + var19, var26_2, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vhc;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var57) {
                for (let var27 = var22; var27 <= var23_2; var27++) {
                    if (!method_6610(var13 - var19, var27, arg0, var23, var24, var25, var26, arg1, var19, var16, var45 + var13, var46 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _vhc;
                        }
                    }
                }
            }
        }
        for (let var28 = var52 + 1; var28 <= var56; var28++) {
            for (let var29 = var53; var29 <= var54; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var57 && var28 <= var58) {
                    method_6611(var60![var29][var28]);
                    var60![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var51 - 1; var30 >= var55; var30--) {
            for (let var31 = var53; var31 <= var54; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var57 && var30 <= var58) {
                    method_6611(var60![var31][var30]);
                    var60![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var50 + 1; var32 <= var54; var32++) {
            for (let var33 = var55; var33 <= var56; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var57 && var33 <= var58) {
                    method_6611(var60![var32][var33]);
                    var60![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var49 - 1; var34 >= var53; var34--) {
            for (let var35 = var55; var35 <= var56; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var57 && var35 <= var58) {
                    method_6611(var60![var34][var35]);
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
                        if (var41_2.method_1099()) {
                            var37++;
                        } else if (var41_2.method_1096() <= LODLevel.MEDIUM) {
                            var38++;
                        }
                    }
                }
            }
        }
        var83 = false;
        if (method_6589()) {
            var80!.field_482 = false;
        }
        if (var11 === var10 && var69 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var69) + 'ms';
                const var43: {
                    // 858 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 858 obf: bootstrap.textContent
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

    const method_6610 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._mfo
            isColourBufferFloatSupported: () => unknown;

            // 858 obf: bootstrap._mjd
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 858 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 858 obf: bootstrap._mhk
            getCanvasWidth: () => number;

            // 858 obf: bootstrap._mhm
            getCanvasHeight: () => number;

            // 858 obf: bootstrap._mjh
            bindOnscreenFramebuffer: (arg0: { setDepthRenderbuffer: (arg0: null) => void } | null) => void;

            // 858 obf: bootstrap._mhu
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap._mho
            pushViewportClipping: () => void;

            // 858 obf: bootstrap._mic
            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 858 obf: bootstrap._mhq
            popViewportClipping: () => void;

            // 858 obf: bootstrap._gbc
            method_696: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 858 obf: bootstrap._mfp
            isDepthTextureSupported: () => unknown;
            // 858 obf: bootstrap._mhf
            field_930: {
                method_986: (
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
                method_882: (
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
            // 858 obf: bootstrap._ubg
            indexReady: (arg0: unknown) => boolean;

            // 858 obf: bootstrap._qia
            getIndex: (arg0: unknown) => { getGroupId: (arg0: unknown) => unknown };

            // 858 obf: bootstrap._ubm
            groupReady: (arg0: unknown, arg1: unknown) => unknown;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { g2: () => number; g4: () => number; g1: () => number };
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
                var3 = method_6592(var67, var45 + arg0, var46 + arg1);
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
            var1_2.setEntity(var2);
            var34[0] = (var45 + arg0) * MapConstants.FINE_PER_SQUARE;
            var34[1] = 0;
            var34[2] = (var46 + arg1) * MapConstants.FINE_PER_SQUARE;
            var1_2.method_1139(var34);
            (var1.getRootNode()!.addChild as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.addChild)(var1_2);
            if (method_6589()) {
                var2.setTerrainImpostor(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.getNode() as GraphNode;
        const var4 = var1_2.getWorldBoundingBox();
        let var5: number;
        if (method_6589()) {
            (var38 as { setAabb: (arg0: unknown) => void }).setAabb(var4);
            var38.scale(2);
            const var6 = var86[1] * var86[1];
            const var7 = !var90.intersectsBox(var38 as { getMinPoint: () => Float32Array; getMaxPoint: () => Float32Array });
            var5 = LODConstants.getWorldMapLODForDistance(var6, var7);
        } else {
            var5 = LODConstants.getLODForDistance((var4 as { method_512: (arg0: number[]) => number }).method_512(arg7));
        }
        var2.method_1098(var5);
        if (!var2.method_1099() || arg12 || var83 || (method_6589() && var80!.field_482 === true)) {
            const var8 = var2.build(arg2, arg3, arg4, arg5, arg6, var27, arg7, arg8, arg9, arg10, arg11, arg13, var70!.field_1301, var80);
            if (var8 && method_6589()) {
                var1_2.getTranslation(var34);
                var82.push({
                    field_1779: var2,
                    field_1780: var34[0],
                    field_1781: var34[2]
                });
                var2.clearTerrainImpostor();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_6611 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.destroy();
            const var1_2 = arg0.getNode();
            (var1.getRootNode()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 858 obf: bootstrap.bgh._vhj
    var77.method_2061 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1102: () => { method_1127: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var139; var1++) {
            const var2 = var138[var1]!.method_1102();
            if (var2.method_1127(arg0, arg1)) {
                arg2.push(var138[var1]);
            }
        }
    };

    // 858 obf: bootstrap.bgh._vhl
    var77.method_1273 = (
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: Float32Array;
            // 858 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_1360: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_851;
        if (arg2) {
            var1 = var86;
        }
        const var2 = Math.floor(var1[0] / MapConstants.FINE_PER_SQUARE) - var45;
        const var3 = Math.floor(var1[2] / MapConstants.FINE_PER_SQUARE) - var46;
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
        if (var1[0] % MapConstants.FINE_PER_SQUARE > MapConstants.FINE_PER_SQUARE - MapConstants.FINE_PER_TILE * 8) {
            var6++;
        } else if (var1[0] % MapConstants.FINE_PER_SQUARE < MapConstants.FINE_PER_TILE * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.FINE_PER_SQUARE > MapConstants.FINE_PER_SQUARE - MapConstants.FINE_PER_TILE * 8) {
            var8++;
        } else if (var1[2] % MapConstants.FINE_PER_SQUARE < MapConstants.FINE_PER_TILE * 8) {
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
                if (var11 === undefined || var11.getLOD() > LODLevel.LOW || var11.getLOD() > LODConstants.method_1394()) {
                    continue;
                }
                const var12 = var11.getLightSources();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if (method_6612(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_6612 = (
        arg0: { method_1360: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_1361(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_1360(var86);
            if (var1 >= (MapConstants.FINE_PER_SQUARE / 2) * (MapConstants.FINE_PER_SQUARE / 2)) {
                return false;
            }
            if (!var90.intersectsBox(arg2.getAABB() as { getMinPoint: () => Float32Array; getMaxPoint: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_1359(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_1360(arg4);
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

    var77.method_1288 = (arg0?: number[]) => {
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

    method_6613 = (arg0) => {
        const var1 = arg0.getEntity();
        if (var1 !== undefined && var1.getEntityType() === EntityType.MAPSQUARE) {
            arg0.getTranslation(var34);
            (
                var82.push as ((arg0: { field_1779: { getEntityType: () => number }; field_1780: number; field_1781: number }) => number) &
                    typeof var82.push
            )({
                field_1779: var1,
                field_1780: var34[0],
                field_1781: var34[2]
            });
            return;
        }
        const var2 = arg0.getChildren();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_6613(
                    var2[var3] as {
                        // 858 obf: bootstrap._gxc
                        getEntity: () => { getEntityType: () => number };

                        // 858 obf: bootstrap._gxu
                        getTranslation: (arg0: Float32Array) => void;

                        // 858 obf: bootstrap._gwu
                        getChildren: () => unknown[];
                    }
                );
            }
        }
    };
    return var77;
};

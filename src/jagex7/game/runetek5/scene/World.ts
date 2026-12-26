import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { class_139 } from '../../../unidentified/class_139';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { SceneManager } from './SceneManager';
import type { class_22 } from '../../../unidentified/class_22';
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
import { EntityType } from './EntityType';
import { HeightMap } from './HeightMap';
import { LinkMap } from './LinkMap';
import { LinkMapConstants } from './LinkMapConstants';
import { SceneTimeOverride } from './SceneTimeOverride';
import { ScreenSpace } from './ScreenSpace';
import { MapSquare } from './entities/MapSquare';

// 780 obf: bootstrap.bmu
export interface World {
    // 780 obf: bootstrap.bmu._tqy
    method_3516: () => { method_2625: () => unknown };

    // 780 obf: bootstrap.bmu._tqz
    method_2424: () => {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: unknown; displayMaxX: unknown; displayMinZ: unknown; displayMaxZ: unknown }
            | { displayMinX: unknown; displayMinZ: unknown };
        method_2833: () => string | null;
    };

    // 780 obf: bootstrap.bmu._trb
    method_2604: () => { field_1494: CoordGrid; field_3074: unknown; members: boolean }[] | null;

    // 780 obf: bootstrap.bmu._trc
    method_1548: () => unknown;

    // 780 obf: bootstrap.bmu._ldr
    method_2637: () => EffectState;

    // 780 obf: bootstrap.bmu._trd
    method_2848: () => number;

    // 780 obf: bootstrap.bmu._trf
    method_2849: () => number;

    // 780 obf: bootstrap.bmu._trh
    method_1519: (arg0: number, arg1: number) => MapSquare | undefined;

    // 780 obf: bootstrap.bmu._trj
    method_3687: () => number[];

    // 780 obf: bootstrap.bmu._gyx
    method_1438: () => unknown;

    // 780 obf: bootstrap.bmu._trk
    method_1436: () => unknown;

    // 780 obf: bootstrap.bmu._lem
    method_1512: () => { field_1690: unknown } | undefined;

    // 780 obf: bootstrap.bmu._trl
    method_3726: () => boolean;

    // 780 obf: bootstrap.bmu._trm
    method_2889: (arg0: boolean) => void;

    // 780 obf: bootstrap.bmu._trn
    method_3727: () => boolean;

    // 780 obf: bootstrap.bmu._trp
    method_3728: () => void;

    // 780 obf: bootstrap.bmu._trr
    method_3679: () => number;

    // 780 obf: bootstrap.bmu._trt
    method_3710: (arg0: number, arg1: unknown) => void;

    // 780 obf: bootstrap.bmu._tru
    method_3711: (arg0: number) => void;

    // 780 obf: bootstrap.bmu._trw
    method_3729: (arg0: number) => unknown;

    // 780 obf: bootstrap.bmu._trx
    method_2677: () => boolean;

    // 780 obf: bootstrap.bmu._tsa
    method_2272: (arg0: boolean) => void;

    // 780 obf: bootstrap.bmu._tsg
    method_2890: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 780 obf: bootstrap.bmu._tsh
    method_2850: () => { field_3220: MapSquare | undefined; field_3221: number; field_3222: number }[];

    // 780 obf: bootstrap.bmu._tsj
    method_3730: () => void;

    // 780 obf: bootstrap.bmu._kgh
    method_2365: () => number;

    // 780 obf: bootstrap.bmu._tsk
    method_3731: () => Float32Array;

    // 780 obf: bootstrap.bmu._tsm
    method_3732: () => Float32Array;

    // 780 obf: bootstrap.bmu._tsn
    method_2846: () => Float32Array;

    // 780 obf: bootstrap.bmu._tso
    method_2847: () => Float32Array;

    // 780 obf: bootstrap.bmu._tsp
    method_3515: () => unknown;

    // 780 obf: bootstrap.bmu._tsq
    method_3477: () => number;

    // 780 obf: bootstrap.bmu._tss
    method_3108: () => number;

    // 780 obf: bootstrap.bmu._tst
    method_3049: () => { width: number; height: number };

    // 780 obf: bootstrap.bmu._tsv
    method_3733: (arg0: number) => void;

    // 780 obf: bootstrap.bmu._tsx
    method_3734: () => number;

    // 780 obf: bootstrap.bmu._tsy
    method_3735: () => void;

    // 780 obf: bootstrap.bmu._tsz
    method_3736: () => boolean;

    // 780 obf: bootstrap.bmu._ttb
    method_3050: (arg0: {
        // 780 obf: bootstrap._frj
        method_1408: () => { method_741: (arg0: unknown, arg1: unknown) => unknown };
    }) => void;

    // 780 obf: bootstrap.bmu._cjx
    method_2625: () => unknown;

    // 780 obf: bootstrap.bmu._ttc
    method_3737: (arg0?: unknown) => void;

    // 780 obf: bootstrap.bmu._ttd
    method_3738: () => boolean;

    // 780 obf: bootstrap.bmu._ttf
    method_3739: (arg0: boolean, arg1?: unknown, arg2?: unknown) => void;

    // 780 obf: bootstrap.bmu._tth
    method_3740: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 780 obf: bootstrap.bmu._ttj
    method_3443: (
        arg0: number[][][],
        arg1: {
            // 780 obf: bootstrap._vnt
            field_1690: unknown;
        }
    ) => void;

    // 780 obf: bootstrap.bmu._iq
    method_607: () => void;

    // 780 obf: bootstrap.bmu._bkr
    method_179: () => void;

    // 780 obf: bootstrap.bmu._ttp
    method_3741: () => unknown;

    // 780 obf: bootstrap.bmu._rn
    method_567: () => void;

    // 780 obf: bootstrap.bmu._ttq
    method_3742: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: bootstrap.bmu._ij
    mainDraw: (
        arg0: unknown,
        arg1: number,
        arg2: {
            // 780 obf: bootstrap._khm
            getViewMatrix: (arg0: Float32Array) => void;

            // 780 obf: bootstrap._khb
            method_1308: (arg0: Float32Array) => void;

            // 780 obf: bootstrap._kha
            method_1307: (arg0: Float32Array) => void;

            // 780 obf: bootstrap._kgh
            method_2365: () => number;

            // 780 obf: bootstrap._kgk
            method_2273: () => number;

            // 780 obf: bootstrap._kgd
            method_1309: () => number;

            // 780 obf: bootstrap._kgf
            method_1310: (arg0: number, arg1: number) => number;
        },
        arg3: {
            // 780 obf: bootstrap.level
            level: number;
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg4: number,
        arg5: {
            // 780 obf: bootstrap.w
            w: number;
            // 780 obf: bootstrap._bwl
            field_1050: number;
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg6: {
            // 780 obf: bootstrap.left
            left: number;
            // 780 obf: bootstrap._bsi
            field_830: number;
            // 780 obf: bootstrap.top
            top: number;
            // 780 obf: bootstrap._bsk
            field_831: number;
        }
    ) => number;

    // 780 obf: bootstrap.bmu._tts
    method_3082: (arg0: {
        method_1100: () => { method_1535: () => { minPoint: unknown[]; maxPoint: unknown[] } };
        method_1421: (arg0: boolean) => void;
    }) => boolean;

    // 780 obf: bootstrap.bmu._ttu
    method_3743: () => void;

    // 780 obf: bootstrap.bmu._ttw
    method_3744: (arg0: number, arg1: number) => void;

    // 780 obf: bootstrap.bmu._tty
    method_3745: (arg0: unknown) => void;

    // 780 obf: bootstrap.bmu._ihz
    method_1551: (arg0: unknown, arg1: number, arg2: number[]) => number;

    // 780 obf: bootstrap.bmu._tul
    method_3746: (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1408: () => { method_741: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ) => void;

    // 780 obf: bootstrap.bmu._tun
    method_3053: (
        arg0: {
            // 780 obf: bootstrap._gqs
            field_953: Float32Array;
            // 780 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3678: (arg0: Float32Array) => number }[],
        arg2: unknown
    ) => number;

    // 780 obf: bootstrap.bmu._tup
    method_3488: (arg0?: number[]) => unknown[] | undefined;
}

// 780 obf: bootstrap.bmu
export const World = (arg0: {
    // 780 obf: bootstrap._ckk
    sceneManager: typeof SceneManager;
    // 780 obf: bootstrap._bk
    field_266: {
        method_1268: () => unknown;
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        bindOnscreenFramebuffer: (arg0: { method_1260: (arg0: null) => void } | null) => void;
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_769: () => void;
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_770: () => void;
        method_1285: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;
        method_628: () => unknown;
        field_927: {
            method_1224: (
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
            method_228: (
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
    // 780 obf: bootstrap._bo
    js5ResourceProvider: {
        method_536: (arg0: unknown) => boolean;
        method_537: (arg0: unknown) => { method_497: (arg0: string) => unknown; method_501: (arg0: unknown) => unknown[] };
        method_541: (arg0: unknown, arg1: unknown) => unknown;
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: number
        ) => { g4: () => number; method_69: () => unknown; g1: () => number };
    };
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
    // 780 obf: bootstrap._ckf
    field_1458: typeof AssetBuilder;
    // 780 obf: bootstrap._igz
    field_3939: {
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };
        method_2833: () => unknown;
    };
    // 780 obf: bootstrap._edd
    field_864: {
        method_735: (arg0: number) => unknown;
        method_567: () => void;
        method_703: (arg0: number) => unknown;
        method_737: () => unknown[];
        method_728: () => unknown;
        method_174: (arg0: number, arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }) => void;
        method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;
        method_723: (arg0: Float32Array, arg1: number) => void;
        method_724: (arg0: Float32Array, arg1: number) => void;
        method_725: (arg0: Float32Array, arg1: number) => void;
        method_726: (arg0: Float32Array, arg1: number) => void;
        method_727: (arg0: unknown, arg1: number) => void;
    };
    // 780 obf: bootstrap._ihd
    field_3940: unknown;
    // 780 obf: bootstrap._ckh
    field_3941: unknown;
    // 780 obf: bootstrap._ihb
    field_3168: unknown;
    // 780 obf: bootstrap._ihe
    field_3942: unknown;
}) => {
    let var1: SceneGraph;
    let method_7703: (arg0: {
        // 780 obf: bootstrap._grl
        method_1535: () => { method_1028: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

        // 780 obf: bootstrap._gro
        method_1538: () => { method_1430: () => void };

        // 780 obf: bootstrap._gri
        method_1091: () => unknown[];
    }) => void;
    let method_7704: (
        arg0: {
            // 780 obf: bootstrap._lqv
            method_1268: () => unknown;

            // 780 obf: bootstrap._luh
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 780 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 780 obf: bootstrap._lst
            getCanvasWidth: () => number;

            // 780 obf: bootstrap._lsv
            getCanvasHeight: () => number;

            // 780 obf: bootstrap._lum
            bindOnscreenFramebuffer: (arg0: { method_1260: (arg0: null) => void } | null) => void;

            // 780 obf: bootstrap._ltd
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap._lsx
            method_769: () => void;

            // 780 obf: bootstrap._lti
            method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: bootstrap._lsz
            method_770: () => void;

            // 780 obf: bootstrap._luj
            method_1285: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 780 obf: bootstrap._lqx
            method_628: () => unknown;
            // 780 obf: bootstrap._lsp
            field_927: {
                method_1224: (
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
                method_228: (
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
    let method_7705: (
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg2: number
    ) => void;
    let method_7706: (
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7707: (
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7708: (
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg2: number,
        arg3: unknown,
        arg4: ViewTransforms
    ) => void;
    let method_7709: (arg0: number, arg1: number, arg2: Float32Array, arg3: number) => boolean;
    let method_7710: (
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg2: number,
        arg3: number,
        arg4: number
    ) => void;
    let method_7711: (
        arg0: {
            // 780 obf: bootstrap._bzg
            maxPoint: number[];
            // 780 obf: bootstrap._bze
            minPoint: number[];
        },
        arg1: {
            // 780 obf: bootstrap._bzg
            maxPoint: number[];
            // 780 obf: bootstrap._bze
            minPoint: number[];
        }
    ) => number;
    let method_7712: (
        arg0: {
            // 780 obf: bootstrap.priority
            priority: number;
            // 780 obf: bootstrap._bqb
            shaderTypeID: number;
            // 780 obf: bootstrap._duw
            field_793: number;
            // 780 obf: bootstrap._brh
            drawEyeDepth: number;
        },
        arg1: {
            // 780 obf: bootstrap.priority
            priority: number;
            // 780 obf: bootstrap._bqb
            shaderTypeID: number;
            // 780 obf: bootstrap._duw
            field_793: number;
            // 780 obf: bootstrap._brh
            drawEyeDepth: number;
        }
    ) => number;
    let method_7713: (
        arg0: {
            // 780 obf: bootstrap._brh
            drawEyeDepth: number;
            // 780 obf: bootstrap._ofu
            field_910: number;
            // 780 obf: bootstrap._fwm
            field_909: number;
            // 780 obf: bootstrap._fwn
            field_911: number;
            // 780 obf: bootstrap._bqb
            shaderTypeID: number;
            // 780 obf: bootstrap._duw
            field_793: number;
        },
        arg1: {
            // 780 obf: bootstrap._brh
            drawEyeDepth: number;
            // 780 obf: bootstrap._ofu
            field_910: number;
            // 780 obf: bootstrap._fwm
            field_909: number;
            // 780 obf: bootstrap._fwn
            field_911: number;
            // 780 obf: bootstrap._bqb
            shaderTypeID: number;
            // 780 obf: bootstrap._duw
            field_793: number;
        }
    ) => number;
    let method_7715: (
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
    let method_7717: (
        arg0: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let var15: (arg0: number, arg1: number) => void;
    let method_7719: (arg0: unknown, arg1: number[], arg2: number) => number;
    let method_7721: (arg0?: MapSquare) => void;
    let method_7722: (
        arg0: { method_3678: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2: {
            method_3130: (arg0: unknown) => unknown;
            method_3678: (arg0: Float32Array) => number;
            method_1058: () => unknown;
            method_3677: (arg0: Float32Array) => number;
        },
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => boolean;
    let method_7723: (arg0: {
        // 780 obf: bootstrap._gro
        method_1538: () => { method_604: () => number };

        // 780 obf: bootstrap._gsh
        method_46: (arg0: Float32Array) => void;

        // 780 obf: bootstrap._gri
        method_1091: () => unknown[];
    }) => void;

    let var20: Float32Array;

    let var21: {
        // 780 obf: bootstrap._cjx
        method_2625: () => unknown;
    };

    let var22: {
        // 780 obf: bootstrap._lqv
        method_1268: () => unknown;

        // 780 obf: bootstrap._luh
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

        // 780 mapped synthetic member
        getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

        // 780 obf: bootstrap._lst
        getCanvasWidth: () => number;

        // 780 obf: bootstrap._lsv
        getCanvasHeight: () => number;

        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: { method_1260: (arg0: null) => void } | null) => void;

        // 780 obf: bootstrap._ltd
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 780 obf: bootstrap._lsx
        method_769: () => void;

        // 780 obf: bootstrap._lti
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 780 obf: bootstrap._lsz
        method_770: () => void;

        // 780 obf: bootstrap._luj
        method_1285: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

        // 780 obf: bootstrap._lqx
        method_628: () => unknown;
        // 780 obf: bootstrap._lsp
        field_927: {
            method_1224: (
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
            method_228: (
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
    let var23: {
        // 780 obf: bootstrap._srb
        method_536: (arg0: unknown) => boolean;

        // 780 obf: bootstrap._srd
        method_537: (arg0: unknown) => { method_497: (arg0: string) => unknown; method_501: (arg0: unknown) => unknown[] };

        // 780 obf: bootstrap._sri
        method_541: (arg0: unknown, arg1: unknown) => unknown;

        // 780 obf: bootstrap.getFile
        getFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: number
        ) => { g4: () => number; method_69: () => unknown; g1: () => number };
    };
    let var24: typeof ConfigProvider;
    let var25: typeof AssetBuilder;
    let var26: unknown;
    const var27 = 250;
    const var28 = 0.6;
    const var29 = 2;
    const var30 = 0.5;
    const var31 = 1;
    const var32 = 0.5;
    const var33 = new Float32Array(3);
    const var34 = new Float32Array(4);
    const var35 = new Float32Array(4);
    const var36 = mat4.create();
    const var37 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
    const var38 = [0, 0, 0];
    let var39: {
        // 780 obf: bootstrap._ngb
        getBounds: (
            arg0: boolean
        ) =>
            | { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number }
            | { displayMinX: number; displayMinZ: number };

        // 780 obf: bootstrap._uqh
        method_2833: () => unknown;
    };

    let var40: { field_1494: CoordGrid; field_3074: unknown; members: boolean }[] | null = null;

    var1 = new SceneGraph({});

    let var41: {
        // 780 obf: bootstrap._vpt
        method_735: (arg0: number) => unknown;

        // 780 obf: bootstrap._rn
        method_567: () => void;

        // 780 obf: bootstrap._kff
        method_703: (arg0: number) => unknown;

        // 780 obf: bootstrap._vpw
        method_737: () => unknown[];

        // 780 obf: bootstrap._vpi
        method_728: () => unknown;

        // 780 obf: bootstrap._mce
        method_174: (arg0: number, arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }) => void;

        // 780 obf: bootstrap._mcf
        method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

        // 780 obf: bootstrap._vox
        method_723: (arg0: Float32Array, arg1: number) => void;

        // 780 obf: bootstrap._vpa
        method_724: (arg0: Float32Array, arg1: number) => void;

        // 780 obf: bootstrap._vpc
        method_725: (arg0: Float32Array, arg1: number) => void;

        // 780 obf: bootstrap._vpe
        method_726: (arg0: Float32Array, arg1: number) => void;

        // 780 obf: bootstrap._vpg
        method_727: (arg0: unknown, arg1: number) => void;
    };

    let var42:
        | {
              // 780 obf: bootstrap._dxx
              method_3713: () => unknown;
          }
        | undefined = undefined;
    let var43: number;
    let var44: number;
    let var45: number;
    let var46: number;

    let var47 = -1;
    let var48 = -1;
    let var49 = -1;
    let var50 = -1;
    let var51 = -1;
    let var52 = -1;
    let var53 = -1;
    let var54 = -1;
    let var55: number;
    let var56: number;
    let var57: number;
    let var58: (MapSquare | undefined)[][] | undefined;

    let var59: MapSquare | undefined;
    const var60 = [0, 0];

    let var61 = -1;
    let var62 = -1;
    let var63: HeightMap;

    let var64: LinkMap;

    let var65: number[][][];
    let var66: number | undefined = undefined;
    let var67: number | undefined = undefined;
    let var68:
        | {
              // 780 obf: bootstrap._vnt
              field_1690: unknown;
          }
        | undefined = undefined;

    let var69 = false;

    let var70 = false;

    let var71: {
        // 780 obf: bootstrap._fxf
        method_3664: () => boolean;

        // 780 obf: bootstrap._fxu
        method_3673: (
            arg0: {
                method_536: (arg0: unknown) => boolean;
                method_537: (arg0: unknown) => { method_497: (arg0: unknown) => unknown; method_501: (arg0: unknown) => unknown };
                method_541: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number
                ) => { g4: () => unknown; method_69: () => unknown; g1: () => unknown };
            },
            arg1: undefined
        ) => unknown;

        // 780 obf: bootstrap._fxe
        method_3663: (
            arg0: unknown,
            arg1: {
                method_536: (arg0: unknown) => boolean;
                method_537: (arg0: unknown) => { method_497: (arg0: unknown) => unknown; method_501: (arg0: unknown) => unknown };
                method_541: (arg0: unknown, arg1: unknown) => unknown;
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number
                ) => { g4: () => unknown; method_69: () => unknown; g1: () => unknown };
            }
        ) => unknown;

        // 780 obf: bootstrap._fwv
        method_3659: () => number;

        // 780 obf: bootstrap._fxc
        method_2548: (arg0: unknown) => void;
    };
    let var72 = false;
    let var73 = 0;

    const var74: Record<number, unknown> = {};

    const var75 = {
        // 780 obf: bootstrap.bmu._tqy
        method_3516() {
            return var21;
        },

        // 780 obf: bootstrap.bmu._tqz
        method_2424() {
            return var39;
        },

        // 780 obf: bootstrap.bmu._trb
        method_2604() {
            return var40;
        },

        // 780 obf: bootstrap.bmu._trc
        method_1548() {
            return var1.method_2792();
        },

        // 780 obf: bootstrap.bmu._ldr
        method_2637() {
            return var41;
        },

        // 780 obf: bootstrap.bmu._trd
        method_2848(): number {
            return var45;
        },

        // 780 obf: bootstrap.bmu._trf
        method_2849(): number {
            return var46;
        },

        // 780 obf: bootstrap.bmu._trh
        method_1519(arg0: number, arg1: number) {
            if (var58 === undefined || var58[arg0 - var43] === undefined) {
                return undefined;
            }
            return var58[arg0 - var43][arg1 - var44];
        },

        // 780 obf: bootstrap.bmu._trj
        method_3687() {
            return var60;
        },

        // 780 obf: bootstrap.bmu._gyx
        method_1438() {
            return var63;
        },

        // 780 obf: bootstrap.bmu._trk
        method_1436() {
            return var64;
        },

        // 780 obf: bootstrap.bmu._lem
        method_1512() {
            return var68;
        },

        // 780 obf: bootstrap.bmu._trl
        method_3726(): boolean {
            return var59 !== undefined && var59.method_1400() <= LODLevel.field_538;
        },

        // 780 obf: bootstrap.bmu._trm
        method_2889(arg0: boolean): void {
            var69 = arg0;
        },

        // 780 obf: bootstrap.bmu._trn
        method_3727(): boolean {
            return var69;
        },

        // 780 obf: bootstrap.bmu._trp
        method_3728(): void {
            var70 = !var70;
        },

        // 780 obf: bootstrap.bmu._trr
        method_3679(): number {
            return var73++;
        },

        // 780 obf: bootstrap.bmu._trt
        method_3710(arg0: number, arg1: unknown): void {
            var74[arg0] = arg1;
        },

        // 780 obf: bootstrap.bmu._tru
        method_3711(arg0: number): void {
            var74[arg0] = undefined;
        },

        // 780 obf: bootstrap.bmu._trw
        method_3729(arg0: number) {
            return var74[arg0];
        }
    } as World;
    let var76: unknown = undefined;
    let var77: null | undefined = undefined;
    let var78:
        | {
              // 780 obf: bootstrap._tsc
              terrainLightingA: number;
              // 780 obf: bootstrap._tse
              terrainLightingB: number;
              // 780 obf: bootstrap._bos
              worldMap3DViewLightingX: number;
              // 780 obf: bootstrap._bou
              worldMap3DViewLightingY: number;
              // 780 obf: bootstrap._bov
              worldMap3DViewLightingZ: number;
              // 780 obf: bootstrap._sji
              field_1067: boolean;
          }
        | undefined = undefined;
    const method_7699 = (): boolean => {
        return var78 !== undefined;
    };

    const var80 = new Array<{ field_3220: MapSquare | undefined; field_3221: number; field_3222: number }>(0);

    let var81 = false;

    const var82 = MapConstants.field_937 / 2;

    const var83 = vec3.create();
    const var84 = vec3.create();
    const var85 = mat4.create();
    let var86 = var85;
    const var87 = new Frustum();

    const var88 = mat4.create();

    const var89 = mat4.create();

    let var90 = MapConstants.field_389;

    let var91 = 0;

    const var92 = {
        width: -1,
        height: -1
    };
    const method_7700 = (arg0: number, arg1: number): void => {
        var92.width = arg0;
        var92.height = arg1;
    };

    const var94 = mat4.create();
    const var95 = mat4.create();
    const var96 = mat4.create();
    const var97 = mat4.create();
    const var98 = new Frustum();
    const var99 = new Frustum();
    const var100 = new Float32Array([0, 1, 0]);
    var20 = vec3.create();
    const var101 = new Float32Array([1, 1, -1]);
    const var102 = new Array<Float32Array>(8);
    for (let var103 = 0; var103 < 8; var103++) {
        var102[var103] = vec3.create();
    }
    const var104 = vec3.create();
    const var105 = vec3.create();
    var20 = vec3.create();
    const var106 = vec3.create();
    let var107 = 0;
    let var108 = 0;
    let var109 = 1;
    let var110 = 0;
    const var111 = mat4.create();
    const var112 = vec3.create();
    const var113 = new Frustum();
    const var114 = new Float32Array([0, 1, 0]);
    let var115 = mat4.create();
    const var116 = vec3.create();
    let var117 = 0;
    let var118 = mat4.create();
    let var119 = 100;

    let var120 = 1;

    const var121 = 0.75;
    let var122 = false;
    let var123: Framebuffer | null = null;
    let var124: Framebuffer | null = null;
    let var125: Framebuffer | null = null;
    let var126: Framebuffer | null = null;
    const var127 = new Array<{
        method_1538: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
        method_1533: () => unknown;
    }>(50);
    let var128 = 0;
    const var129 = new Array<
        | {
              method_1538: () =>
                  | { method_1412: () => number }
                  | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
              method_1533: () => unknown;
          }
        | undefined
    >(1e3);
    let var130 = 0;
    let var131 = true;
    let var132 = true;

    const var133 = Array<DrawableQueue>(RenderPassType.field_566);
    var133[RenderPassType.field_956] = new DrawableQueue(1e3, 50, 1e3);
    var133[RenderPassType.field_307] = new DrawableQueue(1e3, 50, 1e3);
    var133[RenderPassType.field_957] = new DrawableQueue(1e3, 50, 1e3);
    var133[RenderPassType.field_291] = new DrawableQueue(1e3, 50, 1e3);
    var133[RenderPassType.field_395] = new DrawableQueue(1e3, 50, 1e3);
    var133[RenderPassType.field_312] = new DrawableQueue(1e3, 50, 1e3);
    const var134 = new (
        DrawableQueueManager as (new (arg0: typeof var133, arg1: number, arg2: number) => DrawableQueueManager) &
            typeof DrawableQueueManager
    )(var133, RenderPassType.field_957, DrawableQueue.field_3932.field_923);
    const var135 = new Array<{ method_1408: () => { method_741: (arg0: unknown, arg1: unknown) => unknown } } | undefined>(1e3);

    let var136 = 0;
    const var137 = 0;
    const var138 = 1;
    const var139 = 2;
    const var140 = new Array<unknown>(4);
    let var141 = 0;

    const var142 = MapConstants.field_937 * 16;
    const var143 = AABB(new Float32Array(3), new Float32Array(3));
    const var144 = false;
    const var145 = undefined;
    const var146 = undefined;
    const var147 = undefined;
    const var148 = undefined;
    const var149 = undefined;

    let var150 = false;
    const var151 = 5;
    const var152 = undefined;
    const var153 = undefined;
    const var154 = undefined;
    const var155 = undefined;
    const var156 = undefined;

    let var157 = false;
    const var158 = undefined;
    let var159 = undefined;
    let var160 = undefined;

    const method_7701 = (): void => {
        const var1_2 = var1.method_2792();
        const var2 = var39.getBounds(var65 !== undefined);
        var43 = Math.floor(var2.displayMinX / MapConstants.field_948);
        var45 = Math.floor((var2 as typeof var2 & { displayMaxX: number }).displayMaxX / MapConstants.field_948);
        var55 = var45 - var43;
        var44 = Math.floor(var2.displayMinZ / MapConstants.field_948);
        var46 = Math.floor((var2 as typeof var2 & { displayMaxZ: number }).displayMaxZ / MapConstants.field_948);
        var56 = var46 - var44;
        if (var55 > var56) {
            var57 = var55;
        } else {
            var57 = var56;
        }
        var58 = new Array<(MapSquare | undefined)[]>(var55 + 1);
        var63 = new HeightMap({
            field_3927: var58,
            field_3928: var43,
            field_3929: var45,
            field_3930: var44,
            field_3931: var46
        });
        var64 = new LinkMap({
            field_3927: var58,
            field_3928: var43,
            field_3929: var45,
            field_3930: var44,
            field_3931: var46
        });
        for (let var3 = var43; var3 <= var45; var3++) {
            var58[var3 - var43] = new Array<MapSquare | undefined>(var56 + 1);
        }
    };

    const method_7702 = (arg0: number[][][], arg1: number, arg2: number) => {
        const var1 = var39.getBounds(arg0 !== undefined);
        const var2 = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][]>(MapConstants.field_389);
        for (let var3 = 0; var3 < MapConstants.field_389; var3++) {
            var2[var3] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }[]>(MapConstants.field_935);
            for (let var4 = 0; var4 < MapConstants.field_935; var4++) {
                var2[var3][var4] = new Array<{ level: number; zoneX: number; zoneZ: number; zoneAngle: number }>(MapConstants.field_935);
                for (let var5 = 0; var5 < MapConstants.field_935; var5++) {
                    const var6 = arg1 * MapConstants.field_935 + var4 - Math.floor(var1.displayMinX / MapConstants.field_936);
                    const var7 = arg2 * MapConstants.field_935 + var5 - Math.floor(var1.displayMinZ / MapConstants.field_936);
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
    if (arg0.sceneManager !== undefined && arg0.field_266 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_1427 !== undefined && arg0.field_1458 !== undefined && arg0.field_3939 !== undefined && arg0.field_864 !== undefined && arg0.field_3940 !== undefined) {
        var21 = arg0.sceneManager;
        var22 = arg0.field_266;
        var23 = arg0.js5ResourceProvider;
        var24 = arg0.field_1427;
        var25 = arg0.field_1458;
        var26 = arg0.field_3941;
        var39 = arg0.field_3939;
        var41 = arg0.field_864;
        var68 = arg0.field_3940 as
            | {
                  // 780 obf: bootstrap._vnt
                  field_1690: unknown;
              }
            | undefined;
        if (arg0.field_3168 !== undefined) {
            var65 = arg0.field_3168 as number[][][];
        }
        if (arg0.field_3942 !== undefined) {
            var42 = arg0.field_3942 as
                | {
                      // 780 obf: bootstrap._dxx
                      method_3713: () => unknown;
                  }
                | undefined;
        }
        method_7701();
    } else {
        throw new Error('1424 ');
    }

    var75.method_2677 = method_7699;

    // 780 obf: bootstrap.bmu._tsa
    var75.method_2272 = (arg0: boolean): void => {
        var80.length = 0;
        if (arg0 === true) {
            (var78 as
                | {
                      // 780 obf: bootstrap._tsc
                      terrainLightingA: number;
                      // 780 obf: bootstrap._tse
                      terrainLightingB: number;
                      // 780 obf: bootstrap._bos
                      worldMap3DViewLightingX: number;
                      // 780 obf: bootstrap._bou
                      worldMap3DViewLightingY: number;
                      // 780 obf: bootstrap._bov
                      worldMap3DViewLightingZ: number;
                      // 780 obf: bootstrap._sji
                      field_1067: boolean;
                  }
                | {
                      terrainLightingA: number;
                      terrainLightingB: number;
                      worldMap3DViewLightingX: number;
                      worldMap3DViewLightingY: number;
                      worldMap3DViewLightingZ: number;
                  }
                | undefined) = {
                terrainLightingA: var28,
                terrainLightingB: var29,
                worldMap3DViewLightingX: var30,
                worldMap3DViewLightingY: var31,
                worldMap3DViewLightingZ: var32
            };
            (method_7723 as ((arg0: GraphNode | undefined) => void) & typeof method_7723)(var1.method_2792());
        } else {
            var78 = undefined;
        }
        LODConstants.method_2272(arg0);
        var72 = true;
        var81 = true;
    };

    // 780 obf: bootstrap.bmu._tsg
    var75.method_2890 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        var78!.terrainLightingA = arg0;
        var78!.terrainLightingB = arg1;
        var78!.worldMap3DViewLightingX = arg2;
        var78!.worldMap3DViewLightingY = arg3;
        var78!.worldMap3DViewLightingZ = arg4;
        var78!.field_1067 = true;
    };

    // 780 obf: bootstrap.bmu._tsh
    var75.method_2850 = () => {
        return var80;
    };

    // 780 obf: bootstrap.bmu._tsj
    var75.method_3730 = (): void => {
        var81 = true;
    };

    // 780 obf: bootstrap.bmu._kgh
    var75.method_2365 = (): number => {
        return var82;
    };

    // 780 obf: bootstrap.bmu._tsk
    var75.method_3731 = () => {
        return var85;
    };

    // 780 obf: bootstrap.bmu._tsm
    var75.method_3732 = () => {
        return var86;
    };

    // 780 obf: bootstrap.bmu._tsn
    var75.method_2846 = () => {
        return var88;
    };

    // 780 obf: bootstrap.bmu._tso
    var75.method_2847 = () => {
        return var89;
    };

    // 780 obf: bootstrap.bmu._tsp
    var75.method_3515 = () => {
        return var87;
    };

    // 780 obf: bootstrap.bmu._tsq
    var75.method_3477 = (): number => {
        return var90;
    };

    // 780 obf: bootstrap.bmu._tss
    var75.method_3108 = (): number => {
        return var91;
    };

    // 780 obf: bootstrap.bmu._tst
    var75.method_3049 = () => {
        return var92;
    };

    // 780 obf: bootstrap.bmu._tsv
    var75.method_3733 = (arg0: number): void => {
        if (arg0 < 1) {
            arg0 = 1;
        }
        var119 = arg0;
    };

    // 780 obf: bootstrap.bmu._tsx
    var75.method_3734 = (): number => {
        return var120;
    };

    // 780 obf: bootstrap.bmu._tsy
    var75.method_3735 = (): void => {
        var132 = !var132;
    };

    // 780 obf: bootstrap.bmu._tsz
    var75.method_3736 = (): boolean => {
        return var132;
    };

    // 780 obf: bootstrap.bmu._ttb
    var75.method_3050 = (arg0: {
        // 780 obf: bootstrap._frj
        method_1408: () => { method_741: (arg0: unknown, arg1: unknown) => unknown };
    }): void => {
        var135[var136++] = arg0;
    };

    // 780 obf: bootstrap.bmu._cjx
    var75.method_2625 = () => {
        return var21.method_2625();
    };

    // 780 obf: bootstrap.bmu._ttc
    var75.method_3737 = (arg0?: unknown): void => {};

    // 780 obf: bootstrap.bmu._ttd
    var75.method_3738 = (): boolean => {
        return var144;
    };

    // 780 obf: bootstrap.bmu._ttf
    var75.method_3739 = (arg0: boolean, arg1?: unknown, arg2?: unknown): void => {
        var150 = arg0;
    };

    // 780 obf: bootstrap.bmu._tth
    var75.method_3740 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        var157 = arg0;
        var159 = arg3;
        var160 = arg4;
    };

    // 780 obf: bootstrap.bmu._ttj
    var75.method_3443 = (
        arg0: number[][][],
        arg1: {
            // 780 obf: bootstrap._vnt
            field_1690: unknown;
        }
    ): void => {
        if (arg0 === undefined) {
            throw new Error('1422 ');
        }
        if (var65 === undefined) {
            throw new Error('1423 ');
        }
        var65 = arg0;
        var68 = arg1;
        for (let var1 = var43; var1 <= var45; var1++) {
            for (let var2 = var44; var2 <= var46; var2++) {
                const var3 = var58![var1 - var43][var2 - var44];
                if (var3 === undefined) {
                    continue;
                }
                const var4 = method_7702(var65, var1, var2);
                if (!var3.method_3703(var4)) {
                    (var3.method_3705 as ((arg0: typeof var4) => void) & typeof var3.method_3705)(var4);
                }
            }
        }
    };

    // 780 obf: bootstrap.bmu._iq
    var75.method_607 = (): void => {
        var126?.method_582();
        var125?.method_582();
        var123?.method_582();
        var124?.method_582();
        var126 = var125 = var123 = var124 = null;
        for (let var1_2 = 0; var1_2 < var58!.length; var1_2++) {
            for (let var2 = 0; var2 < var58![var1_2].length; var2++) {
                if (var58![var1_2][var2] !== undefined) {
                    method_7721(var58![var1_2][var2]);
                }
            }
        }
        var58 = undefined;
        var1.method_179();
        for (let var3 = 0; var3 < var135.length; var3++) {
            var135[var3] = undefined;
        }
        var136 = 0;
        for (let var4 = 0; var4 < var129.length; var4++) {
            var129[var4] = undefined;
        }
        var128 = var130 = 0;
    };
    const var163 = var75.method_607;

    // 780 obf: bootstrap.bmu._bkr
    var75.method_179 = (): void => {
        var163();
        method_7701();
    };

    // 780 obf: bootstrap.bmu._ttp
    var75.method_3741 = () => {
        const var1 = var41.method_735(EffectId.field_388);
        return var22.method_1268() && var1;
    };

    // 780 obf: bootstrap.bmu._rn
    var75.method_567 = (): void => {
        var41.method_567();
        if (!var75.method_3726()) {
            GameShell.method_463(false);
        }
    };

    // 780 obf: bootstrap.bmu._ttq
    var75.method_3742 = (
        {
            method_3742(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
                const var1 = this.method_3741();
                if ((!arg0 && arg1 > 1) || (arg0 && arg1 > 2)) {
                    if (var126 === null || var126.getWidth() !== arg2 || var126.getHeight() !== arg3 || var126.method_1255() !== var1) {
                        if (var126 !== null) {
                            var126.method_582();
                        }
                        var126 = var22.method_568(arg2, arg3, true, false, var1);
                        var126.method_574();
                    }
                } else if (var126 !== null) {
                    var126.method_582();
                    var126 = null;
                }

                if (var125 === null || (arg0 && (var123 === null || var124 === null)) || var125.getWidth() !== arg2 || var125.getHeight() !== arg3 || var125.method_1255() !== var1) {
                    if (var125 !== null) {
                        var125.method_582();
                    }
                    if (var123 !== null) {
                        var123.method_582();
                    }
                    if (var124 !== null) {
                        var124.method_582();
                    }
                    var125 = var22.method_568(arg2, arg3, true, false, var1);
                    var125.method_574();
                    if (arg0) {
                        let var2 = arg2 * var121;
                        let var3 = arg3 * var121;
                        if (var2 <= 0) {
                            var2 = 1;
                        }
                        if (var3 <= 0) {
                            var3 = 1;
                        }
                        var123 = var22.method_568(var2, var3, true, false, var1);
                        var123.method_574();
                        var124 = var22.method_568(var2, var3, true, false, var1);
                        var124.method_574();
                    } else {
                        var123 = null;
                        var124 = null;
                    }
                }
            }
        } satisfies Partial<typeof var75> & ThisType<typeof var75>
    ).method_3742;

    // 780 obf: bootstrap.bmu._ij
    var75.mainDraw = (
        {
            mainDraw(
                arg0: unknown,
                arg1: number,
                arg2: {
                    // 780 obf: bootstrap._khm
                    getViewMatrix: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._khb
                    method_1308: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._kha
                    method_1307: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._kgh
                    method_2365: () => number;

                    // 780 obf: bootstrap._kgk
                    method_2273: () => number;

                    // 780 obf: bootstrap._kgd
                    method_1309: () => number;

                    // 780 obf: bootstrap._kgf
                    method_1310: (arg0: number, arg1: number) => number;
                },
                arg3: {
                    // 780 obf: bootstrap.level
                    level: number;
                    // 780 obf: bootstrap._gqs
                    field_953: number[];
                },
                arg4: number,
                arg5: {
                    // 780 obf: bootstrap.w
                    w: number;
                    // 780 obf: bootstrap._bwl
                    field_1050: number;
                    // 780 obf: bootstrap.x
                    x: number;
                    // 780 obf: bootstrap.y
                    y: number;
                },
                arg6: {
                    // 780 obf: bootstrap.left
                    left: number;
                    // 780 obf: bootstrap._bsi
                    field_830: number;
                    // 780 obf: bootstrap.top
                    top: number;
                    // 780 obf: bootstrap._bsk
                    field_831: number;
                }
            ): number {
                let var1_2: unknown;

                var131 = var132;
                const var2_2 = arg1 - var117;
                var117 = arg1;
                const var3_2 = arg5.w;
                const var4_2 = arg5.field_1050;
                const var5_2 = var3_2 / var4_2;
                method_7700(var3_2, var4_2);
                var90 = arg4;
                var91 = arg3.level;
                var136 = 0;
                var128 = var130 = 0;
                (EffectManager.method_890 as ((arg0: typeof var41) => void) & typeof EffectManager.method_890)(var41);
                const var6_2 = var41.method_703(EffectId.field_394);
                (var6_2 as { method_580: (arg0: boolean) => void }).method_580(var122);
                let var7_2 = (var6_2 as { isEnabled: () => unknown }).isEnabled();
                const var8_2 = var41.method_737();
                const sceneScale = method_7699() || var7_2 ? 1 : var22.getSceneScale(var3_2, var4_2, var41.method_735(EffectId.FXAA));
                const renderWidth = var3_2 * sceneScale;
                const renderHeight = var4_2 * sceneScale;
                (this.method_3742 as ((arg0: typeof var7_2, arg1: number, arg2: number, arg3: number) => void) & typeof this.method_3742)(
                    var7_2,
                    var8_2.length,
                    renderWidth,
                    renderHeight
                );
                arg2.getViewMatrix(var88);
                arg2.method_1308(var83);
                arg2.method_1307(var84);
                const var9_2 = method_7699() ? var83[1] - 50 : arg2.method_2365();
                const var10 = method_7699() ? var83[1] + 50 : arg2.method_2273();
                if (var7_2) {
                    var120 = var121;
                    const var11 = var122 ? -0.5 : 0.5;
                    mat4.method_51(
                        var11,
                        var11,
                        var3_2 * var121,
                        var4_2 * var121,
                        arg2.method_1309() / 2,
                        arg2.method_1310(var3_2, var4_2),
                        var9_2,
                        var10,
                        var85
                    );
                    mat4.method_50(arg2.method_1309() / 2, arg2.method_1310(var3_2, var4_2), var9_2, var10, var86);
                } else {
                    var120 = 1;
                    mat4.method_50(arg2.method_1309() / 2, arg2.method_1310(var3_2, var4_2), var9_2, var10, var85);
                    var86 = var85;
                }
                var87.method_60(var88, var85);
                mat4.method_24(var86, var88, var89);
                let var12 = arg1;
                if (SceneTimeOverride.method_3717() !== -1) {
                    var12 = SceneTimeOverride.method_3717();
                }
                const var13_2 = method_7719(arg0, arg3.field_953, arg1);
                var141 = 0;
                var140[var141] = var87;
                var141++;
                let var14_2 = false;
                if (var59 !== undefined) {
                    if (var41.method_735(EffectId.field_385)) {
                        method_7704(var22, arg2.method_1309(), arg2.method_1310(var3_2, var4_2), arg2.method_2365());
                        var140[var141] = var98;
                        var141++;
                    }
                    if (ReflectionManager.method_732()) {
                        var14_2 = method_7709(renderWidth, renderHeight, var83, var2_2);
                        if (var14_2) {
                            var140[var141] = var113;
                            var141++;
                        }
                    }
                }
                var1.method_2793(arg0, var140 as { method_1058: (arg0: unknown) => void }[], undefined, var141, var137);
                (var143 as { minPoint: Float32Array }).minPoint[0] = arg3.field_953[0] - var142;
                (var143 as { minPoint: Float32Array }).minPoint[1] = arg3.field_953[1] - var142;
                (var143 as { minPoint: Float32Array }).minPoint[2] = arg3.field_953[2] - var142;
                (var143 as { maxPoint: Float32Array }).maxPoint[0] = arg3.field_953[0] + var142;
                (var143 as { maxPoint: Float32Array }).maxPoint[1] = arg3.field_953[1] + var142;
                (var143 as { maxPoint: Float32Array }).maxPoint[2] = arg3.field_953[2] + var142;
                (method_7703 as ((arg0: GraphNode | undefined) => void) & typeof method_7703)(var1.method_2792());
                const var15 = var41.method_703(EffectId.field_297);
                let var16_2 = false;
                if (var59 !== undefined) {
                    if (var41.method_735(EffectId.field_297) && (var1.method_1030 as ((arg0_2: typeof var83, arg1: number[], arg2: typeof arg0, arg3: number) => ReturnType<typeof var1.method_1030>) & typeof var1.method_1030)(var83, arg3.field_953, arg0, 0)) {
                        vec3.set(arg3.field_953, var34);
                        (
                            ScreenSpace.method_2844 as ((
                                arg0: typeof var34,
                                arg1: typeof var75,
                                arg2: boolean
                            ) => ReturnType<typeof ScreenSpace.method_2844>) &
                                typeof ScreenSpace.method_2844
                        )(var34, var75, true);
                        var34[0] = ((var34[0] + 1) * var22.getCanvasWidth() * sceneScale) / 2;
                        var34[1] = ((var34[1] + 1) * var22.getCanvasHeight() * sceneScale) / 2;
                        (var15 as { method_262: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_262(
                            var34[0],
                            var34[1],
                            100 * sceneScale,
                            var34[2]
                        );
                        var16_2 = true;
                    } else {
                        (var15 as { method_262: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_262(0, 0, 0, 0);
                    }
                    if (var41.method_735(EffectId.field_385)) {
                        method_7705(arg0, arg3, var12);
                    }
                    if (var14_2 && ReflectionManager.method_732()) {
                        method_7710(arg0, arg3, var12, renderWidth, renderHeight);
                    }
                    if (!method_7699()) {
                        method_7717(arg3, arg2.method_2365(), arg2.method_2273());
                    }
                }
                (var1.method_1529 as ((arg0_2: typeof arg0, arg1: typeof var87, arg2: number) => void) & typeof var1.method_1529)(
                    arg0,
                    var87,
                    var138
                );
                let var17:
                    | {
                          // 780 obf: bootstrap._ih
                          method_707: (
                              arg0: DrawableQueueManager,
                              arg1: {
                                  // 780 obf: bootstrap._vpt
                                  method_735: (arg0: number) => unknown;

                                  // 780 obf: bootstrap._rn
                                  method_567: () => void;

                                  // 780 obf: bootstrap._kff
                                  method_703: (arg0: number) => unknown;

                                  // 780 obf: bootstrap._vpw
                                  method_737: () => unknown[];

                                  // 780 obf: bootstrap._vpi
                                  method_728: () => unknown;

                                  // 780 obf: bootstrap._mce
                                  method_174: (
                                      arg0: number,
                                      arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                                  ) => void;

                                  // 780 obf: bootstrap._mcf
                                  method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 780 obf: bootstrap._vox
                                  method_723: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpa
                                  method_724: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpc
                                  method_725: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpe
                                  method_726: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpg
                                  method_727: (arg0: unknown, arg1: number) => void;
                              },
                              arg2: {
                                  method_60: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_1028: (arg0: unknown) => unknown;
                              },
                              arg3: Float32Array,
                              arg4: boolean
                          ) => void;

                          // 780 obf: bootstrap._dpb
                          method_505: (
                              arg0: {
                                  // 780 obf: bootstrap._vpt
                                  method_735: (arg0: number) => unknown;

                                  // 780 obf: bootstrap._rn
                                  method_567: () => void;

                                  // 780 obf: bootstrap._kff
                                  method_703: (arg0: number) => unknown;

                                  // 780 obf: bootstrap._vpw
                                  method_737: () => unknown[];

                                  // 780 obf: bootstrap._vpi
                                  method_728: () => unknown;

                                  // 780 obf: bootstrap._mce
                                  method_174: (
                                      arg0: number,
                                      arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                                  ) => void;

                                  // 780 obf: bootstrap._mcf
                                  method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                  // 780 obf: bootstrap._vox
                                  method_723: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpa
                                  method_724: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpc
                                  method_725: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpe
                                  method_726: (arg0: Float32Array, arg1: number) => void;

                                  // 780 obf: bootstrap._vpg
                                  method_727: (arg0: unknown, arg1: number) => void;
                              },
                              arg1: {
                                  method_60: (arg0: Float32Array, arg1: Float32Array) => void;
                                  method_1028: (arg0: unknown) => unknown;
                              },
                              arg2: Float32Array,
                              arg3: boolean
                          ) => void;
                      }
                    | undefined = undefined;
                if (!method_7699() && var41.method_735(EffectId.field_391)) {
                    var17 = var41.method_703(EffectId.field_391) as
                        | {
                              // 780 obf: bootstrap._ih
                              method_707: (
                                  arg0: DrawableQueueManager,
                                  arg1: {
                                      // 780 obf: bootstrap._vpt
                                      method_735: (arg0: number) => unknown;

                                      // 780 obf: bootstrap._rn
                                      method_567: () => void;

                                      // 780 obf: bootstrap._kff
                                      method_703: (arg0: number) => unknown;

                                      // 780 obf: bootstrap._vpw
                                      method_737: () => unknown[];

                                      // 780 obf: bootstrap._vpi
                                      method_728: () => unknown;

                                      // 780 obf: bootstrap._mce
                                      method_174: (
                                          arg0: number,
                                          arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                                      ) => void;

                                      // 780 obf: bootstrap._mcf
                                      method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 780 obf: bootstrap._vox
                                      method_723: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpa
                                      method_724: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpc
                                      method_725: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpe
                                      method_726: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpg
                                      method_727: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg2: {
                                      method_60: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_1028: (arg0: unknown) => unknown;
                                  },
                                  arg3: Float32Array,
                                  arg4: boolean
                              ) => void;

                              // 780 obf: bootstrap._dpb
                              method_505: (
                                  arg0: {
                                      // 780 obf: bootstrap._vpt
                                      method_735: (arg0: number) => unknown;

                                      // 780 obf: bootstrap._rn
                                      method_567: () => void;

                                      // 780 obf: bootstrap._kff
                                      method_703: (arg0: number) => unknown;

                                      // 780 obf: bootstrap._vpw
                                      method_737: () => unknown[];

                                      // 780 obf: bootstrap._vpi
                                      method_728: () => unknown;

                                      // 780 obf: bootstrap._mce
                                      method_174: (
                                          arg0: number,
                                          arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                                      ) => void;

                                      // 780 obf: bootstrap._mcf
                                      method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                                      // 780 obf: bootstrap._vox
                                      method_723: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpa
                                      method_724: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpc
                                      method_725: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpe
                                      method_726: (arg0: Float32Array, arg1: number) => void;

                                      // 780 obf: bootstrap._vpg
                                      method_727: (arg0: unknown, arg1: number) => void;
                                  },
                                  arg1: {
                                      method_60: (arg0: Float32Array, arg1: Float32Array) => void;
                                      method_1028: (arg0: unknown) => unknown;
                                  },
                                  arg2: Float32Array,
                                  arg3: boolean
                              ) => void;
                          }
                        | undefined;
                } else {
                    (EffectManager.method_890 as ((arg0: typeof var41) => void) & typeof EffectManager.method_890)(var41);
                }
                const var18 = new ViewTransforms(var85, var88, var84, var83);
                const var19 = var41.method_735(EffectId.field_291);
                const var20 = var41.method_735(EffectId.field_395);
                const var21 = var41.method_735(EffectId.field_312);
                if (var131) {
                    var134.method_3725(RenderPassType.field_957);
                    var134.method_3720(RenderPassType.field_291, var19);
                    var134.method_3720(RenderPassType.field_395, var20);
                    var134.method_3720(RenderPassType.field_312, var21);
                    if (var17 !== undefined) {
                        var134.field_3938 = DrawableQueue.field_3932.field_923;
                        (
                            var17.method_707 as ((
                                arg0: typeof var134,
                                arg1: typeof var41,
                                arg2: typeof var87,
                                arg3: typeof var83,
                                arg4: boolean
                            ) => void) &
                                typeof var17.method_707
                        )(var134, var41, var87, var83, false);
                    }
                    method_4951(var134, arg0, arg3.field_953, var18, var88, var85, var138, var12, arg4);
                    method_4950(var133[RenderPassType.field_957]);
                }
                let var22_2;
                let var23:
                    | {
                          // 780 obf: bootstrap._egh
                          method_575: () => Texture2D | undefined;
                      }
                    | null
                    | undefined;
                let var24:
                    | {
                          // 780 obf: bootstrap._egh
                          method_575: () => Texture2D | undefined;
                      }
                    | Framebuffer
                    | null
                    | undefined;
                if (var8_2.length <= 1) {
                    var22_2 = var125;
                } else {
                    var22_2 = var8_2.length & 1 ? var125 : var126;
                }
                if (var7_2) {
                    if (var122) {
                        var23 = var123;
                    } else {
                        var23 = var124;
                    }
                    var24 = var23;
                    var122 = !var122;
                } else {
                    var24 = var22_2;
                }
                (var22.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var22.bindOnscreenFramebuffer)(var24);
                var22.method_572(0, 0, renderWidth, renderHeight);
                var22.gl.clear(var22.gl.COLOR_BUFFER_BIT | var22.gl.DEPTH_BUFFER_BIT);
                if (var7_2 || sceneScale > 1) {
                    var22.method_769();
                    var22.method_750(0, 0, renderWidth * var120, renderHeight * var120);
                }
                if (var131) {
                    method_4947(var133[RenderPassType.field_957]);
                } else {
                    if (var17 !== undefined) {
                        (
                            var17.method_505 as ((arg0: typeof var41, arg1: typeof var87, arg2: typeof var83, arg3: boolean) => void) &
                                typeof var17.method_505
                        )(var41, var87, var83, false);
                    }
                    method_7715(arg0, arg3.field_953, var18, var88, var85, var138, var12, arg4, true, false, false);
                }
                if (ReflectionManager.method_732() && var14_2) {
                    var22.method_769();
                    ReflectionManager.method_948(var24 as { method_575: () => { method_573: () => unknown } });
                    (var22.bindOnscreenFramebuffer as ((arg0: typeof var24) => void) & typeof var22.bindOnscreenFramebuffer)(var24);
                    var22.method_770();
                }
                if (var131) {
                    method_4946(var133[RenderPassType.field_957]);
                    var133[RenderPassType.field_957].method_3722();
                } else {
                    method_7715(arg0, arg3.field_953, var18, var88, var85, var138, var12, arg4, false, true, true);
                }
                if (var21) {
                    method_7708(arg0, arg3, var12, var7_2 ? var23 : var24, var18);
                }
                if (var19) {
                    method_7706(arg0, arg3, var12, var7_2 ? var23 : var24, var18);
                }
                if (var20) {
                    method_7707(arg0, arg3, var12, var7_2 ? var23 : var24, var18);
                }
                const var25 = var3_2 - arg6.left - arg6.field_830;
                const var26 = var4_2 - arg6.top - arg6.field_831;
                const var27 = [arg6.left * sceneScale, arg6.top * sceneScale, var25 * sceneScale, var26 * sceneScale];
                const var28 = [arg5.x + arg6.left, arg5.y + arg6.top, var25, var26];
                if (var7_2 || sceneScale > 1) {
                    var22.method_770();
                }
                if (var8_2.length === 0) {
                    (
                        var22.method_1285 as ((
                            arg0: typeof var24,
                            arg1: null,
                            arg2: boolean,
                            arg3: number,
                            arg4: typeof var27,
                            arg5: typeof var28
                        ) => void) &
                            typeof var22.method_1285
                    )(var24, null, false, 1, var27, var28);
                } else {
                    while (var8_2.length > 0) {
                        const var29 = var8_2.shift();

                        if (var7_2) {
                            var1_2 = var23!.method_575();
                            var7_2 = false;
                        } else {
                            var1_2 = var8_2.length % 2 === 0 ? var125!.method_575() : var126!.method_575();
                        }
                        if (var8_2.length > 0) {
                            (var29 as { method_505: (arg0: unknown, arg1: Framebuffer | null) => void }).method_505(
                                var1_2,
                                var8_2.length % 2 === 0 ? var126 : var125
                            );
                        } else {
                            (var29 as { method_505: (arg0: unknown, arg1: unknown, arg2: number[], arg3: number[]) => void }).method_505(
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
        } satisfies Partial<typeof var75> & ThisType<typeof var75>
    ).mainDraw;
    method_7703 = (arg0) => {
        const var1 = arg0.method_1535();
        if (var1 !== undefined && !var1.method_1028(var143 as { minPoint: Float32Array; maxPoint: Float32Array })) {
            return;
        }
        const var2_2 = arg0.method_1538();
        if (var2_2 !== undefined && var2_2.method_1430 !== undefined) {
            var2_2.method_1430();
        }
        const var3 = arg0.method_1091();
        if (var3 !== undefined) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                method_7703(
                    var3[var4] as {
                        // 780 obf: bootstrap._grl
                        method_1535: () => { method_1028: (arg0: { minPoint: Float32Array; maxPoint: Float32Array }) => unknown };

                        // 780 obf: bootstrap._gro
                        method_1538: () => { method_1430: () => void };

                        // 780 obf: bootstrap._gri
                        method_1091: () => unknown[];
                    }
                );
            }
        }
    };
    const var164: unknown[] = [];
    method_7704 = (arg0, arg1: number, arg2: number, arg3: number): void => {
        mat4.method_50(arg1 / 2, arg2, arg3, MapConstants.field_949 * 0.5, var97);
        var99.method_60(var88, var97);
        var99.method_710(var102[0]);
        var99.method_708(var102[1]);
        var99.method_712(var102[2]);
        var99.method_714(var102[3]);
        var99.method_711(var102[4]);
        var99.method_709(var102[5]);
        var99.method_713(var102[6]);
        var99.method_715(var102[7]);
        (vec3.method_22 as ((arg0: typeof var104) => number[]) & typeof vec3.method_22)(var104);
        for (let var1 = 0; var1 < var102.length; var1++) {
            (vec3.add as ((arg0: typeof var104, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(var104, var102[var1]);
        }
        (vec3.scale as ((arg0: typeof var104, arg1: number) => number[]) & typeof vec3.scale)(var104, 1 / 8);
        const var2 = var41.method_728();
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof var105) => number[]) & typeof vec3.scale)(
            var2 as number[],
            MapConstants.field_949,
            var105
        );
        (vec3.add as ((arg0: typeof var104, arg1: typeof var105, arg2: typeof var20) => unknown[]) & typeof vec3.add)(
            var104,
            var105,
            var20
        );
        mat4.method_52(var20, var104, var100, var96);
        mat4.inverse(var96);
        let var3 = Number.MAX_VALUE;
        let var4 = Number.MAX_VALUE;
        let var5 = Number.MAX_VALUE;
        let var6 = -Number.MAX_VALUE;
        let var7 = -Number.MAX_VALUE;
        let var8 = -Number.MAX_VALUE;
        for (let var9 = 0; var9 < var102.length; var9++) {
            const var10 = var102[var9];
            mat4.method_38(var96, var10, var106);
            var3 = var106[0] < var3 ? var106[0] : var3;
            var6 = var106[0] > var6 ? var106[0] : var6;
            var4 = var106[1] < var4 ? var106[1] : var4;
            var7 = var106[1] > var7 ? var106[1] : var7;
            var5 = var106[2] < var5 ? var106[2] : var5;
            var8 = var106[2] > var8 ? var106[2] : var8;
        }
        const var11 = var41.method_703(EffectId.field_385);
        var33[0] = Math.abs(var6 - var3) / (var11 as { method_653: () => number }).method_653();
        var33[1] = Math.abs(var7 - var4) / (var11 as { method_653: () => number }).method_653();
        var3 = Math.floor(var3 / var33[0]) * var33[0];
        var4 = Math.floor(var4 / var33[1]) * var33[1];
        var6 = Math.floor(var6 / var33[0]) * var33[0];
        var7 = Math.floor(var7 / var33[1]) * var33[1];
        if (var22.method_628()) {
            mat4.ortho(var3, var6, var4, var7, var5, var8 + MapConstants.field_949 * 2, var94);
        } else {
            mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_950 * 2, var8 + MapConstants.field_949 * 2, var94);
        }
        mat4.ortho(var3, var6, var4, var7, var5 - MapConstants.field_950 * 2, var8, var95);
        mat4.inverse(var96);
        mat4.scale(var96, var101);
        mat4.inverse(var96);
        var98.method_60(var96, var95);
        (var11 as { method_656: (arg0: number) => void }).method_656(MapConstants.field_949 * 0.4);
        (var11 as { method_658: (arg0: number) => void }).method_658(
            MapConstants.field_949 * 0.5 - (var11 as { method_657: () => number }).method_657()
        );
    };

    method_7705 = (arg0: unknown, arg1, arg2: number): void => {
        (var1.method_1529 as ((arg0_2: typeof arg0, arg1: typeof var98, arg2: number) => void) & typeof var1.method_1529)(
            arg0,
            var98,
            var138
        );
        var41.method_174(EffectId.field_385, {
            field_865: var96,
            field_866: var94
        });
        const var1_2 = new ViewTransforms(var94, var96, var84, var83);
        if (var131) {
            var134.method_3725(RenderPassType.field_956);
            method_4951(var134, arg0, arg1.field_953, var1_2, var88, var85, var138, arg2, MapConstants.field_389);
            method_4950(var133[RenderPassType.field_956]);
            method_4948(var133[RenderPassType.field_956], true, true, true);
            var133[RenderPassType.field_956].method_3722();
        } else {
            method_7715(arg0, arg1.field_953, var1_2, var88, var85, var138, arg2, MapConstants.field_389, true, true, true);
        }
        var41.method_176(EffectId.field_385);
    };

    method_7706 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var41.method_703(EffectId.field_291) as { method_694: () => unknown }).method_694();
        if (var1 !== null) {
            (var22.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var22.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1260: (arg0: unknown) => void }).method_1260(arg3);
        }
        var41.method_174(EffectId.field_291);
        if (var131) {
            method_4950(var133[RenderPassType.field_291]);
            method_4948(var133[RenderPassType.field_291], true, false, true);
            var133[RenderPassType.field_291].method_3722();
        } else {
            method_7715(arg0, arg1.field_953, arg4, var88, var85, var138, arg2, MapConstants.field_389, true, false, true);
        }
        var41.method_176(EffectId.field_291, { projectionMatrix: var85 });
    };

    method_7707 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        var118 = mat4.inverse(arg4.projectionMatrix, var118) as Float32Array<ArrayBuffer>;
        var41.method_174(EffectId.field_395, { field_863: var118 });
        if (var131) {
            method_4950(var133[RenderPassType.field_395]);
            method_4948(var133[RenderPassType.field_395], true, true, true);
            var133[RenderPassType.field_395].method_3722();
        } else {
            method_7715(arg0, arg1.field_953, arg4, var88, var85, var138, arg2, MapConstants.field_389, true, false, true);
        }
        var41.method_176(EffectId.field_395, { projectionMatrix: var85 });
    };

    method_7708 = (arg0: unknown, arg1, arg2: number, arg3: unknown, arg4: ViewTransforms): void => {
        const var1 = (var41.method_703(EffectId.field_312) as { method_624: () => unknown }).method_624();
        if (var1 !== null) {
            (var22.bindOnscreenFramebuffer as ((arg0: typeof var1) => void) & typeof var22.bindOnscreenFramebuffer)(var1);
            (var1 as typeof var1 & { method_1260: (arg0: unknown) => void }).method_1260(arg3);
        }
        var41.method_174(EffectId.field_312);
        if (var131) {
            method_4950(var133[RenderPassType.field_312]);
            method_4948(var133[RenderPassType.field_312], true, true, true);
            var133[RenderPassType.field_312].method_3722();
        } else {
            method_7715(arg0, arg1.field_953, arg4, var88, var85, var138, arg2, MapConstants.field_389, true, false, true);
        }
        var41.method_176(EffectId.field_312, { projectionMatrix: var85 });
    };

    method_7709 = (arg0: number, arg1: number, arg2: Float32Array, arg3: number): boolean => {
        ReflectionManager.method_945(arg0, arg1);
        const var1 = Math.floor(arg2[0] / MapConstants.field_949) - var43;
        const var2 = Math.floor(arg2[2] / MapConstants.field_949) - var44;
        let var3 = var1 - 1;
        if (var3 < 0) {
            var3 = 0;
        }
        let var4 = var1 + 1;
        if (var4 > var55) {
            var4 = var55;
        }
        let var5 = var2 - 1;
        if (var5 < 0) {
            var5 = 0;
        }
        let var6 = var2 + 1;
        if (var6 > var56) {
            var6 = var56;
        }
        let var7 = -Number.MAX_VALUE;
        let var8 = Number.MAX_VALUE;
        let var9 = -Number.MAX_VALUE;
        let var10 = false;
        for (let var11 = var3; var11 <= var4; ++var11) {
            for (let var12 = var5; var12 <= var6; ++var12) {
                const var13 = var58![var11][var12];
                if (var13 === undefined) {
                    continue;
                }
                const var14 = var13.method_2608();
                if (var14 === null) {
                    continue;
                }
                if (!var14.method_3389()) {
                    continue;
                }
                var10 = true;
                const var15 = var14.method_3393();
                if (var15 > var9) {
                    var9 = var15;
                }
                const var16 = var14.method_3390(var87, var88, arg2);
                if (var16 !== undefined && var16[0] !== undefined && var16[1]! < var8) {
                    var7 = var16[0];
                    var8 = var16[1]!;
                }
            }
        }
        if (!var10) {
            return false;
        }
        const var17 = arg3 / var119;
        const var18 = var109 - var110;
        if (var18 > 0) {
            var110 += var17;
            if (var110 >= 1) {
                var110 = 1;
            }
        } else if (var18 < 0) {
            var110 -= var17;
        }

        if (var110 <= 0) {
            var110 = 0;
            var109 = 1;
            var107 = var7;
        }
        if (var7 !== var107) {
            if (Math.abs(var7 - var107) < 128) {
                var107 = var7;
            } else {
                var109 = 0;
            }
        }
        var108 = var9;
        var115 = mat4.method_54(var114, -var107);
        mat4.method_43(var115, var84, var112);
        mat4.method_38(var115, var83, var116);
        mat4.method_24(var88, var115, var111);
        var113.method_60(var111, var85);
        return true;
    };

    method_7710 = (arg0: unknown, arg1, arg2: number, arg3: number, arg4: number): void => {
        ReflectionManager.method_937(var107 - var108);
        ReflectionManager.method_939(var110);
        (var1.method_1529 as ((arg0_2: typeof arg0, arg1: typeof var113, arg2: number) => void) & typeof var1.method_1529)(
            arg0,
            var113,
            var138
        );
        ReflectionManager.method_946();
        let var1_2:
            | {
                  // 780 obf: bootstrap._sxw
                  method_706: (arg0: number | undefined) => void;

                  // 780 obf: bootstrap._ih
                  method_707: (
                      arg0: DrawableQueueManager,
                      arg1: {
                          // 780 obf: bootstrap._vpt
                          method_735: (arg0: number) => unknown;

                          // 780 obf: bootstrap._rn
                          method_567: () => void;

                          // 780 obf: bootstrap._kff
                          method_703: (arg0: number) => unknown;

                          // 780 obf: bootstrap._vpw
                          method_737: () => unknown[];

                          // 780 obf: bootstrap._vpi
                          method_728: () => unknown;

                          // 780 obf: bootstrap._mce
                          method_174: (
                              arg0: number,
                              arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                          ) => void;

                          // 780 obf: bootstrap._mcf
                          method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 780 obf: bootstrap._vox
                          method_723: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpa
                          method_724: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpc
                          method_725: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpe
                          method_726: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpg
                          method_727: (arg0: unknown, arg1: number) => void;
                      },
                      arg2: Frustum,
                      arg3: Float32Array,
                      arg4: boolean
                  ) => void;

                  // 780 obf: bootstrap._dpb
                  method_505: (
                      arg0: {
                          // 780 obf: bootstrap._vpt
                          method_735: (arg0: number) => unknown;

                          // 780 obf: bootstrap._rn
                          method_567: () => void;

                          // 780 obf: bootstrap._kff
                          method_703: (arg0: number) => unknown;

                          // 780 obf: bootstrap._vpw
                          method_737: () => unknown[];

                          // 780 obf: bootstrap._vpi
                          method_728: () => unknown;

                          // 780 obf: bootstrap._mce
                          method_174: (
                              arg0: number,
                              arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                          ) => void;

                          // 780 obf: bootstrap._mcf
                          method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                          // 780 obf: bootstrap._vox
                          method_723: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpa
                          method_724: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpc
                          method_725: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpe
                          method_726: (arg0: Float32Array, arg1: number) => void;

                          // 780 obf: bootstrap._vpg
                          method_727: (arg0: unknown, arg1: number) => void;
                      },
                      arg1: Frustum,
                      arg2: Float32Array,
                      arg3: boolean
                  ) => void;
              }
            | undefined = undefined;
        let var2 = false;
        if (var41.method_735(EffectId.field_391)) {
            var1_2 = var41.method_703(EffectId.field_391) as
                | {
                      // 780 obf: bootstrap._sxw
                      method_706: (arg0: number | undefined) => void;

                      // 780 obf: bootstrap._ih
                      method_707: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 780 obf: bootstrap._vpt
                              method_735: (arg0: number) => unknown;

                              // 780 obf: bootstrap._rn
                              method_567: () => void;

                              // 780 obf: bootstrap._kff
                              method_703: (arg0: number) => unknown;

                              // 780 obf: bootstrap._vpw
                              method_737: () => unknown[];

                              // 780 obf: bootstrap._vpi
                              method_728: () => unknown;

                              // 780 obf: bootstrap._mce
                              method_174: (
                                  arg0: number,
                                  arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                              ) => void;

                              // 780 obf: bootstrap._mcf
                              method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 780 obf: bootstrap._vox
                              method_723: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpa
                              method_724: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpc
                              method_725: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpe
                              method_726: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpg
                              method_727: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_60: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 780 obf: bootstrap._dpb
                      method_505: (
                          arg0: {
                              // 780 obf: bootstrap._vpt
                              method_735: (arg0: number) => unknown;

                              // 780 obf: bootstrap._rn
                              method_567: () => void;

                              // 780 obf: bootstrap._kff
                              method_703: (arg0: number) => unknown;

                              // 780 obf: bootstrap._vpw
                              method_737: () => unknown[];

                              // 780 obf: bootstrap._vpi
                              method_728: () => unknown;

                              // 780 obf: bootstrap._mce
                              method_174: (
                                  arg0: number,
                                  arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                              ) => void;

                              // 780 obf: bootstrap._mcf
                              method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 780 obf: bootstrap._vox
                              method_723: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpa
                              method_724: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpc
                              method_725: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpe
                              method_726: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpg
                              method_727: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_60: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            if (var71 !== undefined && var71.method_3664() && var76 !== null && var77 !== null) {
                var2 = true;
                (var1_2!.method_706 as (arg0: typeof var76) => void)(var76);
            }
        }
        const var3 = new ViewTransforms(var85, var111, var112, var83);
        if (var131) {
            var134.method_3725(RenderPassType.field_307);
            if (var1_2 !== undefined) {
                var134.field_3938 = DrawableQueue.field_3932.field_923;
                var1_2.method_707(var134, var41, var113, var116, true);
            }
            method_4951(var134, arg0, arg1.field_953, var3, var88, var85, var138, arg2, MapConstants.field_389);
            method_4950(var133[RenderPassType.field_307]);
            method_4948(var133[RenderPassType.field_307], true, true, true);
            var133[RenderPassType.field_307].method_3722();
        } else {
            if (var1_2 !== undefined) {
                var1_2.method_505(var41, var113, var116, true);
            }
            method_7715(arg0, arg1.field_953, var3, var88, var85, var138, arg2, MapConstants.field_389, true, true, true);
        }
        if (var2) {
            var1_2 = var41.method_703(EffectId.field_391) as
                | {
                      // 780 obf: bootstrap._sxw
                      method_706: (arg0: number | undefined) => void;

                      // 780 obf: bootstrap._ih
                      method_707: (
                          arg0: DrawableQueueManager,
                          arg1: {
                              // 780 obf: bootstrap._vpt
                              method_735: (arg0: number) => unknown;

                              // 780 obf: bootstrap._rn
                              method_567: () => void;

                              // 780 obf: bootstrap._kff
                              method_703: (arg0: number) => unknown;

                              // 780 obf: bootstrap._vpw
                              method_737: () => unknown[];

                              // 780 obf: bootstrap._vpi
                              method_728: () => unknown;

                              // 780 obf: bootstrap._mce
                              method_174: (
                                  arg0: number,
                                  arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                              ) => void;

                              // 780 obf: bootstrap._mcf
                              method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 780 obf: bootstrap._vox
                              method_723: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpa
                              method_724: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpc
                              method_725: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpe
                              method_726: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpg
                              method_727: (arg0: unknown, arg1: number) => void;
                          },
                          arg2: { method_60: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg3: Float32Array,
                          arg4: boolean
                      ) => void;

                      // 780 obf: bootstrap._dpb
                      method_505: (
                          arg0: {
                              // 780 obf: bootstrap._vpt
                              method_735: (arg0: number) => unknown;

                              // 780 obf: bootstrap._rn
                              method_567: () => void;

                              // 780 obf: bootstrap._kff
                              method_703: (arg0: number) => unknown;

                              // 780 obf: bootstrap._vpw
                              method_737: () => unknown[];

                              // 780 obf: bootstrap._vpi
                              method_728: () => unknown;

                              // 780 obf: bootstrap._mce
                              method_174: (
                                  arg0: number,
                                  arg1?: { field_865: Float32Array; field_866: Float32Array } | { field_863: Float32Array }
                              ) => void;

                              // 780 obf: bootstrap._mcf
                              method_176: (arg0: number, arg1?: { projectionMatrix: Float32Array }) => void;

                              // 780 obf: bootstrap._vox
                              method_723: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpa
                              method_724: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpc
                              method_725: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpe
                              method_726: (arg0: Float32Array, arg1: number) => void;

                              // 780 obf: bootstrap._vpg
                              method_727: (arg0: unknown, arg1: number) => void;
                          },
                          arg1: { method_60: (arg0: Float32Array, arg1: Float32Array) => void },
                          arg2: Float32Array,
                          arg3: boolean
                      ) => void;
                  }
                | undefined;
            var1_2!.method_706(undefined);
        }
        ReflectionManager.method_953(arg3, arg4);
    };

    var75.method_3082 = function method_4943(arg0): boolean {
        const var1 = arg0.method_1100().method_1535();
        const var2 = Math.floor((var1.minPoint[0] as number) / MapConstants.field_949);
        const var3 = Math.floor((var1.minPoint[2] as number) / MapConstants.field_949);
        const var4 = Math.floor((var1.maxPoint[0] as number) / MapConstants.field_949);
        const var5 = Math.floor((var1.maxPoint[2] as number) / MapConstants.field_949);
        let var6 = false;
        let var7: boolean | number = false;
        arg0.method_1421(var7);
        _ttt: for (let var8 = var2; var8 <= var4; ++var8) {
            for (let var9 = var3; var9 <= var5; ++var9) {
                const var10_2 = this.method_1519(var8, var9);
                if (var10_2 === undefined) {
                    continue;
                }
                const var11 = var10_2.method_2608();
                if (var11 === null) {
                    var6 = true;
                    continue;
                }
                const var12 = var11.method_3388();
                if (var12 === null) {
                    var6 = true;
                    continue;
                }
                for (let var13 = 0; var13 < var12.length; ++var13) {
                    const var14 = var12[var13];
                    if (!(var14.patchData as (| { method_574: () => void; method_3375: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_582: () => void; method_707: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_768: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { method_3376: () => unknown }).method_3376()) {
                        var6 = true;
                        continue;
                    }
                    if (!(var14.patchData as (| { method_574: () => void; method_3375: () => { width: number; patchOrigin: number[]; length: number; rotation: unknown }; method_582: () => void; method_707: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: Float32Array, arg5: Float32Array | undefined) => void; method_768: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void; } | undefined) & { hasVisibleSurface: unknown }).hasVisibleSurface) {
                        continue;
                    }
                    const var15 = var14.method_1100().method_1535();
                    const var16 = (
                        method_7711 as ((
                            arg0: {
                                // 780 obf: bootstrap._bzg
                                maxPoint: number[];
                                // 780 obf: bootstrap._bze
                                minPoint: number[];
                            },
                            arg1: typeof var15
                        ) => number) &
                            typeof method_7711
                    )(
                        var1 as {
                            // 780 obf: bootstrap._bzg
                            maxPoint: number[];
                            // 780 obf: bootstrap._bze
                            minPoint: number[];
                        },
                        var15
                    );
                    var7 = +var7 | +(var16 <= MapConstants.field_937 * 20 * MapConstants.field_937 * 20);
                    if (var7) {
                        break _ttt;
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

    method_7711 = (arg0, arg1): number => {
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

    var75.method_3743 = (): void => {
        const var1 = 0xffffffff;
        const var2 = true;
        let var3 = 0;
        const var4 = 256;
        const var5 = var41.method_703(EffectId.field_385);
        if (var5 !== null && (var5 as typeof var5 & { isEnabled: () => unknown }).isEnabled()) {
            const var6 = (var5 as typeof var5 & { method_676: () => unknown }).method_676();
            if (var6 !== null) {
                var22.field_927.method_1224(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var6, var2);
                var3 += 1;
            }
        }
        const var7 = var41.method_703(EffectId.field_291);
        if (var7 !== null && (var7 as typeof var7 & { isEnabled: () => unknown }).isEnabled()) {
            const var8 = (var7 as typeof var7 & { method_693: () => unknown }).method_693();
            if (var8 !== null) {
                var22.field_927.method_228(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var8, var2);
                var3 += 1;
            }
        }
        const var9 = var41.method_703(EffectId.field_395);
        if (var9 !== null && (var9 as typeof var9 & { isEnabled: () => unknown }).isEnabled()) {
            const var10 = (var9 as typeof var9 & { method_632: () => unknown }).method_632();
            if (var10 !== null) {
                var22.field_927.method_1224(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var10, var2);
                var3 += 1;
            }
        }
        const var11 = var41.method_703(EffectId.field_312);
        if (var11 !== null && (var11 as typeof var11 & { isEnabled: () => unknown }).isEnabled()) {
            const var12 = (var11 as typeof var11 & { method_623: () => unknown }).method_623();
            if (var12 !== null) {
                var22.field_927.method_228(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var12, var2);
                var3 += 1;
            }
        }
        const var13 = ReflectionManager.method_955();
        if (var13 !== null) {
            var22.field_927.method_228(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var13, var2);
            var3 += 1;
        }
        const var14 = var41.method_703(EffectId.field_388);
        if (var14 !== null && (var14 as typeof var14 & { isEnabled: () => unknown }).isEnabled()) {
            const var15 = (var14 as typeof var14 & { method_685: () => unknown }).method_685();
            if (var15 !== null) {
                var22.field_927.method_228(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var15, var2);
                var3 += 1;
            }
            const var16 = (var14 as typeof var14 & { method_686: () => unknown }).method_686();
            if (var16 !== null) {
                var22.field_927.method_228(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var16, var2);
                var3 += 1;
            }
            const var17 = (var14 as typeof var14 & { method_687: () => unknown }).method_687();
            if (var17 !== null) {
                var22.field_927.method_228(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var17, var2);
                var3 += 1;
            }
            const var18 = (var14 as typeof var14 & { method_688: () => unknown }).method_688();
            if (var18 !== null) {
                var22.field_927.method_228(var3 * var4, 0, (var3 + 1) * var4, var4, var1, 0, 0, 1, 1, var18, var2);
                var3 += 1;
            }
        }
    };

    function method_4944(arg0: DrawableQueue): void {
        const var1 = arg0.alphaFirstDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaFirstDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4945(arg0: DrawableQueue): void {
        const var1 = arg0.alphaLastDrawList.data;
        for (let var2 = 0; var2 < arg0.alphaLastDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4946(arg0: DrawableQueue): void {
        method_4944(arg0);
        method_4945(arg0);
    }

    function method_4947(arg0: DrawableQueue): void {
        const var1 = arg0.opaqueDrawList.data;
        for (let var2 = 0; var2 < arg0.opaqueDrawList.drawCount; ++var2) {
            (var1[var2] as { execute: () => void }).execute();
        }
    }

    function method_4948(arg0: DrawableQueue, arg1: boolean, arg2: boolean, arg3: boolean): void {
        if (arg1) {
            method_4947(arg0);
        }
        if (arg2) {
            method_4944(arg0);
        }
        if (arg3) {
            method_4945(arg0);
        }
    }

    function method_4949(
        arg0: DrawableQueueManager,
        arg1: {
            // 780 obf: bootstrap._grz
            method_1541: (arg0: number) => unknown;

            // 780 obf: bootstrap._gro
            method_1538: () => {
                mainDraw: unknown;
                method_1422: () => unknown;
                method_1396: () => unknown;
                method_1348: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1416: () => unknown;
                method_1418: () => unknown;
                method_1412: () => number;
                method_707: (
                    arg0: DrawableQueueManager,
                    arg1: ViewTransforms,
                    arg2: unknown,
                    arg3: number,
                    arg4: number | undefined
                ) => void;
            };

            // 780 obf: bootstrap._gsr
            method_1533: () => unknown;

            // 780 obf: bootstrap._gst
            method_1547: (arg0: unknown) => void;

            // 780 obf: bootstrap._grp
            method_1539: () => unknown;

            // 780 obf: bootstrap._gri
            method_1091: () => unknown[];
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
        if (arg1.method_1541(arg7) !== arg2) {
            return;
        }
        const var1 = arg1.method_1538();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_2623(var1.method_1422(), var1.method_1396(), arg9)) {
            const var2 = arg1.method_1533();
            arg1.method_1547(arg4.field_1135);
            var1.method_1348(arg2, var2, arg5, arg6, arg8);
            if (var1.method_1416() && var1.method_1418()) {
                const var3 = var1.method_1412();
                arg0.drawEyeDepth = arg1.method_1539() as number;
                if ((var3 & DrawableSortFlags.field_1280) !== 0) {
                    const var4 = var1.method_1412();
                    arg0.field_3938 = DrawableQueue.field_3932.field_3934;
                    var1.method_707(
                        arg0,
                        arg4,
                        var2,
                        arg8,
                        (var4 & DrawableSortFlags.field_1281) === DrawableSortFlags.field_1281 ? undefined : AlphaMode.field_925
                    );
                } else if ((var3 & DrawableSortFlags.field_1279) !== 0) {
                    arg0.field_3938 = DrawableQueue.field_3932.field_3933;
                    var1.method_707(arg0, arg4, var2, arg8, AlphaMode.field_925);
                }

                if ((var3 & DrawableSortFlags.field_1278) !== 0) {
                    arg0.field_3938 = DrawableQueue.field_3932.field_923;
                    var1.method_707(arg0, arg4, var2, arg8, AlphaMode.field_923);
                }
            }
        }
        const var5 = arg1.method_1091();
        if (var5 !== undefined) {
            for (let var6 = 0; var6 < var5.length; var6++) {
                method_4949(
                    arg0,
                    var5[var6] as {
                        // 780 obf: bootstrap._grz
                        method_1541: (arg0: number) => unknown;

                        // 780 obf: bootstrap._gro
                        method_1538: () => {
                            mainDraw: unknown;
                            method_1422: () => unknown;
                            method_1396: () => unknown;
                            method_1348: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1416: () => unknown;
                            method_1418: () => unknown;
                            method_1412: () => number;
                            method_707: (
                                arg0: DrawableQueueManager,
                                arg1: ViewTransforms,
                                arg2: unknown,
                                arg3: number,
                                arg4: number | undefined
                            ) => void;
                        };

                        // 780 obf: bootstrap._gsr
                        method_1533: () => unknown;

                        // 780 obf: bootstrap._gst
                        method_1547: (arg0: unknown) => void;

                        // 780 obf: bootstrap._grp
                        method_1539: () => unknown;

                        // 780 obf: bootstrap._gri
                        method_1091: () => unknown[];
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

    method_7712 = (arg0, arg1): number => {
        if (arg0.priority !== arg1.priority) {
            return arg0.priority - arg1.priority;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_793 !== arg1.field_793) {
            return arg0.field_793 - arg1.field_793;
        }
        return arg0.drawEyeDepth - arg1.drawEyeDepth;
    };

    method_7713 = (arg0, arg1): number => {
        if (arg0.drawEyeDepth !== arg1.drawEyeDepth) {
            return arg0.drawEyeDepth - arg1.drawEyeDepth;
        }
        if (arg0.field_910 !== arg1.field_910) {
            return arg0.field_910 - arg1.field_910;
        }
        if (arg0.field_909 !== arg1.field_909) {
            return arg0.field_909 - arg1.field_909;
        }
        if (arg0.field_911 !== arg1.field_911) {
            return arg0.field_911 - arg1.field_911;
        }
        if (arg0.shaderTypeID !== arg1.shaderTypeID) {
            return arg0.shaderTypeID - arg1.shaderTypeID;
        }
        if (arg0.field_793 !== arg1.field_793) {
            return arg0.field_793 - arg1.field_793;
        }
        return 0;
    };

    function method_4950(arg0: DrawableQueue): void {
        arg0.opaqueDrawList.data.length = arg0.opaqueDrawList.drawCount;
        (arg0.opaqueDrawList.data.sort as ((arg0: typeof method_7712) => unknown[]) & typeof arg0.opaqueDrawList.data.sort)(method_7712);
        arg0.alphaFirstDrawList.data.length = arg0.alphaFirstDrawList.drawCount;
        (arg0.alphaFirstDrawList.data.sort as ((arg0: typeof method_7713) => unknown[]) & typeof arg0.alphaFirstDrawList.data.sort)(
            method_7713
        );
        arg0.alphaLastDrawList.data.length = arg0.alphaLastDrawList.drawCount;
        (arg0.alphaLastDrawList.data.sort as ((arg0: typeof method_7713) => unknown[]) & typeof arg0.alphaLastDrawList.data.sort)(
            method_7713
        );
    }

    function method_4951(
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
            method_4949 as ((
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
                typeof method_4949
        )(arg0, var1.method_2792(), arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }

    const method_7714 = (arg0: GraphNode, arg1: GraphNode): number => {
        return arg0.method_1539() - arg1.method_1539();
    };

    method_7715 = (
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
                method_7716 as ((
                    arg0_2: typeof arg0,
                    arg1: GraphNode | undefined,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof method_7716
            )(arg0, var1.method_2792(), arg2, arg3, arg4, arg5, arg6, arg7);
        }
        if (arg9) {
            var127.length = var128;
            (
                var127.sort as ((arg0: typeof method_7714) => {
                    method_1538: () => { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void };
                    method_1533: () => unknown;
                }[]) &
                    typeof var127.sort
            )(method_7714);
            for (let var1_2 = 0; var1_2 < var128; var1_2++) {
                var127[var1_2].method_1538().mainDraw(arg2, var127[var1_2].method_1533(), arg6, AlphaMode.field_925);
            }
            var128 = 0;
        }
        if (arg10) {
            var129.length = var130;
            (
                var129.sort as ((arg0: typeof method_7714) => (
                    | {
                          method_1538: () =>
                              | { method_1412: () => number }
                              | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void };
                          method_1533: () => unknown;
                      }
                    | undefined
                )[]) &
                    typeof var129.sort
            )(method_7714);
            for (let var2 = 0; var2 < var130; var2++) {
                const var3 = (
                    var129[var2]!.method_1538() as (
                        | { method_1412: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { method_1412: () => unknown }
                ).method_1412();
                (
                    var129[var2]!.method_1538() as (
                        | { method_1412: () => number }
                        | { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                    ) & { mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number | undefined) => void }
                ).mainDraw(
                    arg2,
                    var129[var2]!.method_1533(),
                    arg6,
                    ((var3 as number) & DrawableSortFlags.field_1281) === DrawableSortFlags.field_1281 ? undefined : AlphaMode.field_925
                );
            }
            var130 = 0;
        }
    };

    const method_7716 = (
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._grz
            method_1541: (arg0: number) => unknown;

            // 780 obf: bootstrap._gro
            method_1538: () => {
                mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                method_1422: () => unknown;
                method_1396: () => unknown;
                method_1348: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                method_1416: () => unknown;
                method_1418: () => unknown;
                method_1412: () => number;
            };

            // 780 obf: bootstrap._gsr
            method_1533: () => unknown;

            // 780 obf: bootstrap._gst
            method_1547: (arg0: unknown) => void;

            // 780 obf: bootstrap._gri
            method_1091: () => unknown[];
        },
        arg2: ViewTransforms,
        arg3: Float32Array,
        arg4: Float32Array,
        arg5: number,
        arg6: number,
        arg7: number
    ) => {
        if (arg1.method_1541(arg5) !== arg0) {
            return;
        }
        const var1 = arg1.method_1538();
        if (var1 !== undefined && var1.mainDraw !== undefined && !LinkMapConstants.method_2623(var1.method_1422(), var1.method_1396(), arg7)) {
            const var2 = arg1.method_1533();
            arg1.method_1547(arg2.field_1135);
            var1.method_1348(arg0, var2, arg3, arg4, arg6);
            if (var1.method_1416() && var1.method_1418()) {
                const var3 = var1.method_1412();
                if ((var3 & DrawableSortFlags.field_1280) !== 0) {
                    var129[var130++] = arg1;
                } else if ((var3 & DrawableSortFlags.field_1279) !== 0) {
                    var127[var128++] = arg1;
                }

                if ((var3 & DrawableSortFlags.field_1278) !== 0) {
                    var1.mainDraw(arg2, var2, arg6, AlphaMode.field_923);
                }
            }
        }
        const var4 = arg1.method_1091();
        if (var4 !== undefined) {
            for (let var5 = 0; var5 < var4.length; var5++) {
                method_7716(
                    arg0,
                    var4[var5] as {
                        // 780 obf: bootstrap._grz
                        method_1541: (arg0: number) => unknown;

                        // 780 obf: bootstrap._gro
                        method_1538: () => {
                            mainDraw: (arg0: ViewTransforms, arg1: unknown, arg2: number, arg3: number) => void;
                            method_1422: () => unknown;
                            method_1396: () => unknown;
                            method_1348: (arg0: unknown, arg1: unknown, arg2: Float32Array, arg3: Float32Array, arg4: number) => void;
                            method_1416: () => unknown;
                            method_1418: () => unknown;
                            method_1412: () => number;
                        };

                        // 780 obf: bootstrap._gsr
                        method_1533: () => unknown;

                        // 780 obf: bootstrap._gst
                        method_1547: (arg0: unknown) => void;

                        // 780 obf: bootstrap._gri
                        method_1091: () => unknown[];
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

    method_7717 = (arg0, arg1: number, arg2: number): void => {
        const var1 = var59!.method_3689();
        if (var1 !== null) {
            const var2 = (var1 as typeof var1 & { method_3674: (arg0: number, arg1: number) => class_22 }).method_3674(
                Math.floor((arg0.field_953[0] / MapConstants.field_950) % MapConstants.field_935),
                Math.floor((arg0.field_953[2] / MapConstants.field_950) % MapConstants.field_935)
            );
            if (var2 !== null && (var2 !== var71 || var72)) {
                method_7718(var2, var71 === undefined, arg1, arg2);
                var71 = var2 as {
                    // 780 obf: bootstrap._fxf
                    method_3664: () => boolean;

                    // 780 obf: bootstrap._fxu
                    method_3673: (
                        arg0: {
                            method_536: (arg0: unknown) => boolean;
                            method_537: (arg0: unknown) => {
                                method_497: (arg0: unknown) => unknown;
                                method_501: (arg0: unknown) => unknown;
                            };
                            method_541: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number
                            ) => { g4: () => unknown; method_69: () => unknown; g1: () => unknown };
                        },
                        arg1: undefined
                    ) => unknown;

                    // 780 obf: bootstrap._fxe
                    method_3663: (
                        arg0: unknown,
                        arg1: {
                            method_536: (arg0: unknown) => boolean;
                            method_537: (arg0: unknown) => {
                                method_497: (arg0: unknown) => unknown;
                                method_501: (arg0: unknown) => unknown;
                            };
                            method_541: (arg0: unknown, arg1: unknown) => unknown;
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: number
                            ) => { g4: () => unknown; method_69: () => unknown; g1: () => unknown };
                        }
                    ) => unknown;

                    // 780 obf: bootstrap._fwv
                    method_3659: () => number;

                    // 780 obf: bootstrap._fxc
                    method_2548: (arg0: unknown) => void;
                };
                var72 = false;
            }
        }
        if (var76 === null) {
            let var3: unknown = undefined;
            if (var42 !== undefined) {
                var3 = var42.method_3713();
            }
            var76 = (
                var71.method_3673 as ((arg0: typeof var23, arg1: typeof var3) => ReturnType<typeof var71.method_3673>) &
                    typeof var71.method_3673
            )(var23, var3);
            if (var76 !== null) {
                const var4 = var41.method_703(EffectId.field_387);
                (var4 as { method_690: (arg0: {} | undefined) => void }).method_690(var76);
            }
        }
        if (var77 === null) {
            var77 = (
                var71.method_3663 as ((arg0: typeof var24, arg1: typeof var23) => ReturnType<typeof var71.method_3663>) &
                    typeof var71.method_3663
            )(var24, var23) as null | undefined;
            if (var77 !== null) {
                const var5 = var41.method_703(EffectId.field_391);
                (var5 as { method_705: (arg0: unknown, arg1: number) => void }).method_705(var77, var27);
            }
        }
        var15(arg1, arg2);
    };

    const method_7718 = (arg0: class_22, arg1: boolean, arg2: number, arg3: number): void => {
        let var1 = var27;
        if (arg1) {
            var1 = 0;
        }
        const var2 = arg0.method_3658();
        var41.method_723(
            new Float32Array([((var2 >> 24) & 255) / 255, ((var2 >> 16) & 255) / 255, ((var2 >> 8) & 255) / 255, (var2 & 255) / 255]),
            var1
        );
        const var3 = arg0.method_824();
        let var4 = arg0.method_3655();
        var4 = (0.7 + 0.3) * var4;
        var41.method_724(
            new Float32Array([
                (((var3 >> 24) & 255) / 255) * var4,
                (((var3 >> 16) & 255) / 255) * var4,
                (((var3 >> 8) & 255) / 255) * var4
            ]),
            var1
        );
        const var5 = arg0.method_3656();
        var41.method_725(
            new Float32Array([
                (((var3 >> 24) & 255) / 255) * var5,
                (((var3 >> 16) & 255) / 255) * var5,
                (((var3 >> 8) & 255) / 255) * var5
            ]),
            var1
        );
        const var6 = arg0.method_3657();
        var41.method_726(
            new Float32Array([
                (((var3 >> 24) & 255) / 255) * var6,
                (((var3 >> 16) & 255) / 255) * var6,
                (((var3 >> 8) & 255) / 255) * var6
            ]),
            var1
        );
        const var7 = arg0.method_3654();
        var41.method_727(var7, var1);
        const var8 = var41.method_703(EffectId.field_386);
        (var8 as { method_578: (arg0: Float32Array<ArrayBuffer>, arg1: number) => void }).method_578(new Float32Array([0, 0, 0, 0]), var1);
        (var8 as { method_577: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_577(
            LODConstants.method_2274(arg0.method_3659(), arg2, arg3),
            var1
        );
        let var9: unknown = undefined;
        if (var42 !== undefined) {
            var9 = var42.method_3713();
        }
        var76 = (
            arg0.method_3673 as ((arg0_2: typeof var23, arg1: typeof var9) => ReturnType<typeof arg0.method_3673>) & typeof arg0.method_3673
        )(var23, var9);
        if (var76 !== null && var76 !== undefined) {
            const var10 = var41.method_703(EffectId.field_387);
            (var10 as { method_690: (arg0: {}) => void }).method_690(var76);
        }
        const var11 = var41.method_703(EffectId.field_388);
        (var11 as { method_689: (arg0: unknown[], arg1: number) => void }).method_689(
            [arg0.method_3662(), arg0.method_3661(), arg0.method_3660()],
            var1
        );
        const var12 = var41.method_703(EffectId.field_389);
        (var12 as { method_720: (arg0: unknown[], arg1: number) => void }).method_720(
            [arg0.method_3665(), arg0.method_3666(), arg0.method_3667(), arg0.method_3668(), arg0.method_3669()],
            var1
        );
        const var13 = var41.method_703(EffectId.field_390);
        (var13 as { method_700: (arg0: unknown, arg1: unknown, arg2: number) => void }).method_700(
            arg0.method_3670(),
            arg0.method_3671(),
            var1
        );
        var77 = arg0.method_3663(var24, var23) as null | undefined;
        if (var77 !== null) {
            const var14 = var41.method_703(EffectId.field_391);
            (var14 as { method_705: (arg0: unknown, arg1: number) => void }).method_705(var77, var1);
        }
    };

    var75.method_3744 = (arg0: number, arg1: number): void => {
        const var1 = var41.method_703(EffectId.field_386);
        if (var71 !== undefined) {
            (var1 as { method_577: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_577(
                LODConstants.method_2274(var71.method_3659(), arg0, arg1),
                var27
            );
        } else {
            (var1 as { method_577: (arg0: number | Float32Array<ArrayBufferLike>, arg1: number) => void }).method_577(
                LODConstants.method_2274(0, arg0, arg1),
                var27
            );
        }
    };
    var15 = var75.method_3744;

    // 780 obf: bootstrap.bmu._tty
    var75.method_3745 = (arg0: unknown): void => {
        if (var71 !== undefined) {
            var71.method_2548(arg0);
            var77 = null;
        }
    };

    // 780 obf: bootstrap.bmu._ihz
    var75.method_1551 = (arg0: unknown, arg1: number, arg2: number[]): number => {
        return method_7719(arg0, arg2, arg1);
    };
    method_7719 = (arg0: unknown, arg1: number[], arg2: number) => {
        var47 = -1;
        var48 = -1;
        var49 = -1;
        var50 = -1;
        if (var40 === null && var23.method_536(Js5Archive.field_889)) {
            const var1 = var23.method_537(Js5Archive.field_889);
            const var2 = var1.method_497(var39.method_2833() + '_staticelements');
            if (var2 !== undefined) {
                const var3 = var23.method_541(Js5Archive.field_889, var2);
                if (var3) {
                    const var4 = var1.method_501(var2);
                    var40 = new Array<{ field_1494: CoordGrid; field_3074: unknown; members: boolean }>(var4.length);
                    for (let var5 = 0; var5 < var4.length; var5++) {
                        const var6 = var23.getFile(Js5Archive.field_889, var2, var4[var5], Js5FetchPriority.field_574);
                        var40[var5] = {
                            field_1494: new CoordGrid(var6.g4()),
                            field_3074: var6.method_69(),
                            members: var6.g1() === 1
                        };
                    }
                }
            } else {
                var40 = new Array<{ field_1494: CoordGrid; field_3074: unknown; members: boolean }>(0);
            }
        }
        const var7 = Math.floor(arg1[0] / MapConstants.field_950);
        const var8 = Math.floor(arg1[2] / MapConstants.field_950);
        let var9 = false;
        if (var7 !== var61 || var8 !== var62) {
            var9 = true;
            if (var67 === undefined) {
                var67 = Date.now();
            }
            if (var66 === undefined) {
                var66 = Date.now();
            }
        }
        var61 = var7;
        var62 = var8;
        const var10 = 9;
        let var11 = var10;
        if (var81) {
            var11 = 99999;
        }
        let var12: boolean = true;
        const var13 = Math.floor(arg1[0] / MapConstants.field_949) - var43;
        const var14 = Math.floor(arg1[2] / MapConstants.field_949) - var44;
        const var15 = LODConstants.method_2268();
        let var16 = 0;
        if (var15 === LODLevel.field_537) {
            var16 = Math.floor(LODConstants.method_2275() / MapConstants.field_949);
        } else if (var15 === LODLevel.HIGH) {
            var16 = Math.floor(LODConstants.method_2276() / MapConstants.field_949);
        } else if (var15 === LODLevel.field_538) {
            var16 = Math.floor(LODConstants.method_2277() / MapConstants.field_949);
        } else if (var15 === LODLevel.LOW) {
            var16 = Math.floor(LODConstants.method_2278() / MapConstants.field_949);
        } else if (var15 === LODLevel.field_539) {
            var16 = Math.floor(
                (LODConstants.getDistanceForMin as ((arg0: number) => number) & typeof LODConstants.getDistanceForMin)(arg1[1]) /
                    MapConstants.field_949
            );
        }

        if (method_7699()) {
            var16 = Math.max(var55, var56);
        }
        if (var16 < 1) {
            var16 = 1;
        }
        var12 = var13 >= 0 && var13 <= var55 && var14 >= 0 && var14 <= var56;
        if (var13 >= 0 && var13 <= var55 && var14 >= 0 && var14 <= var56) {
            if (!method_7720(var13, var14, arg0, var22, var23, var24, var25, arg1, 0, var16, var43 + var13, var44 + var14, var9, arg2)) {
                var12 = false;
                var11--;
            }
            var59 = var58![var13][var14];
            var60[0] = var13 + var43;
            var60[1] = var14 + var44;
        }
        if (var12 && var66 !== undefined) {
            {
                const var17_2 = 'Centre map square build took: ' + (Date.now() - var66) + 'ms';
                const var18: {
                    // 780 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 780 obf: bootstrap.textContent
                            textContent: string;
                        };
                    }
                ).getElementById('lastcentrebuildtime');
                if (var18 !== null) {
                    var18.textContent = var17_2;
                }
            }
            var66 = undefined;
        }
        var47 = var13 - var16;
        var48 = var13 + var16;
        var49 = var14 - var16;
        var50 = var14 + var16;
        _tue: for (let var19 = 1; var19 <= var16; var19++) {
            let var20 = var13 - var19;
            if (var20 < 0) {
                var20 = 0;
            }
            let var21 = var13 + var19;
            if (var21 > var55) {
                var21 = var55;
            }
            let var22_2 = var14 - var19 + 1;
            if (var22_2 < 0) {
                var22_2 = 0;
            }
            let var23_2 = var14 + var19 - 1;
            if (var23_2 > var56) {
                var23_2 = var56;
            }
            if (var14 + var19 >= 0 && var14 + var19 <= var56) {
                for (let var24_2 = var20; var24_2 <= var21; var24_2++) {
                    if (!method_7720(var24_2, var14 + var19, arg0, var22, var23, var24, var25, arg1, var19, var16, var43 + var13, var44 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tue;
                        }
                    }
                }
            }
            if (var14 - var19 >= 0 && var14 - var19 <= var56) {
                for (let var25_2 = var20; var25_2 <= var21; var25_2++) {
                    if (!method_7720(var25_2, var14 - var19, arg0, var22, var23, var24, var25, arg1, var19, var16, var43 + var13, var44 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tue;
                        }
                    }
                }
            }
            if (var13 + var19 >= 0 && var13 + var19 <= var55) {
                for (let var26 = var22_2; var26 <= var23_2; var26++) {
                    if (!method_7720(var13 + var19, var26, arg0, var22, var23, var24, var25, arg1, var19, var16, var43 + var13, var44 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tue;
                        }
                    }
                }
            }
            if (var13 - var19 >= 0 && var13 - var19 <= var55) {
                for (let var27 = var22_2; var27 <= var23_2; var27++) {
                    if (!method_7720(var13 - var19, var27, arg0, var22, var23, var24, var25, arg1, var19, var16, var43 + var13, var44 + var14, var9, arg2)) {
                        var11--;
                        if (var11 === 0) {
                            break _tue;
                        }
                    }
                }
            }
        }
        for (let var28 = var50 + 1; var28 <= var54; var28++) {
            for (let var29 = var51; var29 <= var52; var29++) {
                if (var29 >= 0 && var28 >= 0 && var29 <= var55 && var28 <= var56) {
                    method_7721(var58![var29][var28]);
                    var58![var29][var28] = undefined;
                }
            }
        }
        for (let var30 = var49 - 1; var30 >= var53; var30--) {
            for (let var31 = var51; var31 <= var52; var31++) {
                if (var31 >= 0 && var30 >= 0 && var31 <= var55 && var30 <= var56) {
                    method_7721(var58![var31][var30]);
                    var58![var31][var30] = undefined;
                }
            }
        }
        for (let var32 = var48 + 1; var32 <= var52; var32++) {
            for (let var33 = var53; var33 <= var54; var33++) {
                if (var32 >= 0 && var33 >= 0 && var32 <= var55 && var33 <= var56) {
                    method_7721(var58![var32][var33]);
                    var58![var32][var33] = undefined;
                }
            }
        }
        for (let var34 = var47 - 1; var34 >= var51; var34--) {
            for (let var35 = var53; var35 <= var54; var35++) {
                if (var34 >= 0 && var35 >= 0 && var34 <= var55 && var35 <= var56) {
                    method_7721(var58![var34][var35]);
                    var58![var34][var35] = undefined;
                }
            }
        }
        var51 = var47;
        var52 = var48;
        var53 = var49;
        var54 = var50;
        let var36 = 0;
        let var37 = 0;
        let var38 = 0;
        for (let var39_2 = var47; var39_2 <= var48; var39_2++) {
            for (let var40_2 = var49; var40_2 <= var50; var40_2++) {
                if (var39_2 >= 0 && var40_2 >= 0 && var39_2 <= var55 && var40_2 <= var56) {
                    const var41 = var58![var39_2][var40_2];
                    if (var41 !== undefined) {
                        var36++;
                        if (var41.method_1404()) {
                            var37++;
                        } else if (var41.method_1400() <= LODLevel.field_538) {
                            var38++;
                        }
                    }
                }
            }
        }
        var81 = false;
        if (method_7699()) {
            var78!.field_1067 = false;
        }
        if (var11 === var10 && var67 !== undefined) {
            {
                const var42 = 'All map squares build took: ' + (Date.now() - var67) + 'ms';
                const var43_2: {
                    // 780 obf: bootstrap.textContent
                    textContent: string;
                } = (
                    DebugMonitor.document as {
                        getElementById: (arg0: string) => {
                            // 780 obf: bootstrap.textContent
                            textContent: string;
                        };
                    }
                ).getElementById('lastmapbuildtime');
                if (var43_2 !== null) {
                    var43_2.textContent = var42;
                }
            }
            var67 = undefined;
        }
        if (var36 === 0) {
            return 0;
        } else {
            return ((var37 + var38 / 2) / var36) * 100;
        }
    };

    const method_7720 = (
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._lqv
            method_1268: () => unknown;

            // 780 obf: bootstrap._luh
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: unknown) => Framebuffer;

            // 780 mapped synthetic member
            getSceneScale: (arg0: number, arg1: number, arg2: unknown) => number;

            // 780 obf: bootstrap._lst
            getCanvasWidth: () => number;

            // 780 obf: bootstrap._lsv
            getCanvasHeight: () => number;

            // 780 obf: bootstrap._lum
            bindOnscreenFramebuffer: (arg0: { method_1260: (arg0: null) => void } | null) => void;

            // 780 obf: bootstrap._ltd
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap._lsx
            method_769: () => void;

            // 780 obf: bootstrap._lti
            method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: bootstrap._lsz
            method_770: () => void;

            // 780 obf: bootstrap._luj
            method_1285: (arg0: null, arg1: null, arg2: boolean, arg3: number, arg4: number[], arg5: number[]) => void;

            // 780 obf: bootstrap._lqx
            method_628: () => unknown;
            // 780 obf: bootstrap._lsp
            field_927: {
                method_1224: (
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
                method_228: (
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
            // 780 obf: bootstrap._srb
            method_536: (arg0: unknown) => boolean;

            // 780 obf: bootstrap._srd
            method_537: (arg0: unknown) => { method_497: (arg0: string) => unknown; method_501: (arg0: unknown) => unknown[] };

            // 780 obf: bootstrap._sri
            method_541: (arg0: unknown, arg1: unknown) => unknown;

            // 780 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: number
            ) => { g4: () => number; method_69: () => unknown; g1: () => number };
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

        let var2 = var58![arg0][arg1];
        if (var2 === undefined) {
            var1_2 = new GraphNode();
            let var3: { level: number; zoneX: number; zoneZ: number; zoneAngle: number }[][][] | undefined = undefined;
            if (var65 !== undefined) {
                var3 = method_7702(var65, var43 + arg0, var44 + arg1);
            }
            var2 = var58![arg0][arg1] = new (
                MapSquare as (new (
                    arg0: typeof var1_2,
                    arg1: GraphNode | undefined,
                    arg2: typeof var75,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var3
                ) => MapSquare) &
                    typeof MapSquare
            )(var1_2, var1.method_2792(), var75, var43 + arg0, var44 + arg1, var3);
            var1_2.method_1537(var2);
            var33[0] = (var43 + arg0) * MapConstants.field_949;
            var33[1] = 0;
            var33[2] = (var44 + arg1) * MapConstants.field_949;
            var1_2.method_1486(var33);
            (var1.method_2792()!.method_1092 as ((arg0: typeof var1_2) => void) & typeof GraphNode.prototype.method_1092)(var1_2);
            if (method_7699()) {
                var2.method_3708(arg3, arg0, arg1);
            }
        }
        var1_2 = var2.method_1100() as GraphNode;
        const var4 = var1_2.method_1535();
        let var5: number;
        if (method_7699()) {
            (var37 as { method_1022: (arg0: unknown) => void }).method_1022(var4);
            var37.scale(2);
            const var6 = var83[1] * var83[1];
            const var7 = !var87.method_1028(var37 as { method_1019: () => Float32Array; method_1020: () => Float32Array });
            var5 = LODConstants.getWorldMapLODForDistance(var6, var7);
        } else {
            var5 = LODConstants.getLODForDistance((var4 as { method_1034: (arg0: number[]) => number }).method_1034(arg7));
        }
        var2.method_1403(var5);
        if (!var2.method_1404() || arg12 || var81 || (method_7699() && var78!.field_1067 === true)) {
            const var8 = var2.method_1470(
                arg2,
                arg3,
                arg4,
                arg5,
                arg6,
                var26,
                arg7,
                arg8,
                arg9,
                arg10,
                arg11,
                arg13,
                var68!.field_1690,
                var78
            );
            if (var8 && method_7699()) {
                var1_2.method_46(var33);
                var80.push({
                    field_3220: var2,
                    field_3221: var33[0],
                    field_3222: var33[2]
                });
                var2.method_3709();
            }
            return var8;
        } else {
            return true;
        }
    };

    method_7721 = (arg0?: MapSquare): void => {
        if (arg0 !== undefined) {
            arg0.method_607();
            const var1_2 = arg0.method_1100();
            (var1.method_2792()!.removeChild as (arg0: typeof var1_2) => void)(var1_2);
        }
    };

    // 780 obf: bootstrap.bmu._tul
    var75.method_3746 = (
        arg0: unknown,
        arg1: unknown,
        arg2: ({ method_1408: () => { method_741: (arg0: unknown, arg1: unknown) => unknown } } | undefined)[]
    ): void => {
        for (let var1 = 0; var1 < var136; var1++) {
            const var2 = var135[var1]!.method_1408();
            if (var2.method_741(arg0, arg1)) {
                arg2.push(var135[var1]);
            }
        }
    };

    // 780 obf: bootstrap.bmu._tun
    var75.method_3053 = (
        arg0: {
            // 780 obf: bootstrap._gqs
            field_953: Float32Array;
            // 780 obf: bootstrap.level
            level: unknown;
        },
        arg1: { method_3678: (arg0: Float32Array) => number }[],
        arg2: unknown
    ): number => {
        let var1 = arg0.field_953;
        if (arg2) {
            var1 = var83;
        }
        const var2 = Math.floor(var1[0] / MapConstants.field_949) - var43;
        const var3 = Math.floor(var1[2] / MapConstants.field_949) - var44;
        if (var58 === undefined) {
            return 0;
        }
        if (var2 < 0 || var2 >= var58.length) {
            return 0;
        }
        if (var3 < 0 || var3 >= var58[var2].length) {
            return 0;
        }
        let var4 = 0;
        let var5 = var2;
        let var6 = var2;
        if (var1[0] % MapConstants.field_949 > MapConstants.field_949 - MapConstants.field_937 * 8) {
            var6++;
        } else if (var1[0] % MapConstants.field_949 < MapConstants.field_937 * 8) {
            var5--;
        }

        let var7 = var3;
        let var8 = var3;
        if (var1[2] % MapConstants.field_949 > MapConstants.field_949 - MapConstants.field_937 * 8) {
            var8++;
        } else if (var1[2] % MapConstants.field_949 < MapConstants.field_937 * 8) {
            var7--;
        }

        for (let var9 = var5; var9 <= var6; var9++) {
            for (let var10 = var7; var10 <= var8; var10++) {
                if (var9 < 0 || var9 >= var58.length) {
                    continue;
                }
                if (var10 < 0 || var10 >= var58[var9].length) {
                    continue;
                }
                const var11 = var58[var9][var10];
                if (var11 === undefined || var11.method_1402() > LODLevel.LOW || var11.method_1402() > LODConstants.method_2268()) {
                    continue;
                }
                const var12 = var11.method_3688();
                if (var12 === null) {
                    return -1;
                }
                for (let var13 = 0; var13 < var12.length; var13++) {
                    if ((method_7722 as ((arg0: typeof arg1, arg1_2: number, arg2_2: unknown, arg3: unknown, arg4: typeof var1, arg5: typeof arg2) => boolean) & typeof method_7722)(arg1, var4, var12[var13], arg0.level, var1, arg2)) {
                        var4++;
                    }
                }
            }
        }
        return var4;
    };
    method_7722 = (
        arg0: { method_3678: (arg0: Float32Array) => number }[],
        arg1: number,
        arg2,
        arg3: unknown,
        arg4: Float32Array,
        arg5: unknown
    ) => {
        if (!arg2.method_3130(arg3)) {
            return false;
        }
        let var1: number;
        if (arg5) {
            var1 = arg2.method_3678(var83);
            if (var1 >= (MapConstants.field_949 / 2) * (MapConstants.field_949 / 2)) {
                return false;
            }
            if (!var87.method_1028(arg2.method_1058() as { method_1019: () => Float32Array; method_1020: () => Float32Array })) {
                return false;
            }
        } else {
            var1 = arg2.method_3677(arg4);
            if (var1 === -1) {
                return false;
            }
        }
        if (arg1 === arg0.length) {
            let var2 = 0;
            let var3 = 0;
            for (let var4 = 0; var4 < arg1; var4++) {
                const var5 = arg0[var4].method_3678(arg4);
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

    var75.method_3488 = (arg0?: number[]) => {
        if (arg0 === undefined) {
            return undefined;
        } else {
            const var1 = new Array<undefined>(0);
            for (let var2 = 0; var2 < arg0.length; var2++) {
                const var3 = var74[arg0[var2]];
                if (var3 !== undefined) {
                    (var1.push as ((arg0: typeof var3) => number) & typeof var1.push)(var3);
                }
            }
            return var1;
        }
    };

    method_7723 = (arg0) => {
        const var1 = arg0.method_1538();
        if (var1 !== undefined && var1.method_604() === EntityType.field_1446) {
            arg0.method_46(var33);
            (
                var80.push as ((arg0: { field_3220: { method_604: () => number }; field_3221: number; field_3222: number }) => number) &
                    typeof var80.push
            )({
                field_3220: var1,
                field_3221: var33[0],
                field_3222: var33[2]
            });
            return;
        }
        const var2 = arg0.method_1091();
        if (var2 !== undefined) {
            for (let var3 = 0; var3 < var2.length; var3++) {
                method_7723(
                    var2[var3] as {
                        // 780 obf: bootstrap._gro
                        method_1538: () => { method_604: () => number };

                        // 780 obf: bootstrap._gsh
                        method_46: (arg0: Float32Array) => void;

                        // 780 obf: bootstrap._gri
                        method_1091: () => unknown[];
                    }
                );
            }
        }
    };
    return var75;
};

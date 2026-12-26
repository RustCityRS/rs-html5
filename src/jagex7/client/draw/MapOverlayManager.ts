import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapElementType } from '../../game/runetek5/config/meltype/MapElementType';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_62 } from '../../unidentified/class_62';
import { MapConstants } from '../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { LocShape } from '../../game/runetek5/config/loctype/LocShape';
import { MapElementHorizontalAlignment } from '../../game/runetek5/config/meltype/MapElementHorizontalAlignment';
import { MapElementVerticalAlignment } from '../../game/runetek5/config/meltype/MapElementVerticalAlignment';
import { LODLevel } from '../../game/runetek5/lod/LODLevel';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';
import { EffectList } from '../../graphics/runetek7/effects/EffectList';
import { EffectType } from '../../graphics/runetek7/effects/EffectType';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { ShaderElement } from '../../graphics/runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../graphics/runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../graphics/runetek7/materials/textures/TextureUnits';
import { RGBAImage } from '../../image/RGBAImage';
import { AABB } from '../../math/primitives/AABB';

// 855 obf: bootstrap.bqe.Q
let method_5042: () => void;
// 855 obf: bootstrap.bqe.z
let method_5043: (
    arg0: number | null | undefined,
    arg1: {
        field_3797: number;
        field_3794: {
            method_3209: () => boolean;
            method_1144: () => unknown;
            method_3704: () => number;
            method_3212: () => unknown;
            method_3213: () => unknown;
            method_3205: () => unknown;
            method_3705: () => number;
            method_3706: () => number;
            method_3707: () => unknown;
            method_3708: () => unknown;
            method_3702: () => number;
            method_3703: () => number;
            method_1379: () => unknown;
        };
        field_3795: boolean;
        field_3798: boolean;
        field_3799: boolean;
        field_3800: number;
        field_3801: boolean;
        field_432: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
        field_3422: number;
        field_3423: number;
        field_3796: boolean;
        field_3802: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
        field_3803: { method_233: () => boolean; method_204: () => unknown };
        field_3424: { x: number | undefined; y: number; field_1636: number | undefined; materialRgba: number }[] | undefined;
        field_664: WebGLBuffer | null;
        field_665: WebGLBuffer | null;
        field_3804: number[] | undefined;
        field_3805: number;
        field_3806: { texture: { method_101: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => void;
// 855 obf: bootstrap.bqe.B
let method_5044: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 855 obf: bootstrap.bqe.J
let method_5045: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 855 obf: bootstrap._qvu
        field_3788: undefined;
        // 855 obf: bootstrap._qvo
        field_3424: { field_3195: number; x: number | undefined; field_1636: number | undefined; y: number; materialRgba: number }[];
        // 855 obf: bootstrap._qvp
        field_3804: number[];
        // 855 obf: bootstrap._qvr
        field_3798: boolean;
        // 855 obf: bootstrap._qvs
        field_3799: boolean;
        // 855 obf: bootstrap._qum
        field_3797: number;
        // 855 obf: bootstrap._qvi
        field_3810: number;
        // 855 obf: bootstrap._qvc
        field_3811: number;
        // 855 obf: bootstrap._qve
        field_3812: number;
        // 855 obf: bootstrap._qvg
        field_3813: number | undefined;
        // 855 obf: bootstrap._qvh
        field_3814: number | undefined;
        // 855 obf: bootstrap._qvk
        field_3815: number;
        // 855 obf: bootstrap._qwa
        field_3816: number;
        // 855 obf: bootstrap._qwb
        field_3817: number;
        // 855 obf: bootstrap._qvw
        field_3794: {
            method_3209: () => boolean;
            method_1144: () => unknown;
            method_3704: () => number;
            method_3212: () => number;
            method_3213: () => number;
            method_3205: () => unknown;
            method_3705: () => number;
            method_3706: () => number;
            method_3707: () => number;
            method_3708: () => number;
            method_3702: () => number;
            method_3703: () => number;
            method_1379: () => number;
        };
        // 855 obf: bootstrap._qwh
        field_3795: boolean;
        // 855 obf: bootstrap._quu
        field_3800: number;
        // 855 obf: bootstrap._qwy
        field_3801: boolean;
        // 855 obf: bootstrap._pze
        field_432: class_62;
        // 855 obf: bootstrap._fwl
        field_3422: number;
        // 855 obf: bootstrap._fwm
        field_3423: number;
        // 855 obf: bootstrap._que
        field_3796: boolean;
        // 855 obf: bootstrap._qvy
        field_3802: class_62;
        // 855 obf: bootstrap._qvz
        field_3803: class_62;
        // 855 obf: bootstrap._gip
        field_664: WebGLBuffer | null;
        // 855 obf: bootstrap._giq
        field_665: WebGLBuffer | null;
        // 855 obf: bootstrap._qws
        field_3805: number;
        // 855 obf: bootstrap._qxa
        field_3806: { texture: { method_101: () => unknown } };
    }
) => void;
// 855 obf: bootstrap.bqe.m
let method_5046: (arg0: number | null | undefined, arg1: number) => void;
// 855 obf: bootstrap.bqe.v
let method_5047: (arg0: {
    // 855 obf: bootstrap._qum
    field_3797: number;
    // 855 obf: bootstrap._qvw
    field_3794: {
        method_3209: () => boolean;
        method_1144: () => unknown;
        method_3704: () => number;
        method_3212: () => number;
        method_3213: () => number;
        method_3205: () => unknown;
        method_3705: () => number;
        method_3706: () => number;
        method_3707: () => number;
        method_3708: () => number;
        method_3702: () => number;
        method_3703: () => number;
        method_1379: () => number;
    };
    // 855 obf: bootstrap._pze
    field_432: { method_233: () => unknown; method_491: () => unknown; method_204: () => unknown };
    // 855 obf: bootstrap._qvy
    field_3802: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
    // 855 obf: bootstrap._qvz
    field_3803: { method_233: () => boolean; method_204: () => unknown };
    // 855 obf: bootstrap._fwl
    field_3422: number;
    // 855 obf: bootstrap._fwm
    field_3423: number;
    // 855 obf: bootstrap._qvu
    field_3788: { field_3818: number; field_3819: unknown };
    // 855 obf: bootstrap._quu
    field_3800: number;
    // 855 obf: bootstrap._qva
    field_3820: { width: number; length: number } | undefined;
}) => unknown;
// 855 obf: bootstrap.bqe.ar
let method_5048: (arg0: number, arg1: number, arg2: number) => void;
// 855 obf: bootstrap.bqe.x
let method_5049: () => void;
// 855 obf: bootstrap.bqe.b
let method_5050: () => void;
// 855 obf: bootstrap.bqe.aU
let method_5051: (
    arg0: {
        // 855 obf: bootstrap._qvo
        field_3424: { field_3195: number; x: number | undefined; field_1636: number | undefined; y: number; materialRgba: number }[];
        // 855 obf: bootstrap._qvp
        field_3804: number[];
    },
    arg1: {
        // 855 obf: bootstrap._qvi
        field_3810: number;
        // 855 obf: bootstrap._qvc
        field_3811: number;
        // 855 obf: bootstrap._qve
        field_3812: number;
        // 855 obf: bootstrap._qvg
        field_3813: number | undefined;
        // 855 obf: bootstrap._qvh
        field_3814: number | undefined;
    }
) => void;
// 855 obf: bootstrap.bqe.C
let method_5052: (arg0: {
    // 855 obf: bootstrap._qvs
    field_3799: boolean;
    // 855 obf: bootstrap._qvo
    field_3424: { x: number | undefined; y: number; field_1636: number | undefined; materialRgba: number }[] | undefined;
    // 855 obf: bootstrap._gip
    field_664: WebGLBuffer | null;
    // 855 obf: bootstrap._giq
    field_665: WebGLBuffer | null;
    // 855 obf: bootstrap._qvp
    field_3804: number[] | undefined;
    // 855 obf: bootstrap._qws
    field_3805: number;
}) => void;
// 855 obf: bootstrap.bqe.X
let method_5053: (arg0: {
    // 855 obf: bootstrap._gip
    field_664: WebGLBuffer | null;
    // 855 obf: bootstrap._giq
    field_665: WebGLBuffer | null;
    // 855 obf: bootstrap._qws
    field_3805: number;
}) => void;
// 855 obf: bootstrap.bqe.af
let method_5054: (arg0: {
    // 855 obf: bootstrap._qvm
    field_3821: { field_3801: boolean; field_3806: unknown; field_664: WebGLBuffer | null; field_3805: number }[];
}) => void;
// 855 obf: bootstrap.bqe.aO
let method_5055: (arg0: {
    // 855 obf: bootstrap._gip
    field_664: WebGLBuffer | null;
    // 855 obf: bootstrap._qxa
    field_3806: { texture: { method_101: () => unknown } };
    // 855 obf: bootstrap._qws
    field_3805: number;
}) => void;

// Candidate method: _bg = init
// Candidate method: _fuu = setWorld
// Candidate method: _qti = setCategoryPriority
// Candidate method: _qtw = setDisableTextSize
// Candidate method: _qtx = getDisableTextSize
// Candidate method: _qtz = setDisableType
// Candidate method: _qua = getDisableType
// Candidate method: _qwj = flashElement
// Candidate method: _qwl = flashElementCategory
// Candidate method: _qwq = findNearestElement
// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.bqe.ah
let field_6423: {
    // 855 obf: bootstrap._bwq
    field_1322: unknown;
    // 855 obf: bootstrap._il
    field_1634: {
        method_1317: (
            arg0: number,
            arg1: number
        ) =>
            | {
                  method_2224: () => number;
                  method_3701: () => number;
                  method_3710: () => number;
                  method_3207: () => boolean;
                  method_3208: () => { method_3209: unknown; method_2224: unknown; method_3701: unknown; method_3710: unknown };
                  method_3709: () => boolean;
                  method_3700: () => boolean;
                  method_1379: () => number;
                  method_3209: () => boolean;
                  method_1144: () => unknown;
                  method_3704: () => number;
                  method_3212: () => number;
                  method_3213: () => number;
                  method_3205: () => unknown;
                  method_3705: () => number;
                  method_3706: () => number;
                  method_3707: () => number;
                  method_3708: () => number;
                  method_3702: () => number;
                  method_3703: () => number;
              }
            | MSIType;
    };
    // 855 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 855 obf: bootstrap._bi
    field_129: {
        method_1109: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_1107: {
            method_471: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_478: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown,
                arg9: unknown,
                arg10: boolean
            ) => void;
            method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_474: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_470: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_477: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_485: () => void;
            field_805: number;
        };
        method_789: () => void;
        method_431: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 855 obf: bootstrap._cku
    field_1601: typeof FontProvider;
    // 855 obf: bootstrap._om
    field_1584: typeof ScriptRunner;
};
// 855 obf: bootstrap.bqe.W
let field_6424: unknown;
// 855 obf: bootstrap.bqe.M
let field_6425: typeof field_6423.field_1634;
// 855 obf: bootstrap.bqe.ad
let field_6426: unknown;
// 855 obf: bootstrap.bqe.ag
let field_6427: {
    // 855 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 855 obf: bootstrap._mhp
    field_1107: {
        method_471: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_478: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: unknown,
            arg10: boolean
        ) => void;
        method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_474: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_470: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_477: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_485: () => void;
        field_805: number;
    };

    // 855 obf: bootstrap._mkd
    method_789: () => void;

    // 855 obf: bootstrap._mju
    method_431: () => void;

    // 855 obf: bootstrap._mid
    setBlendState: (arg0: boolean) => void;

    // 855 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 855 obf: bootstrap.bqe.t
const field_6428 = 999999;
// 855 obf: bootstrap.bqe.aq
const field_6429 = 999998;
// 855 obf: bootstrap.bqe.au
const field_6430 = 999997;
// 855 obf: bootstrap.bqe.j
const field_6431 = 0;
// 855 obf: bootstrap.bqe.T
const field_6432 = 1;
// 855 obf: bootstrap.bqe.aR
const field_6433 = 2;

// 855 obf: bootstrap.bqe.ae
const field_6434 = 24;
// 855 obf: bootstrap.bqe.ap
const field_6435 = 0xffff00;
// 855 obf: bootstrap.bqe.i
const field_6436 = 0;
// 855 obf: bootstrap.bqe.F
const field_6437 = 96;
// 855 obf: bootstrap.bqe.ab
const field_6438 = 5;
// 855 obf: bootstrap.bqe.aV
const field_6439 = 1.2;
// 855 obf: bootstrap.bqe.u
const field_6440 = 2;

// 855 obf: bootstrap.bqe.r
const field_6441 = 16;
// 855 obf: bootstrap.bqe.aK
const field_6442 = 16;
// 855 obf: bootstrap.bqe.aT
let field_6443 = 0;
// 855 obf: bootstrap.bqe.aQ
let field_6444: WebGLBuffer | null | undefined = undefined;
// 855 obf: bootstrap.bqe.U
const field_6445 = {
    // 855 obf: bootstrap.bqe.x
    x: 0,
    // 855 obf: bootstrap.bqe.y
    y: 0
};
// 855 obf: bootstrap.bqe.aH
const field_6446 = {
    // 855 obf: bootstrap.bqe.x
    x: 0,
    // 855 obf: bootstrap.bqe.y
    y: 0
};
// 855 obf: bootstrap.bqe.aA
const field_6447 = new Float32Array(3);
// 855 obf: bootstrap.bqe.aJ
const field_6448 = new Float32Array(3);
// 855 obf: bootstrap.bqe.az
const field_6449 = new Float32Array(4);
// 855 obf: bootstrap.bqe.aI
const field_6450 = mat4.method_316();
// 855 obf: bootstrap.bqe.am
const field_6451 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 855 obf: bootstrap.bqe.E
const field_6452 = {
    // 855 obf: bootstrap.bqe.x
    x: 0,
    // 855 obf: bootstrap.bqe.y
    y: 0,
    // 855 obf: bootstrap.bqe.w
    w: 0,
    // 855 obf: bootstrap.bqe._bwm
    field_134: 0
};
// 855 obf: bootstrap.bqe.ao
const field_6453 = mat4.method_316();
// 855 obf: bootstrap.bqe.D
const field_6454 = mat4.method_316();
// 855 obf: bootstrap.bqe.aC
const field_6455 = mat4.create();
// 855 obf: bootstrap.bqe.O
const field_6456 = new Float32Array(4);
// 855 obf: bootstrap.bqe.I
const field_6457 = new Float32Array(4);
// 855 obf: bootstrap.bqe.n
const field_6458 = new Array<number>(0);
// 855 obf: bootstrap.bqe.o
let field_6459 = false;
// 855 obf: bootstrap.bqe.ac
let field_6460 = false;

// 855 obf: bootstrap.bqe.aM
const field_6461 = undefined;
// 855 obf: bootstrap.bqe.an
let field_6462:
    | {
          // 855 obf: bootstrap._vfi
          method_2908: (arg0: number, arg1: number) => unknown;

          // 855 obf: bootstrap._vff
          method_3712: () => number;

          // 855 obf: bootstrap._vfg
          method_3713: () => number;

          // 855 obf: bootstrap._vfb
          method_3193: () => { field_2091: unknown; field_3416: number }[];

          // 855 obf: bootstrap._vez
          method_2577: () =>
              { method_2793: (arg0: unknown) => { x: number; field_1636: number } } | { method_2794: (arg0: CoordGrid) => unknown };

          // 855 obf: bootstrap._vgh
          method_3714: () => {
              field_3807: MapSquare;
              field_3808: number;
              field_3809: number;
          }[];

          // 855 obf: bootstrap._hfj
          method_1330: () =>
              | { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
              | { method_1331: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
      }
    | undefined = undefined;
// 855 obf: bootstrap.bqe.R
let field_6463: number | undefined = undefined;
// 855 obf: bootstrap.bqe.K
const field_6464 = new Array<{
    // 855 obf: bootstrap._qui
    field_3828: number | undefined;
    // 855 obf: bootstrap._quk
    field_3834: {
        field_3800: number;
        field_3797: number;
        field_3794: {
            method_3209: () => boolean;
            method_1144: () => unknown;
            method_3704: () => number;
            method_3212: () => number;
            method_3213: () => number;
            method_3205: () => unknown;
            method_3705: () => number;
            method_3706: () => number;
            method_3707: () => number;
            method_3708: () => number;
            method_3702: () => number;
            method_3703: () => number;
            method_1379: () => number;
        };
        field_432: class_62;
        field_3802: class_62;
        field_3803: class_62;
        field_3422: number;
        field_3423: number;
        field_3788: { field_3818: number; field_3819: unknown };
        field_3820: { width: number; length: number } | undefined;
    };
}>(0);
// 855 obf: bootstrap.bqe.at
const field_6465 = new Array<{
    // 855 obf: bootstrap._ftn
    field_2102: number;
    // 855 obf: bootstrap._qut
    field_3835: number;
    // 855 obf: bootstrap._qur
    field_3829: number[];
    // 855 obf: bootstrap._quq
    field_3830: {
        field_432: { method_93: () => unknown };
        field_3798: unknown;
        field_664: WebGLBuffer | null;
        field_665: WebGLBuffer | null;
        field_3801: { field_3806: { field_425: unknown } };
    }[][];
    // 855 obf: bootstrap._qui
    field_3828: number | undefined;
    // 855 obf: bootstrap._qun
    field_3836: number;
    // 855 obf: bootstrap._qup
    field_3837: number;
    // 855 obf: bootstrap._qus
    field_3838: boolean;
    // 855 obf: bootstrap._quc
    field_3827: boolean;
}>(0);
// 855 obf: bootstrap.bqe.Y
let field_6466: Record<number, number> = {};
// 855 obf: bootstrap.bqe.aN
let field_6467 = true;

// 855 obf: bootstrap.bqe.aS
// 855 obf: bootstrap.bqe
export class MapOverlayManager {
    // 855 obf: bootstrap.bqe.aw
    static readonly #field_6468: Record<number, boolean> = {};

    private constructor() {}

    // 855 obf: bootstrap.bqe._qst
    static readonly field_3822: number = 50;

    // 855 obf: bootstrap.bqe._qsu
    static readonly field_3823: number = 3;

    // 855 obf: bootstrap.bqe._qsv
    static readonly field_3824: number = 0;

    // 855 obf: bootstrap.bqe._qsx
    static readonly field_3825: number = 1;

    // 855 obf: bootstrap.bqe._qsy
    static readonly field_3826: number = 2;

    // 855 obf: bootstrap.bqe._bjx
    static method_233(): boolean {
        return field_6459 && field_6460;
    }

    // 855 obf: bootstrap.bqe._qsz
    static method_3715(arg0: boolean): void {
        field_6467 = arg0;
    }

    // 855 obf: bootstrap.bqe._qta
    static method_3716(): boolean {
        return field_6467;
    }

    // 855 obf: bootstrap.bqe.al
    // 855 obf: bootstrap.bqe._qtc
    static method_3717(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_6468[arg0] = arg1;
    }

    // 855 obf: bootstrap.bqe._qte
    static method_3718(arg0: number): boolean {
        if (MapOverlayManager.#field_6468[arg0] === undefined || MapOverlayManager.#field_6468[arg0] === true) {
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.bqe._qtf
    static method_3719(arg0: number, arg1: boolean): void {
        field_6470[arg0] = arg1;
    }

    // 855 obf: bootstrap.bqe._qtg
    static method_3720(arg0: number | null | undefined): boolean {
        if (field_6470[arg0!] === undefined || field_6470[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.bqe._qti
    static method_3721(arg0: number, arg1: number): void {
        if (field_6473[arg0] === undefined) {
            method_5046(arg0, arg1);
        } else {
            field_6472[field_6473[arg0]].priority = arg1;
        }
    }

    // 855 obf: bootstrap.bqe._qtj
    static method_3722(arg0: number): number {
        if (field_6473[arg0] === undefined) {
            throw new Error('1537 ');
        }
        return field_6472[field_6473[arg0]].priority;
    }

    // 855 obf: bootstrap.bqe._qtl
    static method_3723(arg0: unknown): void {
        field_6475 = arg0;
    }

    // 855 obf: bootstrap.bqe._qtm
    static method_3724(arg0: unknown): void {
        field_6476 = arg0;
    }

    // 855 obf: bootstrap.bqe._qtn
    static method_3725(arg0: unknown): void {
        field_6477 = arg0;
    }

    // 855 obf: bootstrap.bqe._qto
    static method_3726(arg0: number): void {
        field_6481 = arg0 < 1 ? MapOverlayManager.field_3823 : arg0;
    }

    // 855 obf: bootstrap.bqe._qtq
    static method_3727(arg0: number): void {
        field_6482 = arg0 < 1 ? MapOverlayManager.field_3822 : arg0;
    }

    // 855 obf: bootstrap.bqe._qts
    static method_3728(arg0: boolean): void {
        field_6483 = arg0;
    }

    // 855 obf: bootstrap.bqe._qtu
    static method_3729(): void {
        field_6479.length = 0;
        field_6480.length = 0;
    }

    // 855 obf: bootstrap.bqe._qtw
    static method_3730(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_3824) {
            field_6486 = arg1;
        } else if (arg0 === MapOverlayManager.field_3825) {
            field_6487 = arg1;
        } else if (arg0 === MapOverlayManager.field_3826) {
            field_6488 = arg1;
        }
    }

    // 855 obf: bootstrap.bqe._qtx
    static method_3731(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_3824) {
            return field_6486;
        } else if (arg0 === MapOverlayManager.field_3825) {
            return field_6487;
        } else if (arg0 === MapOverlayManager.field_3826) {
            return field_6488;
        }
    }

    // 855 obf: bootstrap.bqe._qtz
    static method_3732(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_6431) {
            MapOverlayManager.method_3719(field_6428, !arg1);
        } else if (arg0 === field_6432) {
            MapOverlayManager.method_3719(field_6429, !arg1);
        } else if (arg0 === field_6433) {
            MapOverlayManager.method_3719(field_6430, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 855 obf: bootstrap.bqe._qua
    static method_3733(arg0: number): boolean | undefined {
        if (arg0 === field_6431) {
            return !MapOverlayManager.method_3720(field_6428);
        } else if (arg0 === field_6432) {
            return !MapOverlayManager.method_3720(field_6429);
        } else if (arg0 === field_6433) {
            return !MapOverlayManager.method_3720(field_6430);
        } else {
            return undefined;
        }
    }

    // 855 obf: bootstrap.bqe._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: number
            ) =>
                | {
                      method_2224: () => number;
                      method_3701: () => number;
                      method_3710: () => number;
                      method_3207: () => boolean;
                      method_3208: () => { method_3209: unknown; method_2224: unknown; method_3701: unknown; method_3710: unknown };
                      method_3709: () => boolean;
                      method_3700: () => boolean;
                      method_1379: () => number;
                      method_3209: () => boolean;
                      method_1144: () => unknown;
                      method_3704: () => number;
                      method_3212: () => number;
                      method_3213: () => number;
                      method_3205: () => unknown;
                      method_3705: () => number;
                      method_3706: () => number;
                      method_3707: () => number;
                      method_3708: () => number;
                      method_3702: () => number;
                      method_3703: () => number;
                  }
                | MSIType;
        };
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._bi
        field_129: {
            method_1109: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_1107: {
                method_471: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_478: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: boolean
                ) => void;
                method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_474: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_470: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_477: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_485: () => void;
                field_805: number;
            };
            method_789: () => void;
            method_431: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 855 obf: bootstrap._cku
        field_1601: typeof FontProvider;
        // 855 obf: bootstrap._om
        field_1584: typeof ScriptRunner;
    }): void {
        field_6423 = arg0;
        field_6424 = field_6423.field_1322;
        field_6425 = field_6423.field_1634;
        field_6426 = field_6423.js5ResourceProvider;
        field_6427 = field_6423.field_129;
        method_5046(field_6429, -3);
        method_5046(field_6430, -2);
        method_5046(field_6428, -1);
        field_6474 = true;
        RGBAImage.method_218(method_5060);
    }

    // 855 obf: bootstrap.bqe._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        {
            method_5042();
        }
    }

    // 855 obf: bootstrap.bqe._qub
    static method_3734(): void {
        for (let var1 = 0; var1 < field_6465.length; var1++) {
            const var2 = field_6465[var1];
            for (let var3 = 0; var3 < var2.field_3830.length; var3++) {
                const var4 = var2.field_3830[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_432 !== undefined) {
                        var6.field_432.method_93();
                    }
                    if (var6.field_3798 !== undefined) {
                        field_6427.gl.deleteBuffer(var6.field_664);
                        field_6427.gl.deleteBuffer(var6.field_665);
                    }
                    if (var6.field_3801 !== undefined) {
                        field_6427.gl.deleteBuffer(var6.field_664);
                        for (let var7 = 0; var7 < (var6.field_3801.field_3806.field_425 as { length: number }).length; var7++) {
                            (var6.field_3801.field_3806.field_425 as { method_93: () => void }[])[var7].method_93();
                        }
                    }
                }
            }
        }
        field_6427.gl.deleteBuffer(field_6444!);
        field_6444 = undefined;
        field_6443 = 0;
        field_6466 = {};
        field_6465.length = 0;
        field_6470.length = 0;
        field_6464.length = 0;
        field_6458.length = 0;
        field_6462 = undefined;
        field_6463 = undefined;
        field_6459 = false;
        field_6460 = false;
        field_6484 = 0;
        field_6485.length = 0;
    }

    // 855 obf: bootstrap.bqe._iu
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap.w
            w: number;
            // 855 obf: bootstrap._bwm
            field_134: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_6459 || field_6465.length === 0) {
            return;
        }
        field_6460 = true;
        field_6478.length = 0;
        field_6452.x = arg2.x;
        field_6452.y = arg2.y;
        field_6452.w = arg2.w;
        field_6452.field_134 = arg2.field_134;
        field_6446.x = arg3;
        field_6446.y = arg4;
        mat4.set(arg1.method_1325(), field_6453);
        mat4.set(arg1.method_3664(), field_6454);
        const var1 = 0;
        for (let var2 = 0; var2 < field_6465.length; var2++) {
            const var3: {
                // 855 obf: bootstrap._quc
                field_3827: boolean;
                // 855 obf: bootstrap._qui
                field_3828: number | undefined;
                // 855 obf: bootstrap._qur
                field_3829: number[];
                // 855 obf: bootstrap._quq
                field_3830: {
                    field_432: { method_93: () => unknown };
                    field_3798: unknown;
                    field_664: WebGLBuffer | null;
                    field_665: WebGLBuffer | null;
                    field_3801: { field_3806: { field_425: unknown } };
                }[][];
            } = field_6465[var2];
            var3.field_3827 = false;
            if (var3.field_3828 !== field_6463) {
                const var4 = (var3.field_3828! >> 8) & 255;
                const var5 = var3.field_3828! & 255;
                const var6 = field_6462!.method_2908(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { method_1336: () => { method_2193: (arg0: number) => unknown } }).method_1336().method_2193(1) !== arg0) {
                    var3.field_3827 = true;
                }
            }
        }
        if (field_6474) {
            method_5049();
            field_6474 = false;
        }
        for (let var7 = 0; var7 < field_6472.length; var7++) {
            const var8 = field_6472[var7].type;
            const var9 = field_6480[var8!];
            for (let var10 = 0; var10 < field_6465.length; var10++) {
                const var11: {
                    // 855 obf: bootstrap._quc
                    field_3827: boolean;
                    // 855 obf: bootstrap._qui
                    field_3828: number | undefined;
                    // 855 obf: bootstrap._qur
                    field_3829: number[];
                    // 855 obf: bootstrap._quq
                    field_3830: {
                        field_432: { method_93: () => unknown };
                        field_3798: unknown;
                        field_664: WebGLBuffer | null;
                        field_665: WebGLBuffer | null;
                        field_3801: { field_3806: { field_425: unknown } };
                    }[][];
                } = field_6465[var10];
                const var12 = var11.field_3829[var8!];
                if (var12 !== undefined) {
                    method_5043(
                        var8,
                        (
                            var11.field_3830[var12] as {
                                field_432: { method_93: () => unknown };
                                field_3798: unknown;
                                field_664: WebGLBuffer | null;
                                field_665: WebGLBuffer | null;
                                field_3801: { field_3806: { field_425: unknown } };
                            }[] & {
                                field_3821: {
                                    field_3797: number;
                                    field_3794: {
                                        method_3209: () => boolean;
                                        method_1144: () => unknown;
                                        method_3704: () => number;
                                        method_3212: () => unknown;
                                        method_3213: () => unknown;
                                        method_3205: () => unknown;
                                        method_3705: () => number;
                                        method_3706: () => number;
                                        method_3707: () => unknown;
                                        method_3708: () => unknown;
                                        method_3702: () => number;
                                        method_3703: () => number;
                                        method_1379: () => unknown;
                                    };
                                    field_3795: boolean;
                                    field_3798: boolean;
                                    field_3799: boolean;
                                    field_3800: number;
                                    field_3801: boolean;
                                    field_432: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
                                    field_3422: number;
                                    field_3423: number;
                                    field_3796: boolean;
                                    field_3802: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
                                    field_3803: { method_233: () => boolean; method_204: () => unknown };
                                    field_3424:
                                        | { x: number | undefined; y: number; field_1636: number | undefined; materialRgba: number }[]
                                        | undefined;
                                    field_664: WebGLBuffer | null;
                                    field_665: WebGLBuffer | null;
                                    field_3804: number[] | undefined;
                                    field_3805: number;
                                    field_3806: { texture: { method_101: () => unknown } };
                                }[];
                            }
                        ).field_3821,
                        var11.field_3827,
                        var9
                    );
                }
            }
        }
        field_6423.field_129.method_1109('MapOverlayManager end');
    }

    // 855 obf: bootstrap.bqe._fuu
    static method_1815(arg0: {
        // 855 obf: bootstrap._vfi
        method_2908: (arg0: number, arg1: number) => MapSquare | undefined;

        // 855 obf: bootstrap._vff
        method_3712: () => number;

        // 855 obf: bootstrap._vfg
        method_3713: () => number;

        // 855 obf: bootstrap._vfb
        method_3193: () => { field_2091: unknown; field_3416: number }[];

        // 855 obf: bootstrap._vez
        method_2577: () =>
            { method_2793: (arg0: unknown) => { x: number; field_1636: number } } | { method_2794: (arg0: CoordGrid) => unknown };

        // 855 obf: bootstrap._vgh
        method_3714: () => {
            field_3807: MapSquare;
            field_3808: number;
            field_3809: number;
        }[];

        // 855 obf: bootstrap._hfj
        method_1330: () =>
            | { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1331: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_5042();
        field_6462 = arg0;
        field_6463 = ((field_6462.method_3712() + 1) << 8) | (field_6462.method_3713() + 1);
        method_5044(field_6463, LODLevel.field_2032);
    }

    // 855 obf: bootstrap.bqe._rw
    static method_124(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_6462 === undefined) {
            return;
        }
        if (!field_6459 && !method_5066()) {
            return;
        }
        const var3 = field_6462.method_3714();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_3807;
            const var7 = ((var6.method_2728() as number) << 8) | (var6.method_2729() as number);
            let var8 = false;
            if (field_6466[var7] !== undefined) {
                field_6465[field_6466[var7]].field_2102 = var6.method_1816();
            } else {
                const var9 = var6.method_2735();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_2689();
                if (var10 === null) {
                    continue;
                }
                method_5044(var7, var6.method_1816(), var5.field_3808, var5.field_3809);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_3808 + var12.x * MapConstants.field_1418;
                    let var14 = var5.field_3809 + var12.field_1636 * MapConstants.field_1418;
                    const var15 = (var12 as { field_2094: { method_1989: () => unknown } }).field_2094.method_1989();
                    if (var15 !== -1) {
                        field_6465[field_6466[var7]].field_3835++;
                        let var16 = 0;
                        if ((var12 as { field_2094: { method_1990: () => unknown } }).field_2094.method_1990()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { field_2094: { method_1991: () => unknown } }).field_2094.method_1991() as number)) &
                                3;
                        }
                        (
                            field_6464.push as ((arg0: {
                                field_3828: number;
                                field_3834: {
                                    field_3422: number;
                                    field_3423: number;
                                    field_3800: unknown;
                                    field_3832: number;
                                    field_3833: unknown;
                                    field_3820: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_6464.push
                        )({
                            field_3828: var7,
                            field_3834: {
                                field_3422: var13,
                                field_3423: var14,
                                field_3800: var15,
                                field_3832: var16,
                                field_3833: (var12 as { field_2094: { method_1992: () => unknown } }).field_2094.method_1992(),
                                field_3820: {
                                    width: (var12 as { field_2094: { method_1802: () => number } }).field_2094.method_1802(),
                                    length: (var12 as { field_2094: { method_1803: () => number } }).field_2094.method_1803()
                                }
                            }
                        });
                    } else {
                        if (var12.level !== 0) {
                            continue;
                        }
                        let var17 = 0xffffffff;
                        if ((var12 as { field_2094: { method_1347: () => unknown } }).field_2094.method_1347()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.field_2116 === LocShape.field_2039 || var12.field_2116 === LocShape.field_2041) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.field_1418;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.field_1418;
                                var2 = var14 = var14 + MapConstants.field_1418;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_1418;
                                var2 = var14 + MapConstants.field_1418;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.field_1418;
                                var2 = var14;
                            }

                            (method_5045 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5045)(var7, field_6429, {
                                field_3811: var13,
                                field_3812: var14,
                                field_3813: var1,
                                field_3814: var2,
                                field_3810: var17,
                                field_3815: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2116 === LocShape.field_2042) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.field_1418;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_1418;
                                var2 = var14 = var14 + MapConstants.field_1418;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.field_1418;
                            }

                            (method_5045 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5045)(var7, field_6429, {
                                field_3811: var13,
                                field_3812: var14,
                                field_3813: var1,
                                field_3814: var2,
                                field_3810: var17,
                                field_3815: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2116 === LocShape.field_2043) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.field_1418;
                                var2 = var14 + MapConstants.field_1418;
                            } else {
                                var1 = var13 + MapConstants.field_1418;
                                var2 = var14;
                                var14 += MapConstants.field_1418;
                            }
                            (method_5045 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5045)(var7, field_6429, {
                                field_3811: var13,
                                field_3812: var14,
                                field_3813: var1,
                                field_3814: var2,
                                field_3810: var17,
                                field_3815: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { field_2094: { method_1988: () => unknown } }).field_2094.method_1988();
                    if (var18 !== -1) {
                        (field_6464.push as ((arg0: unknown) => number) & typeof field_6464.push)({
                            field_3828: var7,
                            field_3834: {
                                field_3422: var13,
                                field_3423: var14,
                                field_3797: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_6464.length !== 0) {
            for (let var19 = 0; var19 < field_6464.length; var19++) {
                const var20 = field_6464[var19];
                let var21 = method_5047(var20.field_3834);
                if (var21 === null) {
                    continue;
                }
                field_6464.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_6428;
                }
                if (var21 !== undefined) {
                    (method_5045 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_5045)(
                        var20.field_3828,
                        var21,
                        var20.field_3834
                    );
                } else if (var20.field_3834.field_3800 !== undefined) {
                    const var22 = field_6466[var20.field_3828!];
                    if (--field_6465[var22].field_3835 === 0) {
                        const var23 = field_6465[var22].field_3829[field_6430];
                        const var24 = field_6465[var22].field_3830[var23];
                        if (var24 !== undefined) {
                            (method_5054 as ((arg0: typeof var24) => void) & typeof method_5054)(var24);
                        }
                    }
                }
            }
        }
        method_5050();
        for (let id in field_6479) {
            const var25:
                | {
                      // 855 obf: bootstrap._qug
                      remainingFlashTics: number;
                      // 855 obf: bootstrap._qwk
                      field_3831: number;
                  }
                | undefined = field_6479[id];
            if (var25 === undefined) {
                continue;
            }
            var25.remainingFlashTics--;
            if (var25.remainingFlashTics === 0) {
                if (var25.field_3831 <= 1 && !field_6483) {
                    field_6479[id] = undefined;
                } else {
                    var25.field_3831--;
                    var25.remainingFlashTics = field_6482;
                }
            }
        }
        for (let id in field_6480) {
            const var26:
                | {
                      // 855 obf: bootstrap._qug
                      remainingFlashTics: number;
                      // 855 obf: bootstrap._qwk
                      field_3831: number;
                  }
                | undefined = field_6480[id];
            if (var26 === undefined) {
                continue;
            }
            var26.remainingFlashTics--;
            if (var26.remainingFlashTics === 0) {
                if (var26.field_3831 <= 1 && !field_6483) {
                    field_6480[id] = undefined;
                } else {
                    var26.field_3831--;
                    var26.remainingFlashTics = field_6482;
                }
            }
        }
    }

    // 855 obf: bootstrap.bqe._qwc
    static method_3735(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_6447[0] = arg0;
        field_6447[1] = arg1;
        field_6447[2] = arg2;
        (
            ScreenSpace.method_3662 as ((arg0: typeof field_6447, arg1: typeof field_6462) => ReturnType<typeof ScreenSpace.method_3662>) &
                typeof ScreenSpace.method_3662
        )(field_6447, field_6462);
        return {
            x: field_6452.x + ((field_6447[0] + 1) * field_6452.w) / 2,
            y: field_6452.y + ((field_6447[1] + 1) * field_6452.field_134) / 2
        };
    }

    // 855 obf: bootstrap.bqe._qwd
    static method_3736(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_6452.field_134 - arg1;
        mat4.set(field_6454, field_6455);
        const var1 = mat4.inverse(field_6455);
        if (var1 === null) {
            return undefined;
        }
        field_6457[0] = field_6456[0] = (2 * arg0) / field_6452.w - 1;
        field_6457[1] = field_6456[1] = (2 * arg1) / field_6452.field_134 - 1;
        field_6457[3] = field_6456[3] = 1;
        field_6457[2] = 1;
        field_6456[2] = -1;
        mat4.method_336(field_6455, field_6456);
        mat4.method_336(field_6455, field_6457);
        field_6456[0] /= field_6456[3];
        field_6456[1] /= field_6456[3];
        field_6456[2] /= field_6456[3];
        field_6457[0] /= field_6457[3];
        field_6457[1] /= field_6457[3];
        field_6457[2] /= field_6457[3];
        vec3.normalize(
            (
                vec3.method_325 as ((arg0: typeof field_6456, arg1: typeof field_6457, arg2: typeof field_6447) => number[]) &
                    typeof vec3.method_325
            )(field_6456, field_6457, field_6447)
        );
        const var2 = field_6456[1] / field_6447[1];
        (vec3.scale as ((arg0: typeof field_6447, arg1: number) => number[]) & typeof vec3.scale)(field_6447, var2);
        (vec3.add as ((arg0: typeof field_6456, arg1: typeof field_6447) => unknown[]) & typeof vec3.add)(field_6456, field_6447);
        return CoordFine(0, field_6456[0], field_6456[1], field_6456[2]);
    }

    // 855 obf: bootstrap.bqe._qwf
    static method_3253(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_5068(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_6462!.method_2577() as (
                { method_2793: (arg0: unknown) => { x: number; field_1636: number } } | { method_2794: (arg0: CoordGrid) => unknown }
            ) & {
                method_2794: (arg0: CoordGrid) => unknown;
            }
        ).method_2794(new CoordGrid(var1));
    }

    // 855 obf: bootstrap.bqe._qwi
    static method_1332(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_6478.length; var1++) {
            const var2 = field_6478[var1];
            if (var2.field_3795 && var2.field_3794 !== undefined) {
                (arg2[arg2.length] as number | { method_1379: () => unknown }) = var2.field_3794;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.bqe._qwj
    static method_3737(arg0?: unknown): void {
        const var1 = field_6479[(globalThis as typeof globalThis & { field_3834: number }).field_3834];
        if (var1 === undefined) {
            field_6479[(globalThis as typeof globalThis & { field_3550: number }).field_3550] = {
                field_3831: field_6481,
                remainingFlashTics: field_6482
            };
        } else {
            var1.field_3831 = field_6481;
            var1.remainingFlashTics = field_6482;
        }
    }

    // 855 obf: bootstrap.bqe._qwl
    static method_3738(arg0: number): void {
        const var1 = field_6480[arg0];
        if (var1 === undefined) {
            field_6480[arg0] = {
                field_3831: field_6481,
                remainingFlashTics: field_6482
            };
        } else {
            var1.field_3831 = field_6481;
            var1.remainingFlashTics = field_6482;
        }
    }

    // 855 obf: bootstrap.bqe._qwn
    static method_3739(): undefined {
        field_6484 = 0;
        return MapOverlayManager.method_3740();
    }

    // 855 obf: bootstrap.bqe._qwo
    static method_3740(): undefined {
        return field_6485[field_6484++];
    }

    // 855 obf: bootstrap.bqe._qwq
    static method_3741(
        arg0: {
            // 855 obf: bootstrap._hm
            method_358: () => unknown;

            // 855 obf: bootstrap._ldn
            method_1379: () => unknown;
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 855 obf: bootstrap._qum
                  field_3797: number;
                  // 855 obf: bootstrap._fwl
                  field_3422: number;
                  // 855 obf: bootstrap._fwm
                  field_3423: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_358();
        const var3 = arg0.method_1379();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_6462!.method_2577() as (
                { method_2793: (arg0: unknown) => { x: number; field_1636: number } } | { method_2794: (arg0: CoordGrid) => unknown }
            ) & {
                method_2793: (arg0: unknown) => unknown;
            }
        ).method_2793(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.field_1418;
        const var7 = (var5 as { field_1636: number }).field_1636 * MapConstants.field_1418;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_6465.length; var9++) {
            const var10 = field_6465[var9];
            const var11 = var10.field_3829[(globalThis as typeof globalThis & { field_3839: number }).field_3839];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_3830[var11] as {
                        field_432: { method_93: () => unknown };
                        field_3798: unknown;
                        field_664: WebGLBuffer | null;
                        field_665: WebGLBuffer | null;
                        field_3801: { field_3806: { field_425: unknown } };
                    }[] & { field_3821: unknown }
                ).field_3821;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 855 obf: bootstrap._qum
                                  field_3797: number;
                                  // 855 obf: bootstrap._fwl
                                  field_3422: number;
                                  // 855 obf: bootstrap._fwm
                                  field_3423: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_3797 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_3422) * (var6 - var1!.field_3422) + (var7 - var1!.field_3423) * (var7 - var1!.field_3423);
                        if (var14 < var4) {
                            var4 = var14;
                            var8 = var1;
                        }
                    }
                }
            }
        }
        if (var8 === undefined) {
            return undefined;
        } else {
            return new CoordGrid(0, var1!.field_3422 / MapConstants.field_1418, var1!.field_3423 / MapConstants.field_1418);
        }
    }
}

// 855 obf: bootstrap.bqe.ak
const method_5057 = MapOverlayManager.method_3718;
// 855 obf: bootstrap.bqe.aF
const field_6470: {
    [index: number]: boolean | undefined;
    // 855 obf: bootstrap.length
    length?: number;
} = {};

// 855 obf: bootstrap.bqe.aj
const method_5058 = MapOverlayManager.method_3720;
// 855 obf: bootstrap.bqe.av
const field_6471: Record<number, boolean> = {};

// 855 obf: bootstrap.bqe.S
const method_5059 = (arg0: number | null | undefined): boolean => {
    if (field_6471[arg0!] === undefined || field_6471[arg0!] === false) {
        return false;
    }
    return true;
};
// 855 obf: bootstrap.bqe.V
const field_6472 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 855 obf: bootstrap.bqe.aL
const field_6473: Record<number, number> = {};
// 855 obf: bootstrap.bqe.c
let field_6474 = false;

// 855 obf: bootstrap.bqe.N
let field_6475: unknown = undefined;
// 855 obf: bootstrap.bqe.aE
let field_6476: unknown = undefined;
// 855 obf: bootstrap.bqe.ax
let field_6477: unknown = undefined;

// 855 obf: bootstrap.bqe.a
const field_6478 = new Array<{ field_3796: boolean; field_3795: boolean; field_3797: number; field_3794: { method_1379: () => unknown } }>(
    0
);
// 855 obf: bootstrap.bqe.aD
const field_6479: ({ field_3831: number; remainingFlashTics: number } | undefined)[] = [];
// 855 obf: bootstrap.bqe.e
const field_6480: ({ field_3831: number; remainingFlashTics: number } | undefined)[] = [];
// 855 obf: bootstrap.bqe.d
let field_6481 = MapOverlayManager.field_3823;

// 855 obf: bootstrap.bqe.L
let field_6482 = MapOverlayManager.field_3822;

// 855 obf: bootstrap.bqe.aB
let field_6483 = false;

// 855 obf: bootstrap.bqe.aa
let field_6484 = 0;
// 855 obf: bootstrap.bqe.H
const field_6485 = new Array<undefined>(0);
// 855 obf: bootstrap.bqe.aP
let field_6486 = false;
// 855 obf: bootstrap.bqe.k
let field_6487 = false;
// 855 obf: bootstrap.bqe.A
let field_6488 = false;

// 855 obf: bootstrap.bqe.aG
const method_5060 = () => {
    if (field_6462 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 855 obf: bootstrap.bqe.ai
const method_5061 = MapOverlayManager.method_1;

// 855 obf: bootstrap.bqe.Q
method_5042 = MapOverlayManager.method_3734;

// 855 obf: bootstrap.bqe.G
const method_5062 = MapOverlayManager.mainDraw;

// 855 obf: bootstrap.bqe.z
method_5043 = (
    arg0: number | null | undefined,
    arg1: {
        field_3797: number;
        field_3794: {
            method_3209: () => boolean;
            method_1144: () => unknown;
            method_3704: () => number;
            method_3212: () => unknown;
            method_3213: () => unknown;
            method_3205: () => unknown;
            method_3705: () => number;
            method_3706: () => number;
            method_3707: () => unknown;
            method_3708: () => unknown;
            method_3702: () => number;
            method_3703: () => number;
            method_1379: () => unknown;
        };
        field_3795: boolean;
        field_3798: boolean;
        field_3799: boolean;
        field_3800: number;
        field_3801: boolean;
        field_432: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
        field_3422: number;
        field_3423: number;
        field_3796: boolean;
        field_3802: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
        field_3803: { method_233: () => boolean; method_204: () => unknown };
        field_3424: { x: number | undefined; y: number; field_1636: number | undefined; materialRgba: number }[] | undefined;
        field_664: WebGLBuffer | null;
        field_665: WebGLBuffer | null;
        field_3804: number[] | undefined;
        field_3805: number;
        field_3806: { texture: { method_101: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => {
    if (!arg2 && !method_5058(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_6467 && !(arg0 === field_6429 || arg0 === field_6430)) {
        arg2 = true;
    }
    if (arg2 && !method_5059(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_5063(var2);
        if (arg2 || !var3) {
            method_5064(var2);
        } else if (var3) {
            if (arg3 === undefined) {
                arg3 = field_6479[var2.field_3797];
            }
            method_5065(
                var2,
                arg3 as
                    | {
                          // 855 obf: bootstrap._qug
                          remainingFlashTics: number;
                      }
                    | undefined
            );
        }
    }
};

// 855 obf: bootstrap.bqe.P
const method_5063 = (arg0: {
    // 855 obf: bootstrap._qvw
    field_3794: {
        method_3209: () => boolean;
        method_1144: () => unknown;
        method_3704: () => number;
        method_3212: () => unknown;
        method_3213: () => unknown;
        method_3205: () => unknown;
        method_3705: () => number;
        method_3706: () => number;
        method_3707: () => unknown;
        method_3708: () => unknown;
        method_3702: () => number;
        method_3703: () => number;
        method_1379: () => unknown;
    };
}): boolean => {
    if (arg0.field_3794 !== undefined) {
        if (!(method_5057 as ((arg0: unknown) => boolean) & typeof method_5057)(arg0.field_3794)) {
            return false;
        }
        if (arg0.field_3794.method_3209() === true) {
            if (arg0.field_3794.method_1144() !== undefined) {
                if (arg0.field_3794.method_3704() === MapOverlayManager.field_3824 && field_6486) {
                    return false;
                } else if (arg0.field_3794.method_3704() === MapOverlayManager.field_3825 && field_6487) {
                    return false;
                } else if (arg0.field_3794.method_3704() === MapOverlayManager.field_3826 && field_6488) {
                    return false;
                }
            }
            return true;
        } else {
            return false;
        }
    }
    return true;
};

// 855 obf: bootstrap.bqe.q
const method_5064 = (arg0: {
    // 855 obf: bootstrap._qwh
    field_3795: boolean;
    // 855 obf: bootstrap._que
    field_3796: boolean;
    // 855 obf: bootstrap._qum
    field_3797: number;
    // 855 obf: bootstrap._qvw
    field_3794: { method_1379: () => unknown };
}): void => {
    if (arg0.field_3795) {
        field_6478[field_6478.length] = arg0;
    }
};

// 855 obf: bootstrap.bqe.Z
const method_5065 = (
    arg0: {
        // 855 obf: bootstrap._qvr
        field_3798: boolean;
        // 855 obf: bootstrap._qvs
        field_3799: boolean;
        // 855 obf: bootstrap._quu
        field_3800: number;
        // 855 obf: bootstrap._qwy
        field_3801: boolean;
        // 855 obf: bootstrap._pze
        field_432: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
        // 855 obf: bootstrap._qum
        field_3797: number;
        // 855 obf: bootstrap._fwl
        field_3422: number;
        // 855 obf: bootstrap._fwm
        field_3423: number;
        // 855 obf: bootstrap._qvw
        field_3794: {
            method_3212: () => unknown;
            method_3213: () => unknown;
            method_1144: () => unknown;
            method_3205: () => unknown;
            method_3705: () => number;
            method_3706: () => number;
            method_3704: () => number;
            method_3707: () => unknown;
            method_3708: () => unknown;
            method_3702: () => number;
            method_3703: () => number;
            method_1379: () => unknown;
        };
        // 855 obf: bootstrap._que
        field_3796: boolean;
        // 855 obf: bootstrap._qvy
        field_3802: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
        // 855 obf: bootstrap._qvz
        field_3803: { method_233: () => boolean; method_204: () => unknown };
        // 855 obf: bootstrap._qwh
        field_3795: boolean;
        // 855 obf: bootstrap._qvo
        field_3424: { x: number | undefined; y: number; field_1636: number | undefined; materialRgba: number }[] | undefined;
        // 855 obf: bootstrap._gip
        field_664: WebGLBuffer | null;
        // 855 obf: bootstrap._giq
        field_665: WebGLBuffer | null;
        // 855 obf: bootstrap._qvp
        field_3804: number[] | undefined;
        // 855 obf: bootstrap._qws
        field_3805: number;
        // 855 obf: bootstrap._qxa
        field_3806: { texture: { method_101: () => unknown } };
    },
    arg1?: {
        // 855 obf: bootstrap._qug
        remainingFlashTics: number;
    }
) => {
    let var1: number;

    if (arg0.field_3798 !== undefined) {
        if (!arg0.field_3799) {
            method_5052(arg0);
        }
        method_5053(arg0);
        return;
    }
    if (arg0.field_3800 !== undefined) {
        return;
    }
    if (arg0.field_3801 !== undefined) {
        method_5055(arg0);
        return;
    }
    let var2 = 0;
    if (arg0.field_432 !== undefined && arg0.field_432.method_233()) {
        if (arg0.field_3797 !== undefined) {
            method_5048(arg0.field_3422, 0, arg0.field_3423);
            let var3 = arg0.field_432.method_491();
            let var4 = (var3 as { method_120: (arg0: unknown) => unknown }).method_120(arg0.field_432.method_204());
            let var5 = field_6445.x + (var4 as { field_138: { left: number } }).field_138.left;
            let var6 = field_6445.y + (var4 as { field_138: { top: number } }).field_138.top;
            if (arg0.field_3794 !== undefined) {
                const selector = arg0.field_3794.method_3212();
                if (selector === MapElementHorizontalAlignment.field_800) {
                    var5 -= (var4 as { field_142: number }).field_142;
                } else if (selector === MapElementHorizontalAlignment.field_801) {
                    var5 -= (var4 as { field_142: number }).field_142 / 2;
                } else if (selector === MapElementHorizontalAlignment.field_802) {
                }
                const selector2 = arg0.field_3794.method_3213();
                if (selector2 === MapElementVerticalAlignment.field_3410) {
                } else if (selector2 === MapElementVerticalAlignment.field_3411) {
                    var6 -= (var4 as { field_143: number }).field_143 / 2;
                } else if (selector2 === MapElementVerticalAlignment.field_3412) {
                    var6 -= (var4 as { field_143: number }).field_143;
                }
            }
            const var7 = var5 + ((var4 as { field_142: unknown }).field_142 as number);
            const var8 = var6 + ((var4 as { field_143: unknown }).field_143 as number);
            var2 = (var4 as { field_143: number }).field_143;
            field_6478[field_6478.length] = arg0;
            if (var7 < 0 || var8 < 0 || var5 > field_6452.w || var6 > field_6452.field_134) {
                arg0.field_3796 = false;
                return;
            }
            if (field_6446.x < var5 || field_6446.x > var7 || field_6446.y < var6 || field_6446.y > var8) {
                arg0.field_3796 = false;
            } else {
                arg0.field_3796 = true;
                if (arg0.field_3802 !== undefined && arg0.field_3802.method_233()) {
                    var3 = arg0.field_3802.method_491();
                    var4 = (var3 as { method_120: (arg0: unknown) => unknown }).method_120(arg0.field_3802.method_204());
                }
            }
            if (arg1 !== undefined && arg0.field_3803 === undefined) {
                if (arg1.remainingFlashTics > field_6482 / 2) {
                    var1 = ((field_6482 - arg1.remainingFlashTics) * 2) / field_6482;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_6482;
                }
                const var9 = field_6436 + (field_6437 - field_6436) * var1;
                const var10 = (field_6435 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_6438; var11++) {
                    const var12 = field_6439 + (var11 / (field_6438 - 1)) * (field_6440 - field_6439);
                    const var13 = var2 * var12 * 0.5;
                    let var14 = field_6445.x;
                    let var15 = field_6445.y;
                    if (arg0.field_3794 !== undefined) {
                        const selector3 = arg0.field_3794.method_3212();
                        if (selector3 === MapElementHorizontalAlignment.field_800) {
                            var14 -= (var4 as { field_142: number }).field_142 / 2;
                        } else if (selector3 === MapElementHorizontalAlignment.field_801) {
                        } else if (selector3 === MapElementHorizontalAlignment.field_802) {
                            var14 -= (var4 as { field_142: number }).field_142 / 2;
                        }
                        const selector4 = arg0.field_3794.method_3213();
                        if (selector4 === MapElementVerticalAlignment.field_3410) {
                            var15 -= (var4 as { field_143: number }).field_143 / 2;
                        } else if (selector4 === MapElementVerticalAlignment.field_3411) {
                        } else if (selector4 === MapElementVerticalAlignment.field_3412) {
                            var15 += (var4 as { field_143: number }).field_143 / 2;
                        }
                    }
                    field_6427.field_1107.method_471(var14, var15, var13, field_6434, var10, false);
                }
            }
            field_6427.field_1107.method_478(
                var5,
                var6,
                var7,
                var8,
                0xffffffff,
                (var4 as { field_144: unknown }).field_144,
                (var4 as { field_146: unknown }).field_146,
                (var4 as { field_145: unknown }).field_145,
                (var4 as { field_147: unknown }).field_147,
                (var3 as { method_114: () => unknown }).method_114(),
                false
            );
            if (arg1 !== undefined && arg0.field_3803 !== undefined && arg0.field_3803.method_233()) {
                if (arg1.remainingFlashTics > field_6482 / 2) {
                    var1 = ((field_6482 - arg1.remainingFlashTics) * 2) / field_6482;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_6482;
                }
                const var16 = field_6436 + (field_6437 - field_6436) * var1;
                const var17 = (field_6435 << 8) | (var16 & 255);
                const var18 = arg0.field_432.method_491();
                const var19 = (var18 as { method_120: (arg0: unknown) => unknown }).method_120(arg0.field_3803.method_204());
                let var20 = field_6445.x + (var19 as { field_138: { left: number } }).field_138.left;
                let var21 = field_6445.y + (var19 as { field_138: { top: number } }).field_138.top;
                if (arg0.field_3794 !== undefined) {
                    const selector5 = arg0.field_3794.method_3212();
                    if (selector5 === MapElementHorizontalAlignment.field_800) {
                        var20 -= (var19 as { field_142: number }).field_142;
                    } else if (selector5 === MapElementHorizontalAlignment.field_801) {
                        var20 -= (var19 as { field_142: number }).field_142 / 2;
                    } else if (selector5 === MapElementHorizontalAlignment.field_802) {
                    }
                    const selector6 = arg0.field_3794.method_3213();
                    if (selector6 === MapElementVerticalAlignment.field_3410) {
                    } else if (selector6 === MapElementVerticalAlignment.field_3411) {
                        var21 -= ((var19 as { field_143: number }).field_143 / 2 + (var4 as { field_143: number }).field_143) / 2;
                    } else if (selector6 === MapElementVerticalAlignment.field_3412) {
                        var21 -=
                            (((var19 as { field_143: unknown }).field_143 as number) +
                                ((var4 as { field_143: unknown }).field_143 as number)) /
                            2;
                    }
                }
                const var22 = var20 + ((var19 as { field_142: unknown }).field_142 as number);
                const var23 = var21 + ((var19 as { field_143: unknown }).field_143 as number);
                field_6427.field_1107.method_478(
                    var20,
                    var21,
                    var22,
                    var23,
                    var17,
                    (var19 as { field_144: unknown }).field_144,
                    (var19 as { field_146: unknown }).field_146,
                    (var19 as { field_145: unknown }).field_145,
                    (var19 as { field_147: unknown }).field_147,
                    (var18 as { method_114: () => unknown }).method_114(),
                    false
                );
            }
        }
    }
    if (arg0.field_3794 !== undefined && arg0.field_3794.method_1144() !== undefined) {
        const var24: typeof arg0.field_3794 = arg0.field_3794;
        method_5048(arg0.field_3422 + var24.method_3705(), 0, arg0.field_3423 + var24.method_3706());
        let var25: unknown = undefined;
        if (var24.method_3704() === MapOverlayManager.field_3824) {
            var25 = field_6475;
        } else if (var24.method_3704() === MapOverlayManager.field_3825) {
            var25 = field_6476;
        } else if (var24.method_3704() === MapOverlayManager.field_3826) {
            var25 = field_6477;
        }

        if (var25 !== undefined) {
            var25 = (
                field_6423.field_1601.method_1200 as ((arg0: typeof var25) => ReturnType<typeof field_6423.field_1601.method_1200>) &
                    typeof field_6423.field_1601.method_1200
            )(var25);
            if (var25 === null) {
                var25 = undefined;
            }
        }
        if (var25 === undefined) {
            return;
        }
        const var26 = (
            FontRenderer.method_1193 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var25, arg4: null) => number) &
                typeof FontRenderer.method_1193
        )(var24.method_1144() as string, undefined, 0, var25, null);
        const var27 = (
            FontRenderer.method_1194 as ((arg0: string, arg1: undefined, arg2: typeof var25, arg3: null) => number) &
                typeof FontRenderer.method_1194
        )(var24.method_1144() as string, undefined, var25, null);
        if (var2 === 0) {
            field_6445.y += var26 / 2;
        } else {
            field_6445.y -= var2 / 2;
        }
        const var28 = field_6445.x - var27 / 2 - 5;
        const var29 = field_6445.y - var26 - 2;
        if (var24.method_3707() !== 0) {
            field_6427.field_1107.method_469(var28, var29, var27 + 10, var26 + 1, var24.method_3707(), false);
        }
        if (var24.method_3708() !== 0) {
            field_6427.field_1107.method_474(var28, var29, var27 + 10, var26 + 1, 1, var24.method_3708(), false);
        }
        let var30 = var24.method_3702();
        if (arg0.field_3796 && var24.method_3703() !== -1) {
            var30 = var24.method_3703();
        }
        (
            FontRenderer.method_1188 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: typeof var25,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: null,
                arg13: null
            ) => void) &
                typeof FontRenderer.method_1188
        )(
            var24.method_1144() as string,
            field_6445.x,
            field_6445.y,
            var25,
            -1,
            -1,
            TextAlignment.field_1319,
            TextAlignment.field_1320,
            0,
            0,
            var30,
            255,
            null,
            null
        );
    }
    if (arg0.field_3794 !== undefined && arg0.field_3794.method_3205() !== undefined) {
        const var31: typeof arg0.field_3794 = arg0.field_3794;
        const var32 = var31.method_3205();
        field_6458.length = (var32 as { field_3424: { length: number } }).field_3424.length;
        for (let var33 = 0; var33 < field_6458.length; var33 += 2) {
            method_5048(
                (var32 as { field_3424: number[] }).field_3424[var33] + arg0.field_3422,
                0,
                (var32 as { field_3424: number[] }).field_3424[var33 + 1] + arg0.field_3423
            );
            field_6458[var33] = field_6445.x;
            field_6458[var33 + 1] = field_6445.y;
        }
        field_6427.field_1107.method_470(
            field_6458,
            (var32 as { field_3425: unknown }).field_3425,
            (var32 as { field_3426: unknown }).field_3426,
            false
        );
        for (let var34 = 0; var34 < field_6458.length - 2; var34 += 2) {
            field_6427.field_1107.method_477(
                field_6458[var34],
                field_6458[var34 + 1],
                field_6458[var34 + 2],
                field_6458[var34 + 3],
                1,
                (var32 as { field_3427: unknown[] }).field_3427[(var32 as { field_3428: number[] }).field_3428[var34 / 2]],
                false
            );
        }
        field_6427.field_1107.method_477(
            field_6458[field_6458.length - 2],
            field_6458[field_6458.length - 1],
            field_6458[0],
            field_6458[1],
            1,
            (var32 as { field_3427: unknown[] }).field_3427[(var32 as { field_3428: number[] }).field_3428[field_6458.length / 2 - 1]],
            false
        );
    }
};

// 855 obf: bootstrap.bqe.s
const method_5066 = (): boolean => {
    const var1 = field_6462!.method_3193();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_6459 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_6462!.method_2577() as (
                    { method_2793: (arg0: unknown) => { x: number; field_1636: number } } | { method_2794: (arg0: CoordGrid) => unknown }
                ) & {
                    method_2793: (arg0: unknown) => unknown;
                }
            ).method_2793(var3.field_2091);
            if (var4 !== undefined) {
                (
                    field_6464.push as ((arg0: {
                        field_3828: number | undefined;
                        field_3834: { field_3422: number; field_3423: number; field_3797: number };
                    }) => number) &
                        typeof field_6464.push
                )({
                    field_3828: field_6463,
                    field_3834: {
                        field_3422: (var4 as typeof var4 & { x: number }).x * MapConstants.field_1418,
                        field_3423: (var4 as typeof var4 & { field_1636: number }).field_1636 * MapConstants.field_1418,
                        field_3797: var3.field_3416
                    }
                });
            }
        }
    }
    return true;
};

// 855 obf: bootstrap.bqe.B
method_5044 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_6466[arg0!] = field_6465.length;
    (field_6465[field_6465.length++] as
        | {
              // 855 obf: bootstrap._ftn
              field_2102: number;
              // 855 obf: bootstrap._qut
              field_3835: number;
              // 855 obf: bootstrap._qur
              field_3829: number[];
              // 855 obf: bootstrap._quq
              field_3830: {
                  field_432: { method_93: () => unknown };
                  field_3798: unknown;
                  field_664: WebGLBuffer | null;
                  field_665: WebGLBuffer | null;
                  field_3801: { field_3806: { field_425: unknown } };
              }[][];
              // 855 obf: bootstrap._qui
              field_3828: number | undefined;
              // 855 obf: bootstrap._qun
              field_3836: number;
              // 855 obf: bootstrap._qup
              field_3837: number;
              // 855 obf: bootstrap._qus
              field_3838: boolean;
              // 855 obf: bootstrap._quc
              field_3827: boolean;
          }
        | {
              field_3828: number | undefined;
              field_3836: number | undefined;
              field_3837: number | undefined;
              field_2102: number;
              field_3830: {
                  field_432: { method_93: () => void };
                  field_3798: unknown;
                  field_664: WebGLBuffer | null;
                  field_665: WebGLBuffer | null;
                  field_3801: { field_3806: { field_425: { method_93: unknown }[] } };
              }[][];
              field_3829: {};
              field_3838: false;
              field_3835: number;
          }) = {
        field_3828: arg0,
        field_3836: arg2,
        field_3837: arg3,
        field_2102: arg1,
        field_3830: new Array<
            {
                field_432: { method_93: () => void };
                field_3798: unknown;
                field_664: WebGLBuffer | null;
                field_665: WebGLBuffer | null;
                field_3801: { field_3806: { field_425: { method_93: unknown }[] } };
            }[]
        >(0),
        field_3829: {},
        field_3838: false,
        field_3835: 0
    };
};

// 855 obf: bootstrap.bqe.J
method_5045 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_6466[arg0!];
    let var2 = field_6465[var1].field_3829[arg1!];
    if (var2 === undefined) {
        var2 = field_6465[var1].field_3830.length;
        field_6465[var1].field_3829[arg1!] = var2;
        (field_6465[var1].field_3830[var2] as
            | {
                  field_432: { method_93: () => unknown };
                  field_3798: unknown;
                  field_664: WebGLBuffer | null;
                  field_665: WebGLBuffer | null;
                  field_3801: { field_3806: { field_425: unknown } };
              }[]
            | {
                  field_3839: number | null | undefined;
                  field_3821: {
                      // 855 obf: bootstrap._qvo
                      field_3424: {
                          field_3195: number;
                          x: number | undefined;
                          field_1636: number | undefined;
                          y: number;
                          materialRgba: number;
                      }[];
                      // 855 obf: bootstrap._qvp
                      field_3804: number[];
                      // 855 obf: bootstrap._qvr
                      field_3798: boolean;
                      // 855 obf: bootstrap._qvs
                      field_3799: boolean;
                      // 855 obf: bootstrap._qum
                      field_3797: number;
                      // 855 obf: bootstrap._qvk
                      field_3815: number;
                      // 855 obf: bootstrap._qvc
                      field_3811: number;
                      // 855 obf: bootstrap._qve
                      field_3812: number;
                      // 855 obf: bootstrap._qwa
                      field_3816: number;
                      // 855 obf: bootstrap._qvg
                      field_3813: number | undefined;
                      // 855 obf: bootstrap._qvh
                      field_3814: number | undefined;
                      // 855 obf: bootstrap._qwb
                      field_3817: number;
                      // 855 obf: bootstrap._qvw
                      field_3794: {
                          method_3209: () => boolean;
                          method_1144: () => unknown;
                          method_3704: () => number;
                          method_3212: () => unknown;
                          method_3213: () => unknown;
                          method_3205: () => unknown;
                          method_3705: () => number;
                          method_3706: () => number;
                          method_3707: () => unknown;
                          method_3708: () => unknown;
                          method_3702: () => number;
                          method_3703: () => number;
                          method_1379: () => unknown;
                      };
                      // 855 obf: bootstrap._qwh
                      field_3795: boolean;
                      // 855 obf: bootstrap._quu
                      field_3800: number;
                      // 855 obf: bootstrap._qwy
                      field_3801: boolean;
                      // 855 obf: bootstrap._pze
                      field_432: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
                      // 855 obf: bootstrap._fwl
                      field_3422: number;
                      // 855 obf: bootstrap._fwm
                      field_3423: number;
                      // 855 obf: bootstrap._que
                      field_3796: boolean;
                      // 855 obf: bootstrap._qvy
                      field_3802: { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
                      // 855 obf: bootstrap._qvz
                      field_3803: { method_233: () => boolean; method_204: () => unknown };
                      // 855 obf: bootstrap._gip
                      field_664: WebGLBuffer | null;
                      // 855 obf: bootstrap._giq
                      field_665: WebGLBuffer | null;
                      // 855 obf: bootstrap._qws
                      field_3805: number;
                      // 855 obf: bootstrap._qxa
                      field_3806: { texture: { method_101: () => unknown } };
                  }[];
              }) = {
            field_3839: arg1,
            field_3821: new Array<{
                // 855 obf: bootstrap._qvo
                field_3424: {
                    field_3195: number;
                    x: number | undefined;
                    field_1636: number | undefined;
                    y: number;
                    materialRgba: number;
                }[];
                // 855 obf: bootstrap._qvp
                field_3804: number[];
                // 855 obf: bootstrap._qvr
                field_3798: boolean;
                // 855 obf: bootstrap._qvs
                field_3799: boolean;
                // 855 obf: bootstrap._qum
                field_3797: number;
                // 855 obf: bootstrap._qvk
                field_3815: number;
                // 855 obf: bootstrap._qvc
                field_3811: number;
                // 855 obf: bootstrap._qve
                field_3812: number;
                // 855 obf: bootstrap._qwa
                field_3816: number;
                // 855 obf: bootstrap._qvg
                field_3813: number | undefined;
                // 855 obf: bootstrap._qvh
                field_3814: number | undefined;
                // 855 obf: bootstrap._qwb
                field_3817: number;
                // 855 obf: bootstrap._qvw
                field_3794: {
                    method_3209: () => boolean;
                    method_1144: () => unknown;
                    method_3704: () => number;
                    method_3212: () => number;
                    method_3213: () => number;
                    method_3205: () => unknown;
                    method_3705: () => number;
                    method_3706: () => number;
                    method_3707: () => number;
                    method_3708: () => number;
                    method_3702: () => number;
                    method_3703: () => number;
                    method_1379: () => number;
                };
                // 855 obf: bootstrap._qwh
                field_3795: boolean;
                // 855 obf: bootstrap._quu
                field_3800: number;
                // 855 obf: bootstrap._qwy
                field_3801: boolean;
                // 855 obf: bootstrap._pze
                field_432: class_62;
                // 855 obf: bootstrap._fwl
                field_3422: number;
                // 855 obf: bootstrap._fwm
                field_3423: number;
                // 855 obf: bootstrap._que
                field_3796: boolean;
                // 855 obf: bootstrap._qvy
                field_3802: class_62;
                // 855 obf: bootstrap._qvz
                field_3803: class_62;
                // 855 obf: bootstrap._gip
                field_664: WebGLBuffer | null;
                // 855 obf: bootstrap._giq
                field_665: WebGLBuffer | null;
                // 855 obf: bootstrap._qws
                field_3805: number;
                // 855 obf: bootstrap._qxa
                field_3806: { texture: { method_101: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_6429) {
        if ((field_6465[var1].field_3830[var2] as { field_432: { method_93: () => unknown }; field_3798: unknown; field_664: WebGLBuffer | null; field_665: WebGLBuffer | null; field_3801: { field_3806: { field_425: unknown } }; }[] & { field_3821: { length: number } }).field_3821.length === 0) {
            (
                field_6465[var1].field_3830[var2] as {
                    field_432: { method_93: () => unknown };
                    field_3798: unknown;
                    field_664: WebGLBuffer | null;
                    field_665: WebGLBuffer | null;
                    field_3801: { field_3806: { field_425: unknown } };
                }[] & {
                    field_3821: {
                        push: (arg0: {
                            field_3424: {
                                field_3195: number;
                                x: number | undefined;
                                field_1636: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_3804: number[];
                            field_3798: boolean;
                            field_3799: boolean;
                        }) => void;
                    };
                }
            ).field_3821.push({
                field_3424: new Array<{
                    field_3195: number;
                    x: number | undefined;
                    field_1636: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_3804: new Array<number>(0),
                field_3798: true,
                field_3799: false
            });
        }
        const var3 = (
            field_6465[var1].field_3830[var2] as {
                field_432: { method_93: () => unknown };
                field_3798: unknown;
                field_664: WebGLBuffer | null;
                field_665: WebGLBuffer | null;
                field_3801: { field_3806: { field_425: unknown } };
            }[] & { field_3821: unknown[] }
        ).field_3821[0];
        (method_5051 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_5051)(var3, arg2);
    } else {
        (
            field_6465[var1].field_3830[var2] as {
                field_432: { method_93: () => unknown };
                field_3798: unknown;
                field_664: WebGLBuffer | null;
                field_665: WebGLBuffer | null;
                field_3801: { field_3806: { field_425: unknown } };
            }[] & {
                field_3821: {
                    push: (arg0: {
                        // 855 obf: bootstrap._qvu
                        field_3788: undefined;
                        // 855 obf: bootstrap._qvo
                        field_3424: {
                            field_3195: number;
                            x: number | undefined;
                            field_1636: number | undefined;
                            y: number;
                            materialRgba: number;
                        }[];
                        // 855 obf: bootstrap._qvp
                        field_3804: number[];
                        // 855 obf: bootstrap._qvr
                        field_3798: boolean;
                        // 855 obf: bootstrap._qvs
                        field_3799: boolean;
                        // 855 obf: bootstrap._qum
                        field_3797: number;
                        // 855 obf: bootstrap._qvi
                        field_3810: number;
                        // 855 obf: bootstrap._qvc
                        field_3811: number;
                        // 855 obf: bootstrap._qve
                        field_3812: number;
                        // 855 obf: bootstrap._qvg
                        field_3813: number | undefined;
                        // 855 obf: bootstrap._qvh
                        field_3814: number | undefined;
                        // 855 obf: bootstrap._qvk
                        field_3815: number;
                        // 855 obf: bootstrap._qwa
                        field_3816: number;
                        // 855 obf: bootstrap._qwb
                        field_3817: number;
                        // 855 obf: bootstrap._qvw
                        field_3794: {
                            method_3209: () => boolean;
                            method_1144: () => unknown;
                            method_3704: () => number;
                            method_3212: () => unknown;
                            method_3213: () => unknown;
                            method_3205: () => unknown;
                            method_3705: () => number;
                            method_3706: () => number;
                            method_3707: () => unknown;
                            method_3708: () => unknown;
                            method_3702: () => number;
                            method_3703: () => number;
                            method_1379: () => unknown;
                        };
                        // 855 obf: bootstrap._qwh
                        field_3795: boolean;
                        // 855 obf: bootstrap._quu
                        field_3800: number;
                        // 855 obf: bootstrap._qwy
                        field_3801: boolean;
                        // 855 obf: bootstrap._pze
                        field_432: class_62;
                        // 855 obf: bootstrap._fwl
                        field_3422: number;
                        // 855 obf: bootstrap._fwm
                        field_3423: number;
                        // 855 obf: bootstrap._que
                        field_3796: boolean;
                        // 855 obf: bootstrap._qvy
                        field_3802: class_62;
                        // 855 obf: bootstrap._qvz
                        field_3803: class_62;
                        // 855 obf: bootstrap._gip
                        field_664: WebGLBuffer | null;
                        // 855 obf: bootstrap._giq
                        field_665: WebGLBuffer | null;
                        // 855 obf: bootstrap._qws
                        field_3805: number;
                        // 855 obf: bootstrap._qxa
                        field_3806: { texture: { method_101: () => unknown } };
                    }) => void;
                };
            }
        ).field_3821.push(arg2);
        if (arg1 === field_6430 && --field_6465[var1].field_3835 === 0) {
            (
                method_5054 as ((
                    arg0: {
                        field_432: { method_93: () => unknown };
                        field_3798: unknown;
                        field_664: WebGLBuffer | null;
                        field_665: WebGLBuffer | null;
                        field_3801: { field_3806: { field_425: unknown } };
                    }[]
                ) => void) &
                    typeof method_5054
            )(field_6465[var1].field_3830[var2]);
        }
    }
    if (field_6473[arg1!] === undefined) {
        method_5046(arg1, 0);
    }
    if (arg2.field_3788 !== undefined) {
        field_6485.push(arg2.field_3788);
        arg2.field_3788 = undefined;
    }
};

// 855 obf: bootstrap.bqe.m
method_5046 = (arg0: number | null | undefined, arg1: number): void => {
    field_6473[arg0!] = field_6472.length;
    field_6472.push({
        type: arg0,
        priority: arg1
    });
    field_6474 = true;
};

// 855 obf: bootstrap.bqe.v
method_5047 = (arg0) => {
    if (arg0.field_3797 !== undefined) {
        const var1 = field_6425.method_1317(Js5ConfigGroup_.field_356.field_330, arg0.field_3797);
        if (var1 === null) {
            return null;
        }
        let var2 = var1.method_2224();
        let var3 = (var1 as typeof var1 & { method_3701: () => unknown }).method_3701();
        let var4 = (var1 as typeof var1 & { method_3710: () => unknown }).method_3710();
        if ((var1 as typeof var1 & { method_3207: () => unknown }).method_3207()) {
            const var5 = (var1 as typeof var1 & { method_3208: () => MapElementType }).method_3208();
            if (var5 === null) {
                return null;
            }
            if (var5 === undefined || !(var5 as typeof var5 & { method_3209: () => unknown }).method_3209()) {
                return;
            }
            var2 = (var5 as typeof var5 & { method_2224: () => number }).method_2224();
            var3 = (var5 as typeof var5 & { method_3701: () => unknown }).method_3701();
            var4 = (var5 as typeof var5 & { method_3710: () => unknown }).method_3710();
        }
        if (!(var1 as typeof var1 & { method_3709: () => unknown }).method_3709()) {
            return undefined;
        }
        (arg0.field_3794 as
            | {
                  method_3209: () => boolean;
                  method_1144: () => unknown;
                  method_3704: () => number;
                  method_3212: () => unknown;
                  method_3213: () => unknown;
                  method_3205: () => unknown;
                  method_3705: () => number;
                  method_3706: () => number;
                  method_3707: () => unknown;
                  method_3708: () => unknown;
                  method_3702: () => number;
                  method_3703: () => number;
                  method_1379: () => unknown;
              }
            | {
                  method_2224: () => number;
                  method_3701: () => number;
                  method_3710: () => number;
                  method_3207: () => unknown;
                  method_3208: () => { method_3209: unknown; method_2224: unknown; method_3701: unknown; method_3710: unknown };
                  method_3709: () => unknown;
                  method_3700: () => unknown;
                  method_1379: () => unknown;
                  method_3209: () => boolean;
                  method_1144: () => unknown;
                  method_3704: () => number;
                  method_3212: () => unknown;
                  method_3213: () => unknown;
                  method_3205: () => unknown;
                  method_3705: () => number;
                  method_3706: () => number;
                  method_3707: () => unknown;
                  method_3708: () => unknown;
                  method_3702: () => number;
                  method_3703: () => number;
              }
            | { method_2224: () => number; method_1972: () => unknown }) = var1;
        if (var2 !== -1) {
            arg0.field_432 = RGBAImage.method_211(var2) as {
                method_233: () => unknown;
                method_491: () => unknown;
                method_204: () => unknown;
            };
        }
        if (var3 !== -1) {
            arg0.field_3802 = (
                RGBAImage.method_211 as ((arg0: typeof var3) => ReturnType<typeof RGBAImage.method_211>) & typeof RGBAImage.method_211
            )(var3) as { method_233: () => boolean; method_491: () => unknown; method_204: () => unknown };
        }
        if (var4 !== -1) {
            arg0.field_3803 = (
                RGBAImage.method_211 as ((arg0: typeof var4) => ReturnType<typeof RGBAImage.method_211>) & typeof RGBAImage.method_211
            )(var4) as { method_233: () => boolean; method_204: () => unknown };
        }
        if ((var1 as typeof var1 & { method_3700: () => unknown }).method_3700()) {
            const var6 = new CoordGrid(0, arg0.field_3422 / MapConstants.field_1418, arg0.field_3423 / MapConstants.field_1418);
            arg0.field_3788 = {
                field_3818: arg0.field_3797,
                field_3819: var6.pack()
            };
        }
        field_6471[(var1 as typeof var1 & { method_1379: number }).method_1379] = true;
        return (var1 as typeof var1 & { method_1379: () => unknown }).method_1379();
    } else if (arg0.field_3800 !== undefined) {
        const var7 = field_6425.method_1317(Js5ConfigGroup_.field_354.field_330, arg0.field_3800);
        if (var7 === null) {
            return null;
        }
        const var8 = var7.method_2224();
        if (var8 === undefined || var8 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_3820 !== undefined) {
            if (!(var7 as typeof var7 & { method_1972: () => unknown }).method_1972() || (arg0.field_3820.width === 1 && arg0.field_3820.length === 1)) {
                arg0.field_3820 = undefined;
            }
        }
        if (arg0.field_432 === undefined) {
            arg0.field_432 = RGBAImage.method_211(var8) as {
                method_233: () => unknown;
                method_491: () => unknown;
                method_204: () => unknown;
            };
        }
        if (!arg0.field_432.method_233()) {
            return null;
        }
        return field_6430;
    } else {
        throw new Error('1538 ');
    }
};

// 855 obf: bootstrap.bqe.y
const method_5067 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_6466[arg0];
    const var4 = field_6465[var3].field_3829[field_6429];
    const var5 = (
        field_6465[var3].field_3830[var4] as {
            field_432: { method_93: () => unknown };
            field_3798: unknown;
            field_664: WebGLBuffer | null;
            field_665: WebGLBuffer | null;
            field_3801: { field_3806: { field_425: unknown } };
        }[] & { field_3821: unknown }
    ).field_3821;
    const var6 = field_6462!.method_2908(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_6462!
            .method_1330()
            .method_1331(
                (var8 as { field_3815: number }).field_3815,
                (var8 as { field_3811: number }).field_3811,
                (var8 as { field_3812: number }).field_3812,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_3816: unknown }).field_3816 = (var8 as { field_3815: unknown }).field_3815;
        var9 = field_6462!
            .method_1330()
            .method_1331(
                (var8 as { field_3815: number }).field_3815,
                (var8 as { field_3813: number }).field_3813,
                (var8 as { field_3814: number }).field_3814,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_3817: unknown }).field_3817 = (var8 as { field_3815: unknown }).field_3815;
    }
};

// 855 obf: bootstrap.bqe.ar
method_5048 = (arg0: number, arg1: number, arg2: number): void => {
    field_6449[0] = field_6454[0] * arg0 + field_6454[4] * arg1 + field_6454[8] * arg2 + field_6454[12];
    field_6449[1] = field_6454[1] * arg0 + field_6454[5] * arg1 + field_6454[9] * arg2 + field_6454[13];
    field_6449[3] = field_6454[3] * arg0 + field_6454[7] * arg1 + field_6454[11] * arg2 + field_6454[15];
    field_6445.x = field_6452.x + ((field_6449[0] / field_6449[3] + 1) * field_6452.w) / 2;
    field_6445.y = field_6452.y + ((-field_6449[1] / field_6449[3] + 1) * field_6452.field_134) / 2;
};

// 855 obf: bootstrap.bqe.h
const method_5068 = MapOverlayManager.method_3736;

// 855 obf: bootstrap.bqe.ay
const method_5069 = (
    arg0: {
        // 855 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 855 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 855 obf: bootstrap.bqe.x
method_5049 = (): void => {
    field_6472.sort(method_5069);
    for (let var1 = 0; var1 < field_6472.length; var1++) {
        field_6473[field_6472[var1].type!] = var1;
    }
};

// 855 obf: bootstrap.bqe.b
method_5050 = (): void => {
    const var1 = field_6446.x - field_6452.x;
    const var2 = field_6446.y - field_6452.y;
    for (let var3 = 0; var3 < field_6478.length; var3++) {
        const var4 = field_6478[var3];
        if (var4.field_3796) {
            if (!var4.field_3795) {
                var4.field_3795 = true;
                field_6423.field_1584.method_1167(ClientTriggerType.field_1563, var4.field_3797, var4.field_3794.method_1379(), var1, var2);
            }
            if (var4.field_3795) {
                field_6423.field_1584.method_1167(ClientTriggerType.field_1565, var4.field_3797, var4.field_3794.method_1379(), var1, var2);
            }
        } else if (var4.field_3795) {
            var4.field_3795 = false;
            field_6423.field_1584.method_1167(ClientTriggerType.field_1564, var4.field_3794, var4.field_3794.method_1379(), var1, var2);
        }
    }
};

// 855 obf: bootstrap.bqe.aU
method_5051 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_3424.length; var3++) {
        if (arg1.field_3810 !== arg0.field_3424[var3].field_3195) {
            continue;
        }
        const var4 = arg0.field_3424[var3].x;
        const var5 = arg0.field_3424[var3].field_1636;
        if (var1 === undefined) {
            if (arg1.field_3811 === var4 && arg1.field_3812 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_3813 === var4 && arg1.field_3814 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_3424.length;
        (
            arg0.field_3424.push as ((arg0: { x: number; y: number; field_1636: number; materialRgba: number }) => number) &
                typeof arg0.field_3424.push
        )({
            x: arg1.field_3811,
            y: 0,
            field_1636: arg1.field_3812,
            materialRgba: arg1.field_3810
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_3424.length;
        (
            arg0.field_3424.push as ((arg0: {
                x: number | undefined;
                y: number;
                field_1636: number | undefined;
                materialRgba: number;
            }) => number) &
                typeof arg0.field_3424.push
        )({
            x: arg1.field_3813,
            y: 0,
            field_1636: arg1.field_3814,
            materialRgba: arg1.field_3810
        });
    }
    arg0.field_3804.push(var1);
    arg0.field_3804.push(var2);
};

// 855 obf: bootstrap.bqe.C
method_5052 = (arg0) => {
    arg0.field_3799 = true;
    if (arg0.field_3424!.length === 0) {
        return;
    }
    arg0.field_664 = field_6427.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_6441 * arg0.field_3424!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_665 = field_6427.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_3804!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_3424!.length; var7++) {
        const var8 = arg0.field_3424![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.field_1636!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_6427.gl.bindBuffer(field_6427.gl.ARRAY_BUFFER, arg0.field_664);
    field_6427.gl.bufferData(field_6427.gl.ARRAY_BUFFER, var1, field_6427.gl.STATIC_DRAW);
    arg0.field_3805 = 0;
    for (let var9 = 0; var9 < arg0.field_3804!.length; var9++) {
        var5[arg0.field_3805++] = arg0.field_3804![var9];
    }
    field_6427.gl.bindBuffer(field_6427.gl.ELEMENT_ARRAY_BUFFER, arg0.field_665);
    field_6427.gl.bufferData(field_6427.gl.ELEMENT_ARRAY_BUFFER, var4, field_6427.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_3424 = undefined;
    arg0.field_3804 = undefined;
};

// 855 obf: bootstrap.bqe.X
method_5053 = (arg0): void => {
    field_6427.field_1107.method_485();
    const var1 = ShaderManager.method_391(ShaderType.field_716.id, new EffectList([EffectType.field_641]));
    ShaderManager.method_425(var1, true);
    field_6427.gl.lineWidth(1);
    field_6427.gl.bindBuffer(field_6427.gl.ARRAY_BUFFER, arg0.field_664);
    field_6427.gl.bindBuffer(field_6427.gl.ELEMENT_ARRAY_BUFFER, arg0.field_665);
    field_6427.gl.uniformMatrix4fv(var1.method_407(ShaderElement.field_171.id)!, false, field_6454);
    field_6427.gl.vertexAttribPointer(var1.method_409(ShaderElement.field_290.id), 3, field_6427.gl.FLOAT, false, field_6441, 0);
    field_6427.gl.vertexAttribPointer(var1.method_409(ShaderElement.field_292.id), 4, field_6427.gl.UNSIGNED_BYTE, false, field_6441, 12);
    field_6427.gl.drawElements(field_6427.gl.LINES, arg0.field_3805, field_6427.gl.UNSIGNED_SHORT, 0);
    field_6427.method_789();
    field_6427.method_431();
};

// 855 obf: bootstrap.bqe.af
method_5054 = (arg0) => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    let var9:
        | {
              // 855 obf: bootstrap._bsd
              field_425: {
                  field_143: number;
                  field_142: number;
                  field_145: number;
                  field_144: number;
                  field_147: number;
                  field_146: number;
                  field_1323: unknown;
              }[];
              // 855 obf: bootstrap._qvm
              field_3821: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_3821.length === 0) {
        return;
    }
    const var10 = {
        field_3840: new Array<{
            texture: unknown;
            field_425: {
                field_143: number;
                field_142: number;
                field_145: number;
                field_144: number;
                field_147: number;
                field_146: number;
                field_1323: unknown;
            }[];
            field_3821: unknown[];
        }>(0),
        field_3841: new Array<WebGLBuffer | null>(0),
        field_3842: new Array<unknown>(0),
        field_3804: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_3821.length; var11++) {
        const var12:
            | {
                  // 855 obf: bootstrap._pze
                  field_432: {
                      method_204: () => number;
                      method_491: () => SpriteAtlasManager;
                      method_93: () => void;
                  };
                  // 855 obf: bootstrap._quw
                  field_3832: number;
                  // 855 obf: bootstrap._fwl
                  field_3422: number;
                  // 855 obf: bootstrap._fwm
                  field_3423: number;
                  // 855 obf: bootstrap._quy
                  field_3833: unknown;
              }
            | { field_3801: boolean; field_3806: unknown; field_664: WebGLBuffer | null; field_3805: number } = arg0.field_3821[var11];
        const var13 = (var12 as typeof var12 & { field_432: { method_204: () => number } }).field_432.method_204();
        const var14 = (var12 as typeof var12 & { field_432: { method_491: () => SpriteAtlasManager } }).field_432.method_491();
        const var15 = var14.method_114();

        for (let var16 = 0; var16 < var10.field_3840.length; var16++) {
            if (var10.field_3840[var16].texture === var15) {
                var9 = var10.field_3840[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_3840.push as ((arg0: { texture: unknown; field_425: {}; field_3821: unknown[] }) => number) &
                    typeof var10.field_3840.push
            )({
                texture: var15,
                field_425: {},
                field_3821: new Array<unknown>(0)
            });
            var9 = var10.field_3840[var10.field_3840.length - 1];
        }
        if (var9.field_425[var13] === undefined) {
            const var17 = var14.method_120(var13);
            (var9.field_425[var13] as
                | {
                      field_143: number;
                      field_142: number;
                      field_145: number;
                      field_144: number;
                      field_147: number;
                      field_146: number;
                      field_1323: unknown;
                  }
                | {
                      field_1323: {
                          method_204: () => number;
                          method_491: () => SpriteAtlasManager;
                          method_93: () => void;
                      };
                      field_144: number;
                      field_146: number;
                      field_145: number;
                      field_147: number;
                      field_142: unknown;
                      field_143: unknown;
                  }) = {
                field_1323: (
                    var12 as typeof var12 & {
                        field_432:
                            | unknown
                            | {
                                  method_204: () => number;
                                  method_491: () => SpriteAtlasManager;
                                  method_93: () => void;
                              };
                    }
                ).field_432,
                field_144: var17.field_144 * field_6427.field_1107.field_805,
                field_146: var17.field_146 * field_6427.field_1107.field_805,
                field_145: var17.field_145 * field_6427.field_1107.field_805,
                field_147: var17.field_147 * field_6427.field_1107.field_805,
                field_142: var17.field_142,
                field_143: var17.field_143
            };
        } else {
            (var12 as typeof var12 & { field_432: { method_93: () => void } }).field_432.method_93();
        }
        var9.field_3821!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_3840.length; var18++) {
        var9 = var10.field_3840[var18];
        const var19 = new ArrayBuffer(field_6442 * var9.field_3821!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_3821!.length; var24++) {
            const var25:
                | {
                      // 855 obf: bootstrap._pze
                      field_432: {
                          method_204: () => number;
                          method_491: () => SpriteAtlasManager;
                          method_93: () => void;
                      };
                      // 855 obf: bootstrap._quw
                      field_3832: number;
                      // 855 obf: bootstrap._fwl
                      field_3422: number;
                      // 855 obf: bootstrap._fwm
                      field_3423: number;
                      // 855 obf: bootstrap._quy
                      field_3833: unknown;
                  }
                | { field_3801: boolean; field_3806: unknown; field_664: WebGLBuffer | null; field_3805: number } = var9.field_3821![
                var24
            ] as {
                // 855 obf: bootstrap._pze
                field_432: {
                    method_204: () => number;
                    method_491: () => SpriteAtlasManager;
                    method_93: () => void;
                };
                // 855 obf: bootstrap._quw
                field_3832: number;
                // 855 obf: bootstrap._fwl
                field_3422: number;
                // 855 obf: bootstrap._fwm
                field_3423: number;
                // 855 obf: bootstrap._quy
                field_3833: unknown;
            };
            const var26 = var25.field_432.method_204();
            const var27 = (var25.field_3832 & 1) === 1 ? var9.field_425[var26].field_143 : var9.field_425[var26].field_142;
            const var28 = (var25.field_3832 & 1) === 1 ? var9.field_425[var26].field_142 : var9.field_425[var26].field_143;
            const var29 = var25.field_3422;
            const var30 = var25.field_3423 + MapConstants.field_1418 * 2;
            const var31 = var30 - (MapConstants.field_1418 * var28) / 5;
            const var32 = var29 + (MapConstants.field_1418 * var27) / 5;
            const var33 = var25.field_3833 ? var9.field_425[var26].field_145 : var9.field_425[var26].field_144;
            const var34 = var25.field_3833 ? var9.field_425[var26].field_144 : var9.field_425[var26].field_145;

            if (var25.field_3832 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_425[var26].field_147;
                var3 = var5 = var34;
                var8 = var6 = var9.field_425[var26].field_146;
            } else if (var25.field_3832 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_425[var26].field_147;
                var7 = var5 = var34;
                var8 = var2 = var9.field_425[var26].field_146;
            } else if (var25.field_3832 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_425[var26].field_147;
                var1 = var7 = var34;
                var2 = var4 = var9.field_425[var26].field_146;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_425[var26].field_147;
                var1 = var3 = var34;
                var4 = var6 = var9.field_425[var26].field_146;
            }

            var21[var23++] = var29;
            var21[var23++] = var22;
            var21[var23++] = var31;
            var20[var23 * 2] = var7;
            var20[var23 * 2 + 1] = var8;
            var23++;
            var21[var23++] = var29;
            var21[var23++] = var22;
            var21[var23++] = var30;
            var20[var23 * 2] = var1;
            var20[var23 * 2 + 1] = var2;
            var23++;
            var21[var23++] = var32;
            var21[var23++] = var22;
            var21[var23++] = var30;
            var20[var23 * 2] = var3;
            var20[var23 * 2 + 1] = var4;
            var23++;
            var21[var23++] = var32;
            var21[var23++] = var22;
            var21[var23++] = var31;
            var20[var23 * 2] = var5;
            var20[var23 * 2 + 1] = var6;
            var23++;
        }
        const var35 = field_6427.gl.createBuffer();
        field_6427.gl.bindBuffer(field_6427.gl.ARRAY_BUFFER, var35);
        field_6427.gl.bufferData(field_6427.gl.ARRAY_BUFFER, var19, field_6427.gl.STATIC_DRAW);
        let var36 = var9.field_3821!.length * 6;
        if (var36 > field_6443) {
            if (field_6444 !== undefined) {
                field_6427.gl.deleteBuffer(field_6444);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_3821!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_6443 = var36;
            field_6444 = field_6427.gl.createBuffer();
            field_6427.gl.bindBuffer(field_6427.gl.ELEMENT_ARRAY_BUFFER, field_6444);
            field_6427.gl.bufferData(field_6427.gl.ELEMENT_ARRAY_BUFFER, var37, field_6427.gl.STATIC_DRAW);
        }
        var10.field_3804.push(var36);
        var10.field_3841.push(var35);
        var9.field_3821 = undefined;
    }
    arg0.field_3821.length = 0;
    for (let var40 = 0; var40 < var10.field_3840.length; var40++) {
        arg0.field_3821.push({
            field_3801: true,
            field_3806: var10.field_3840[var40],
            field_664: var10.field_3841[var40],
            field_3805: var10.field_3804[var40]
        });
    }
};

// 855 obf: bootstrap.bqe.aO
method_5055 = (arg0): void => {
    field_6427.field_1107.method_485();
    field_6427.setBlendState(true);
    const var1 = ShaderManager.method_391(ShaderType.field_717.id, new EffectList([EffectType.field_626]));
    ShaderManager.method_425(var1, true);
    field_6427.gl.bindBuffer(field_6427.gl.ARRAY_BUFFER, arg0.field_664);
    field_6427.gl.bindBuffer(field_6427.gl.ELEMENT_ARRAY_BUFFER, field_6444!);
    const var2 = field_6427.bindTexture(TextureUnits.field_98, arg0.field_3806.texture.method_101(), field_6427.gl.TEXTURE_2D);
    field_6427.gl.uniform1i(var1.method_407(ShaderElement.field_188.id)!, var2);
    field_6427.gl.uniformMatrix4fv(var1.method_407(ShaderElement.field_171.id)!, false, field_6454);
    field_6427.gl.vertexAttribPointer(var1.method_409(ShaderElement.field_290.id), 3, field_6427.gl.FLOAT, false, field_6442, 0);
    field_6427.gl.vertexAttribPointer(var1.method_409(ShaderElement.field_297.id), 2, field_6427.gl.SHORT, false, field_6442, 12);
    field_6427.gl.drawElements(field_6427.gl.TRIANGLES, arg0.field_3805, field_6427.gl.UNSIGNED_SHORT, 0);
    field_6427.method_789();
    field_6427.method_431();
};

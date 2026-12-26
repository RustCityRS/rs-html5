import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapElementType } from '../../game/runetek5/config/meltype/MapElementType';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_101 } from '../../unidentified/class_101';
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

// 854 obf: bootstrap.bex.N
let method_4741: () => void;
// 854 obf: bootstrap.bex.z
let method_4742: (
    arg0: number | null | undefined,
    arg1: {
        field_3127: number;
        field_3124: {
            method_2462: () => boolean;
            method_1339: () => unknown;
            method_2445: () => number;
            method_2457: () => unknown;
            method_2458: () => unknown;
            method_2451: () => unknown;
            method_2446: () => number;
            method_2447: () => number;
            method_2448: () => unknown;
            method_2449: () => unknown;
            method_2443: () => number;
            method_2444: () => number;
            method_2236: () => unknown;
        };
        field_3125: boolean;
        field_3128: boolean;
        field_3129: boolean;
        field_3130: number;
        field_3131: boolean;
        field_2323: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
        field_3132: number;
        field_3133: number;
        field_3126: boolean;
        field_3134: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
        field_3135: { method_587: () => boolean; method_571: () => unknown };
        field_3081: { x: number | undefined; y: number; field_948: number | undefined; materialRgba: number }[] | undefined;
        field_441: WebGLBuffer | null;
        field_442: WebGLBuffer | null;
        field_3136: number[] | undefined;
        field_3137: number;
        field_3138: { texture: { method_130: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => void;
// 854 obf: bootstrap.bex.C
let method_4743: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 854 obf: bootstrap.bex.H
let method_4744: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 854 obf: bootstrap._qvw
        field_3095: undefined;
        // 854 obf: bootstrap._qvp
        field_3081: { field_3139: number; x: number | undefined; field_948: number | undefined; y: number; materialRgba: number }[];
        // 854 obf: bootstrap._qvr
        field_3136: number[];
        // 854 obf: bootstrap._qvs
        field_3128: boolean;
        // 854 obf: bootstrap._qvu
        field_3129: boolean;
        // 854 obf: bootstrap._quo
        field_3127: number;
        // 854 obf: bootstrap._qvi
        field_3140: number;
        // 854 obf: bootstrap._qvd
        field_3141: number;
        // 854 obf: bootstrap._qvf
        field_3142: number;
        // 854 obf: bootstrap._qvg
        field_3143: number | undefined;
        // 854 obf: bootstrap._qvh
        field_3144: number | undefined;
        // 854 obf: bootstrap._qvj
        field_3145: number;
        // 854 obf: bootstrap._qwb
        field_3146: number;
        // 854 obf: bootstrap._qwc
        field_3147: number;
        // 854 obf: bootstrap._qvx
        field_3124: {
            method_2462: () => boolean;
            method_1339: () => unknown;
            method_2445: () => number;
            method_2457: () => number;
            method_2458: () => number;
            method_2451: () => unknown;
            method_2446: () => number;
            method_2447: () => number;
            method_2448: () => number;
            method_2449: () => number;
            method_2443: () => number;
            method_2444: () => number;
            method_2236: () => number;
        };
        // 854 obf: bootstrap._qwj
        field_3125: boolean;
        // 854 obf: bootstrap._qux
        field_3130: number;
        // 854 obf: bootstrap._qxb
        field_3131: boolean;
        // 854 obf: bootstrap._pyo
        field_2323: class_101;
        // 854 obf: bootstrap._fwj
        field_3132: number;
        // 854 obf: bootstrap._fwk
        field_3133: number;
        // 854 obf: bootstrap._quk
        field_3126: boolean;
        // 854 obf: bootstrap._qvy
        field_3134: class_101;
        // 854 obf: bootstrap._qwa
        field_3135: class_101;
        // 854 obf: bootstrap._git
        field_441: WebGLBuffer | null;
        // 854 obf: bootstrap._giu
        field_442: WebGLBuffer | null;
        // 854 obf: bootstrap._qwv
        field_3137: number;
        // 854 obf: bootstrap._qxd
        field_3138: { texture: { method_130: () => unknown } };
    }
) => void;
// 854 obf: bootstrap.bex.m
let method_4745: (arg0: number | null | undefined, arg1: number) => void;
// 854 obf: bootstrap.bex.v
let method_4746: (arg0: {
    // 854 obf: bootstrap._quo
    field_3127: number;
    // 854 obf: bootstrap._qvx
    field_3124: {
        method_2462: () => boolean;
        method_1339: () => unknown;
        method_2445: () => number;
        method_2457: () => number;
        method_2458: () => number;
        method_2451: () => unknown;
        method_2446: () => number;
        method_2447: () => number;
        method_2448: () => number;
        method_2449: () => number;
        method_2443: () => number;
        method_2444: () => number;
        method_2236: () => number;
    };
    // 854 obf: bootstrap._pyo
    field_2323: { method_587: () => unknown; method_586: () => unknown; method_571: () => unknown };
    // 854 obf: bootstrap._qvy
    field_3134: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
    // 854 obf: bootstrap._qwa
    field_3135: { method_587: () => boolean; method_571: () => unknown };
    // 854 obf: bootstrap._fwj
    field_3132: number;
    // 854 obf: bootstrap._fwk
    field_3133: number;
    // 854 obf: bootstrap._qvw
    field_3095: { field_3148: number; field_3149: unknown };
    // 854 obf: bootstrap._qux
    field_3130: number;
    // 854 obf: bootstrap._qvc
    field_3150: { width: number; length: number } | undefined;
}) => unknown;
// 854 obf: bootstrap.bex.ar
let method_4747: (arg0: number, arg1: number, arg2: number) => void;
// 854 obf: bootstrap.bex.x
let method_4748: () => void;
// 854 obf: bootstrap.bex.b
let method_4749: () => void;
// 854 obf: bootstrap.bex.aU
let method_4750: (
    arg0: {
        // 854 obf: bootstrap._qvp
        field_3081: { field_3139: number; x: number | undefined; field_948: number | undefined; y: number; materialRgba: number }[];
        // 854 obf: bootstrap._qvr
        field_3136: number[];
    },
    arg1: {
        // 854 obf: bootstrap._qvi
        field_3140: number;
        // 854 obf: bootstrap._qvd
        field_3141: number;
        // 854 obf: bootstrap._qvf
        field_3142: number;
        // 854 obf: bootstrap._qvg
        field_3143: number | undefined;
        // 854 obf: bootstrap._qvh
        field_3144: number | undefined;
    }
) => void;
// 854 obf: bootstrap.bex.D
let method_4751: (arg0: {
    // 854 obf: bootstrap._qvu
    field_3129: boolean;
    // 854 obf: bootstrap._qvp
    field_3081: { x: number | undefined; y: number; field_948: number | undefined; materialRgba: number }[] | undefined;
    // 854 obf: bootstrap._git
    field_441: WebGLBuffer | null;
    // 854 obf: bootstrap._giu
    field_442: WebGLBuffer | null;
    // 854 obf: bootstrap._qvr
    field_3136: number[] | undefined;
    // 854 obf: bootstrap._qwv
    field_3137: number;
}) => void;
// 854 obf: bootstrap.bex.X
let method_4752: (arg0: {
    // 854 obf: bootstrap._git
    field_441: WebGLBuffer | null;
    // 854 obf: bootstrap._giu
    field_442: WebGLBuffer | null;
    // 854 obf: bootstrap._qwv
    field_3137: number;
}) => void;
// 854 obf: bootstrap.bex.ai
let method_4753: (arg0: {
    // 854 obf: bootstrap._qvn
    field_3151: { field_3131: boolean; field_3138: unknown; field_441: WebGLBuffer | null; field_3137: number }[];
}) => void;
// 854 obf: bootstrap.bex.aO
let method_4754: (arg0: {
    // 854 obf: bootstrap._git
    field_441: WebGLBuffer | null;
    // 854 obf: bootstrap._qxd
    field_3138: { texture: { method_130: () => unknown } };
    // 854 obf: bootstrap._qwv
    field_3137: number;
}) => void;

// Candidate method: _bg = init
// Candidate method: _fuq = setWorld
// Candidate method: _qto = setCategoryPriority
// Candidate method: _qua = setDisableTextSize
// Candidate method: _quc = getDisableTextSize
// Candidate method: _qud = setDisableType
// Candidate method: _quf = getDisableType
// Candidate method: _qwm = flashElement
// Candidate method: _qwo = flashElementCategory
// Candidate method: _qwu = findNearestElement
// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.bex.ac
let field_5871: {
    // 854 obf: bootstrap._bwz
    field_2329: unknown;
    // 854 obf: bootstrap._iv
    field_1662: {
        method_1522: (
            arg0: number,
            arg1: number
        ) =>
            | {
                  method_2441: () => number;
                  method_2442: () => number;
                  method_2455: () => number;
                  method_2459: () => boolean;
                  method_2461: () => { method_2462: unknown; method_2441: unknown; method_2442: unknown; method_2455: unknown };
                  method_2450: () => boolean;
                  method_2440: () => boolean;
                  method_2236: () => number;
                  method_2462: () => boolean;
                  method_1339: () => unknown;
                  method_2445: () => number;
                  method_2457: () => number;
                  method_2458: () => number;
                  method_2451: () => unknown;
                  method_2446: () => number;
                  method_2447: () => number;
                  method_2448: () => number;
                  method_2449: () => number;
                  method_2443: () => number;
                  method_2444: () => number;
              }
            | MSIType;
    };
    // 854 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 854 obf: bootstrap._bi
    field_261: {
        method_1317: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_1369: {
            method_1246: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1253: (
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
            method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_1249: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_1245: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1252: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_755: () => void;
            field_1348: number;
        };
        method_731: () => void;
        method_326: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 854 obf: bootstrap._clm
    field_2343: typeof FontProvider;
    // 854 obf: bootstrap._om
    field_3123: typeof ScriptRunner;
};
// 854 obf: bootstrap.bex.U
let field_5872: unknown;
// 854 obf: bootstrap.bex.I
let field_5873: typeof field_5871.field_1662;
// 854 obf: bootstrap.bex.ag
let field_5874: unknown;
// 854 obf: bootstrap.bex.aj
let field_5875: {
    // 854 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 854 obf: bootstrap._mhi
    field_1369: {
        method_1246: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_1253: (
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
        method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_1249: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_1245: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_1252: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_755: () => void;
        field_1348: number;
    };

    // 854 obf: bootstrap._mjx
    method_731: () => void;

    // 854 obf: bootstrap._mjn
    method_326: () => void;

    // 854 obf: bootstrap._mhv
    setBlendState: (arg0: boolean) => void;

    // 854 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 854 obf: bootstrap.bex.t
const field_5876 = 999999;
// 854 obf: bootstrap.bex.aq
const field_5877 = 999998;
// 854 obf: bootstrap.bex.au
const field_5878 = 999997;
// 854 obf: bootstrap.bex.j
const field_5879 = 0;
// 854 obf: bootstrap.bex.T
const field_5880 = 1;
// 854 obf: bootstrap.bex.aR
const field_5881 = 2;

// 854 obf: bootstrap.bex.ah
const field_5882 = 24;
// 854 obf: bootstrap.bex.ap
const field_5883 = 0xffff00;
// 854 obf: bootstrap.bex.i
const field_5884 = 0;
// 854 obf: bootstrap.bex.G
const field_5885 = 96;
// 854 obf: bootstrap.bex.ad
const field_5886 = 5;
// 854 obf: bootstrap.bex.aV
const field_5887 = 1.2;
// 854 obf: bootstrap.bex.u
const field_5888 = 2;

// 854 obf: bootstrap.bex.r
const field_5889 = 16;
// 854 obf: bootstrap.bex.aL
const field_5890 = 16;
// 854 obf: bootstrap.bex.aT
let field_5891 = 0;
// 854 obf: bootstrap.bex.aQ
let field_5892: WebGLBuffer | null | undefined = undefined;
// 854 obf: bootstrap.bex.V
const field_5893 = {
    // 854 obf: bootstrap.bex.x
    x: 0,
    // 854 obf: bootstrap.bex.y
    y: 0
};
// 854 obf: bootstrap.bex.aI
const field_5894 = {
    // 854 obf: bootstrap.bex.x
    x: 0,
    // 854 obf: bootstrap.bex.y
    y: 0
};
// 854 obf: bootstrap.bex.aA
const field_5895 = new Float32Array(3);
// 854 obf: bootstrap.bex.aK
const field_5896 = new Float32Array(3);
// 854 obf: bootstrap.bex.az
const field_5897 = new Float32Array(4);
// 854 obf: bootstrap.bex.aJ
const field_5898 = mat4.method_22();
// 854 obf: bootstrap.bex.am
const field_5899 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 854 obf: bootstrap.bex.F
const field_5900 = {
    // 854 obf: bootstrap.bex.x
    x: 0,
    // 854 obf: bootstrap.bex.y
    y: 0,
    // 854 obf: bootstrap.bex.w
    w: 0,
    // 854 obf: bootstrap.bex._bwu
    field_686: 0
};
// 854 obf: bootstrap.bex.ao
const field_5901 = mat4.method_22();
// 854 obf: bootstrap.bex.E
const field_5902 = mat4.method_22();
// 854 obf: bootstrap.bex.aC
const field_5903 = mat4.create();
// 854 obf: bootstrap.bex.P
const field_5904 = new Float32Array(4);
// 854 obf: bootstrap.bex.L
const field_5905 = new Float32Array(4);
// 854 obf: bootstrap.bex.n
const field_5906 = new Array<number>(0);
// 854 obf: bootstrap.bex.o
let field_5907 = false;
// 854 obf: bootstrap.bex.ae
let field_5908 = false;

// 854 obf: bootstrap.bex.aG
const field_5909 = undefined;
// 854 obf: bootstrap.bex.an
let field_5910:
    | {
          // 854 obf: bootstrap._vfo
          method_2197: (arg0: number, arg1: number) => unknown;

          // 854 obf: bootstrap._vfl
          method_2195: () => number;

          // 854 obf: bootstrap._vfn
          method_2196: () => number;

          // 854 obf: bootstrap._vfh
          method_2192: () => { field_1577: unknown; field_2682: number }[];

          // 854 obf: bootstrap._vfg
          method_1498: () =>
              { method_2465: (arg0: unknown) => { x: number; field_948: number } } | { method_2466: (arg0: CoordGrid) => unknown };

          // 854 obf: bootstrap._vgn
          method_2204: () => {
              field_2683: MapSquare;
              field_2684: number;
              field_2685: number;
          }[];

          // 854 obf: bootstrap._hex
          method_1491: () =>
              | { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
              | { method_1492: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
      }
    | undefined = undefined;
// 854 obf: bootstrap.bex.R
let field_5911: number | undefined = undefined;
// 854 obf: bootstrap.bex.M
const field_5912 = new Array<{
    // 854 obf: bootstrap._qum
    field_3158: number | undefined;
    // 854 obf: bootstrap._qun
    field_3164: {
        field_3130: number;
        field_3127: number;
        field_3124: {
            method_2462: () => boolean;
            method_1339: () => unknown;
            method_2445: () => number;
            method_2457: () => number;
            method_2458: () => number;
            method_2451: () => unknown;
            method_2446: () => number;
            method_2447: () => number;
            method_2448: () => number;
            method_2449: () => number;
            method_2443: () => number;
            method_2444: () => number;
            method_2236: () => number;
        };
        field_2323: class_101;
        field_3134: class_101;
        field_3135: class_101;
        field_3132: number;
        field_3133: number;
        field_3095: { field_3148: number; field_3149: unknown };
        field_3150: { width: number; length: number } | undefined;
    };
}>(0);
// 854 obf: bootstrap.bex.at
const field_5913 = new Array<{
    // 854 obf: bootstrap._ftr
    field_1508: number;
    // 854 obf: bootstrap._quv
    field_3165: number;
    // 854 obf: bootstrap._qut
    field_3159: number[];
    // 854 obf: bootstrap._qus
    field_3160: {
        field_2323: { method_302: () => unknown };
        field_3128: unknown;
        field_441: WebGLBuffer | null;
        field_442: WebGLBuffer | null;
        field_3131: { field_3138: { field_703: unknown } };
    }[][];
    // 854 obf: bootstrap._qum
    field_3158: number | undefined;
    // 854 obf: bootstrap._quq
    field_3166: number;
    // 854 obf: bootstrap._qur
    field_3167: number;
    // 854 obf: bootstrap._quu
    field_3168: boolean;
    // 854 obf: bootstrap._quj
    field_3157: boolean;
}>(0);
// 854 obf: bootstrap.bex.Y
let field_5914: Record<number, number> = {};
// 854 obf: bootstrap.bex.aN
let field_5915 = true;

// 854 obf: bootstrap.bex.aS
// 854 obf: bootstrap.bex
export class MapOverlayManager {
    // 854 obf: bootstrap.bex.aw
    static readonly #field_5916: Record<number, boolean> = {};

    private constructor() {}

    // 854 obf: bootstrap.bex._qsx
    static readonly field_3152: number = 50;

    // 854 obf: bootstrap.bex._qsy
    static readonly field_3153: number = 3;

    // 854 obf: bootstrap.bex._qta
    static readonly field_3154: number = 0;

    // 854 obf: bootstrap.bex._qtc
    static readonly field_3155: number = 1;

    // 854 obf: bootstrap.bex._qtd
    static readonly field_3156: number = 2;

    // 854 obf: bootstrap.bex._bkb
    static method_587(): boolean {
        return field_5907 && field_5908;
    }

    // 854 obf: bootstrap.bex._qte
    static method_2467(arg0: boolean): void {
        field_5915 = arg0;
    }

    // 854 obf: bootstrap.bex._qtg
    static method_2468(): boolean {
        return field_5915;
    }

    // 854 obf: bootstrap.bex.ak
    // 854 obf: bootstrap.bex._qth
    static method_2469(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_5916[arg0] = arg1;
    }

    // 854 obf: bootstrap.bex._qtj
    static method_2470(arg0: number): boolean {
        if (MapOverlayManager.#field_5916[arg0] === undefined || MapOverlayManager.#field_5916[arg0] === true) {
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.bex._qtl
    static method_2471(arg0: number, arg1: boolean): void {
        field_5918[arg0] = arg1;
    }

    // 854 obf: bootstrap.bex._qtn
    static method_2472(arg0: number | null | undefined): boolean {
        if (field_5918[arg0!] === undefined || field_5918[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.bex._qto
    static method_2473(arg0: number, arg1: number): void {
        if (field_5921[arg0] === undefined) {
            method_4745(arg0, arg1);
        } else {
            field_5920[field_5921[arg0]].priority = arg1;
        }
    }

    // 854 obf: bootstrap.bex._qtp
    static method_2474(arg0: number): number {
        if (field_5921[arg0] === undefined) {
            throw new Error('1746 ');
        }
        return field_5920[field_5921[arg0]].priority;
    }

    // 854 obf: bootstrap.bex._qtq
    static method_2475(arg0: unknown): void {
        field_5923 = arg0;
    }

    // 854 obf: bootstrap.bex._qtr
    static method_2476(arg0: unknown): void {
        field_5924 = arg0;
    }

    // 854 obf: bootstrap.bex._qts
    static method_2477(arg0: unknown): void {
        field_5925 = arg0;
    }

    // 854 obf: bootstrap.bex._qtu
    static method_2478(arg0: number): void {
        field_5929 = arg0 < 1 ? MapOverlayManager.field_3153 : arg0;
    }

    // 854 obf: bootstrap.bex._qtw
    static method_2479(arg0: number): void {
        field_5930 = arg0 < 1 ? MapOverlayManager.field_3152 : arg0;
    }

    // 854 obf: bootstrap.bex._qtx
    static method_2480(arg0: boolean): void {
        field_5931 = arg0;
    }

    // 854 obf: bootstrap.bex._qty
    static method_2481(): void {
        field_5927.length = 0;
        field_5928.length = 0;
    }

    // 854 obf: bootstrap.bex._qua
    static method_2482(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_3154) {
            field_5934 = arg1;
        } else if (arg0 === MapOverlayManager.field_3155) {
            field_5935 = arg1;
        } else if (arg0 === MapOverlayManager.field_3156) {
            field_5936 = arg1;
        }
    }

    // 854 obf: bootstrap.bex._quc
    static method_2483(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_3154) {
            return field_5934;
        } else if (arg0 === MapOverlayManager.field_3155) {
            return field_5935;
        } else if (arg0 === MapOverlayManager.field_3156) {
            return field_5936;
        }
    }

    // 854 obf: bootstrap.bex._qud
    static method_2484(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_5879) {
            MapOverlayManager.method_2471(field_5876, !arg1);
        } else if (arg0 === field_5880) {
            MapOverlayManager.method_2471(field_5877, !arg1);
        } else if (arg0 === field_5881) {
            MapOverlayManager.method_2471(field_5878, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 854 obf: bootstrap.bex._quf
    static method_2485(arg0: number): boolean | undefined {
        if (arg0 === field_5879) {
            return !MapOverlayManager.method_2472(field_5876);
        } else if (arg0 === field_5880) {
            return !MapOverlayManager.method_2472(field_5877);
        } else if (arg0 === field_5881) {
            return !MapOverlayManager.method_2472(field_5878);
        } else {
            return undefined;
        }
    }

    // 854 obf: bootstrap.bex._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: number
            ) =>
                | {
                      method_2441: () => number;
                      method_2442: () => number;
                      method_2455: () => number;
                      method_2459: () => boolean;
                      method_2461: () => { method_2462: unknown; method_2441: unknown; method_2442: unknown; method_2455: unknown };
                      method_2450: () => boolean;
                      method_2440: () => boolean;
                      method_2236: () => number;
                      method_2462: () => boolean;
                      method_1339: () => unknown;
                      method_2445: () => number;
                      method_2457: () => number;
                      method_2458: () => number;
                      method_2451: () => unknown;
                      method_2446: () => number;
                      method_2447: () => number;
                      method_2448: () => number;
                      method_2449: () => number;
                      method_2443: () => number;
                      method_2444: () => number;
                  }
                | MSIType;
        };
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._bi
        field_261: {
            method_1317: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_1369: {
                method_1246: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_1253: (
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
                method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_1249: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_1245: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_1252: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_755: () => void;
                field_1348: number;
            };
            method_731: () => void;
            method_326: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 854 obf: bootstrap._clm
        field_2343: typeof FontProvider;
        // 854 obf: bootstrap._om
        field_3123: typeof ScriptRunner;
    }): void {
        field_5871 = arg0;
        field_5872 = field_5871.field_2329;
        field_5873 = field_5871.field_1662;
        field_5874 = field_5871.js5ResourceProvider;
        field_5875 = field_5871.field_261;
        method_4745(field_5877, -3);
        method_4745(field_5878, -2);
        method_4745(field_5876, -1);
        field_5922 = true;
        RGBAImage.method_584(method_4759);
    }

    // 854 obf: bootstrap.bex._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        {
            method_4741();
        }
    }

    // 854 obf: bootstrap.bex._quh
    static method_2486(): void {
        for (let var1 = 0; var1 < field_5913.length; var1++) {
            const var2 = field_5913[var1];
            for (let var3 = 0; var3 < var2.field_3160.length; var3++) {
                const var4 = var2.field_3160[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_2323 !== undefined) {
                        var6.field_2323.method_302();
                    }
                    if (var6.field_3128 !== undefined) {
                        field_5875.gl.deleteBuffer(var6.field_441);
                        field_5875.gl.deleteBuffer(var6.field_442);
                    }
                    if (var6.field_3131 !== undefined) {
                        field_5875.gl.deleteBuffer(var6.field_441);
                        for (let var7 = 0; var7 < (var6.field_3131.field_3138.field_703 as { length: number }).length; var7++) {
                            (var6.field_3131.field_3138.field_703 as { method_302: () => void }[])[var7].method_302();
                        }
                    }
                }
            }
        }
        field_5875.gl.deleteBuffer(field_5892!);
        field_5892 = undefined;
        field_5891 = 0;
        field_5914 = {};
        field_5913.length = 0;
        field_5918.length = 0;
        field_5912.length = 0;
        field_5906.length = 0;
        field_5910 = undefined;
        field_5911 = undefined;
        field_5907 = false;
        field_5908 = false;
        field_5932 = 0;
        field_5933.length = 0;
    }

    // 854 obf: bootstrap.bex._jg
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap.w
            w: number;
            // 854 obf: bootstrap._bwu
            field_686: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_5907 || field_5913.length === 0) {
            return;
        }
        field_5908 = true;
        field_5926.length = 0;
        field_5900.x = arg2.x;
        field_5900.y = arg2.y;
        field_5900.w = arg2.w;
        field_5900.field_686 = arg2.field_686;
        field_5894.x = arg3;
        field_5894.y = arg4;
        mat4.set(arg1.method_2091(), field_5901);
        mat4.set(arg1.method_2092(), field_5902);
        const var1 = 0;
        for (let var2 = 0; var2 < field_5913.length; var2++) {
            const var3: {
                // 854 obf: bootstrap._quj
                field_3157: boolean;
                // 854 obf: bootstrap._qum
                field_3158: number | undefined;
                // 854 obf: bootstrap._qut
                field_3159: number[];
                // 854 obf: bootstrap._qus
                field_3160: {
                    field_2323: { method_302: () => unknown };
                    field_3128: unknown;
                    field_441: WebGLBuffer | null;
                    field_442: WebGLBuffer | null;
                    field_3131: { field_3138: { field_703: unknown } };
                }[][];
            } = field_5913[var2];
            var3.field_3157 = false;
            if (var3.field_3158 !== field_5911) {
                const var4 = (var3.field_3158! >> 8) & 255;
                const var5 = var3.field_3158! & 255;
                const var6 = field_5910!.method_2197(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { method_1079: () => { method_1765: (arg0: number) => unknown } }).method_1079().method_1765(1) !== arg0) {
                    var3.field_3157 = true;
                }
            }
        }
        if (field_5922) {
            method_4748();
            field_5922 = false;
        }
        for (let var7 = 0; var7 < field_5920.length; var7++) {
            const var8 = field_5920[var7].type;
            const var9 = field_5928[var8!];
            for (let var10 = 0; var10 < field_5913.length; var10++) {
                const var11: {
                    // 854 obf: bootstrap._quj
                    field_3157: boolean;
                    // 854 obf: bootstrap._qum
                    field_3158: number | undefined;
                    // 854 obf: bootstrap._qut
                    field_3159: number[];
                    // 854 obf: bootstrap._qus
                    field_3160: {
                        field_2323: { method_302: () => unknown };
                        field_3128: unknown;
                        field_441: WebGLBuffer | null;
                        field_442: WebGLBuffer | null;
                        field_3131: { field_3138: { field_703: unknown } };
                    }[][];
                } = field_5913[var10];
                const var12 = var11.field_3159[var8!];
                if (var12 !== undefined) {
                    method_4742(
                        var8,
                        (
                            var11.field_3160[var12] as {
                                field_2323: { method_302: () => unknown };
                                field_3128: unknown;
                                field_441: WebGLBuffer | null;
                                field_442: WebGLBuffer | null;
                                field_3131: { field_3138: { field_703: unknown } };
                            }[] & {
                                field_3151: {
                                    field_3127: number;
                                    field_3124: {
                                        method_2462: () => boolean;
                                        method_1339: () => unknown;
                                        method_2445: () => number;
                                        method_2457: () => unknown;
                                        method_2458: () => unknown;
                                        method_2451: () => unknown;
                                        method_2446: () => number;
                                        method_2447: () => number;
                                        method_2448: () => unknown;
                                        method_2449: () => unknown;
                                        method_2443: () => number;
                                        method_2444: () => number;
                                        method_2236: () => unknown;
                                    };
                                    field_3125: boolean;
                                    field_3128: boolean;
                                    field_3129: boolean;
                                    field_3130: number;
                                    field_3131: boolean;
                                    field_2323: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
                                    field_3132: number;
                                    field_3133: number;
                                    field_3126: boolean;
                                    field_3134: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
                                    field_3135: { method_587: () => boolean; method_571: () => unknown };
                                    field_3081:
                                        | { x: number | undefined; y: number; field_948: number | undefined; materialRgba: number }[]
                                        | undefined;
                                    field_441: WebGLBuffer | null;
                                    field_442: WebGLBuffer | null;
                                    field_3136: number[] | undefined;
                                    field_3137: number;
                                    field_3138: { texture: { method_130: () => unknown } };
                                }[];
                            }
                        ).field_3151,
                        var11.field_3157,
                        var9
                    );
                }
            }
        }
        field_5871.field_261.method_1317('MapOverlayManager end');
    }

    // 854 obf: bootstrap.bex._fuq
    static method_1451(arg0: {
        // 854 obf: bootstrap._vfo
        method_2197: (arg0: number, arg1: number) => MapSquare | undefined;

        // 854 obf: bootstrap._vfl
        method_2195: () => number;

        // 854 obf: bootstrap._vfn
        method_2196: () => number;

        // 854 obf: bootstrap._vfh
        method_2192: () => { field_1577: unknown; field_2682: number }[];

        // 854 obf: bootstrap._vfg
        method_1498: () =>
            { method_2465: (arg0: unknown) => { x: number; field_948: number } } | { method_2466: (arg0: CoordGrid) => unknown };

        // 854 obf: bootstrap._vgn
        method_2204: () => {
            field_2683: MapSquare;
            field_2684: number;
            field_2685: number;
        }[];

        // 854 obf: bootstrap._hex
        method_1491: () =>
            | { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1492: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_4741();
        field_5910 = arg0;
        field_5911 = ((field_5910.method_2195() + 1) << 8) | (field_5910.method_2196() + 1);
        method_4743(field_5911, LODLevel.field_976);
    }

    // 854 obf: bootstrap.bex._rz
    static method_291(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_5910 === undefined) {
            return;
        }
        if (!field_5907 && !method_4765()) {
            return;
        }
        const var3 = field_5910.method_2204();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_2683;
            const var7 = ((var6.method_1958() as number) << 8) | (var6.method_1959() as number);
            let var8 = false;
            if (field_5914[var7] !== undefined) {
                field_5913[field_5914[var7]].field_1508 = var6.method_1452();
            } else {
                const var9 = var6.method_1965();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_1853();
                if (var10 === null) {
                    continue;
                }
                method_4743(var7, var6.method_1452(), var5.field_2684, var5.field_2685);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_2684 + var12.x * MapConstants.field_982;
                    let var14 = var5.field_2685 + var12.field_948 * MapConstants.field_982;
                    const var15 = (var12 as { field_1579: { method_2496: () => unknown } }).field_1579.method_2496();
                    if (var15 !== -1) {
                        field_5913[field_5914[var7]].field_3165++;
                        let var16 = 0;
                        if ((var12 as { field_1579: { method_2497: () => unknown } }).field_1579.method_2497()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { field_1579: { method_2498: () => unknown } }).field_1579.method_2498() as number)) &
                                3;
                        }
                        (
                            field_5912.push as ((arg0: {
                                field_3158: number;
                                field_3164: {
                                    field_3132: number;
                                    field_3133: number;
                                    field_3130: unknown;
                                    field_3162: number;
                                    field_3163: unknown;
                                    field_3150: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_5912.push
                        )({
                            field_3158: var7,
                            field_3164: {
                                field_3132: var13,
                                field_3133: var14,
                                field_3130: var15,
                                field_3162: var16,
                                field_3163: (var12 as { field_1579: { method_2499: () => unknown } }).field_1579.method_2499(),
                                field_3150: {
                                    width: (var12 as { field_1579: { method_1555: () => number } }).field_1579.method_1555(),
                                    length: (var12 as { field_1579: { method_1556: () => number } }).field_1579.method_1556()
                                }
                            }
                        });
                    } else {
                        if (var12.level !== 0) {
                            continue;
                        }
                        let var17 = 0xffffffff;
                        if ((var12 as { field_1579: { method_1557: () => unknown } }).field_1579.method_1557()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.field_1580 === LocShape.field_1587 || var12.field_1580 === LocShape.field_1589) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.field_982;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.field_982;
                                var2 = var14 = var14 + MapConstants.field_982;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_982;
                                var2 = var14 + MapConstants.field_982;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.field_982;
                                var2 = var14;
                            }

                            (method_4744 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4744)(var7, field_5877, {
                                field_3141: var13,
                                field_3142: var14,
                                field_3143: var1,
                                field_3144: var2,
                                field_3140: var17,
                                field_3145: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_1580 === LocShape.field_1590) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.field_982;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_982;
                                var2 = var14 = var14 + MapConstants.field_982;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.field_982;
                            }

                            (method_4744 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4744)(var7, field_5877, {
                                field_3141: var13,
                                field_3142: var14,
                                field_3143: var1,
                                field_3144: var2,
                                field_3140: var17,
                                field_3145: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_1580 === LocShape.field_1591) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.field_982;
                                var2 = var14 + MapConstants.field_982;
                            } else {
                                var1 = var13 + MapConstants.field_982;
                                var2 = var14;
                                var14 += MapConstants.field_982;
                            }
                            (method_4744 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4744)(var7, field_5877, {
                                field_3141: var13,
                                field_3142: var14,
                                field_3143: var1,
                                field_3144: var2,
                                field_3140: var17,
                                field_3145: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { field_1579: { method_2049: () => unknown } }).field_1579.method_2049();
                    if (var18 !== -1) {
                        (field_5912.push as ((arg0: unknown) => number) & typeof field_5912.push)({
                            field_3158: var7,
                            field_3164: {
                                field_3132: var13,
                                field_3133: var14,
                                field_3127: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_5912.length !== 0) {
            for (let var19 = 0; var19 < field_5912.length; var19++) {
                const var20 = field_5912[var19];
                let var21 = method_4746(var20.field_3164);
                if (var21 === null) {
                    continue;
                }
                field_5912.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_5876;
                }
                if (var21 !== undefined) {
                    (method_4744 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_4744)(
                        var20.field_3158,
                        var21,
                        var20.field_3164
                    );
                } else if (var20.field_3164.field_3130 !== undefined) {
                    const var22 = field_5914[var20.field_3158!];
                    if (--field_5913[var22].field_3165 === 0) {
                        const var23 = field_5913[var22].field_3159[field_5878];
                        const var24 = field_5913[var22].field_3160[var23];
                        if (var24 !== undefined) {
                            (method_4753 as ((arg0: typeof var24) => void) & typeof method_4753)(var24);
                        }
                    }
                }
            }
        }
        method_4749();
        for (let id in field_5927) {
            const var25:
                | {
                      // 854 obf: bootstrap._qul
                      remainingFlashTics: number;
                      // 854 obf: bootstrap._qwn
                      field_3161: number;
                  }
                | undefined = field_5927[id];
            if (var25 === undefined) {
                continue;
            }
            var25.remainingFlashTics--;
            if (var25.remainingFlashTics === 0) {
                if (var25.field_3161 <= 1 && !field_5931) {
                    field_5927[id] = undefined;
                } else {
                    var25.field_3161--;
                    var25.remainingFlashTics = field_5930;
                }
            }
        }
        for (let id in field_5928) {
            const var26:
                | {
                      // 854 obf: bootstrap._qul
                      remainingFlashTics: number;
                      // 854 obf: bootstrap._qwn
                      field_3161: number;
                  }
                | undefined = field_5928[id];
            if (var26 === undefined) {
                continue;
            }
            var26.remainingFlashTics--;
            if (var26.remainingFlashTics === 0) {
                if (var26.field_3161 <= 1 && !field_5931) {
                    field_5928[id] = undefined;
                } else {
                    var26.field_3161--;
                    var26.remainingFlashTics = field_5930;
                }
            }
        }
    }

    // 854 obf: bootstrap.bex._qwd
    static method_2487(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_5895[0] = arg0;
        field_5895[1] = arg1;
        field_5895[2] = arg2;
        (
            ScreenSpace.method_2089 as ((arg0: typeof field_5895, arg1: typeof field_5910) => ReturnType<typeof ScreenSpace.method_2089>) &
                typeof ScreenSpace.method_2089
        )(field_5895, field_5910);
        return {
            x: field_5900.x + ((field_5895[0] + 1) * field_5900.w) / 2,
            y: field_5900.y + ((field_5895[1] + 1) * field_5900.field_686) / 2
        };
    }

    // 854 obf: bootstrap.bex._qwe
    static method_2488(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_5900.field_686 - arg1;
        mat4.set(field_5902, field_5903);
        const var1 = mat4.inverse(field_5903);
        if (var1 === null) {
            return undefined;
        }
        field_5905[0] = field_5904[0] = (2 * arg0) / field_5900.w - 1;
        field_5905[1] = field_5904[1] = (2 * arg1) / field_5900.field_686 - 1;
        field_5905[3] = field_5904[3] = 1;
        field_5905[2] = 1;
        field_5904[2] = -1;
        mat4.method_35(field_5903, field_5904);
        mat4.method_35(field_5903, field_5905);
        field_5904[0] /= field_5904[3];
        field_5904[1] /= field_5904[3];
        field_5904[2] /= field_5904[3];
        field_5905[0] /= field_5905[3];
        field_5905[1] /= field_5905[3];
        field_5905[2] /= field_5905[3];
        vec3.normalize(
            (
                vec3.method_23 as ((arg0: typeof field_5904, arg1: typeof field_5905, arg2: typeof field_5895) => number[]) &
                    typeof vec3.method_23
            )(field_5904, field_5905, field_5895)
        );
        const var2 = field_5904[1] / field_5895[1];
        (vec3.scale as ((arg0: typeof field_5895, arg1: number) => number[]) & typeof vec3.scale)(field_5895, var2);
        (vec3.add as ((arg0: typeof field_5904, arg1: typeof field_5895) => unknown[]) & typeof vec3.add)(field_5904, field_5895);
        return CoordFine(0, field_5904[0], field_5904[1], field_5904[2]);
    }

    // 854 obf: bootstrap.bex._qwh
    static method_2489(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_4767(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_5910!.method_1498() as (
                { method_2465: (arg0: unknown) => { x: number; field_948: number } } | { method_2466: (arg0: CoordGrid) => unknown }
            ) & {
                method_2466: (arg0: CoordGrid) => unknown;
            }
        ).method_2466(new CoordGrid(var1));
    }

    // 854 obf: bootstrap.bex._qwk
    static method_2490(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_5926.length; var1++) {
            const var2 = field_5926[var1];
            if (var2.field_3125 && var2.field_3124 !== undefined) {
                (arg2[arg2.length] as number | { method_2236: () => unknown }) = var2.field_3124;
            }
        }
        return true;
    }

    // 854 obf: bootstrap.bex._qwm
    static method_2491(arg0?: unknown): void {
        const var1 = field_5927[(globalThis as typeof globalThis & { field_3164: number }).field_3164];
        if (var1 === undefined) {
            field_5927[(globalThis as typeof globalThis & { field_3096: number }).field_3096] = {
                field_3161: field_5929,
                remainingFlashTics: field_5930
            };
        } else {
            var1.field_3161 = field_5929;
            var1.remainingFlashTics = field_5930;
        }
    }

    // 854 obf: bootstrap.bex._qwo
    static method_2492(arg0: number): void {
        const var1 = field_5928[arg0];
        if (var1 === undefined) {
            field_5928[arg0] = {
                field_3161: field_5929,
                remainingFlashTics: field_5930
            };
        } else {
            var1.field_3161 = field_5929;
            var1.remainingFlashTics = field_5930;
        }
    }

    // 854 obf: bootstrap.bex._qwq
    static method_2493(): undefined {
        field_5932 = 0;
        return MapOverlayManager.method_2494();
    }

    // 854 obf: bootstrap.bex._qws
    static method_2494(): undefined {
        return field_5933[field_5932++];
    }

    // 854 obf: bootstrap.bex._qwu
    static method_2495(
        arg0: {
            // 854 obf: bootstrap._ho
            method_798: () => unknown;

            // 854 obf: bootstrap._ldf
            method_2236: () => unknown;
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 854 obf: bootstrap._quo
                  field_3127: number;
                  // 854 obf: bootstrap._fwj
                  field_3132: number;
                  // 854 obf: bootstrap._fwk
                  field_3133: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_798();
        const var3 = arg0.method_2236();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_5910!.method_1498() as (
                { method_2465: (arg0: unknown) => { x: number; field_948: number } } | { method_2466: (arg0: CoordGrid) => unknown }
            ) & {
                method_2465: (arg0: unknown) => unknown;
            }
        ).method_2465(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.field_982;
        const var7 = (var5 as { field_948: number }).field_948 * MapConstants.field_982;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_5913.length; var9++) {
            const var10 = field_5913[var9];
            const var11 = var10.field_3159[(globalThis as typeof globalThis & { field_3169: number }).field_3169];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_3160[var11] as {
                        field_2323: { method_302: () => unknown };
                        field_3128: unknown;
                        field_441: WebGLBuffer | null;
                        field_442: WebGLBuffer | null;
                        field_3131: { field_3138: { field_703: unknown } };
                    }[] & { field_3151: unknown }
                ).field_3151;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 854 obf: bootstrap._quo
                                  field_3127: number;
                                  // 854 obf: bootstrap._fwj
                                  field_3132: number;
                                  // 854 obf: bootstrap._fwk
                                  field_3133: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_3127 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_3132) * (var6 - var1!.field_3132) + (var7 - var1!.field_3133) * (var7 - var1!.field_3133);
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
            return new CoordGrid(0, var1!.field_3132 / MapConstants.field_982, var1!.field_3133 / MapConstants.field_982);
        }
    }
}

// 854 obf: bootstrap.bex.af
const method_4756 = MapOverlayManager.method_2470;
// 854 obf: bootstrap.bex.aF
const field_5918: {
    [index: number]: boolean | undefined;
    // 854 obf: bootstrap.length
    length?: number;
} = {};

// 854 obf: bootstrap.bex.aa
const method_4757 = MapOverlayManager.method_2472;
// 854 obf: bootstrap.bex.av
const field_5919: Record<number, boolean> = {};

// 854 obf: bootstrap.bex.S
const method_4758 = (arg0: number | null | undefined): boolean => {
    if (field_5919[arg0!] === undefined || field_5919[arg0!] === false) {
        return false;
    }
    return true;
};
// 854 obf: bootstrap.bex.W
const field_5920 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 854 obf: bootstrap.bex.aM
const field_5921: Record<number, number> = {};
// 854 obf: bootstrap.bex.d
let field_5922 = false;

// 854 obf: bootstrap.bex.O
let field_5923: unknown = undefined;
// 854 obf: bootstrap.bex.aE
let field_5924: unknown = undefined;
// 854 obf: bootstrap.bex.ax
let field_5925: unknown = undefined;

// 854 obf: bootstrap.bex.a
const field_5926 = new Array<{ field_3126: boolean; field_3125: boolean; field_3127: number; field_3124: { method_2236: () => unknown } }>(
    0
);
// 854 obf: bootstrap.bex.aD
const field_5927: ({ field_3161: number; remainingFlashTics: number } | undefined)[] = [];
// 854 obf: bootstrap.bex.g
const field_5928: ({ field_3161: number; remainingFlashTics: number } | undefined)[] = [];
// 854 obf: bootstrap.bex.e
let field_5929 = MapOverlayManager.field_3153;

// 854 obf: bootstrap.bex.K
let field_5930 = MapOverlayManager.field_3152;

// 854 obf: bootstrap.bex.aB
let field_5931 = false;

// 854 obf: bootstrap.bex.ab
let field_5932 = 0;
// 854 obf: bootstrap.bex.J
const field_5933 = new Array<undefined>(0);
// 854 obf: bootstrap.bex.aP
let field_5934 = false;
// 854 obf: bootstrap.bex.k
let field_5935 = false;
// 854 obf: bootstrap.bex.B
let field_5936 = false;

// 854 obf: bootstrap.bex.aH
const method_4759 = () => {
    if (field_5910 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 854 obf: bootstrap.bex.al
const method_4760 = MapOverlayManager.method_1;

// 854 obf: bootstrap.bex.N
method_4741 = MapOverlayManager.method_2486;

// 854 obf: bootstrap.bex.A
const method_4761 = MapOverlayManager.mainDraw;

// 854 obf: bootstrap.bex.z
method_4742 = (
    arg0: number | null | undefined,
    arg1: {
        field_3127: number;
        field_3124: {
            method_2462: () => boolean;
            method_1339: () => unknown;
            method_2445: () => number;
            method_2457: () => unknown;
            method_2458: () => unknown;
            method_2451: () => unknown;
            method_2446: () => number;
            method_2447: () => number;
            method_2448: () => unknown;
            method_2449: () => unknown;
            method_2443: () => number;
            method_2444: () => number;
            method_2236: () => unknown;
        };
        field_3125: boolean;
        field_3128: boolean;
        field_3129: boolean;
        field_3130: number;
        field_3131: boolean;
        field_2323: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
        field_3132: number;
        field_3133: number;
        field_3126: boolean;
        field_3134: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
        field_3135: { method_587: () => boolean; method_571: () => unknown };
        field_3081: { x: number | undefined; y: number; field_948: number | undefined; materialRgba: number }[] | undefined;
        field_441: WebGLBuffer | null;
        field_442: WebGLBuffer | null;
        field_3136: number[] | undefined;
        field_3137: number;
        field_3138: { texture: { method_130: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => {
    if (!arg2 && !method_4757(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_5915 && !(arg0 === field_5877 || arg0 === field_5878)) {
        arg2 = true;
    }
    if (arg2 && !method_4758(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_4762(var2);
        if (arg2 || !var3) {
            method_4763(var2);
        } else if (var3) {
            if (arg3 === undefined) {
                arg3 = field_5927[var2.field_3127];
            }
            method_4764(
                var2,
                arg3 as
                    | {
                          // 854 obf: bootstrap._qul
                          remainingFlashTics: number;
                      }
                    | undefined
            );
        }
    }
};

// 854 obf: bootstrap.bex.Q
const method_4762 = (arg0: {
    // 854 obf: bootstrap._qvx
    field_3124: {
        method_2462: () => boolean;
        method_1339: () => unknown;
        method_2445: () => number;
        method_2457: () => unknown;
        method_2458: () => unknown;
        method_2451: () => unknown;
        method_2446: () => number;
        method_2447: () => number;
        method_2448: () => unknown;
        method_2449: () => unknown;
        method_2443: () => number;
        method_2444: () => number;
        method_2236: () => unknown;
    };
}): boolean => {
    if (arg0.field_3124 !== undefined) {
        if (!(method_4756 as ((arg0: unknown) => boolean) & typeof method_4756)(arg0.field_3124)) {
            return false;
        }
        if (arg0.field_3124.method_2462() === true) {
            if (arg0.field_3124.method_1339() !== undefined) {
                if (arg0.field_3124.method_2445() === MapOverlayManager.field_3154 && field_5934) {
                    return false;
                } else if (arg0.field_3124.method_2445() === MapOverlayManager.field_3155 && field_5935) {
                    return false;
                } else if (arg0.field_3124.method_2445() === MapOverlayManager.field_3156 && field_5936) {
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

// 854 obf: bootstrap.bex.q
const method_4763 = (arg0: {
    // 854 obf: bootstrap._qwj
    field_3125: boolean;
    // 854 obf: bootstrap._quk
    field_3126: boolean;
    // 854 obf: bootstrap._quo
    field_3127: number;
    // 854 obf: bootstrap._qvx
    field_3124: { method_2236: () => unknown };
}): void => {
    if (arg0.field_3125) {
        field_5926[field_5926.length] = arg0;
    }
};

// 854 obf: bootstrap.bex.Z
const method_4764 = (
    arg0: {
        // 854 obf: bootstrap._qvs
        field_3128: boolean;
        // 854 obf: bootstrap._qvu
        field_3129: boolean;
        // 854 obf: bootstrap._qux
        field_3130: number;
        // 854 obf: bootstrap._qxb
        field_3131: boolean;
        // 854 obf: bootstrap._pyo
        field_2323: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
        // 854 obf: bootstrap._quo
        field_3127: number;
        // 854 obf: bootstrap._fwj
        field_3132: number;
        // 854 obf: bootstrap._fwk
        field_3133: number;
        // 854 obf: bootstrap._qvx
        field_3124: {
            method_2457: () => unknown;
            method_2458: () => unknown;
            method_1339: () => unknown;
            method_2451: () => unknown;
            method_2446: () => number;
            method_2447: () => number;
            method_2445: () => number;
            method_2448: () => unknown;
            method_2449: () => unknown;
            method_2443: () => number;
            method_2444: () => number;
            method_2236: () => unknown;
        };
        // 854 obf: bootstrap._quk
        field_3126: boolean;
        // 854 obf: bootstrap._qvy
        field_3134: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
        // 854 obf: bootstrap._qwa
        field_3135: { method_587: () => boolean; method_571: () => unknown };
        // 854 obf: bootstrap._qwj
        field_3125: boolean;
        // 854 obf: bootstrap._qvp
        field_3081: { x: number | undefined; y: number; field_948: number | undefined; materialRgba: number }[] | undefined;
        // 854 obf: bootstrap._git
        field_441: WebGLBuffer | null;
        // 854 obf: bootstrap._giu
        field_442: WebGLBuffer | null;
        // 854 obf: bootstrap._qvr
        field_3136: number[] | undefined;
        // 854 obf: bootstrap._qwv
        field_3137: number;
        // 854 obf: bootstrap._qxd
        field_3138: { texture: { method_130: () => unknown } };
    },
    arg1?: {
        // 854 obf: bootstrap._qul
        remainingFlashTics: number;
    }
) => {
    let var1: number;

    if (arg0.field_3128 !== undefined) {
        if (!arg0.field_3129) {
            method_4751(arg0);
        }
        method_4752(arg0);
        return;
    }
    if (arg0.field_3130 !== undefined) {
        return;
    }
    if (arg0.field_3131 !== undefined) {
        method_4754(arg0);
        return;
    }
    let var2 = 0;
    if (arg0.field_2323 !== undefined && arg0.field_2323.method_587()) {
        if (arg0.field_3127 !== undefined) {
            method_4747(arg0.field_3132, 0, arg0.field_3133);
            let var3 = arg0.field_2323.method_586();
            let var4 = (var3 as { method_564: (arg0: unknown) => unknown }).method_564(arg0.field_2323.method_571());
            let var5 = field_5893.x + (var4 as { field_689: { left: number } }).field_689.left;
            let var6 = field_5893.y + (var4 as { field_689: { top: number } }).field_689.top;
            if (arg0.field_3124 !== undefined) {
                const selector = arg0.field_3124.method_2457();
                if (selector === MapElementHorizontalAlignment.field_3057) {
                    var5 -= (var4 as { field_693: number }).field_693;
                } else if (selector === MapElementHorizontalAlignment.field_3058) {
                    var5 -= (var4 as { field_693: number }).field_693 / 2;
                } else if (selector === MapElementHorizontalAlignment.field_3059) {
                }
                const selector2 = arg0.field_3124.method_2458();
                if (selector2 === MapElementVerticalAlignment.field_3053) {
                } else if (selector2 === MapElementVerticalAlignment.field_3054) {
                    var6 -= (var4 as { field_694: number }).field_694 / 2;
                } else if (selector2 === MapElementVerticalAlignment.field_3055) {
                    var6 -= (var4 as { field_694: number }).field_694;
                }
            }
            const var7 = var5 + ((var4 as { field_693: unknown }).field_693 as number);
            const var8 = var6 + ((var4 as { field_694: unknown }).field_694 as number);
            var2 = (var4 as { field_694: number }).field_694;
            field_5926[field_5926.length] = arg0;
            if (var7 < 0 || var8 < 0 || var5 > field_5900.w || var6 > field_5900.field_686) {
                arg0.field_3126 = false;
                return;
            }
            if (field_5894.x < var5 || field_5894.x > var7 || field_5894.y < var6 || field_5894.y > var8) {
                arg0.field_3126 = false;
            } else {
                arg0.field_3126 = true;
                if (arg0.field_3134 !== undefined && arg0.field_3134.method_587()) {
                    var3 = arg0.field_3134.method_586();
                    var4 = (var3 as { method_564: (arg0: unknown) => unknown }).method_564(arg0.field_3134.method_571());
                }
            }
            if (arg1 !== undefined && arg0.field_3135 === undefined) {
                if (arg1.remainingFlashTics > field_5930 / 2) {
                    var1 = ((field_5930 - arg1.remainingFlashTics) * 2) / field_5930;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_5930;
                }
                const var9 = field_5884 + (field_5885 - field_5884) * var1;
                const var10 = (field_5883 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_5886; var11++) {
                    const var12 = field_5887 + (var11 / (field_5886 - 1)) * (field_5888 - field_5887);
                    const var13 = var2 * var12 * 0.5;
                    let var14 = field_5893.x;
                    let var15 = field_5893.y;
                    if (arg0.field_3124 !== undefined) {
                        const selector3 = arg0.field_3124.method_2457();
                        if (selector3 === MapElementHorizontalAlignment.field_3057) {
                            var14 -= (var4 as { field_693: number }).field_693 / 2;
                        } else if (selector3 === MapElementHorizontalAlignment.field_3058) {
                        } else if (selector3 === MapElementHorizontalAlignment.field_3059) {
                            var14 -= (var4 as { field_693: number }).field_693 / 2;
                        }
                        const selector4 = arg0.field_3124.method_2458();
                        if (selector4 === MapElementVerticalAlignment.field_3053) {
                            var15 -= (var4 as { field_694: number }).field_694 / 2;
                        } else if (selector4 === MapElementVerticalAlignment.field_3054) {
                        } else if (selector4 === MapElementVerticalAlignment.field_3055) {
                            var15 += (var4 as { field_694: number }).field_694 / 2;
                        }
                    }
                    field_5875.field_1369.method_1246(var14, var15, var13, field_5882, var10, false);
                }
            }
            field_5875.field_1369.method_1253(
                var5,
                var6,
                var7,
                var8,
                0xffffffff,
                (var4 as { field_570: unknown }).field_570,
                (var4 as { field_571: unknown }).field_571,
                (var4 as { field_572: unknown }).field_572,
                (var4 as { field_573: unknown }).field_573,
                (var3 as { method_558: () => unknown }).method_558(),
                false
            );
            if (arg1 !== undefined && arg0.field_3135 !== undefined && arg0.field_3135.method_587()) {
                if (arg1.remainingFlashTics > field_5930 / 2) {
                    var1 = ((field_5930 - arg1.remainingFlashTics) * 2) / field_5930;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_5930;
                }
                const var16 = field_5884 + (field_5885 - field_5884) * var1;
                const var17 = (field_5883 << 8) | (var16 & 255);
                const var18 = arg0.field_2323.method_586();
                const var19 = (var18 as { method_564: (arg0: unknown) => unknown }).method_564(arg0.field_3135.method_571());
                let var20 = field_5893.x + (var19 as { field_689: { left: number } }).field_689.left;
                let var21 = field_5893.y + (var19 as { field_689: { top: number } }).field_689.top;
                if (arg0.field_3124 !== undefined) {
                    const selector5 = arg0.field_3124.method_2457();
                    if (selector5 === MapElementHorizontalAlignment.field_3057) {
                        var20 -= (var19 as { field_693: number }).field_693;
                    } else if (selector5 === MapElementHorizontalAlignment.field_3058) {
                        var20 -= (var19 as { field_693: number }).field_693 / 2;
                    } else if (selector5 === MapElementHorizontalAlignment.field_3059) {
                    }
                    const selector6 = arg0.field_3124.method_2458();
                    if (selector6 === MapElementVerticalAlignment.field_3053) {
                    } else if (selector6 === MapElementVerticalAlignment.field_3054) {
                        var21 -= ((var19 as { field_694: number }).field_694 / 2 + (var4 as { field_694: number }).field_694) / 2;
                    } else if (selector6 === MapElementVerticalAlignment.field_3055) {
                        var21 -=
                            (((var19 as { field_694: unknown }).field_694 as number) +
                                ((var4 as { field_694: unknown }).field_694 as number)) /
                            2;
                    }
                }
                const var22 = var20 + ((var19 as { field_693: unknown }).field_693 as number);
                const var23 = var21 + ((var19 as { field_694: unknown }).field_694 as number);
                field_5875.field_1369.method_1253(
                    var20,
                    var21,
                    var22,
                    var23,
                    var17,
                    (var19 as { field_570: unknown }).field_570,
                    (var19 as { field_571: unknown }).field_571,
                    (var19 as { field_572: unknown }).field_572,
                    (var19 as { field_573: unknown }).field_573,
                    (var18 as { method_558: () => unknown }).method_558(),
                    false
                );
            }
        }
    }
    if (arg0.field_3124 !== undefined && arg0.field_3124.method_1339() !== undefined) {
        const var24: typeof arg0.field_3124 = arg0.field_3124;
        method_4747(arg0.field_3132 + var24.method_2446(), 0, arg0.field_3133 + var24.method_2447());
        let var25: unknown = undefined;
        if (var24.method_2445() === MapOverlayManager.field_3154) {
            var25 = field_5923;
        } else if (var24.method_2445() === MapOverlayManager.field_3155) {
            var25 = field_5924;
        } else if (var24.method_2445() === MapOverlayManager.field_3156) {
            var25 = field_5925;
        }

        if (var25 !== undefined) {
            var25 = (
                field_5871.field_2343.method_1336 as ((arg0: typeof var25) => ReturnType<typeof field_5871.field_2343.method_1336>) &
                    typeof field_5871.field_2343.method_1336
            )(var25);
            if (var25 === null) {
                var25 = undefined;
            }
        }
        if (var25 === undefined) {
            return;
        }
        const var26 = (
            FontRenderer.method_1331 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var25, arg4: null) => number) &
                typeof FontRenderer.method_1331
        )(var24.method_1339() as string, undefined, 0, var25, null);
        const var27 = (
            FontRenderer.method_1332 as ((arg0: string, arg1: undefined, arg2: typeof var25, arg3: null) => number) &
                typeof FontRenderer.method_1332
        )(var24.method_1339() as string, undefined, var25, null);
        if (var2 === 0) {
            field_5893.y += var26 / 2;
        } else {
            field_5893.y -= var2 / 2;
        }
        const var28 = field_5893.x - var27 / 2 - 5;
        const var29 = field_5893.y - var26 - 2;
        if (var24.method_2448() !== 0) {
            field_5875.field_1369.method_1244(var28, var29, var27 + 10, var26 + 1, var24.method_2448(), false);
        }
        if (var24.method_2449() !== 0) {
            field_5875.field_1369.method_1249(var28, var29, var27 + 10, var26 + 1, 1, var24.method_2449(), false);
        }
        let var30 = var24.method_2443();
        if (arg0.field_3126 && var24.method_2444() !== -1) {
            var30 = var24.method_2444();
        }
        (
            FontRenderer.method_1326 as ((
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
                typeof FontRenderer.method_1326
        )(
            var24.method_1339() as string,
            field_5893.x,
            field_5893.y,
            var25,
            -1,
            -1,
            TextAlignment.field_1371,
            TextAlignment.field_1372,
            0,
            0,
            var30,
            255,
            null,
            null
        );
    }
    if (arg0.field_3124 !== undefined && arg0.field_3124.method_2451() !== undefined) {
        const var31: typeof arg0.field_3124 = arg0.field_3124;
        const var32 = var31.method_2451();
        field_5906.length = (var32 as { field_3081: { length: number } }).field_3081.length;
        for (let var33 = 0; var33 < field_5906.length; var33 += 2) {
            method_4747(
                (var32 as { field_3081: number[] }).field_3081[var33] + arg0.field_3132,
                0,
                (var32 as { field_3081: number[] }).field_3081[var33 + 1] + arg0.field_3133
            );
            field_5906[var33] = field_5893.x;
            field_5906[var33 + 1] = field_5893.y;
        }
        field_5875.field_1369.method_1245(
            field_5906,
            (var32 as { field_3085: unknown }).field_3085,
            (var32 as { field_3082: unknown }).field_3082,
            false
        );
        for (let var34 = 0; var34 < field_5906.length - 2; var34 += 2) {
            field_5875.field_1369.method_1252(
                field_5906[var34],
                field_5906[var34 + 1],
                field_5906[var34 + 2],
                field_5906[var34 + 3],
                1,
                (var32 as { field_3083: unknown[] }).field_3083[(var32 as { field_3084: number[] }).field_3084[var34 / 2]],
                false
            );
        }
        field_5875.field_1369.method_1252(
            field_5906[field_5906.length - 2],
            field_5906[field_5906.length - 1],
            field_5906[0],
            field_5906[1],
            1,
            (var32 as { field_3083: unknown[] }).field_3083[(var32 as { field_3084: number[] }).field_3084[field_5906.length / 2 - 1]],
            false
        );
    }
};

// 854 obf: bootstrap.bex.s
const method_4765 = (): boolean => {
    const var1 = field_5910!.method_2192();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_5907 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_5910!.method_1498() as (
                    { method_2465: (arg0: unknown) => { x: number; field_948: number } } | { method_2466: (arg0: CoordGrid) => unknown }
                ) & {
                    method_2465: (arg0: unknown) => unknown;
                }
            ).method_2465(var3.field_1577);
            if (var4 !== undefined) {
                (
                    field_5912.push as ((arg0: {
                        field_3158: number | undefined;
                        field_3164: { field_3132: number; field_3133: number; field_3127: number };
                    }) => number) &
                        typeof field_5912.push
                )({
                    field_3158: field_5911,
                    field_3164: {
                        field_3132: (var4 as typeof var4 & { x: number }).x * MapConstants.field_982,
                        field_3133: (var4 as typeof var4 & { field_948: number }).field_948 * MapConstants.field_982,
                        field_3127: var3.field_2682
                    }
                });
            }
        }
    }
    return true;
};

// 854 obf: bootstrap.bex.C
method_4743 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_5914[arg0!] = field_5913.length;
    (field_5913[field_5913.length++] as
        | {
              // 854 obf: bootstrap._ftr
              field_1508: number;
              // 854 obf: bootstrap._quv
              field_3165: number;
              // 854 obf: bootstrap._qut
              field_3159: number[];
              // 854 obf: bootstrap._qus
              field_3160: {
                  field_2323: { method_302: () => unknown };
                  field_3128: unknown;
                  field_441: WebGLBuffer | null;
                  field_442: WebGLBuffer | null;
                  field_3131: { field_3138: { field_703: unknown } };
              }[][];
              // 854 obf: bootstrap._qum
              field_3158: number | undefined;
              // 854 obf: bootstrap._quq
              field_3166: number;
              // 854 obf: bootstrap._qur
              field_3167: number;
              // 854 obf: bootstrap._quu
              field_3168: boolean;
              // 854 obf: bootstrap._quj
              field_3157: boolean;
          }
        | {
              field_3158: number | undefined;
              field_3166: number | undefined;
              field_3167: number | undefined;
              field_1508: number;
              field_3160: {
                  field_2323: { method_302: () => void };
                  field_3128: unknown;
                  field_441: WebGLBuffer | null;
                  field_442: WebGLBuffer | null;
                  field_3131: { field_3138: { field_703: { method_302: unknown }[] } };
              }[][];
              field_3159: {};
              field_3168: false;
              field_3165: number;
          }) = {
        field_3158: arg0,
        field_3166: arg2,
        field_3167: arg3,
        field_1508: arg1,
        field_3160: new Array<
            {
                field_2323: { method_302: () => void };
                field_3128: unknown;
                field_441: WebGLBuffer | null;
                field_442: WebGLBuffer | null;
                field_3131: { field_3138: { field_703: { method_302: unknown }[] } };
            }[]
        >(0),
        field_3159: {},
        field_3168: false,
        field_3165: 0
    };
};

// 854 obf: bootstrap.bex.H
method_4744 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_5914[arg0!];
    let var2 = field_5913[var1].field_3159[arg1!];
    if (var2 === undefined) {
        var2 = field_5913[var1].field_3160.length;
        field_5913[var1].field_3159[arg1!] = var2;
        (field_5913[var1].field_3160[var2] as
            | {
                  field_2323: { method_302: () => unknown };
                  field_3128: unknown;
                  field_441: WebGLBuffer | null;
                  field_442: WebGLBuffer | null;
                  field_3131: { field_3138: { field_703: unknown } };
              }[]
            | {
                  field_3169: number | null | undefined;
                  field_3151: {
                      // 854 obf: bootstrap._qvp
                      field_3081: {
                          field_3139: number;
                          x: number | undefined;
                          field_948: number | undefined;
                          y: number;
                          materialRgba: number;
                      }[];
                      // 854 obf: bootstrap._qvr
                      field_3136: number[];
                      // 854 obf: bootstrap._qvs
                      field_3128: boolean;
                      // 854 obf: bootstrap._qvu
                      field_3129: boolean;
                      // 854 obf: bootstrap._quo
                      field_3127: number;
                      // 854 obf: bootstrap._qvj
                      field_3145: number;
                      // 854 obf: bootstrap._qvd
                      field_3141: number;
                      // 854 obf: bootstrap._qvf
                      field_3142: number;
                      // 854 obf: bootstrap._qwb
                      field_3146: number;
                      // 854 obf: bootstrap._qvg
                      field_3143: number | undefined;
                      // 854 obf: bootstrap._qvh
                      field_3144: number | undefined;
                      // 854 obf: bootstrap._qwc
                      field_3147: number;
                      // 854 obf: bootstrap._qvx
                      field_3124: {
                          method_2462: () => boolean;
                          method_1339: () => unknown;
                          method_2445: () => number;
                          method_2457: () => unknown;
                          method_2458: () => unknown;
                          method_2451: () => unknown;
                          method_2446: () => number;
                          method_2447: () => number;
                          method_2448: () => unknown;
                          method_2449: () => unknown;
                          method_2443: () => number;
                          method_2444: () => number;
                          method_2236: () => unknown;
                      };
                      // 854 obf: bootstrap._qwj
                      field_3125: boolean;
                      // 854 obf: bootstrap._qux
                      field_3130: number;
                      // 854 obf: bootstrap._qxb
                      field_3131: boolean;
                      // 854 obf: bootstrap._pyo
                      field_2323: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
                      // 854 obf: bootstrap._fwj
                      field_3132: number;
                      // 854 obf: bootstrap._fwk
                      field_3133: number;
                      // 854 obf: bootstrap._quk
                      field_3126: boolean;
                      // 854 obf: bootstrap._qvy
                      field_3134: { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
                      // 854 obf: bootstrap._qwa
                      field_3135: { method_587: () => boolean; method_571: () => unknown };
                      // 854 obf: bootstrap._git
                      field_441: WebGLBuffer | null;
                      // 854 obf: bootstrap._giu
                      field_442: WebGLBuffer | null;
                      // 854 obf: bootstrap._qwv
                      field_3137: number;
                      // 854 obf: bootstrap._qxd
                      field_3138: { texture: { method_130: () => unknown } };
                  }[];
              }) = {
            field_3169: arg1,
            field_3151: new Array<{
                // 854 obf: bootstrap._qvp
                field_3081: { field_3139: number; x: number | undefined; field_948: number | undefined; y: number; materialRgba: number }[];
                // 854 obf: bootstrap._qvr
                field_3136: number[];
                // 854 obf: bootstrap._qvs
                field_3128: boolean;
                // 854 obf: bootstrap._qvu
                field_3129: boolean;
                // 854 obf: bootstrap._quo
                field_3127: number;
                // 854 obf: bootstrap._qvj
                field_3145: number;
                // 854 obf: bootstrap._qvd
                field_3141: number;
                // 854 obf: bootstrap._qvf
                field_3142: number;
                // 854 obf: bootstrap._qwb
                field_3146: number;
                // 854 obf: bootstrap._qvg
                field_3143: number | undefined;
                // 854 obf: bootstrap._qvh
                field_3144: number | undefined;
                // 854 obf: bootstrap._qwc
                field_3147: number;
                // 854 obf: bootstrap._qvx
                field_3124: {
                    method_2462: () => boolean;
                    method_1339: () => unknown;
                    method_2445: () => number;
                    method_2457: () => number;
                    method_2458: () => number;
                    method_2451: () => unknown;
                    method_2446: () => number;
                    method_2447: () => number;
                    method_2448: () => number;
                    method_2449: () => number;
                    method_2443: () => number;
                    method_2444: () => number;
                    method_2236: () => number;
                };
                // 854 obf: bootstrap._qwj
                field_3125: boolean;
                // 854 obf: bootstrap._qux
                field_3130: number;
                // 854 obf: bootstrap._qxb
                field_3131: boolean;
                // 854 obf: bootstrap._pyo
                field_2323: class_101;
                // 854 obf: bootstrap._fwj
                field_3132: number;
                // 854 obf: bootstrap._fwk
                field_3133: number;
                // 854 obf: bootstrap._quk
                field_3126: boolean;
                // 854 obf: bootstrap._qvy
                field_3134: class_101;
                // 854 obf: bootstrap._qwa
                field_3135: class_101;
                // 854 obf: bootstrap._git
                field_441: WebGLBuffer | null;
                // 854 obf: bootstrap._giu
                field_442: WebGLBuffer | null;
                // 854 obf: bootstrap._qwv
                field_3137: number;
                // 854 obf: bootstrap._qxd
                field_3138: { texture: { method_130: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_5877) {
        if ((field_5913[var1].field_3160[var2] as { field_2323: { method_302: () => unknown }; field_3128: unknown; field_441: WebGLBuffer | null; field_442: WebGLBuffer | null; field_3131: { field_3138: { field_703: unknown } }; }[] & { field_3151: { length: number } }).field_3151.length === 0) {
            (
                field_5913[var1].field_3160[var2] as {
                    field_2323: { method_302: () => unknown };
                    field_3128: unknown;
                    field_441: WebGLBuffer | null;
                    field_442: WebGLBuffer | null;
                    field_3131: { field_3138: { field_703: unknown } };
                }[] & {
                    field_3151: {
                        push: (arg0: {
                            field_3081: {
                                field_3139: number;
                                x: number | undefined;
                                field_948: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_3136: number[];
                            field_3128: boolean;
                            field_3129: boolean;
                        }) => void;
                    };
                }
            ).field_3151.push({
                field_3081: new Array<{
                    field_3139: number;
                    x: number | undefined;
                    field_948: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_3136: new Array<number>(0),
                field_3128: true,
                field_3129: false
            });
        }
        const var3 = (
            field_5913[var1].field_3160[var2] as {
                field_2323: { method_302: () => unknown };
                field_3128: unknown;
                field_441: WebGLBuffer | null;
                field_442: WebGLBuffer | null;
                field_3131: { field_3138: { field_703: unknown } };
            }[] & { field_3151: unknown[] }
        ).field_3151[0];
        (method_4750 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_4750)(var3, arg2);
    } else {
        (
            field_5913[var1].field_3160[var2] as {
                field_2323: { method_302: () => unknown };
                field_3128: unknown;
                field_441: WebGLBuffer | null;
                field_442: WebGLBuffer | null;
                field_3131: { field_3138: { field_703: unknown } };
            }[] & {
                field_3151: {
                    push: (arg0: {
                        // 854 obf: bootstrap._qvw
                        field_3095: undefined;
                        // 854 obf: bootstrap._qvp
                        field_3081: {
                            field_3139: number;
                            x: number | undefined;
                            field_948: number | undefined;
                            y: number;
                            materialRgba: number;
                        }[];
                        // 854 obf: bootstrap._qvr
                        field_3136: number[];
                        // 854 obf: bootstrap._qvs
                        field_3128: boolean;
                        // 854 obf: bootstrap._qvu
                        field_3129: boolean;
                        // 854 obf: bootstrap._quo
                        field_3127: number;
                        // 854 obf: bootstrap._qvi
                        field_3140: number;
                        // 854 obf: bootstrap._qvd
                        field_3141: number;
                        // 854 obf: bootstrap._qvf
                        field_3142: number;
                        // 854 obf: bootstrap._qvg
                        field_3143: number | undefined;
                        // 854 obf: bootstrap._qvh
                        field_3144: number | undefined;
                        // 854 obf: bootstrap._qvj
                        field_3145: number;
                        // 854 obf: bootstrap._qwb
                        field_3146: number;
                        // 854 obf: bootstrap._qwc
                        field_3147: number;
                        // 854 obf: bootstrap._qvx
                        field_3124: {
                            method_2462: () => boolean;
                            method_1339: () => unknown;
                            method_2445: () => number;
                            method_2457: () => unknown;
                            method_2458: () => unknown;
                            method_2451: () => unknown;
                            method_2446: () => number;
                            method_2447: () => number;
                            method_2448: () => unknown;
                            method_2449: () => unknown;
                            method_2443: () => number;
                            method_2444: () => number;
                            method_2236: () => unknown;
                        };
                        // 854 obf: bootstrap._qwj
                        field_3125: boolean;
                        // 854 obf: bootstrap._qux
                        field_3130: number;
                        // 854 obf: bootstrap._qxb
                        field_3131: boolean;
                        // 854 obf: bootstrap._pyo
                        field_2323: class_101;
                        // 854 obf: bootstrap._fwj
                        field_3132: number;
                        // 854 obf: bootstrap._fwk
                        field_3133: number;
                        // 854 obf: bootstrap._quk
                        field_3126: boolean;
                        // 854 obf: bootstrap._qvy
                        field_3134: class_101;
                        // 854 obf: bootstrap._qwa
                        field_3135: class_101;
                        // 854 obf: bootstrap._git
                        field_441: WebGLBuffer | null;
                        // 854 obf: bootstrap._giu
                        field_442: WebGLBuffer | null;
                        // 854 obf: bootstrap._qwv
                        field_3137: number;
                        // 854 obf: bootstrap._qxd
                        field_3138: { texture: { method_130: () => unknown } };
                    }) => void;
                };
            }
        ).field_3151.push(arg2);
        if (arg1 === field_5878 && --field_5913[var1].field_3165 === 0) {
            (
                method_4753 as ((
                    arg0: {
                        field_2323: { method_302: () => unknown };
                        field_3128: unknown;
                        field_441: WebGLBuffer | null;
                        field_442: WebGLBuffer | null;
                        field_3131: { field_3138: { field_703: unknown } };
                    }[]
                ) => void) &
                    typeof method_4753
            )(field_5913[var1].field_3160[var2]);
        }
    }
    if (field_5921[arg1!] === undefined) {
        method_4745(arg1, 0);
    }
    if (arg2.field_3095 !== undefined) {
        field_5933.push(arg2.field_3095);
        arg2.field_3095 = undefined;
    }
};

// 854 obf: bootstrap.bex.m
method_4745 = (arg0: number | null | undefined, arg1: number): void => {
    field_5921[arg0!] = field_5920.length;
    field_5920.push({
        type: arg0,
        priority: arg1
    });
    field_5922 = true;
};

// 854 obf: bootstrap.bex.v
method_4746 = (arg0) => {
    if (arg0.field_3127 !== undefined) {
        const var1 = field_5873.method_1522(Js5ConfigGroup_.field_613.field_587, arg0.field_3127);
        if (var1 === null) {
            return null;
        }
        let var2 = var1.method_2441();
        let var3 = (var1 as typeof var1 & { method_2442: () => unknown }).method_2442();
        let var4 = (var1 as typeof var1 & { method_2455: () => unknown }).method_2455();
        if ((var1 as typeof var1 & { method_2459: () => unknown }).method_2459()) {
            const var5 = (var1 as typeof var1 & { method_2461: () => MapElementType }).method_2461();
            if (var5 === null) {
                return null;
            }
            if (var5 === undefined || !(var5 as typeof var5 & { method_2462: () => unknown }).method_2462()) {
                return;
            }
            var2 = (var5 as typeof var5 & { method_2441: () => number }).method_2441();
            var3 = (var5 as typeof var5 & { method_2442: () => unknown }).method_2442();
            var4 = (var5 as typeof var5 & { method_2455: () => unknown }).method_2455();
        }
        if (!(var1 as typeof var1 & { method_2450: () => unknown }).method_2450()) {
            return undefined;
        }
        (arg0.field_3124 as
            | {
                  method_2462: () => boolean;
                  method_1339: () => unknown;
                  method_2445: () => number;
                  method_2457: () => unknown;
                  method_2458: () => unknown;
                  method_2451: () => unknown;
                  method_2446: () => number;
                  method_2447: () => number;
                  method_2448: () => unknown;
                  method_2449: () => unknown;
                  method_2443: () => number;
                  method_2444: () => number;
                  method_2236: () => unknown;
              }
            | {
                  method_2441: () => number;
                  method_2442: () => number;
                  method_2455: () => number;
                  method_2459: () => unknown;
                  method_2461: () => { method_2462: unknown; method_2441: unknown; method_2442: unknown; method_2455: unknown };
                  method_2450: () => unknown;
                  method_2440: () => unknown;
                  method_2236: () => unknown;
                  method_2462: () => boolean;
                  method_1339: () => unknown;
                  method_2445: () => number;
                  method_2457: () => unknown;
                  method_2458: () => unknown;
                  method_2451: () => unknown;
                  method_2446: () => number;
                  method_2447: () => number;
                  method_2448: () => unknown;
                  method_2449: () => unknown;
                  method_2443: () => number;
                  method_2444: () => number;
              }
            | { method_2441: () => number; method_2013: () => unknown }) = var1;
        if (var2 !== -1) {
            arg0.field_2323 = RGBAImage.method_578(var2) as {
                method_587: () => unknown;
                method_586: () => unknown;
                method_571: () => unknown;
            };
        }
        if (var3 !== -1) {
            arg0.field_3134 = (
                RGBAImage.method_578 as ((arg0: typeof var3) => ReturnType<typeof RGBAImage.method_578>) & typeof RGBAImage.method_578
            )(var3) as { method_587: () => boolean; method_586: () => unknown; method_571: () => unknown };
        }
        if (var4 !== -1) {
            arg0.field_3135 = (
                RGBAImage.method_578 as ((arg0: typeof var4) => ReturnType<typeof RGBAImage.method_578>) & typeof RGBAImage.method_578
            )(var4) as { method_587: () => boolean; method_571: () => unknown };
        }
        if ((var1 as typeof var1 & { method_2440: () => unknown }).method_2440()) {
            const var6 = new CoordGrid(0, arg0.field_3132 / MapConstants.field_982, arg0.field_3133 / MapConstants.field_982);
            arg0.field_3095 = {
                field_3148: arg0.field_3127,
                field_3149: var6.pack()
            };
        }
        field_5919[(var1 as typeof var1 & { method_2236: number }).method_2236] = true;
        return (var1 as typeof var1 & { method_2236: () => unknown }).method_2236();
    } else if (arg0.field_3130 !== undefined) {
        const var7 = field_5873.method_1522(Js5ConfigGroup_.field_611.field_587, arg0.field_3130);
        if (var7 === null) {
            return null;
        }
        const var8 = var7.method_2441();
        if (var8 === undefined || var8 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_3150 !== undefined) {
            if (!(var7 as typeof var7 & { method_2013: () => unknown }).method_2013() || (arg0.field_3150.width === 1 && arg0.field_3150.length === 1)) {
                arg0.field_3150 = undefined;
            }
        }
        if (arg0.field_2323 === undefined) {
            arg0.field_2323 = RGBAImage.method_578(var8) as {
                method_587: () => unknown;
                method_586: () => unknown;
                method_571: () => unknown;
            };
        }
        if (!arg0.field_2323.method_587()) {
            return null;
        }
        return field_5878;
    } else {
        throw new Error('1747 ');
    }
};

// 854 obf: bootstrap.bex.y
const method_4766 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_5914[arg0];
    const var4 = field_5913[var3].field_3159[field_5877];
    const var5 = (
        field_5913[var3].field_3160[var4] as {
            field_2323: { method_302: () => unknown };
            field_3128: unknown;
            field_441: WebGLBuffer | null;
            field_442: WebGLBuffer | null;
            field_3131: { field_3138: { field_703: unknown } };
        }[] & { field_3151: unknown }
    ).field_3151;
    const var6 = field_5910!.method_2197(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_5910!
            .method_1491()
            .method_1492(
                (var8 as { field_3145: number }).field_3145,
                (var8 as { field_3141: number }).field_3141,
                (var8 as { field_3142: number }).field_3142,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_3146: unknown }).field_3146 = (var8 as { field_3145: unknown }).field_3145;
        var9 = field_5910!
            .method_1491()
            .method_1492(
                (var8 as { field_3145: number }).field_3145,
                (var8 as { field_3143: number }).field_3143,
                (var8 as { field_3144: number }).field_3144,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_3147: unknown }).field_3147 = (var8 as { field_3145: unknown }).field_3145;
    }
};

// 854 obf: bootstrap.bex.ar
method_4747 = (arg0: number, arg1: number, arg2: number): void => {
    field_5897[0] = field_5902[0] * arg0 + field_5902[4] * arg1 + field_5902[8] * arg2 + field_5902[12];
    field_5897[1] = field_5902[1] * arg0 + field_5902[5] * arg1 + field_5902[9] * arg2 + field_5902[13];
    field_5897[3] = field_5902[3] * arg0 + field_5902[7] * arg1 + field_5902[11] * arg2 + field_5902[15];
    field_5893.x = field_5900.x + ((field_5897[0] / field_5897[3] + 1) * field_5900.w) / 2;
    field_5893.y = field_5900.y + ((-field_5897[1] / field_5897[3] + 1) * field_5900.field_686) / 2;
};

// 854 obf: bootstrap.bex.h
const method_4767 = MapOverlayManager.method_2488;

// 854 obf: bootstrap.bex.ay
const method_4768 = (
    arg0: {
        // 854 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 854 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 854 obf: bootstrap.bex.x
method_4748 = (): void => {
    field_5920.sort(method_4768);
    for (let var1 = 0; var1 < field_5920.length; var1++) {
        field_5921[field_5920[var1].type!] = var1;
    }
};

// 854 obf: bootstrap.bex.b
method_4749 = (): void => {
    const var1 = field_5894.x - field_5900.x;
    const var2 = field_5894.y - field_5900.y;
    for (let var3 = 0; var3 < field_5926.length; var3++) {
        const var4 = field_5926[var3];
        if (var4.field_3126) {
            if (!var4.field_3125) {
                var4.field_3125 = true;
                field_5871.field_3123.method_2464(ClientTriggerType.field_3108, var4.field_3127, var4.field_3124.method_2236(), var1, var2);
            }
            if (var4.field_3125) {
                field_5871.field_3123.method_2464(ClientTriggerType.field_3110, var4.field_3127, var4.field_3124.method_2236(), var1, var2);
            }
        } else if (var4.field_3125) {
            var4.field_3125 = false;
            field_5871.field_3123.method_2464(ClientTriggerType.field_3109, var4.field_3124, var4.field_3124.method_2236(), var1, var2);
        }
    }
};

// 854 obf: bootstrap.bex.aU
method_4750 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_3081.length; var3++) {
        if (arg1.field_3140 !== arg0.field_3081[var3].field_3139) {
            continue;
        }
        const var4 = arg0.field_3081[var3].x;
        const var5 = arg0.field_3081[var3].field_948;
        if (var1 === undefined) {
            if (arg1.field_3141 === var4 && arg1.field_3142 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_3143 === var4 && arg1.field_3144 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_3081.length;
        (
            arg0.field_3081.push as ((arg0: { x: number; y: number; field_948: number; materialRgba: number }) => number) &
                typeof arg0.field_3081.push
        )({
            x: arg1.field_3141,
            y: 0,
            field_948: arg1.field_3142,
            materialRgba: arg1.field_3140
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_3081.length;
        (
            arg0.field_3081.push as ((arg0: {
                x: number | undefined;
                y: number;
                field_948: number | undefined;
                materialRgba: number;
            }) => number) &
                typeof arg0.field_3081.push
        )({
            x: arg1.field_3143,
            y: 0,
            field_948: arg1.field_3144,
            materialRgba: arg1.field_3140
        });
    }
    arg0.field_3136.push(var1);
    arg0.field_3136.push(var2);
};

// 854 obf: bootstrap.bex.D
method_4751 = (arg0) => {
    arg0.field_3129 = true;
    if (arg0.field_3081!.length === 0) {
        return;
    }
    arg0.field_441 = field_5875.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5889 * arg0.field_3081!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_442 = field_5875.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_3136!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_3081!.length; var7++) {
        const var8 = arg0.field_3081![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.field_948!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_5875.gl.bindBuffer(field_5875.gl.ARRAY_BUFFER, arg0.field_441);
    field_5875.gl.bufferData(field_5875.gl.ARRAY_BUFFER, var1, field_5875.gl.STATIC_DRAW);
    arg0.field_3137 = 0;
    for (let var9 = 0; var9 < arg0.field_3136!.length; var9++) {
        var5[arg0.field_3137++] = arg0.field_3136![var9];
    }
    field_5875.gl.bindBuffer(field_5875.gl.ELEMENT_ARRAY_BUFFER, arg0.field_442);
    field_5875.gl.bufferData(field_5875.gl.ELEMENT_ARRAY_BUFFER, var4, field_5875.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_3081 = undefined;
    arg0.field_3136 = undefined;
};

// 854 obf: bootstrap.bex.X
method_4752 = (arg0): void => {
    field_5875.field_1369.method_755();
    const var1 = ShaderManager.method_259(ShaderType.field_391.id, new EffectList([EffectType.field_322]));
    ShaderManager.method_288(var1, true);
    field_5875.gl.lineWidth(1);
    field_5875.gl.bindBuffer(field_5875.gl.ARRAY_BUFFER, arg0.field_441);
    field_5875.gl.bindBuffer(field_5875.gl.ELEMENT_ARRAY_BUFFER, arg0.field_442);
    field_5875.gl.uniformMatrix4fv(var1.method_274(ShaderElement.field_101.id)!, false, field_5902);
    field_5875.gl.vertexAttribPointer(var1.method_276(ShaderElement.field_220.id), 3, field_5875.gl.FLOAT, false, field_5889, 0);
    field_5875.gl.vertexAttribPointer(var1.method_276(ShaderElement.field_222.id), 4, field_5875.gl.UNSIGNED_BYTE, false, field_5889, 12);
    field_5875.gl.drawElements(field_5875.gl.LINES, arg0.field_3137, field_5875.gl.UNSIGNED_SHORT, 0);
    field_5875.method_731();
    field_5875.method_326();
};

// 854 obf: bootstrap.bex.ai
method_4753 = (arg0) => {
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
              // 854 obf: bootstrap._bsp
              field_703: {
                  field_694: number;
                  field_693: number;
                  field_572: number;
                  field_570: number;
                  field_573: number;
                  field_571: number;
                  field_1378: unknown;
              }[];
              // 854 obf: bootstrap._qvn
              field_3151: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_3151.length === 0) {
        return;
    }
    const var10 = {
        field_3170: new Array<{
            texture: unknown;
            field_703: {
                field_694: number;
                field_693: number;
                field_572: number;
                field_570: number;
                field_573: number;
                field_571: number;
                field_1378: unknown;
            }[];
            field_3151: unknown[];
        }>(0),
        field_3171: new Array<WebGLBuffer | null>(0),
        field_3172: new Array<unknown>(0),
        field_3136: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_3151.length; var11++) {
        const var12:
            | {
                  // 854 obf: bootstrap._pyo
                  field_2323: {
                      method_571: () => number;
                      method_586: () => SpriteAtlasManager;
                      method_302: () => void;
                  };
                  // 854 obf: bootstrap._quy
                  field_3162: number;
                  // 854 obf: bootstrap._fwj
                  field_3132: number;
                  // 854 obf: bootstrap._fwk
                  field_3133: number;
                  // 854 obf: bootstrap._qva
                  field_3163: unknown;
              }
            | { field_3131: boolean; field_3138: unknown; field_441: WebGLBuffer | null; field_3137: number } = arg0.field_3151[var11];
        const var13 = (var12 as typeof var12 & { field_2323: { method_571: () => number } }).field_2323.method_571();
        const var14 = (var12 as typeof var12 & { field_2323: { method_586: () => SpriteAtlasManager } }).field_2323.method_586();
        const var15 = var14.method_558();

        for (let var16 = 0; var16 < var10.field_3170.length; var16++) {
            if (var10.field_3170[var16].texture === var15) {
                var9 = var10.field_3170[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_3170.push as ((arg0: { texture: unknown; field_703: {}; field_3151: unknown[] }) => number) &
                    typeof var10.field_3170.push
            )({
                texture: var15,
                field_703: {},
                field_3151: new Array<unknown>(0)
            });
            var9 = var10.field_3170[var10.field_3170.length - 1];
        }
        if (var9.field_703[var13] === undefined) {
            const var17 = var14.method_564(var13);
            (var9.field_703[var13] as
                | {
                      field_694: number;
                      field_693: number;
                      field_572: number;
                      field_570: number;
                      field_573: number;
                      field_571: number;
                      field_1378: unknown;
                  }
                | {
                      field_1378: {
                          method_571: () => number;
                          method_586: () => SpriteAtlasManager;
                          method_302: () => void;
                      };
                      field_570: number;
                      field_571: number;
                      field_572: number;
                      field_573: number;
                      field_693: unknown;
                      field_694: unknown;
                  }) = {
                field_1378: (
                    var12 as typeof var12 & {
                        field_2323:
                            | unknown
                            | {
                                  method_571: () => number;
                                  method_586: () => SpriteAtlasManager;
                                  method_302: () => void;
                              };
                    }
                ).field_2323,
                field_570: var17.field_570 * field_5875.field_1369.field_1348,
                field_571: var17.field_571 * field_5875.field_1369.field_1348,
                field_572: var17.field_572 * field_5875.field_1369.field_1348,
                field_573: var17.field_573 * field_5875.field_1369.field_1348,
                field_693: var17.field_693,
                field_694: var17.field_694
            };
        } else {
            (var12 as typeof var12 & { field_2323: { method_302: () => void } }).field_2323.method_302();
        }
        var9.field_3151!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_3170.length; var18++) {
        var9 = var10.field_3170[var18];
        const var19 = new ArrayBuffer(field_5890 * var9.field_3151!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_3151!.length; var24++) {
            const var25:
                | {
                      // 854 obf: bootstrap._pyo
                      field_2323: {
                          method_571: () => number;
                          method_586: () => SpriteAtlasManager;
                          method_302: () => void;
                      };
                      // 854 obf: bootstrap._quy
                      field_3162: number;
                      // 854 obf: bootstrap._fwj
                      field_3132: number;
                      // 854 obf: bootstrap._fwk
                      field_3133: number;
                      // 854 obf: bootstrap._qva
                      field_3163: unknown;
                  }
                | { field_3131: boolean; field_3138: unknown; field_441: WebGLBuffer | null; field_3137: number } = var9.field_3151![
                var24
            ] as {
                // 854 obf: bootstrap._pyo
                field_2323: {
                    method_571: () => number;
                    method_586: () => SpriteAtlasManager;
                    method_302: () => void;
                };
                // 854 obf: bootstrap._quy
                field_3162: number;
                // 854 obf: bootstrap._fwj
                field_3132: number;
                // 854 obf: bootstrap._fwk
                field_3133: number;
                // 854 obf: bootstrap._qva
                field_3163: unknown;
            };
            const var26 = var25.field_2323.method_571();
            const var27 = (var25.field_3162 & 1) === 1 ? var9.field_703[var26].field_694 : var9.field_703[var26].field_693;
            const var28 = (var25.field_3162 & 1) === 1 ? var9.field_703[var26].field_693 : var9.field_703[var26].field_694;
            const var29 = var25.field_3132;
            const var30 = var25.field_3133 + MapConstants.field_982 * 2;
            const var31 = var30 - (MapConstants.field_982 * var28) / 5;
            const var32 = var29 + (MapConstants.field_982 * var27) / 5;
            const var33 = var25.field_3163 ? var9.field_703[var26].field_572 : var9.field_703[var26].field_570;
            const var34 = var25.field_3163 ? var9.field_703[var26].field_570 : var9.field_703[var26].field_572;

            if (var25.field_3162 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_703[var26].field_573;
                var3 = var5 = var34;
                var8 = var6 = var9.field_703[var26].field_571;
            } else if (var25.field_3162 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_703[var26].field_573;
                var7 = var5 = var34;
                var8 = var2 = var9.field_703[var26].field_571;
            } else if (var25.field_3162 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_703[var26].field_573;
                var1 = var7 = var34;
                var2 = var4 = var9.field_703[var26].field_571;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_703[var26].field_573;
                var1 = var3 = var34;
                var4 = var6 = var9.field_703[var26].field_571;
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
        const var35 = field_5875.gl.createBuffer();
        field_5875.gl.bindBuffer(field_5875.gl.ARRAY_BUFFER, var35);
        field_5875.gl.bufferData(field_5875.gl.ARRAY_BUFFER, var19, field_5875.gl.STATIC_DRAW);
        let var36 = var9.field_3151!.length * 6;
        if (var36 > field_5891) {
            if (field_5892 !== undefined) {
                field_5875.gl.deleteBuffer(field_5892);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_3151!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_5891 = var36;
            field_5892 = field_5875.gl.createBuffer();
            field_5875.gl.bindBuffer(field_5875.gl.ELEMENT_ARRAY_BUFFER, field_5892);
            field_5875.gl.bufferData(field_5875.gl.ELEMENT_ARRAY_BUFFER, var37, field_5875.gl.STATIC_DRAW);
        }
        var10.field_3136.push(var36);
        var10.field_3171.push(var35);
        var9.field_3151 = undefined;
    }
    arg0.field_3151.length = 0;
    for (let var40 = 0; var40 < var10.field_3170.length; var40++) {
        arg0.field_3151.push({
            field_3131: true,
            field_3138: var10.field_3170[var40],
            field_441: var10.field_3171[var40],
            field_3137: var10.field_3136[var40]
        });
    }
};

// 854 obf: bootstrap.bex.aO
method_4754 = (arg0): void => {
    field_5875.field_1369.method_755();
    field_5875.setBlendState(true);
    const var1 = ShaderManager.method_259(ShaderType.field_392.id, new EffectList([EffectType.field_309]));
    ShaderManager.method_288(var1, true);
    field_5875.gl.bindBuffer(field_5875.gl.ARRAY_BUFFER, arg0.field_441);
    field_5875.gl.bindBuffer(field_5875.gl.ELEMENT_ARRAY_BUFFER, field_5892!);
    const var2 = field_5875.bindTexture(TextureUnits.field_249, arg0.field_3138.texture.method_130(), field_5875.gl.TEXTURE_2D);
    field_5875.gl.uniform1i(var1.method_274(ShaderElement.field_118.id)!, var2);
    field_5875.gl.uniformMatrix4fv(var1.method_274(ShaderElement.field_101.id)!, false, field_5902);
    field_5875.gl.vertexAttribPointer(var1.method_276(ShaderElement.field_220.id), 3, field_5875.gl.FLOAT, false, field_5890, 0);
    field_5875.gl.vertexAttribPointer(var1.method_276(ShaderElement.field_227.id), 2, field_5875.gl.SHORT, false, field_5890, 12);
    field_5875.gl.drawElements(field_5875.gl.TRIANGLES, arg0.field_3137, field_5875.gl.UNSIGNED_SHORT, 0);
    field_5875.method_731();
    field_5875.method_326();
};

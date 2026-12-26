import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_3 } from '../../unidentified/class_3';
import { MapConstants } from '../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { LocShape } from '../../game/runetek5/config/loctype/LocShape';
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

// 783 obf: bootstrap.rf.af
let method_5082: () => void;
// 783 obf: bootstrap.rf.y
let method_5083: (
    arg0: number | null | undefined,
    arg1: {
        field_4021: number;
        field_4018: {
            method_3303: () => boolean;
            method_1151: () => unknown;
            method_3293: () => number;
            method_3299: () => unknown;
            method_3294: () => number;
            method_3295: () => number;
            method_3296: () => unknown;
            method_3297: () => unknown;
            method_3291: () => number;
            method_3292: () => number;
            method_2573: () => unknown;
        };
        field_4019: boolean;
        field_4022: boolean;
        field_4023: boolean;
        field_4024: number;
        field_4025: boolean;
        field_2698: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
        field_3660: number;
        field_3661: number;
        field_4020: boolean;
        field_4026: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
        field_3609: { x: number | undefined; y: number; field_1784: number | undefined; materialRgba: number }[] | undefined;
        field_903: WebGLBuffer | null;
        field_904: WebGLBuffer | null;
        field_4027: number[] | undefined;
        field_4028: number;
        field_4029: { texture: { method_180: () => unknown } };
    }[],
    arg2: boolean,
    arg3: boolean
) => void;
// 783 obf: bootstrap.rf.A
let method_5084: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 783 obf: bootstrap.rf.an
let method_5085: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 783 obf: bootstrap._pvf
        field_3623: undefined;
        // 783 obf: bootstrap._puy
        field_3609: { field_2811: number; x: number | undefined; field_1784: number | undefined; y: number; materialRgba: number }[];
        // 783 obf: bootstrap._pva
        field_4027: number[];
        // 783 obf: bootstrap._pvb
        field_4022: boolean;
        // 783 obf: bootstrap._pvd
        field_4023: boolean;
        // 783 obf: bootstrap._ptv
        field_4021: number;
        // 783 obf: bootstrap._pus
        field_4030: number;
        // 783 obf: bootstrap._pun
        field_4031: number;
        // 783 obf: bootstrap._pup
        field_4032: number;
        // 783 obf: bootstrap._puq
        field_4033: number | undefined;
        // 783 obf: bootstrap._pur
        field_4034: number | undefined;
        // 783 obf: bootstrap._puu
        field_4035: unknown;
        // 783 obf: bootstrap._pvi
        field_4036: unknown;
        // 783 obf: bootstrap._pvj
        field_4037: unknown;
        // 783 obf: bootstrap._pvg
        field_4018: {
            method_3303: () => boolean;
            method_1151: () => unknown;
            method_3293: () => number;
            method_3299: () => unknown;
            method_3294: () => number;
            method_3295: () => number;
            method_3296: () => unknown;
            method_3297: () => unknown;
            method_3291: () => number;
            method_3292: () => number;
            method_2573: () => unknown;
        };
        // 783 obf: bootstrap._pvp
        field_4019: boolean;
        // 783 obf: bootstrap._puh
        field_4024: number;
        // 783 obf: bootstrap._pwc
        field_4025: boolean;
        // 783 obf: bootstrap._par
        field_2698: class_3;
        // 783 obf: bootstrap._fse
        field_3660: number;
        // 783 obf: bootstrap._fsf
        field_3661: number;
        // 783 obf: bootstrap._ptp
        field_4020: boolean;
        // 783 obf: bootstrap._pvh
        field_4026: class_3;
        // 783 obf: bootstrap._gcs
        field_903: WebGLBuffer | null;
        // 783 obf: bootstrap._gct
        field_904: WebGLBuffer | null;
        // 783 obf: bootstrap._pvy
        field_4028: number;
        // 783 obf: bootstrap._pwe
        field_4029: { texture: { method_180: () => unknown } };
    }
) => void;
// 783 obf: bootstrap.rf.j
let method_5086: (arg0: number | null | undefined, arg1: number) => void;
// 783 obf: bootstrap.rf.u
let method_5087: (arg0: {
    // 783 obf: bootstrap._ptv
    field_4021: number;
    // 783 obf: bootstrap._pvg
    field_4018: {
        method_3303: () => boolean;
        method_1151: () => unknown;
        method_3293: () => number;
        method_3299: () => unknown;
        method_3294: () => number;
        method_3295: () => number;
        method_3296: () => unknown;
        method_3297: () => unknown;
        method_3291: () => number;
        method_3292: () => number;
        method_2573: () => unknown;
    };
    // 783 obf: bootstrap._par
    field_2698: { method_921: () => unknown; method_783: () => unknown; method_784: () => unknown };
    // 783 obf: bootstrap._pvh
    field_4026: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
    // 783 obf: bootstrap._fse
    field_3660: number;
    // 783 obf: bootstrap._fsf
    field_3661: number;
    // 783 obf: bootstrap._pvf
    field_3623: { field_4038: number; field_4039: unknown };
    // 783 obf: bootstrap._puh
    field_4024: number;
    // 783 obf: bootstrap._pum
    field_4040: { width: number; length: number } | undefined;
}) => unknown;
// 783 obf: bootstrap.rf.ap
let method_5088: (arg0: number, arg1: number, arg2: number) => void;
// 783 obf: bootstrap.rf.v
let method_5089: () => void;
// 783 obf: bootstrap.rf.b
let method_5090: () => void;
// 783 obf: bootstrap.rf.aU
let method_5091: (
    arg0: {
        // 783 obf: bootstrap._puy
        field_3609: { field_2811: number; x: number | undefined; field_1784: number | undefined; y: number; materialRgba: number }[];
        // 783 obf: bootstrap._pva
        field_4027: number[];
    },
    arg1: {
        // 783 obf: bootstrap._pus
        field_4030: number;
        // 783 obf: bootstrap._pun
        field_4031: number;
        // 783 obf: bootstrap._pup
        field_4032: number;
        // 783 obf: bootstrap._puq
        field_4033: number | undefined;
        // 783 obf: bootstrap._pur
        field_4034: number | undefined;
    }
) => void;
// 783 obf: bootstrap.rf.B
let method_5092: (arg0: {
    // 783 obf: bootstrap._pvd
    field_4023: boolean;
    // 783 obf: bootstrap._puy
    field_3609: { x: number | undefined; y: number; field_1784: number | undefined; materialRgba: number }[] | undefined;
    // 783 obf: bootstrap._gcs
    field_903: WebGLBuffer | null;
    // 783 obf: bootstrap._gct
    field_904: WebGLBuffer | null;
    // 783 obf: bootstrap._pva
    field_4027: number[] | undefined;
    // 783 obf: bootstrap._pvy
    field_4028: number;
}) => void;
// 783 obf: bootstrap.rf.T
let method_5093: (arg0: {
    // 783 obf: bootstrap._gcs
    field_903: WebGLBuffer | null;
    // 783 obf: bootstrap._gct
    field_904: WebGLBuffer | null;
    // 783 obf: bootstrap._pvy
    field_4028: number;
}) => void;
// 783 obf: bootstrap.rf.ac
let method_5094: (arg0: {
    // 783 obf: bootstrap._pux
    field_4041: { field_4025: boolean; field_4029: unknown; field_903: WebGLBuffer | null; field_4028: number }[];
}) => void;
// 783 obf: bootstrap.rf.aO
let method_5095: (arg0: {
    // 783 obf: bootstrap._gcs
    field_903: WebGLBuffer | null;
    // 783 obf: bootstrap._pwe
    field_4029: { texture: { method_180: () => unknown } };
    // 783 obf: bootstrap._pvy
    field_4028: number;
}) => void;

// Candidate method: _bg = init
// Candidate method: _fqq = setWorld
// Candidate method: _psz = setCategoryPriority
// Candidate method: _ptg = setDisableTextSize
// Candidate method: _pti = getDisableTextSize
// Candidate method: _ptk = setDisableType
// Candidate method: _ptl = getDisableType
// Candidate method: _pvw = findNearestElement

// 783 obf: bootstrap.rf.ah
let field_6489: {
    // 783 obf: bootstrap._bwm
    field_1693: unknown;
    // 783 obf: bootstrap._ie
    field_2052: {
        method_2019: (
            arg0: number,
            arg1: number
        ) =>
            | {
                  method_3298: () => unknown;
                  method_2888: () => unknown;
                  method_3290: () => unknown;
                  method_3289: () => unknown;
                  method_2573: () => unknown;
                  method_3303: () => boolean;
                  method_1151: () => unknown;
                  method_3293: () => number;
                  method_3299: () => unknown;
                  method_3294: () => number;
                  method_3295: () => number;
                  method_3296: () => unknown;
                  method_3297: () => unknown;
                  method_3291: () => number;
                  method_3292: () => number;
              }
            | MSIType;
    };
    // 783 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 783 obf: bootstrap._bh
    field_159: {
        method_1578: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_215: {
            method_1463: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_771: (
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
            method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_1465: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_1462: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1467: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_1120: () => void;
            field_1567: number;
        };
        method_1096: () => void;
        method_713: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 783 obf: bootstrap._cjx
    field_2677: typeof FontProvider;
    // 783 obf: bootstrap._of
    field_2840: typeof ScriptRunner;
};
// 783 obf: bootstrap.rf.U
let field_6490: unknown;
// 783 obf: bootstrap.rf.N
let field_6491: {
    // 783 obf: bootstrap._elb
    method_2019: (
        arg0: number,
        arg1: number
    ) =>
        | {
              method_3298: () => unknown;
              method_2888: () => unknown;
              method_3290: () => unknown;
              method_3289: () => unknown;
              method_2573: () => unknown;
              method_3303: () => boolean;
              method_1151: () => unknown;
              method_3293: () => number;
              method_3299: () => unknown;
              method_3294: () => number;
              method_3295: () => number;
              method_3296: () => unknown;
              method_3297: () => unknown;
              method_3291: () => number;
              method_3292: () => number;
          }
        | MSIType;
};
// 783 obf: bootstrap.rf.ad
let field_6492: unknown;
// 783 obf: bootstrap.rf.ae
let field_6493: {
    // 783 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 783 obf: bootstrap._lry
    field_215: {
        method_1463: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_771: (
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
        method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_1465: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_1462: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_1467: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_1120: () => void;
        field_1567: number;
    };

    // 783 obf: bootstrap._lum
    method_1096: () => void;

    // 783 obf: bootstrap._lua
    method_713: () => void;

    // 783 obf: bootstrap._lsk
    setBlendState: (arg0: boolean) => void;

    // 783 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 783 obf: bootstrap.rf.r
const field_6494 = 999999;
// 783 obf: bootstrap.rf.am
const field_6495 = 999998;
// 783 obf: bootstrap.rf.au
const field_6496 = 999997;
// 783 obf: bootstrap.rf.h
const field_6497 = 0;
// 783 obf: bootstrap.rf.Q
const field_6498 = 1;
// 783 obf: bootstrap.rf.aR
const field_6499 = 2;
// 783 obf: bootstrap.rf.Z
const field_6500 = 50;
// 783 obf: bootstrap.rf.aG
const field_6501 = 3;
// 783 obf: bootstrap.rf.ab
const field_6502 = 24;
// 783 obf: bootstrap.rf.al
const field_6503 = 0xffff00;
// 783 obf: bootstrap.rf.g
const field_6504 = 0;
// 783 obf: bootstrap.rf.E
const field_6505 = 96;
// 783 obf: bootstrap.rf.Y
const field_6506 = 5;
// 783 obf: bootstrap.rf.aV
const field_6507 = 1.2;
// 783 obf: bootstrap.rf.s
const field_6508 = 2;

// 783 obf: bootstrap.rf.o
const field_6509 = 16;
// 783 obf: bootstrap.rf.aL
const field_6510 = 16;
// 783 obf: bootstrap.rf.aT
let field_6511 = 0;
// 783 obf: bootstrap.rf.aQ
let field_6512: WebGLBuffer | null | undefined = undefined;
// 783 obf: bootstrap.rf.R
const field_6513 = {
    // 783 obf: bootstrap.rf.x
    x: 0,
    // 783 obf: bootstrap.rf.y
    y: 0
};
// 783 obf: bootstrap.rf.aH
const field_6514 = {
    // 783 obf: bootstrap.rf.x
    x: 0,
    // 783 obf: bootstrap.rf.y
    y: 0
};
// 783 obf: bootstrap.rf.aA
const field_6515 = new Float32Array(3);
// 783 obf: bootstrap.rf.aK
const field_6516 = new Float32Array(3);
// 783 obf: bootstrap.rf.az
const field_6517 = new Float32Array(4);
// 783 obf: bootstrap.rf.aJ
const field_6518 = mat4.method_590();
// 783 obf: bootstrap.rf.ai
const field_6519 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 783 obf: bootstrap.rf.D
const field_6520 = {
    // 783 obf: bootstrap.rf.x
    x: 0,
    // 783 obf: bootstrap.rf.y
    y: 0,
    // 783 obf: bootstrap.rf.w
    w: 0,
    // 783 obf: bootstrap.rf._bwh
    field_428: 0
};
// 783 obf: bootstrap.rf.ak
const field_6521 = mat4.method_590();
// 783 obf: bootstrap.rf.C
const field_6522 = mat4.method_590();
// 783 obf: bootstrap.rf.aB
const field_6523 = mat4.create();
// 783 obf: bootstrap.rf.L
const field_6524 = new Float32Array(4);
// 783 obf: bootstrap.rf.H
const field_6525 = new Float32Array(4);
// 783 obf: bootstrap.rf.k
const field_6526 = new Array<number>(0);
// 783 obf: bootstrap.rf.m
let field_6527 = false;
// 783 obf: bootstrap.rf.aa
let field_6528 = false;

// 783 obf: bootstrap.rf.f
const field_6529 = undefined;
// 783 obf: bootstrap.rf.aj
let field_6530:
    | {
          // 783 obf: bootstrap._tsj
          method_3312: (arg0: number, arg1: number) => unknown;

          // 783 obf: bootstrap._tsg
          method_3642: () => number;

          // 783 obf: bootstrap._tsh
          method_3643: () => number;

          // 783 obf: bootstrap._tsc
          method_3382: () => { field_2292: unknown; field_3654: number }[];

          // 783 obf: bootstrap._tsb
          method_3140: () =>
              { method_3260: (arg0: unknown) => { x: number; field_1784: number } } | { method_3261: (arg0: CoordGrid) => unknown };

          // 783 obf: bootstrap._ttj
          method_3650: () => {
              field_3761: MapSquare;
              field_3762: number;
              field_3763: number;
          }[];

          // 783 obf: bootstrap._gym
          method_1671: () =>
              | { method_1672: (arg0: unknown, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
              | {
                    method_1672: (
                        arg0: unknown,
                        arg1: number | undefined,
                        arg2: number | undefined,
                        arg3: boolean,
                        arg4: boolean
                    ) => number;
                };
      }
    | undefined = undefined;
// 783 obf: bootstrap.rf.O
let field_6531: number | undefined = undefined;
// 783 obf: bootstrap.rf.J
const field_6532 = new Array<{
    // 783 obf: bootstrap._ptr
    field_4046: number | undefined;
    // 783 obf: bootstrap._ptt
    field_4051: {
        field_4024: number;
        field_4021: number;
        field_4018: {
            method_3303: () => boolean;
            method_1151: () => unknown;
            method_3293: () => number;
            method_3299: () => unknown;
            method_3294: () => number;
            method_3295: () => number;
            method_3296: () => unknown;
            method_3297: () => unknown;
            method_3291: () => number;
            method_3292: () => number;
            method_2573: () => unknown;
        };
        field_2698: class_3;
        field_4026: class_3;
        field_3660: number;
        field_3661: number;
        field_3623: { field_4038: number; field_4039: unknown };
        field_4040: { width: number; length: number } | undefined;
    };
}>(0);
// 783 obf: bootstrap.rf.at
const field_6533 = new Array<{
    // 783 obf: bootstrap._fpr
    field_1664: number;
    // 783 obf: bootstrap._pug
    field_4052: number;
    // 783 obf: bootstrap._pud
    field_4047: number[];
    // 783 obf: bootstrap._puc
    field_4048: {
        field_2698: { method_68: () => unknown };
        field_4022: unknown;
        field_903: WebGLBuffer | null;
        field_904: WebGLBuffer | null;
        field_4025: { field_4029: { field_1175: unknown } };
    }[][];
    // 783 obf: bootstrap._ptr
    field_4046: number | undefined;
    // 783 obf: bootstrap._ptx
    field_4053: number;
    // 783 obf: bootstrap._ptz
    field_4054: number;
    // 783 obf: bootstrap._puf
    field_4055: boolean;
    // 783 obf: bootstrap._ptn
    field_4045: boolean;
}>(0);
// 783 obf: bootstrap.rf.V
let field_6534: Record<number, number> = {};
// 783 obf: bootstrap.rf.aN
let field_6535 = true;

// 783 obf: bootstrap.rf.aS
// 783 obf: bootstrap.rf
export class MapOverlayManager {
    // 783 obf: bootstrap.rf.aw
    static readonly #field_6536: Record<number, boolean> = {};

    private constructor() {}

    // 783 obf: bootstrap.rf._psl
    static readonly field_4042: number = 0;

    // 783 obf: bootstrap.rf._psn
    static readonly field_4043: number = 1;

    // 783 obf: bootstrap.rf._psp
    static readonly field_4044: number = 2;

    // 783 obf: bootstrap.rf._bjt
    static method_921(): boolean {
        return field_6527 && field_6528;
    }

    // 783 obf: bootstrap.rf._psr
    static method_3830(arg0: boolean): void {
        field_6535 = arg0;
    }

    // 783 obf: bootstrap.rf._pst
    static method_3831(): boolean {
        return field_6535;
    }

    // 783 obf: bootstrap.rf.ar
    // 783 obf: bootstrap.rf._psu
    static method_3832(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_6536[arg0] = arg1;
    }

    // 783 obf: bootstrap.rf._psv
    static method_3833(arg0: number): boolean {
        if (MapOverlayManager.#field_6536[arg0] === undefined || MapOverlayManager.#field_6536[arg0] === true) {
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.rf._psw
    static method_3834(arg0: number, arg1: boolean): void {
        field_6538[arg0] = arg1;
    }

    // 783 obf: bootstrap.rf._psy
    static method_3835(arg0: number | null | undefined): boolean {
        if (field_6538[arg0!] === undefined || field_6538[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.rf._psz
    static method_3836(arg0: number, arg1: number): void {
        if (field_6541[arg0] === undefined) {
            method_5086(arg0, arg1);
        } else {
            field_6540[field_6541[arg0]].priority = arg1;
        }
    }

    // 783 obf: bootstrap.rf._pta
    static method_3837(arg0: number): number {
        if (field_6541[arg0] === undefined) {
            throw new Error('1621 ');
        }
        return field_6540[field_6541[arg0]].priority;
    }

    // 783 obf: bootstrap.rf._ptb
    static method_3838(arg0: unknown): void {
        field_6543 = arg0;
    }

    // 783 obf: bootstrap.rf._ptd
    static method_3839(arg0: unknown): void {
        field_6544 = arg0;
    }

    // 783 obf: bootstrap.rf._pte
    static method_3840(arg0: unknown): void {
        field_6545 = arg0;
    }

    // 783 obf: bootstrap.rf._ptg
    static method_3841(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_4042) {
            field_6553 = arg1;
        } else if (arg0 === MapOverlayManager.field_4043) {
            field_6554 = arg1;
        } else if (arg0 === MapOverlayManager.field_4044) {
            field_6555 = arg1;
        }
    }

    // 783 obf: bootstrap.rf._pti
    static method_3842(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_4042) {
            return field_6553;
        } else if (arg0 === MapOverlayManager.field_4043) {
            return field_6554;
        } else if (arg0 === MapOverlayManager.field_4044) {
            return field_6555;
        }
    }

    // 783 obf: bootstrap.rf._ptk
    static method_3843(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_6497) {
            MapOverlayManager.method_3834(field_6494, !arg1);
        } else if (arg0 === field_6498) {
            MapOverlayManager.method_3834(field_6495, !arg1);
        } else if (arg0 === field_6499) {
            MapOverlayManager.method_3834(field_6496, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 783 obf: bootstrap.rf._ptl
    static method_3844(arg0: number): boolean | undefined {
        if (arg0 === field_6497) {
            return !MapOverlayManager.method_3835(field_6494);
        } else if (arg0 === field_6498) {
            return !MapOverlayManager.method_3835(field_6495);
        } else if (arg0 === field_6499) {
            return !MapOverlayManager.method_3835(field_6496);
        } else {
            return undefined;
        }
    }

    // 783 obf: bootstrap.rf._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: number
            ) =>
                | {
                      method_3298: () => unknown;
                      method_2888: () => unknown;
                      method_3290: () => unknown;
                      method_3289: () => unknown;
                      method_2573: () => unknown;
                      method_3303: () => boolean;
                      method_1151: () => unknown;
                      method_3293: () => number;
                      method_3299: () => unknown;
                      method_3294: () => number;
                      method_3295: () => number;
                      method_3296: () => unknown;
                      method_3297: () => unknown;
                      method_3291: () => number;
                      method_3292: () => number;
                  }
                | MSIType;
        };
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._bh
        field_159: {
            method_1578: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_215: {
                method_1463: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_771: (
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
                method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_1465: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_1462: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_1467: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_1120: () => void;
                field_1567: number;
            };
            method_1096: () => void;
            method_713: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 783 obf: bootstrap._cjx
        field_2677: typeof FontProvider;
        // 783 obf: bootstrap._of
        field_2840: typeof ScriptRunner;
    }): void {
        field_6489 = arg0;
        field_6490 = field_6489.field_1693;
        field_6491 = field_6489.field_2052;
        field_6492 = field_6489.js5ResourceProvider;
        field_6493 = field_6489.field_159;
        method_5086(field_6495, -3);
        method_5086(field_6496, -2);
        method_5086(field_6494, -1);
        field_6542 = true;
        RGBAImage.method_919(method_5100);
    }

    // 783 obf: bootstrap.rf._cag
    static method_2501(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (arg2) {
            method_5082();
        }
    }

    // 783 obf: bootstrap.rf._ptm
    static method_3845(): void {
        for (let var1 = 0; var1 < field_6533.length; var1++) {
            const var2 = field_6533[var1];
            for (let var3 = 0; var3 < var2.field_4048.length; var3++) {
                const var4 = var2.field_4048[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_2698 !== undefined) {
                        var6.field_2698.method_68();
                    }
                    if (var6.field_4022 !== undefined) {
                        field_6493.gl.deleteBuffer(var6.field_903);
                        field_6493.gl.deleteBuffer(var6.field_904);
                    }
                    if (var6.field_4025 !== undefined) {
                        field_6493.gl.deleteBuffer(var6.field_903);
                        for (let var7 = 0; var7 < (var6.field_4025.field_4029.field_1175 as { length: number }).length; var7++) {
                            (var6.field_4025.field_4029.field_1175 as { method_68: () => void }[])[var7].method_68();
                        }
                    }
                }
            }
        }
        field_6493.gl.deleteBuffer(field_6512!);
        field_6512 = undefined;
        field_6511 = 0;
        field_6534 = {};
        field_6533.length = 0;
        field_6538.length = 0;
        field_6532.length = 0;
        field_6526.length = 0;
        field_6530 = undefined;
        field_6531 = undefined;
        field_6527 = false;
        field_6528 = false;
        field_6551 = 0;
        field_6552.length = 0;
    }

    // 783 obf: bootstrap.rf._io
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap.w
            w: number;
            // 783 obf: bootstrap._bwh
            field_428: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_6527 || field_6533.length === 0) {
            return;
        }
        field_6528 = true;
        field_6546.length = 0;
        field_6520.x = arg2.x;
        field_6520.y = arg2.y;
        field_6520.w = arg2.w;
        field_6520.field_428 = arg2.field_428;
        field_6514.x = arg3;
        field_6514.y = arg4;
        mat4.set(arg1.method_2273(), field_6521);
        mat4.set(arg1.method_2274(), field_6522);
        const var1 = 0;
        for (let var2 = 0; var2 < field_6533.length; var2++) {
            const var3: {
                // 783 obf: bootstrap._ptn
                field_4045: boolean;
                // 783 obf: bootstrap._ptr
                field_4046: number | undefined;
                // 783 obf: bootstrap._pud
                field_4047: number[];
                // 783 obf: bootstrap._puc
                field_4048: {
                    field_2698: { method_68: () => unknown };
                    field_4022: unknown;
                    field_903: WebGLBuffer | null;
                    field_904: WebGLBuffer | null;
                    field_4025: { field_4029: { field_1175: unknown } };
                }[][];
            } = field_6533[var2];
            var3.field_4045 = false;
            if (var3.field_4046 !== field_6531) {
                const var4 = (var3.field_4046! >> 8) & 255;
                const var5 = var3.field_4046! & 255;
                const var6 = field_6530!.method_3312(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { method_1337: () => { method_1447: (arg0: number) => unknown } }).method_1337().method_1447(1) !== arg0) {
                    var3.field_4045 = true;
                }
            }
        }
        if (field_6542) {
            method_5089();
            field_6542 = false;
        }
        for (let var7 = 0; var7 < field_6540.length; var7++) {
            const var8 = field_6540[var7].type;
            const var9 = field_6548 === var8;
            for (let var10 = 0; var10 < field_6533.length; var10++) {
                const var11: {
                    // 783 obf: bootstrap._ptn
                    field_4045: boolean;
                    // 783 obf: bootstrap._ptr
                    field_4046: number | undefined;
                    // 783 obf: bootstrap._pud
                    field_4047: number[];
                    // 783 obf: bootstrap._puc
                    field_4048: {
                        field_2698: { method_68: () => unknown };
                        field_4022: unknown;
                        field_903: WebGLBuffer | null;
                        field_904: WebGLBuffer | null;
                        field_4025: { field_4029: { field_1175: unknown } };
                    }[][];
                } = field_6533[var10];
                const var12 = var11.field_4047[var8!];
                if (var12 !== undefined) {
                    method_5083(
                        var8,
                        (
                            var11.field_4048[var12] as {
                                field_2698: { method_68: () => unknown };
                                field_4022: unknown;
                                field_903: WebGLBuffer | null;
                                field_904: WebGLBuffer | null;
                                field_4025: { field_4029: { field_1175: unknown } };
                            }[] & {
                                field_4041: {
                                    field_4021: number;
                                    field_4018: {
                                        method_3303: () => boolean;
                                        method_1151: () => unknown;
                                        method_3293: () => number;
                                        method_3299: () => unknown;
                                        method_3294: () => number;
                                        method_3295: () => number;
                                        method_3296: () => unknown;
                                        method_3297: () => unknown;
                                        method_3291: () => number;
                                        method_3292: () => number;
                                        method_2573: () => unknown;
                                    };
                                    field_4019: boolean;
                                    field_4022: boolean;
                                    field_4023: boolean;
                                    field_4024: number;
                                    field_4025: boolean;
                                    field_2698: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
                                    field_3660: number;
                                    field_3661: number;
                                    field_4020: boolean;
                                    field_4026: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
                                    field_3609:
                                        | { x: number | undefined; y: number; field_1784: number | undefined; materialRgba: number }[]
                                        | undefined;
                                    field_903: WebGLBuffer | null;
                                    field_904: WebGLBuffer | null;
                                    field_4027: number[] | undefined;
                                    field_4028: number;
                                    field_4029: { texture: { method_180: () => unknown } };
                                }[];
                            }
                        ).field_4041,
                        var11.field_4045,
                        var9
                    );
                }
            }
        }
        field_6489.field_159.method_1578('MapOverlayManager end');
    }

    // 783 obf: bootstrap.rf._fqq
    static method_1633(arg0: {
        // 783 obf: bootstrap._tsj
        method_3312: (arg0: number, arg1: number) => MapSquare | undefined;

        // 783 obf: bootstrap._tsg
        method_3642: () => number;

        // 783 obf: bootstrap._tsh
        method_3643: () => number;

        // 783 obf: bootstrap._tsc
        method_3382: () => { field_2292: unknown; field_3654: number }[];

        // 783 obf: bootstrap._tsb
        method_3140: () =>
            { method_3260: (arg0: unknown) => { x: number; field_1784: number } } | { method_3261: (arg0: CoordGrid) => unknown };

        // 783 obf: bootstrap._ttj
        method_3650: () => {
            field_3761: MapSquare;
            field_3762: number;
            field_3763: number;
        }[];

        // 783 obf: bootstrap._gym
        method_1671: () =>
            | { method_1672: (arg0: unknown, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1672: (arg0: unknown, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_5082();
        field_6530 = arg0;
        field_6531 = ((field_6530.method_3642() + 1) << 8) | (field_6530.method_3643() + 1);
        method_5084(field_6531, LODLevel.field_1519);
    }

    // 783 obf: bootstrap.rf._rq
    static method_698(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_6530 === undefined) {
            return;
        }
        if (!field_6527 && !method_5106()) {
            return;
        }
        const var3 = field_6530.method_3650();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_3761;
            const var7 = ((var6.method_3171() as number) << 8) | (var6.method_3172() as number);
            let var8 = false;
            if (field_6534[var7] !== undefined) {
                field_6533[field_6534[var7]].field_1664 = var6.method_1634();
            } else {
                const var9 = var6.method_3178();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_3135();
                if (var10 === null) {
                    continue;
                }
                method_5084(var7, var6.method_1634(), var5.field_3762, var5.field_3763);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_3762 + var12.x * MapConstants.field_1586;
                    let var14 = var5.field_3763 + var12.field_1784 * MapConstants.field_1586;
                    const var15 = (var12 as { field_2307: { method_3394: () => unknown } }).field_2307.method_3394();
                    if (var15 !== -1) {
                        field_6533[field_6534[var7]].field_4052++;
                        let var16 = 0;
                        if ((var12 as { field_2307: { method_3395: () => unknown } }).field_2307.method_3395()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { field_2307: { method_3396: () => unknown } }).field_2307.method_3396() as number)) &
                                3;
                        }
                        (
                            field_6532.push as ((arg0: {
                                field_4046: number;
                                field_4051: {
                                    field_3660: number;
                                    field_3661: number;
                                    field_4024: unknown;
                                    field_4049: number;
                                    field_4050: unknown;
                                    field_4040: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_6532.push
                        )({
                            field_4046: var7,
                            field_4051: {
                                field_3660: var13,
                                field_3661: var14,
                                field_4024: var15,
                                field_4049: var16,
                                field_4050: (var12 as { field_2307: { method_3397: () => unknown } }).field_2307.method_3397(),
                                field_4040: {
                                    width: (var12 as { field_2307: { method_1965: () => number } }).field_2307.method_1965(),
                                    length: (var12 as { field_2307: { method_1966: () => number } }).field_2307.method_1966()
                                }
                            }
                        });
                    } else {
                        let var17 = 0xffffffff;
                        if ((var12 as { field_2307: { method_1864: () => unknown } }).field_2307.method_1864()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.field_2308 === LocShape.field_2536 || var12.field_2308 === LocShape.field_2538) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.field_1586;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.field_1586;
                                var2 = var14 = var14 + MapConstants.field_1586;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_1586;
                                var2 = var14 + MapConstants.field_1586;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.field_1586;
                                var2 = var14;
                            }

                            (method_5085 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5085)(var7, field_6495, {
                                field_4031: var13,
                                field_4032: var14,
                                field_4033: var1,
                                field_4034: var2,
                                field_4030: var17,
                                field_4035: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2308 === LocShape.field_2539) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.field_1586;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_1586;
                                var2 = var14 = var14 + MapConstants.field_1586;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.field_1586;
                            }

                            (method_5085 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5085)(var7, field_6495, {
                                field_4031: var13,
                                field_4032: var14,
                                field_4033: var1,
                                field_4034: var2,
                                field_4030: var17,
                                field_4035: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2308 === LocShape.field_2540) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.field_1586;
                                var2 = var14 + MapConstants.field_1586;
                            } else {
                                var1 = var13 + MapConstants.field_1586;
                                var2 = var14;
                                var14 += MapConstants.field_1586;
                            }
                            (method_5085 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5085)(var7, field_6495, {
                                field_4031: var13,
                                field_4032: var14,
                                field_4033: var1,
                                field_4034: var2,
                                field_4030: var17,
                                field_4035: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { field_2307: { method_1869: () => unknown } }).field_2307.method_1869();
                    if (var18 !== -1) {
                        (field_6532.push as ((arg0: unknown) => number) & typeof field_6532.push)({
                            field_4046: var7,
                            field_4051: {
                                field_3660: var13,
                                field_3661: var14,
                                field_4021: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_6532.length !== 0) {
            for (let var19 = 0; var19 < field_6532.length; var19++) {
                const var20 = field_6532[var19];
                let var21 = method_5087(var20.field_4051);
                if (var21 === null) {
                    continue;
                }
                field_6532.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_6494;
                }
                if (var21 !== undefined) {
                    (method_5085 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_5085)(
                        var20.field_4046,
                        var21,
                        var20.field_4051
                    );
                } else if (var20.field_4051.field_4024 !== undefined) {
                    const var22 = field_6534[var20.field_4046!];
                    if (--field_6533[var22].field_4052 === 0) {
                        const var23 = field_6533[var22].field_4047[field_6496];
                        const var24 = field_6533[var22].field_4048[var23];
                        if (var24 !== undefined) {
                            (method_5094 as ((arg0: typeof var24) => void) & typeof method_5094)(var24);
                        }
                    }
                }
            }
        }
        method_5090();
        if (field_6549 > 0) {
            field_6550--;
            if (field_6550 === 0) {
                field_6549--;
                field_6550 = field_6500;
            }
        } else {
            field_6548 = undefined;
            field_6547 = undefined;
        }
    }

    // 783 obf: bootstrap.rf._pvk
    static method_3846(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_6515[0] = arg0;
        field_6515[1] = arg1;
        field_6515[2] = arg2;
        (
            ScreenSpace.method_2271 as ((arg0: typeof field_6515, arg1: typeof field_6530) => ReturnType<typeof ScreenSpace.method_2271>) &
                typeof ScreenSpace.method_2271
        )(field_6515, field_6530);
        return {
            x: field_6520.x + ((field_6515[0] + 1) * field_6520.w) / 2,
            y: field_6520.y + ((field_6515[1] + 1) * field_6520.field_428) / 2
        };
    }

    // 783 obf: bootstrap.rf._pvm
    static method_3847(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_6520.field_428 - arg1;
        mat4.set(field_6522, field_6523);
        const var1 = mat4.inverse(field_6523);
        if (var1 === null) {
            return undefined;
        }
        field_6525[0] = field_6524[0] = (2 * arg0) / field_6520.w - 1;
        field_6525[1] = field_6524[1] = (2 * arg1) / field_6520.field_428 - 1;
        field_6525[3] = field_6524[3] = 1;
        field_6525[2] = 1;
        field_6524[2] = -1;
        mat4.method_608(field_6523, field_6524);
        mat4.method_608(field_6523, field_6525);
        field_6524[0] /= field_6524[3];
        field_6524[1] /= field_6524[3];
        field_6524[2] /= field_6524[3];
        field_6525[0] /= field_6525[3];
        field_6525[1] /= field_6525[3];
        field_6525[2] /= field_6525[3];
        vec3.normalize(
            (
                vec3.method_597 as ((arg0: typeof field_6524, arg1: typeof field_6525, arg2: typeof field_6515) => number[]) &
                    typeof vec3.method_597
            )(field_6524, field_6525, field_6515)
        );
        const var2 = field_6524[1] / field_6515[1];
        (vec3.scale as ((arg0: typeof field_6515, arg1: number) => number[]) & typeof vec3.scale)(field_6515, var2);
        (vec3.add as ((arg0: typeof field_6524, arg1: typeof field_6515) => unknown[]) & typeof vec3.add)(field_6524, field_6515);
        return CoordFine(0, field_6524[0], field_6524[1], field_6524[2]);
    }

    // 783 obf: bootstrap.rf._pvo
    static method_3505(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_5108(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_6530!.method_3140() as (
                { method_3260: (arg0: unknown) => { x: number; field_1784: number } } | { method_3261: (arg0: CoordGrid) => unknown }
            ) & {
                method_3261: (arg0: CoordGrid) => unknown;
            }
        ).method_3261(new CoordGrid(var1));
    }

    // 783 obf: bootstrap.rf._pvr
    static method_3767(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_6546.length; var1++) {
            const var2 = field_6546[var1];
            if (var2.field_4019 && var2.field_4018 !== undefined) {
                (arg2[arg2.length] as number | { method_2573: () => unknown }) = var2.field_4018;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.rf._pvs
    static method_3848(arg0: number): void {
        field_6547 = arg0;
        field_6548 = undefined;
        field_6549 = field_6501;
        field_6550 = field_6500;
    }

    // 783 obf: bootstrap.rf._pvt
    static method_3849(arg0: number): void {
        field_6547 = undefined;
        field_6548 = arg0;
        field_6549 = field_6501;
        field_6550 = field_6500;
    }

    // 783 obf: bootstrap.rf._pvu
    static method_3850(): undefined {
        field_6551 = 0;
        return MapOverlayManager.method_3851();
    }

    // 783 obf: bootstrap.rf._pvv
    static method_3851(): undefined {
        return field_6552[field_6551++];
    }

    // 783 obf: bootstrap.rf._pvw
    static method_3852(
        arg0: {
            // 783 obf: bootstrap._hg
            method_1154: () => unknown;

            // 783 obf: bootstrap._kqh
            method_2573: () => unknown;
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 783 obf: bootstrap._ptv
                  field_4021: number;
                  // 783 obf: bootstrap._fse
                  field_3660: number;
                  // 783 obf: bootstrap._fsf
                  field_3661: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_1154();
        const var3 = arg0.method_2573();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_6530!.method_3140() as (
                { method_3260: (arg0: unknown) => { x: number; field_1784: number } } | { method_3261: (arg0: CoordGrid) => unknown }
            ) & {
                method_3260: (arg0: unknown) => unknown;
            }
        ).method_3260(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.field_1586;
        const var7 = (var5 as { field_1784: number }).field_1784 * MapConstants.field_1586;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_6533.length; var9++) {
            const var10 = field_6533[var9];
            const var11 = var10.field_4047[(globalThis as typeof globalThis & { field_4056: number }).field_4056];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_4048[var11] as {
                        field_2698: { method_68: () => unknown };
                        field_4022: unknown;
                        field_903: WebGLBuffer | null;
                        field_904: WebGLBuffer | null;
                        field_4025: { field_4029: { field_1175: unknown } };
                    }[] & { field_4041: unknown }
                ).field_4041;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 783 obf: bootstrap._ptv
                                  field_4021: number;
                                  // 783 obf: bootstrap._fse
                                  field_3660: number;
                                  // 783 obf: bootstrap._fsf
                                  field_3661: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_4021 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_3660) * (var6 - var1!.field_3660) + (var7 - var1!.field_3661) * (var7 - var1!.field_3661);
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
            return new CoordGrid(0, var1!.field_3660 / MapConstants.field_1586, var1!.field_3661 / MapConstants.field_1586);
        }
    }
}

// 783 obf: bootstrap.rf.aq
const method_5097 = MapOverlayManager.method_3833;
// 783 obf: bootstrap.rf.aE
const field_6538: {
    [index: number]: boolean | undefined;
    // 783 obf: bootstrap.length
    length?: number;
} = {};

// 783 obf: bootstrap.rf.ao
const method_5098 = MapOverlayManager.method_3835;
// 783 obf: bootstrap.rf.av
const field_6539: Record<number, boolean> = {};

// 783 obf: bootstrap.rf.P
const method_5099 = (arg0: number | null | undefined): boolean => {
    if (field_6539[arg0!] === undefined || field_6539[arg0!] === false) {
        return false;
    }
    return true;
};
// 783 obf: bootstrap.rf.S
const field_6540 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 783 obf: bootstrap.rf.aM
const field_6541: Record<number, number> = {};
// 783 obf: bootstrap.rf.c
let field_6542 = false;

// 783 obf: bootstrap.rf.K
let field_6543: unknown = undefined;
// 783 obf: bootstrap.rf.aD
let field_6544: unknown = undefined;
// 783 obf: bootstrap.rf.ax
let field_6545: unknown = undefined;

// 783 obf: bootstrap.rf.a
const field_6546 = new Array<{ field_4020: boolean; field_4019: boolean; field_4021: number; field_4018: { method_2573: () => unknown } }>(
    0
);
// 783 obf: bootstrap.rf.aC
let field_6547: number | undefined = undefined;
// 783 obf: bootstrap.rf.d
let field_6548: number | undefined = undefined;
// 783 obf: bootstrap.rf.aI
let field_6549 = 0;
// 783 obf: bootstrap.rf.G
let field_6550 = 0;
// 783 obf: bootstrap.rf.X
let field_6551 = 0;
// 783 obf: bootstrap.rf.F
const field_6552 = new Array<undefined>(0);
// 783 obf: bootstrap.rf.aP
let field_6553 = false;
// 783 obf: bootstrap.rf.i
let field_6554 = false;
// 783 obf: bootstrap.rf.z
let field_6555 = false;

// 783 obf: bootstrap.rf.aF
const method_5100 = () => {
    if (field_6530 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 783 obf: bootstrap.rf.ag
const method_5101 = MapOverlayManager.method_1;

// 783 obf: bootstrap.rf.af
method_5082 = MapOverlayManager.method_3845;

// 783 obf: bootstrap.rf.I
const method_5102 = MapOverlayManager.mainDraw;

// 783 obf: bootstrap.rf.y
method_5083 = (
    arg0: number | null | undefined,
    arg1: {
        field_4021: number;
        field_4018: {
            method_3303: () => boolean;
            method_1151: () => unknown;
            method_3293: () => number;
            method_3299: () => unknown;
            method_3294: () => number;
            method_3295: () => number;
            method_3296: () => unknown;
            method_3297: () => unknown;
            method_3291: () => number;
            method_3292: () => number;
            method_2573: () => unknown;
        };
        field_4019: boolean;
        field_4022: boolean;
        field_4023: boolean;
        field_4024: number;
        field_4025: boolean;
        field_2698: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
        field_3660: number;
        field_3661: number;
        field_4020: boolean;
        field_4026: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
        field_3609: { x: number | undefined; y: number; field_1784: number | undefined; materialRgba: number }[] | undefined;
        field_903: WebGLBuffer | null;
        field_904: WebGLBuffer | null;
        field_4027: number[] | undefined;
        field_4028: number;
        field_4029: { texture: { method_180: () => unknown } };
    }[],
    arg2: boolean,
    arg3: boolean
) => {
    if (!arg2 && !method_5098(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_6535 && !(arg0 === field_6495 || arg0 === field_6496)) {
        arg2 = true;
    }
    if (arg2 && !method_5099(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_5103(var2);
        if (arg2 || !var3) {
            method_5104(var2);
        } else if (var3) {
            if (!arg3 && field_6547 !== undefined && field_6547 === var2.field_4021) {
                arg3 = true;
            }
            method_5105(var2, arg3);
        }
    }
};

// 783 obf: bootstrap.rf.M
const method_5103 = (arg0: {
    // 783 obf: bootstrap._pvg
    field_4018: {
        method_3303: () => boolean;
        method_1151: () => unknown;
        method_3293: () => number;
        method_3299: () => unknown;
        method_3294: () => number;
        method_3295: () => number;
        method_3296: () => unknown;
        method_3297: () => unknown;
        method_3291: () => number;
        method_3292: () => number;
        method_2573: () => unknown;
    };
}): boolean => {
    if (arg0.field_4018 !== undefined) {
        if (!(method_5097 as ((arg0: { method_3303: () => boolean; method_1151: () => unknown; method_3293: () => number; method_3299: () => unknown; method_3294: () => number; method_3295: () => number; method_3296: () => unknown; method_3297: () => unknown; method_3291: () => number; method_3292: () => number; method_2573: () => unknown; }) => boolean) & typeof method_5097)(arg0.field_4018)) {
            return false;
        }
        if (arg0.field_4018.method_3303() === true) {
            if (arg0.field_4018.method_1151() !== undefined) {
                if (arg0.field_4018.method_3293() === MapOverlayManager.field_4042 && field_6553) {
                    return false;
                } else if (arg0.field_4018.method_3293() === MapOverlayManager.field_4043 && field_6554) {
                    return false;
                } else if (arg0.field_4018.method_3293() === MapOverlayManager.field_4044 && field_6555) {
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

// 783 obf: bootstrap.rf.n
const method_5104 = (arg0: {
    // 783 obf: bootstrap._pvp
    field_4019: boolean;
    // 783 obf: bootstrap._ptp
    field_4020: boolean;
    // 783 obf: bootstrap._ptv
    field_4021: number;
    // 783 obf: bootstrap._pvg
    field_4018: { method_2573: () => unknown };
}): void => {
    if (arg0.field_4019) {
        field_6546[field_6546.length] = arg0;
    }
};

// 783 obf: bootstrap.rf.W
const method_5105 = (
    arg0: {
        // 783 obf: bootstrap._pvb
        field_4022: boolean;
        // 783 obf: bootstrap._pvd
        field_4023: boolean;
        // 783 obf: bootstrap._puh
        field_4024: number;
        // 783 obf: bootstrap._pwc
        field_4025: boolean;
        // 783 obf: bootstrap._par
        field_2698: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
        // 783 obf: bootstrap._ptv
        field_4021: number;
        // 783 obf: bootstrap._fse
        field_3660: number;
        // 783 obf: bootstrap._fsf
        field_3661: number;
        // 783 obf: bootstrap._ptp
        field_4020: boolean;
        // 783 obf: bootstrap._pvh
        field_4026: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
        // 783 obf: bootstrap._pvg
        field_4018: {
            method_1151: () => unknown;
            method_3299: () => unknown;
            method_3294: () => number;
            method_3295: () => number;
            method_3293: () => number;
            method_3296: () => unknown;
            method_3297: () => unknown;
            method_3291: () => number;
            method_3292: () => number;
            method_2573: () => unknown;
        };
        // 783 obf: bootstrap._pvp
        field_4019: boolean;
        // 783 obf: bootstrap._puy
        field_3609: { x: number | undefined; y: number; field_1784: number | undefined; materialRgba: number }[] | undefined;
        // 783 obf: bootstrap._gcs
        field_903: WebGLBuffer | null;
        // 783 obf: bootstrap._gct
        field_904: WebGLBuffer | null;
        // 783 obf: bootstrap._pva
        field_4027: number[] | undefined;
        // 783 obf: bootstrap._pvy
        field_4028: number;
        // 783 obf: bootstrap._pwe
        field_4029: { texture: { method_180: () => unknown } };
    },
    arg1: boolean
) => {
    if (arg0.field_4022 !== undefined) {
        if (!arg0.field_4023) {
            method_5092(arg0);
        }
        method_5093(arg0);
        return;
    }
    if (arg0.field_4024 !== undefined) {
        return;
    }
    if (arg0.field_4025 !== undefined) {
        method_5095(arg0);
        return;
    }
    let var1 = 0;
    if (arg0.field_2698 !== undefined && arg0.field_2698.method_921()) {
        if (arg0.field_4021 !== undefined) {
            method_5088(arg0.field_3660, 0, arg0.field_3661);
            let var2 = arg0.field_2698.method_783();
            let var3 = (var2 as { method_755: (arg0: unknown) => unknown }).method_755(arg0.field_2698.method_784());
            const var4 =
                field_6513.x - (var3 as { field_945: number }).field_945 / 2 + (var3 as { field_941: { left: number } }).field_941.left;
            const var5 =
                field_6513.y - (var3 as { field_946: number }).field_946 / 2 + (var3 as { field_941: { top: number } }).field_941.top;
            const var6 = var4 + ((var3 as { field_945: unknown }).field_945 as number);
            const var7 = var5 + ((var3 as { field_946: unknown }).field_946 as number);
            var1 = (var3 as { field_946: number }).field_946;
            field_6546[field_6546.length] = arg0;
            if (var6 < 0 || var7 < 0 || var4 > field_6520.w || var5 > field_6520.field_428) {
                arg0.field_4020 = false;
                return;
            }
            if (field_6514.x < var4 || field_6514.x > var6 || field_6514.y < var5 || field_6514.y > var7) {
                arg0.field_4020 = false;
            } else {
                arg0.field_4020 = true;
                if (arg0.field_4026 !== undefined && arg0.field_4026.method_921()) {
                    var2 = arg0.field_4026.method_783();
                    var3 = (var2 as { method_755: (arg0: unknown) => unknown }).method_755(arg0.field_4026.method_784());
                }
            }
            if (arg1) {
                let var8: number;
                if (field_6550 > field_6500 / 2) {
                    var8 = ((field_6500 - field_6550) * 2) / field_6500;
                } else {
                    var8 = (field_6550 * 2) / field_6500;
                }
                const var9 = field_6504 + (field_6505 - field_6504) * var8;
                const var10 = (field_6503 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_6506; var11++) {
                    const var12 = field_6507 + (var11 / (field_6506 - 1)) * (field_6508 - field_6507);
                    const var13 = var1 * var12 * 0.5;
                    field_6493.field_215.method_1463(field_6513.x, field_6513.y, var13, field_6502, var10, false);
                }
            }
            field_6493.field_215.method_771(
                var4,
                var5,
                var6,
                var7,
                0xffffffff,
                (var3 as { field_907: unknown }).field_907,
                (var3 as { field_908: unknown }).field_908,
                (var3 as { field_909: unknown }).field_909,
                (var3 as { field_910: unknown }).field_910,
                (var2 as { method_749: () => unknown }).method_749(),
                false
            );
        }
    }
    if (arg0.field_4018 !== undefined && arg0.field_4018.method_1151() !== undefined) {
        const var14: typeof arg0.field_4018 = arg0.field_4018;
        method_5088(arg0.field_3660 + var14.method_3294(), 0, arg0.field_3661 + var14.method_3295());
        let var15: unknown = undefined;
        if (var14.method_3293() === MapOverlayManager.field_4042) {
            var15 = field_6543;
        } else if (var14.method_3293() === MapOverlayManager.field_4043) {
            var15 = field_6544;
        } else if (var14.method_3293() === MapOverlayManager.field_4044) {
            var15 = field_6545;
        }

        if (var15 !== undefined) {
            var15 = (
                field_6489.field_2677.method_1144 as ((arg0: typeof var15) => ReturnType<typeof field_6489.field_2677.method_1144>) &
                    typeof field_6489.field_2677.method_1144
            )(var15);
            if (var15 === null) {
                var15 = undefined;
            }
        }
        if (var15 === undefined) {
            return;
        }
        const var16 = (
            FontRenderer.method_789 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var15, arg4: null) => number) &
                typeof FontRenderer.method_789
        )(var14.method_1151() as string, undefined, 0, var15, null);
        const var17 = (
            FontRenderer.method_790 as ((arg0: string, arg1: undefined, arg2: typeof var15, arg3: null) => number) &
                typeof FontRenderer.method_790
        )(var14.method_1151() as string, undefined, var15, null);
        if (var1 === 0) {
            field_6513.y += var16 / 2;
        } else {
            field_6513.y -= var1 / 2;
        }
        const var18 = field_6513.x - var17 / 2 - 5;
        const var19 = field_6513.y - var16 - 2;
        if (var14.method_3296() !== 0) {
            field_6493.field_215.method_35(var18, var19, var17 + 10, var16 + 1, var14.method_3296(), false);
        }
        if (var14.method_3297() !== 0) {
            field_6493.field_215.method_1465(var18, var19, var17 + 10, var16 + 1, 1, var14.method_3297(), false);
        }
        let var20 = var14.method_3291();
        if (arg0.field_4020 && var14.method_3292() !== -1) {
            var20 = var14.method_3292();
        }
        (
            FontRenderer.method_785 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: typeof var15,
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
                typeof FontRenderer.method_785
        )(
            var14.method_1151() as string,
            field_6513.x,
            field_6513.y,
            var15,
            -1,
            -1,
            TextAlignment.field_967,
            TextAlignment.field_968,
            0,
            0,
            var20,
            255,
            null,
            null
        );
    }
    if (arg0.field_4018 !== undefined && arg0.field_4018.method_3299() !== undefined) {
        const var21: typeof arg0.field_4018 = arg0.field_4018;
        const var22 = var21.method_3299();
        field_6526.length = (var22 as { field_3609: { length: number } }).field_3609.length;
        for (let var23 = 0; var23 < field_6526.length; var23 += 2) {
            method_5088(
                (var22 as { field_3609: number[] }).field_3609[var23] + arg0.field_3660,
                0,
                (var22 as { field_3609: number[] }).field_3609[var23 + 1] + arg0.field_3661
            );
            field_6526[var23] = field_6513.x;
            field_6526[var23 + 1] = field_6513.y;
        }
        field_6493.field_215.method_1462(
            field_6526,
            (var22 as { field_3613: unknown }).field_3613,
            (var22 as { field_3610: unknown }).field_3610,
            false
        );
        for (let var24 = 0; var24 < field_6526.length - 2; var24 += 2) {
            field_6493.field_215.method_1467(
                field_6526[var24],
                field_6526[var24 + 1],
                field_6526[var24 + 2],
                field_6526[var24 + 3],
                1,
                (var22 as { field_3611: unknown[] }).field_3611[(var22 as { field_3612: number[] }).field_3612[var24 / 2]],
                false
            );
        }
        field_6493.field_215.method_1467(
            field_6526[field_6526.length - 2],
            field_6526[field_6526.length - 1],
            field_6526[0],
            field_6526[1],
            1,
            (var22 as { field_3611: unknown[] }).field_3611[(var22 as { field_3612: number[] }).field_3612[field_6526.length / 2 - 1]],
            false
        );
    }
};

// 783 obf: bootstrap.rf.q
const method_5106 = (): boolean => {
    const var1 = field_6530!.method_3382();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_6527 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_6530!.method_3140() as (
                    { method_3260: (arg0: unknown) => { x: number; field_1784: number } } | { method_3261: (arg0: CoordGrid) => unknown }
                ) & {
                    method_3260: (arg0: unknown) => unknown;
                }
            ).method_3260(var3.field_2292);
            if (var4 !== undefined) {
                (
                    field_6532.push as ((arg0: {
                        field_4046: number | undefined;
                        field_4051: { field_3660: number; field_3661: number; field_4021: number };
                    }) => number) &
                        typeof field_6532.push
                )({
                    field_4046: field_6531,
                    field_4051: {
                        field_3660: (var4 as typeof var4 & { x: number }).x * MapConstants.field_1586,
                        field_3661: (var4 as typeof var4 & { field_1784: number }).field_1784 * MapConstants.field_1586,
                        field_4021: var3.field_3654
                    }
                });
            }
        }
    }
    return true;
};

// 783 obf: bootstrap.rf.A
method_5084 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_6534[arg0!] = field_6533.length;
    (field_6533[field_6533.length++] as
        | {
              // 783 obf: bootstrap._fpr
              field_1664: number;
              // 783 obf: bootstrap._pug
              field_4052: number;
              // 783 obf: bootstrap._pud
              field_4047: number[];
              // 783 obf: bootstrap._puc
              field_4048: {
                  field_2698: { method_68: () => unknown };
                  field_4022: unknown;
                  field_903: WebGLBuffer | null;
                  field_904: WebGLBuffer | null;
                  field_4025: { field_4029: { field_1175: unknown } };
              }[][];
              // 783 obf: bootstrap._ptr
              field_4046: number | undefined;
              // 783 obf: bootstrap._ptx
              field_4053: number;
              // 783 obf: bootstrap._ptz
              field_4054: number;
              // 783 obf: bootstrap._puf
              field_4055: boolean;
              // 783 obf: bootstrap._ptn
              field_4045: boolean;
          }
        | {
              field_4046: number | undefined;
              field_4053: number | undefined;
              field_4054: number | undefined;
              field_1664: number;
              field_4048: {
                  field_2698: { method_68: () => void };
                  field_4022: unknown;
                  field_903: WebGLBuffer | null;
                  field_904: WebGLBuffer | null;
                  field_4025: { field_4029: { field_1175: { method_68: unknown }[] } };
              }[][];
              field_4047: {};
              field_4055: false;
              field_4052: number;
          }) = {
        field_4046: arg0,
        field_4053: arg2,
        field_4054: arg3,
        field_1664: arg1,
        field_4048: new Array<
            {
                field_2698: { method_68: () => void };
                field_4022: unknown;
                field_903: WebGLBuffer | null;
                field_904: WebGLBuffer | null;
                field_4025: { field_4029: { field_1175: { method_68: unknown }[] } };
            }[]
        >(0),
        field_4047: {},
        field_4055: false,
        field_4052: 0
    };
};

// 783 obf: bootstrap.rf.an
method_5085 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_6534[arg0!];
    let var2 = field_6533[var1].field_4047[arg1!];
    if (var2 === undefined) {
        var2 = field_6533[var1].field_4048.length;
        field_6533[var1].field_4047[arg1!] = var2;
        (field_6533[var1].field_4048[var2] as
            | {
                  field_2698: { method_68: () => unknown };
                  field_4022: unknown;
                  field_903: WebGLBuffer | null;
                  field_904: WebGLBuffer | null;
                  field_4025: { field_4029: { field_1175: unknown } };
              }[]
            | {
                  field_4056: number | null | undefined;
                  field_4041: {
                      // 783 obf: bootstrap._puy
                      field_3609: {
                          field_2811: number;
                          x: number | undefined;
                          field_1784: number | undefined;
                          y: number;
                          materialRgba: number;
                      }[];
                      // 783 obf: bootstrap._pva
                      field_4027: number[];
                      // 783 obf: bootstrap._pvb
                      field_4022: boolean;
                      // 783 obf: bootstrap._pvd
                      field_4023: boolean;
                      // 783 obf: bootstrap._ptv
                      field_4021: number;
                      // 783 obf: bootstrap._puu
                      field_4035: unknown;
                      // 783 obf: bootstrap._pun
                      field_4031: number;
                      // 783 obf: bootstrap._pup
                      field_4032: number;
                      // 783 obf: bootstrap._pvi
                      field_4036: unknown;
                      // 783 obf: bootstrap._puq
                      field_4033: number | undefined;
                      // 783 obf: bootstrap._pur
                      field_4034: number | undefined;
                      // 783 obf: bootstrap._pvj
                      field_4037: unknown;
                      // 783 obf: bootstrap._pvg
                      field_4018: {
                          method_3303: () => boolean;
                          method_1151: () => unknown;
                          method_3293: () => number;
                          method_3299: () => unknown;
                          method_3294: () => number;
                          method_3295: () => number;
                          method_3296: () => unknown;
                          method_3297: () => unknown;
                          method_3291: () => number;
                          method_3292: () => number;
                          method_2573: () => unknown;
                      };
                      // 783 obf: bootstrap._pvp
                      field_4019: boolean;
                      // 783 obf: bootstrap._puh
                      field_4024: number;
                      // 783 obf: bootstrap._pwc
                      field_4025: boolean;
                      // 783 obf: bootstrap._par
                      field_2698: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
                      // 783 obf: bootstrap._fse
                      field_3660: number;
                      // 783 obf: bootstrap._fsf
                      field_3661: number;
                      // 783 obf: bootstrap._ptp
                      field_4020: boolean;
                      // 783 obf: bootstrap._pvh
                      field_4026: { method_921: () => boolean; method_783: () => unknown; method_784: () => unknown };
                      // 783 obf: bootstrap._gcs
                      field_903: WebGLBuffer | null;
                      // 783 obf: bootstrap._gct
                      field_904: WebGLBuffer | null;
                      // 783 obf: bootstrap._pvy
                      field_4028: number;
                      // 783 obf: bootstrap._pwe
                      field_4029: { texture: { method_180: () => unknown } };
                  }[];
              }) = {
            field_4056: arg1,
            field_4041: new Array<{
                // 783 obf: bootstrap._puy
                field_3609: {
                    field_2811: number;
                    x: number | undefined;
                    field_1784: number | undefined;
                    y: number;
                    materialRgba: number;
                }[];
                // 783 obf: bootstrap._pva
                field_4027: number[];
                // 783 obf: bootstrap._pvb
                field_4022: boolean;
                // 783 obf: bootstrap._pvd
                field_4023: boolean;
                // 783 obf: bootstrap._ptv
                field_4021: number;
                // 783 obf: bootstrap._puu
                field_4035: unknown;
                // 783 obf: bootstrap._pun
                field_4031: number;
                // 783 obf: bootstrap._pup
                field_4032: number;
                // 783 obf: bootstrap._pvi
                field_4036: unknown;
                // 783 obf: bootstrap._puq
                field_4033: number | undefined;
                // 783 obf: bootstrap._pur
                field_4034: number | undefined;
                // 783 obf: bootstrap._pvj
                field_4037: unknown;
                // 783 obf: bootstrap._pvg
                field_4018: {
                    method_3303: () => boolean;
                    method_1151: () => unknown;
                    method_3293: () => number;
                    method_3299: () => unknown;
                    method_3294: () => number;
                    method_3295: () => number;
                    method_3296: () => unknown;
                    method_3297: () => unknown;
                    method_3291: () => number;
                    method_3292: () => number;
                    method_2573: () => unknown;
                };
                // 783 obf: bootstrap._pvp
                field_4019: boolean;
                // 783 obf: bootstrap._puh
                field_4024: number;
                // 783 obf: bootstrap._pwc
                field_4025: boolean;
                // 783 obf: bootstrap._par
                field_2698: class_3;
                // 783 obf: bootstrap._fse
                field_3660: number;
                // 783 obf: bootstrap._fsf
                field_3661: number;
                // 783 obf: bootstrap._ptp
                field_4020: boolean;
                // 783 obf: bootstrap._pvh
                field_4026: class_3;
                // 783 obf: bootstrap._gcs
                field_903: WebGLBuffer | null;
                // 783 obf: bootstrap._gct
                field_904: WebGLBuffer | null;
                // 783 obf: bootstrap._pvy
                field_4028: number;
                // 783 obf: bootstrap._pwe
                field_4029: { texture: { method_180: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_6495) {
        if ((field_6533[var1].field_4048[var2] as { field_2698: { method_68: () => unknown }; field_4022: unknown; field_903: WebGLBuffer | null; field_904: WebGLBuffer | null; field_4025: { field_4029: { field_1175: unknown } }; }[] & { field_4041: { length: number } }).field_4041.length === 0) {
            (
                field_6533[var1].field_4048[var2] as {
                    field_2698: { method_68: () => unknown };
                    field_4022: unknown;
                    field_903: WebGLBuffer | null;
                    field_904: WebGLBuffer | null;
                    field_4025: { field_4029: { field_1175: unknown } };
                }[] & {
                    field_4041: {
                        push: (arg0: {
                            field_3609: {
                                field_2811: number;
                                x: number | undefined;
                                field_1784: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_4027: number[];
                            field_4022: boolean;
                            field_4023: boolean;
                        }) => void;
                    };
                }
            ).field_4041.push({
                field_3609: new Array<{
                    field_2811: number;
                    x: number | undefined;
                    field_1784: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_4027: new Array<number>(0),
                field_4022: true,
                field_4023: false
            });
        }
        const var3 = (
            field_6533[var1].field_4048[var2] as {
                field_2698: { method_68: () => unknown };
                field_4022: unknown;
                field_903: WebGLBuffer | null;
                field_904: WebGLBuffer | null;
                field_4025: { field_4029: { field_1175: unknown } };
            }[] & { field_4041: unknown[] }
        ).field_4041[0];
        (method_5091 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_5091)(var3, arg2);
    } else {
        (
            field_6533[var1].field_4048[var2] as {
                field_2698: { method_68: () => unknown };
                field_4022: unknown;
                field_903: WebGLBuffer | null;
                field_904: WebGLBuffer | null;
                field_4025: { field_4029: { field_1175: unknown } };
            }[] & {
                field_4041: {
                    push: (arg0: {
                        // 783 obf: bootstrap._pvf
                        field_3623: undefined;
                        // 783 obf: bootstrap._puy
                        field_3609: {
                            field_2811: number;
                            x: number | undefined;
                            field_1784: number | undefined;
                            y: number;
                            materialRgba: number;
                        }[];
                        // 783 obf: bootstrap._pva
                        field_4027: number[];
                        // 783 obf: bootstrap._pvb
                        field_4022: boolean;
                        // 783 obf: bootstrap._pvd
                        field_4023: boolean;
                        // 783 obf: bootstrap._ptv
                        field_4021: number;
                        // 783 obf: bootstrap._pus
                        field_4030: number;
                        // 783 obf: bootstrap._pun
                        field_4031: number;
                        // 783 obf: bootstrap._pup
                        field_4032: number;
                        // 783 obf: bootstrap._puq
                        field_4033: number | undefined;
                        // 783 obf: bootstrap._pur
                        field_4034: number | undefined;
                        // 783 obf: bootstrap._puu
                        field_4035: unknown;
                        // 783 obf: bootstrap._pvi
                        field_4036: unknown;
                        // 783 obf: bootstrap._pvj
                        field_4037: unknown;
                        // 783 obf: bootstrap._pvg
                        field_4018: {
                            method_3303: () => boolean;
                            method_1151: () => unknown;
                            method_3293: () => number;
                            method_3299: () => unknown;
                            method_3294: () => number;
                            method_3295: () => number;
                            method_3296: () => unknown;
                            method_3297: () => unknown;
                            method_3291: () => number;
                            method_3292: () => number;
                            method_2573: () => unknown;
                        };
                        // 783 obf: bootstrap._pvp
                        field_4019: boolean;
                        // 783 obf: bootstrap._puh
                        field_4024: number;
                        // 783 obf: bootstrap._pwc
                        field_4025: boolean;
                        // 783 obf: bootstrap._par
                        field_2698: class_3;
                        // 783 obf: bootstrap._fse
                        field_3660: number;
                        // 783 obf: bootstrap._fsf
                        field_3661: number;
                        // 783 obf: bootstrap._ptp
                        field_4020: boolean;
                        // 783 obf: bootstrap._pvh
                        field_4026: class_3;
                        // 783 obf: bootstrap._gcs
                        field_903: WebGLBuffer | null;
                        // 783 obf: bootstrap._gct
                        field_904: WebGLBuffer | null;
                        // 783 obf: bootstrap._pvy
                        field_4028: number;
                        // 783 obf: bootstrap._pwe
                        field_4029: { texture: { method_180: () => unknown } };
                    }) => void;
                };
            }
        ).field_4041.push(arg2);
        if (arg1 === field_6496 && --field_6533[var1].field_4052 === 0) {
            (
                method_5094 as ((
                    arg0: {
                        field_2698: { method_68: () => unknown };
                        field_4022: unknown;
                        field_903: WebGLBuffer | null;
                        field_904: WebGLBuffer | null;
                        field_4025: { field_4029: { field_1175: unknown } };
                    }[]
                ) => void) &
                    typeof method_5094
            )(field_6533[var1].field_4048[var2]);
        }
    }
    if (field_6541[arg1!] === undefined) {
        method_5086(arg1, 0);
    }
    if (arg2.field_3623 !== undefined) {
        field_6552.push(arg2.field_3623);
        arg2.field_3623 = undefined;
    }
};

// 783 obf: bootstrap.rf.j
method_5086 = (arg0: number | null | undefined, arg1: number): void => {
    field_6541[arg0!] = field_6540.length;
    field_6540.push({
        type: arg0,
        priority: arg1
    });
    field_6542 = true;
};

// 783 obf: bootstrap.rf.u
method_5087 = (arg0) => {
    if (arg0.field_4021 !== undefined) {
        const var1 = field_6491.method_2019(Js5ConfigGroup_.field_1142.field_634, arg0.field_4021);
        if (var1 === null) {
            return null;
        }
        if (!(var1 as typeof var1 & { method_3298: () => unknown }).method_3298()) {
            return undefined;
        }
        (arg0.field_4018 as
            | {
                  method_3303: () => boolean;
                  method_1151: () => unknown;
                  method_3293: () => number;
                  method_3299: () => unknown;
                  method_3294: () => number;
                  method_3295: () => number;
                  method_3296: () => unknown;
                  method_3297: () => unknown;
                  method_3291: () => number;
                  method_3292: () => number;
                  method_2573: () => unknown;
              }
            | {
                  method_3298: () => unknown;
                  method_2888: () => unknown;
                  method_3290: () => unknown;
                  method_3289: () => unknown;
                  method_2573: () => unknown;
                  method_3303: () => boolean;
                  method_1151: () => unknown;
                  method_3293: () => number;
                  method_3299: () => unknown;
                  method_3294: () => number;
                  method_3295: () => number;
                  method_3296: () => unknown;
                  method_3297: () => unknown;
                  method_3291: () => number;
                  method_3292: () => number;
              }
            | { method_2888: () => number; method_1791: () => unknown }) = var1;
        if (var1.method_2888() !== -1) {
            arg0.field_2698 = RGBAImage.method_912(var1.method_2888() as number) as {
                method_921: () => unknown;
                method_783: () => unknown;
                method_784: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_3290: () => number }).method_3290() !== -1) {
            arg0.field_4026 = (
                RGBAImage.method_912 as ((arg0: unknown) => ReturnType<typeof RGBAImage.method_912>) & typeof RGBAImage.method_912
            )((var1 as typeof var1 & { method_3290: () => number }).method_3290()) as {
                method_921: () => boolean;
                method_783: () => unknown;
                method_784: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_3289: () => unknown }).method_3289()) {
            const var2 = new CoordGrid(0, arg0.field_3660 / MapConstants.field_1586, arg0.field_3661 / MapConstants.field_1586);
            arg0.field_3623 = {
                field_4038: arg0.field_4021,
                field_4039: var2.pack()
            };
        }
        field_6539[(var1 as typeof var1 & { method_2573: number }).method_2573] = true;
        return (var1 as typeof var1 & { method_2573: () => unknown }).method_2573();
    } else if (arg0.field_4024 !== undefined) {
        const var3 = field_6491.method_2019(Js5ConfigGroup_.field_1140.field_634, arg0.field_4024);
        if (var3 === null) {
            return null;
        }
        const var4 = var3.method_2888();
        if (var4 === undefined || var4 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_4040 !== undefined) {
            if (!(var3 as typeof var3 & { method_1791: () => unknown }).method_1791() || (arg0.field_4040.width === 1 && arg0.field_4040.length === 1)) {
                arg0.field_4040 = undefined;
            }
        }
        if (arg0.field_2698 === undefined) {
            arg0.field_2698 = RGBAImage.method_912(var4 as number) as {
                method_921: () => unknown;
                method_783: () => unknown;
                method_784: () => unknown;
            };
        }
        if (!arg0.field_2698.method_921()) {
            return null;
        }
        return field_6496;
    } else {
        throw new Error('1622 ');
    }
};

// 783 obf: bootstrap.rf.x
const method_5107 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_6534[arg0];
    const var4 = field_6533[var3].field_4047[field_6495];
    const var5 = (
        field_6533[var3].field_4048[var4] as {
            field_2698: { method_68: () => unknown };
            field_4022: unknown;
            field_903: WebGLBuffer | null;
            field_904: WebGLBuffer | null;
            field_4025: { field_4029: { field_1175: unknown } };
        }[] & { field_4041: unknown }
    ).field_4041;
    const var6 = field_6530!.method_3312(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_6530!
            .method_1671()
            .method_1672(
                (var8 as { field_4035: unknown }).field_4035,
                (var8 as { field_4031: number }).field_4031,
                (var8 as { field_4032: number }).field_4032,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_4036: unknown }).field_4036 = (var8 as { field_4035: unknown }).field_4035;
        var9 = field_6530!
            .method_1671()
            .method_1672(
                (var8 as { field_4035: unknown }).field_4035,
                (var8 as { field_4033: number }).field_4033,
                (var8 as { field_4034: number }).field_4034,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_4037: unknown }).field_4037 = (var8 as { field_4035: unknown }).field_4035;
    }
};

// 783 obf: bootstrap.rf.ap
method_5088 = (arg0: number, arg1: number, arg2: number): void => {
    field_6517[0] = field_6522[0] * arg0 + field_6522[4] * arg1 + field_6522[8] * arg2 + field_6522[12];
    field_6517[1] = field_6522[1] * arg0 + field_6522[5] * arg1 + field_6522[9] * arg2 + field_6522[13];
    field_6517[3] = field_6522[3] * arg0 + field_6522[7] * arg1 + field_6522[11] * arg2 + field_6522[15];
    field_6513.x = field_6520.x + ((field_6517[0] / field_6517[3] + 1) * field_6520.w) / 2;
    field_6513.y = field_6520.y + ((-field_6517[1] / field_6517[3] + 1) * field_6520.field_428) / 2;
};

// 783 obf: bootstrap.rf.t
const method_5108 = MapOverlayManager.method_3847;

// 783 obf: bootstrap.rf.ay
const method_5109 = (
    arg0: {
        // 783 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 783 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 783 obf: bootstrap.rf.v
method_5089 = (): void => {
    field_6540.sort(method_5109);
    for (let var1 = 0; var1 < field_6540.length; var1++) {
        field_6541[field_6540[var1].type!] = var1;
    }
};

// 783 obf: bootstrap.rf.b
method_5090 = (): void => {
    const var1 = field_6514.x - field_6520.x;
    const var2 = field_6514.y - field_6520.y;
    for (let var3 = 0; var3 < field_6546.length; var3++) {
        const var4 = field_6546[var3];
        if (var4.field_4020) {
            if (!var4.field_4019) {
                var4.field_4019 = true;
                field_6489.field_2840.method_2603(ClientTriggerType.field_3025, var4.field_4021, var4.field_4018.method_2573(), var1, var2);
            }
            if (var4.field_4019) {
                field_6489.field_2840.method_2603(ClientTriggerType.field_3027, var4.field_4021, var4.field_4018.method_2573(), var1, var2);
            }
        } else if (var4.field_4019) {
            var4.field_4019 = false;
            field_6489.field_2840.method_2603(ClientTriggerType.field_3026, var4.field_4018, var4.field_4018.method_2573(), var1, var2);
        }
    }
};

// 783 obf: bootstrap.rf.aU
method_5091 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_3609.length; var3++) {
        if (arg1.field_4030 !== arg0.field_3609[var3].field_2811) {
            continue;
        }
        const var4 = arg0.field_3609[var3].x;
        const var5 = arg0.field_3609[var3].field_1784;
        if (var1 === undefined) {
            if (arg1.field_4031 === var4 && arg1.field_4032 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_4033 === var4 && arg1.field_4034 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_3609.length;
        (
            arg0.field_3609.push as ((arg0: { x: number; y: number; field_1784: number; materialRgba: number }) => number) &
                typeof arg0.field_3609.push
        )({
            x: arg1.field_4031,
            y: 0,
            field_1784: arg1.field_4032,
            materialRgba: arg1.field_4030
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_3609.length;
        (
            arg0.field_3609.push as ((arg0: {
                x: number | undefined;
                y: number;
                field_1784: number | undefined;
                materialRgba: number;
            }) => number) &
                typeof arg0.field_3609.push
        )({
            x: arg1.field_4033,
            y: 0,
            field_1784: arg1.field_4034,
            materialRgba: arg1.field_4030
        });
    }
    arg0.field_4027.push(var1);
    arg0.field_4027.push(var2);
};

// 783 obf: bootstrap.rf.B
method_5092 = (arg0) => {
    arg0.field_4023 = true;
    if (arg0.field_3609!.length === 0) {
        return;
    }
    arg0.field_903 = field_6493.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_6509 * arg0.field_3609!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_904 = field_6493.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_4027!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_3609!.length; var7++) {
        const var8 = arg0.field_3609![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.field_1784!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_6493.gl.bindBuffer(field_6493.gl.ARRAY_BUFFER, arg0.field_903);
    field_6493.gl.bufferData(field_6493.gl.ARRAY_BUFFER, var1, field_6493.gl.STATIC_DRAW);
    arg0.field_4028 = 0;
    for (let var9 = 0; var9 < arg0.field_4027!.length; var9++) {
        var5[arg0.field_4028++] = arg0.field_4027![var9];
    }
    field_6493.gl.bindBuffer(field_6493.gl.ELEMENT_ARRAY_BUFFER, arg0.field_904);
    field_6493.gl.bufferData(field_6493.gl.ELEMENT_ARRAY_BUFFER, var4, field_6493.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_3609 = undefined;
    arg0.field_4027 = undefined;
};

// 783 obf: bootstrap.rf.T
method_5093 = (arg0): void => {
    field_6493.field_215.method_1120();
    const var1 = ShaderManager.method_682(ShaderType.field_896.id, new EffectList([EffectType.field_413]));
    ShaderManager.method_695(var1, true);
    field_6493.gl.lineWidth(1);
    field_6493.gl.bindBuffer(field_6493.gl.ARRAY_BUFFER, arg0.field_903);
    field_6493.gl.bindBuffer(field_6493.gl.ELEMENT_ARRAY_BUFFER, arg0.field_904);
    field_6493.gl.uniformMatrix4fv(var1.method_658(ShaderElement.field_229.id)!, false, field_6522);
    field_6493.gl.vertexAttribPointer(var1.method_660(ShaderElement.field_348.id), 3, field_6493.gl.FLOAT, false, field_6509, 0);
    field_6493.gl.vertexAttribPointer(var1.method_660(ShaderElement.field_350.id), 4, field_6493.gl.UNSIGNED_BYTE, false, field_6509, 12);
    field_6493.gl.drawElements(field_6493.gl.LINES, arg0.field_4028, field_6493.gl.UNSIGNED_SHORT, 0);
    field_6493.method_1096();
    field_6493.method_713();
};

// 783 obf: bootstrap.rf.ac
method_5094 = (arg0) => {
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
              // 783 obf: bootstrap._brt
              field_1175: {
                  field_946: number;
                  field_945: number;
                  field_909: number;
                  field_907: number;
                  field_910: number;
                  field_908: number;
                  field_970: unknown;
              }[];
              // 783 obf: bootstrap._pux
              field_4041: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_4041.length === 0) {
        return;
    }
    const var10 = {
        field_4057: new Array<{
            texture: unknown;
            field_1175: {
                field_946: number;
                field_945: number;
                field_909: number;
                field_907: number;
                field_910: number;
                field_908: number;
                field_970: unknown;
            }[];
            field_4041: unknown[];
        }>(0),
        field_4058: new Array<WebGLBuffer | null>(0),
        field_4059: new Array<unknown>(0),
        field_4027: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_4041.length; var11++) {
        const var12:
            | {
                  // 783 obf: bootstrap._par
                  field_2698: {
                      method_784: () => number;
                      method_783: () => SpriteAtlasManager;
                      method_68: () => void;
                  };
                  // 783 obf: bootstrap._puj
                  field_4049: number;
                  // 783 obf: bootstrap._fse
                  field_3660: number;
                  // 783 obf: bootstrap._fsf
                  field_3661: number;
                  // 783 obf: bootstrap._puk
                  field_4050: unknown;
              }
            | { field_4025: boolean; field_4029: unknown; field_903: WebGLBuffer | null; field_4028: number } = arg0.field_4041[var11];
        const var13 = (var12 as typeof var12 & { field_2698: { method_784: () => number } }).field_2698.method_784();
        const var14 = (var12 as typeof var12 & { field_2698: { method_783: () => SpriteAtlasManager } }).field_2698.method_783();
        const var15 = var14.method_749();

        for (let var16 = 0; var16 < var10.field_4057.length; var16++) {
            if (var10.field_4057[var16].texture === var15) {
                var9 = var10.field_4057[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_4057.push as ((arg0: { texture: unknown; field_1175: {}; field_4041: unknown[] }) => number) &
                    typeof var10.field_4057.push
            )({
                texture: var15,
                field_1175: {},
                field_4041: new Array<unknown>(0)
            });
            var9 = var10.field_4057[var10.field_4057.length - 1];
        }
        if (var9.field_1175[var13] === undefined) {
            const var17 = var14.method_755(var13);
            (var9.field_1175[var13] as
                | {
                      field_946: number;
                      field_945: number;
                      field_909: number;
                      field_907: number;
                      field_910: number;
                      field_908: number;
                      field_970: unknown;
                  }
                | {
                      field_970: {
                          method_784: () => number;
                          method_783: () => SpriteAtlasManager;
                          method_68: () => void;
                      };
                      field_907: number;
                      field_908: number;
                      field_909: number;
                      field_910: number;
                      field_945: unknown;
                      field_946: unknown;
                  }) = {
                field_970: (
                    var12 as typeof var12 & {
                        field_2698:
                            | unknown
                            | {
                                  method_784: () => number;
                                  method_783: () => SpriteAtlasManager;
                                  method_68: () => void;
                              };
                    }
                ).field_2698,
                field_907: var17.field_907 * field_6493.field_215.field_1567,
                field_908: var17.field_908 * field_6493.field_215.field_1567,
                field_909: var17.field_909 * field_6493.field_215.field_1567,
                field_910: var17.field_910 * field_6493.field_215.field_1567,
                field_945: var17.field_945,
                field_946: var17.field_946
            };
        } else {
            (var12 as typeof var12 & { field_2698: { method_68: () => void } }).field_2698.method_68();
        }
        var9.field_4041!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_4057.length; var18++) {
        var9 = var10.field_4057[var18];
        const var19 = new ArrayBuffer(field_6510 * var9.field_4041!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_4041!.length; var24++) {
            const var25:
                | {
                      // 783 obf: bootstrap._par
                      field_2698: {
                          method_784: () => number;
                          method_783: () => SpriteAtlasManager;
                          method_68: () => void;
                      };
                      // 783 obf: bootstrap._puj
                      field_4049: number;
                      // 783 obf: bootstrap._fse
                      field_3660: number;
                      // 783 obf: bootstrap._fsf
                      field_3661: number;
                      // 783 obf: bootstrap._puk
                      field_4050: unknown;
                  }
                | { field_4025: boolean; field_4029: unknown; field_903: WebGLBuffer | null; field_4028: number } = var9.field_4041![
                var24
            ] as {
                // 783 obf: bootstrap._par
                field_2698: {
                    method_784: () => number;
                    method_783: () => SpriteAtlasManager;
                    method_68: () => void;
                };
                // 783 obf: bootstrap._puj
                field_4049: number;
                // 783 obf: bootstrap._fse
                field_3660: number;
                // 783 obf: bootstrap._fsf
                field_3661: number;
                // 783 obf: bootstrap._puk
                field_4050: unknown;
            };
            const var26 = var25.field_2698.method_784();
            const var27 = (var25.field_4049 & 1) === 1 ? var9.field_1175[var26].field_946 : var9.field_1175[var26].field_945;
            const var28 = (var25.field_4049 & 1) === 1 ? var9.field_1175[var26].field_945 : var9.field_1175[var26].field_946;
            const var29 = var25.field_3660;
            const var30 = var25.field_3661 + MapConstants.field_1586 * 2;
            const var31 = var30 - (MapConstants.field_1586 * var28) / 5;
            const var32 = var29 + (MapConstants.field_1586 * var27) / 5;
            const var33 = var25.field_4050 ? var9.field_1175[var26].field_909 : var9.field_1175[var26].field_907;
            const var34 = var25.field_4050 ? var9.field_1175[var26].field_907 : var9.field_1175[var26].field_909;

            if (var25.field_4049 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_1175[var26].field_910;
                var3 = var5 = var34;
                var8 = var6 = var9.field_1175[var26].field_908;
            } else if (var25.field_4049 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_1175[var26].field_910;
                var7 = var5 = var34;
                var8 = var2 = var9.field_1175[var26].field_908;
            } else if (var25.field_4049 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_1175[var26].field_910;
                var1 = var7 = var34;
                var2 = var4 = var9.field_1175[var26].field_908;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_1175[var26].field_910;
                var1 = var3 = var34;
                var4 = var6 = var9.field_1175[var26].field_908;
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
        const var35 = field_6493.gl.createBuffer();
        field_6493.gl.bindBuffer(field_6493.gl.ARRAY_BUFFER, var35);
        field_6493.gl.bufferData(field_6493.gl.ARRAY_BUFFER, var19, field_6493.gl.STATIC_DRAW);
        let var36 = var9.field_4041!.length * 6;
        if (var36 > field_6511) {
            if (field_6512 !== undefined) {
                field_6493.gl.deleteBuffer(field_6512);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_4041!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_6511 = var36;
            field_6512 = field_6493.gl.createBuffer();
            field_6493.gl.bindBuffer(field_6493.gl.ELEMENT_ARRAY_BUFFER, field_6512);
            field_6493.gl.bufferData(field_6493.gl.ELEMENT_ARRAY_BUFFER, var37, field_6493.gl.STATIC_DRAW);
        }
        var10.field_4027.push(var36);
        var10.field_4058.push(var35);
        var9.field_4041 = undefined;
    }
    arg0.field_4041.length = 0;
    for (let var40 = 0; var40 < var10.field_4057.length; var40++) {
        arg0.field_4041.push({
            field_4025: true,
            field_4029: var10.field_4057[var40],
            field_903: var10.field_4058[var40],
            field_4028: var10.field_4027[var40]
        });
    }
};

// 783 obf: bootstrap.rf.aO
method_5095 = (arg0): void => {
    field_6493.field_215.method_1120();
    field_6493.setBlendState(true);
    const var1 = ShaderManager.method_682(ShaderType.field_897.id, new EffectList([EffectType.field_400]));
    ShaderManager.method_695(var1, true);
    field_6493.gl.bindBuffer(field_6493.gl.ARRAY_BUFFER, arg0.field_903);
    field_6493.gl.bindBuffer(field_6493.gl.ELEMENT_ARRAY_BUFFER, field_6512!);
    const var2 = field_6493.bindTexture(TextureUnits.field_146, arg0.field_4029.texture.method_180(), field_6493.gl.TEXTURE_2D);
    field_6493.gl.uniform1i(var1.method_658(ShaderElement.field_246.id)!, var2);
    field_6493.gl.uniformMatrix4fv(var1.method_658(ShaderElement.field_229.id)!, false, field_6522);
    field_6493.gl.vertexAttribPointer(var1.method_660(ShaderElement.field_348.id), 3, field_6493.gl.FLOAT, false, field_6510, 0);
    field_6493.gl.vertexAttribPointer(var1.method_660(ShaderElement.field_355.id), 2, field_6493.gl.SHORT, false, field_6510, 12);
    field_6493.gl.drawElements(field_6493.gl.TRIANGLES, arg0.field_4028, field_6493.gl.UNSIGNED_SHORT, 0);
    field_6493.method_1096();
    field_6493.method_713();
};

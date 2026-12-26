import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_1 } from '../../unidentified/class_1';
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

// 822 obf: bootstrap.bks.aJ
let method_5032: () => void;
// 822 obf: bootstrap.bks.B
let method_5033: (
    arg0: number | null | undefined,
    arg1: {
        field_4014: number;
        field_4011: {
            method_2395: () => boolean;
            method_790: () => unknown;
            method_2459: () => number;
            method_2400: () => unknown;
            method_2401: () => unknown;
            method_2387: () => unknown;
            method_3797: () => number;
            method_3798: () => number;
            method_3799: () => unknown;
            method_3800: () => unknown;
            method_3795: () => number;
            method_3796: () => number;
            method_2460: () => unknown;
        };
        field_4012: boolean;
        field_4015: boolean;
        field_4016: boolean;
        field_4017: number;
        field_4018: boolean;
        field_3528: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
        field_2903: number;
        field_2904: number;
        field_4013: boolean;
        field_4019: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
        field_4020: { method_570: () => boolean; method_554: () => unknown };
        field_2905: { x: number | undefined; y: number; field_1519: number | undefined; materialRgba: number }[] | undefined;
        field_532: WebGLBuffer | null;
        field_533: WebGLBuffer | null;
        field_4021: number[] | undefined;
        field_4022: number;
        field_4023: { texture: { method_165: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => void;
// 822 obf: bootstrap.bks.E
let method_5034: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 822 obf: bootstrap.bks.t
let method_5035: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 822 obf: bootstrap._qmw
        field_4004: undefined;
        // 822 obf: bootstrap._qmp
        field_2905: { field_1608: number; x: number | undefined; field_1519: number | undefined; y: number; materialRgba: number }[];
        // 822 obf: bootstrap._qmr
        field_4021: number[];
        // 822 obf: bootstrap._qmt
        field_4015: boolean;
        // 822 obf: bootstrap._qmu
        field_4016: boolean;
        // 822 obf: bootstrap._qlm
        field_4014: number;
        // 822 obf: bootstrap._qmj
        field_4027: number;
        // 822 obf: bootstrap._qme
        field_4028: number;
        // 822 obf: bootstrap._qmf
        field_4029: number;
        // 822 obf: bootstrap._qmg
        field_4030: number | undefined;
        // 822 obf: bootstrap._qmi
        field_4031: number | undefined;
        // 822 obf: bootstrap._qmk
        field_4032: number;
        // 822 obf: bootstrap._qnd
        field_4033: number;
        // 822 obf: bootstrap._qnf
        field_4034: number;
        // 822 obf: bootstrap._qmx
        field_4011: {
            method_2395: () => boolean;
            method_790: () => unknown;
            method_2459: () => number;
            method_2400: () => number;
            method_2401: () => number;
            method_2387: () => unknown;
            method_3797: () => number;
            method_3798: () => number;
            method_3799: () => number;
            method_3800: () => number;
            method_3795: () => number;
            method_3796: () => number;
            method_2460: () => number;
        };
        // 822 obf: bootstrap._qnn
        field_4012: boolean;
        // 822 obf: bootstrap._qly
        field_4017: number;
        // 822 obf: bootstrap._qog
        field_4018: boolean;
        // 822 obf: bootstrap._pqa
        field_3528: class_1;
        // 822 obf: bootstrap._fyc
        field_2903: number;
        // 822 obf: bootstrap._fyd
        field_2904: number;
        // 822 obf: bootstrap._qlf
        field_4013: boolean;
        // 822 obf: bootstrap._qmz
        field_4019: class_1;
        // 822 obf: bootstrap._qnb
        field_4020: class_1;
        // 822 obf: bootstrap._gjv
        field_532: WebGLBuffer | null;
        // 822 obf: bootstrap._gjw
        field_533: WebGLBuffer | null;
        // 822 obf: bootstrap._qnz
        field_4022: number;
        // 822 obf: bootstrap._qoi
        field_4023: { texture: { method_165: () => unknown } };
    }
) => void;
// 822 obf: bootstrap.bks.n
let method_5036: (arg0: number | null | undefined, arg1: number) => void;
// 822 obf: bootstrap.bks.y
let method_5037: (arg0: {
    // 822 obf: bootstrap._qlm
    field_4014: number;
    // 822 obf: bootstrap._qmx
    field_4011: {
        method_2395: () => boolean;
        method_790: () => unknown;
        method_2459: () => number;
        method_2400: () => number;
        method_2401: () => number;
        method_2387: () => unknown;
        method_3797: () => number;
        method_3798: () => number;
        method_3799: () => number;
        method_3800: () => number;
        method_3795: () => number;
        method_3796: () => number;
        method_2460: () => number;
    };
    // 822 obf: bootstrap._pqa
    field_3528: { method_570: () => unknown; method_569: () => unknown; method_554: () => unknown };
    // 822 obf: bootstrap._qmz
    field_4019: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
    // 822 obf: bootstrap._qnb
    field_4020: { method_570: () => boolean; method_554: () => unknown };
    // 822 obf: bootstrap._fyc
    field_2903: number;
    // 822 obf: bootstrap._fyd
    field_2904: number;
    // 822 obf: bootstrap._qmw
    field_4004: { field_4035: number; field_4036: unknown };
    // 822 obf: bootstrap._qly
    field_4017: number;
    // 822 obf: bootstrap._qmc
    field_4037: { width: number; length: number } | undefined;
}) => unknown;
// 822 obf: bootstrap.bks.ap
let method_5038: (arg0: number, arg1: number, arg2: number) => void;
// 822 obf: bootstrap.bks.z
let method_5039: () => void;
// 822 obf: bootstrap.bks.b
let method_5040: () => void;
// 822 obf: bootstrap.bks.aU
let method_5041: (
    arg0: {
        // 822 obf: bootstrap._qmp
        field_2905: { field_1608: number; x: number | undefined; field_1519: number | undefined; y: number; materialRgba: number }[];
        // 822 obf: bootstrap._qmr
        field_4021: number[];
    },
    arg1: {
        // 822 obf: bootstrap._qmj
        field_4027: number;
        // 822 obf: bootstrap._qme
        field_4028: number;
        // 822 obf: bootstrap._qmf
        field_4029: number;
        // 822 obf: bootstrap._qmg
        field_4030: number | undefined;
        // 822 obf: bootstrap._qmi
        field_4031: number | undefined;
    }
) => void;
// 822 obf: bootstrap.bks.F
let method_5042: (arg0: {
    // 822 obf: bootstrap._qmu
    field_4016: boolean;
    // 822 obf: bootstrap._qmp
    field_2905: { x: number | undefined; y: number; field_1519: number | undefined; materialRgba: number }[] | undefined;
    // 822 obf: bootstrap._gjv
    field_532: WebGLBuffer | null;
    // 822 obf: bootstrap._gjw
    field_533: WebGLBuffer | null;
    // 822 obf: bootstrap._qmr
    field_4021: number[] | undefined;
    // 822 obf: bootstrap._qnz
    field_4022: number;
}) => void;
// 822 obf: bootstrap.bks.X
let method_5043: (arg0: {
    // 822 obf: bootstrap._gjv
    field_532: WebGLBuffer | null;
    // 822 obf: bootstrap._gjw
    field_533: WebGLBuffer | null;
    // 822 obf: bootstrap._qnz
    field_4022: number;
}) => void;
// 822 obf: bootstrap.bks.ag
let method_5044: (arg0: {
    // 822 obf: bootstrap._qmn
    field_4038: { field_4018: boolean; field_4023: unknown; field_532: WebGLBuffer | null; field_4022: number }[];
}) => void;
// 822 obf: bootstrap.bks.aO
let method_5045: (arg0: {
    // 822 obf: bootstrap._gjv
    field_532: WebGLBuffer | null;
    // 822 obf: bootstrap._qoi
    field_4023: { texture: { method_165: () => unknown } };
    // 822 obf: bootstrap._qnz
    field_4022: number;
}) => void;

// Candidate method: _bg = init
// Candidate method: _fwm = setWorld
// Candidate method: _qkl = setCategoryPriority
// Candidate method: _qky = setDisableTextSize
// Candidate method: _qkz = getDisableTextSize
// Candidate method: _qlb = setDisableType
// Candidate method: _qlc = getDisableType
// Candidate method: _qnp = flashElement
// Candidate method: _qns = flashElementCategory
// Candidate method: _qnx = findNearestElement
// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.bks.ai
let field_6534: {
    // 822 obf: bootstrap._bwx
    field_1612: unknown;
    // 822 obf: bootstrap._ir
    field_1488: { method_1505: (arg0: number, arg1: number) => number | MSIType };
    // 822 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 822 obf: bootstrap._bi
    field_236: {
        method_1276: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_844: {
            method_1208: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_762: (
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
            method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_1210: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_1207: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_601: () => void;
            field_1258: number;
        };
        method_596: () => void;
        method_329: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 822 obf: bootstrap._ckz
    field_2579: typeof FontProvider;
    // 822 obf: bootstrap._og
    field_1654: typeof ScriptRunner;
};
// 822 obf: bootstrap.bks.T
let field_6535: unknown;
// 822 obf: bootstrap.bks.K
let field_6536: {
    // 822 obf: bootstrap._eqe
    method_1505: (arg0: number, arg1: number) => number | { method_2458: () => number; method_2410: () => unknown };
};
// 822 obf: bootstrap.bks.ae
let field_6537: unknown;
// 822 obf: bootstrap.bks.ah
let field_6538: {
    // 822 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 822 obf: bootstrap._mcp
    field_844: {
        method_1208: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_762: (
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
        method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_1210: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_1207: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_1212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_601: () => void;
        field_1258: number;
    };

    // 822 obf: bootstrap._mfa
    method_596: () => void;

    // 822 obf: bootstrap._mep
    method_329: () => void;

    // 822 obf: bootstrap._mdb
    setBlendState: (arg0: boolean) => void;

    // 822 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 822 obf: bootstrap.bks.v
const field_6539 = 999999;
// 822 obf: bootstrap.bks.ao
const field_6540 = 999998;
// 822 obf: bootstrap.bks.ar
const field_6541 = 999997;
// 822 obf: bootstrap.bks.k
const field_6542 = 0;
// 822 obf: bootstrap.bks.S
const field_6543 = 1;
// 822 obf: bootstrap.bks.aR
const field_6544 = 2;

// 822 obf: bootstrap.bks.af
const field_6545 = 24;
// 822 obf: bootstrap.bks.an
const field_6546 = 0xffff00;
// 822 obf: bootstrap.bks.j
const field_6547 = 0;
// 822 obf: bootstrap.bks.I
const field_6548 = 96;
// 822 obf: bootstrap.bks.ac
const field_6549 = 5;
// 822 obf: bootstrap.bks.aV
const field_6550 = 1.2;
// 822 obf: bootstrap.bks.x
const field_6551 = 2;

// 822 obf: bootstrap.bks.s
const field_6552 = 16;
// 822 obf: bootstrap.bks.aL
const field_6553 = 16;
// 822 obf: bootstrap.bks.aT
let field_6554 = 0;
// 822 obf: bootstrap.bks.aQ
let field_6555: WebGLBuffer | null | undefined = undefined;
// 822 obf: bootstrap.bks.U
const field_6556 = {
    // 822 obf: bootstrap.bks.x
    x: 0,
    // 822 obf: bootstrap.bks.y
    y: 0
};
// 822 obf: bootstrap.bks.aF
const field_6557 = {
    // 822 obf: bootstrap.bks.x
    x: 0,
    // 822 obf: bootstrap.bks.y
    y: 0
};
// 822 obf: bootstrap.bks.ay
const field_6558 = new Float32Array(3);
// 822 obf: bootstrap.bks.aK
const field_6559 = new Float32Array(3);
// 822 obf: bootstrap.bks.ax
const field_6560 = new Float32Array(4);
// 822 obf: bootstrap.bks.aH
const field_6561 = mat4.method_225();
// 822 obf: bootstrap.bks.ak
const field_6562 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 822 obf: bootstrap.bks.H
const field_6563 = {
    // 822 obf: bootstrap.bks.x
    x: 0,
    // 822 obf: bootstrap.bks.y
    y: 0,
    // 822 obf: bootstrap.bks.w
    w: 0,
    // 822 obf: bootstrap.bks._bwt
    field_538: 0
};
// 822 obf: bootstrap.bks.am
const field_6564 = mat4.method_225();
// 822 obf: bootstrap.bks.G
const field_6565 = mat4.method_225();
// 822 obf: bootstrap.bks.aA
const field_6566 = mat4.create();
// 822 obf: bootstrap.bks.O
const field_6567 = new Float32Array(4);
// 822 obf: bootstrap.bks.L
const field_6568 = new Float32Array(4);
// 822 obf: bootstrap.bks.o
const field_6569 = new Array<number>(0);
// 822 obf: bootstrap.bks.q
let field_6570 = false;
// 822 obf: bootstrap.bks.ad
let field_6571 = false;

// 822 obf: bootstrap.bks.aG
const field_6572 = undefined;
// 822 obf: bootstrap.bks.al
let field_6573:
    | {
          // 822 obf: bootstrap._usr
          method_2369: (arg0: number, arg1: number) => unknown;

          // 822 obf: bootstrap._uso
          method_3804: () => number;

          // 822 obf: bootstrap._usq
          method_3805: () => number;

          // 822 obf: bootstrap._usk
          method_2368: () => { field_1650: unknown; field_2897: number }[];

          // 822 obf: bootstrap._usj
          method_3303: () =>
              { method_2306: (arg0: unknown) => { x: number; field_1519: number } } | { method_2307: (arg0: CoordGrid) => unknown };

          // 822 obf: bootstrap._utr
          method_3806: () => {
              field_4024: MapSquare;
              field_4025: number;
              field_4026: number;
          }[];

          // 822 obf: bootstrap._her
          method_1674: () =>
              | { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
              | { method_1675: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
      }
    | undefined = undefined;
// 822 obf: bootstrap.bks.Q
let field_6574: number | undefined = undefined;
// 822 obf: bootstrap.bks.M
const field_6575 = new Array<{
    // 822 obf: bootstrap._qlj
    field_4045: number | undefined;
    // 822 obf: bootstrap._qlk
    field_4051: {
        field_4017: number;
        field_4014: number;
        field_4011: {
            method_2395: () => boolean;
            method_790: () => unknown;
            method_2459: () => number;
            method_2400: () => number;
            method_2401: () => number;
            method_2387: () => unknown;
            method_3797: () => number;
            method_3798: () => number;
            method_3799: () => number;
            method_3800: () => number;
            method_3795: () => number;
            method_3796: () => number;
            method_2460: () => number;
        };
        field_3528: class_1;
        field_4019: class_1;
        field_4020: class_1;
        field_2903: number;
        field_2904: number;
        field_4004: { field_4035: number; field_4036: unknown };
        field_4037: { width: number; length: number } | undefined;
    };
}>(0);
// 822 obf: bootstrap.bks.aq
const field_6576 = new Array<{
    // 822 obf: bootstrap._fvk
    field_1618: number;
    // 822 obf: bootstrap._qlw
    field_4052: number;
    // 822 obf: bootstrap._qlt
    field_4046: number[];
    // 822 obf: bootstrap._qlr
    field_4047: {
        field_3528: { method_150: () => unknown };
        field_4015: unknown;
        field_532: WebGLBuffer | null;
        field_533: WebGLBuffer | null;
        field_4018: { field_4023: { field_675: unknown } };
    }[][];
    // 822 obf: bootstrap._qlj
    field_4045: number | undefined;
    // 822 obf: bootstrap._qlo
    field_4053: number;
    // 822 obf: bootstrap._qlq
    field_4054: number;
    // 822 obf: bootstrap._qlu
    field_4055: boolean;
    // 822 obf: bootstrap._qle
    field_4044: boolean;
}>(0);
// 822 obf: bootstrap.bks.Y
let field_6577: Record<number, number> = {};
// 822 obf: bootstrap.bks.aN
let field_6578 = true;

// 822 obf: bootstrap.bks.aS
// 822 obf: bootstrap.bks
export class MapOverlayManager {
    // 822 obf: bootstrap.bks.au
    static readonly #field_6579: Record<number, boolean> = {};

    private constructor() {}

    // 822 obf: bootstrap.bks._qjw
    static readonly field_4039: number = 50;

    // 822 obf: bootstrap.bks._qjx
    static readonly field_4040: number = 3;

    // 822 obf: bootstrap.bks._qjy
    static readonly field_4041: number = 0;

    // 822 obf: bootstrap.bks._qjz
    static readonly field_4042: number = 1;

    // 822 obf: bootstrap.bks._qka
    static readonly field_4043: number = 2;

    // 822 obf: bootstrap.bks._bkc
    static method_570(): boolean {
        return field_6570 && field_6571;
    }

    // 822 obf: bootstrap.bks._qkb
    static method_3809(arg0: boolean): void {
        field_6578 = arg0;
    }

    // 822 obf: bootstrap.bks._qkc
    static method_3810(): boolean {
        return field_6578;
    }

    // 822 obf: bootstrap.bks.h
    // 822 obf: bootstrap.bks._qke
    static method_3811(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_6579[arg0] = arg1;
    }

    // 822 obf: bootstrap.bks._qkg
    static method_3812(arg0: number): boolean {
        if (MapOverlayManager.#field_6579[arg0] === undefined || MapOverlayManager.#field_6579[arg0] === true) {
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.bks._qki
    static method_3813(arg0: number, arg1: boolean): void {
        field_6581[arg0] = arg1;
    }

    // 822 obf: bootstrap.bks._qkj
    static method_3814(arg0: number | null | undefined): boolean {
        if (field_6581[arg0!] === undefined || field_6581[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.bks._qkl
    static method_3815(arg0: number, arg1: number): void {
        if (field_6584[arg0] === undefined) {
            method_5036(arg0, arg1);
        } else {
            field_6583[field_6584[arg0]].priority = arg1;
        }
    }

    // 822 obf: bootstrap.bks._qkm
    static method_3816(arg0: number): number {
        if (field_6584[arg0] === undefined) {
            throw new Error('1479 ');
        }
        return field_6583[field_6584[arg0]].priority;
    }

    // 822 obf: bootstrap.bks._qko
    static method_3817(arg0: unknown): void {
        field_6586 = arg0;
    }

    // 822 obf: bootstrap.bks._qkp
    static method_3818(arg0: unknown): void {
        field_6587 = arg0;
    }

    // 822 obf: bootstrap.bks._qkr
    static method_3819(arg0: unknown): void {
        field_6588 = arg0;
    }

    // 822 obf: bootstrap.bks._qks
    static method_3820(arg0: number): void {
        field_6592 = arg0 < 1 ? MapOverlayManager.field_4040 : arg0;
    }

    // 822 obf: bootstrap.bks._qku
    static method_3821(arg0: number): void {
        field_6593 = arg0 < 1 ? MapOverlayManager.field_4039 : arg0;
    }

    // 822 obf: bootstrap.bks._qkv
    static method_3822(arg0: boolean): void {
        field_6594 = arg0;
    }

    // 822 obf: bootstrap.bks._qkx
    static method_3823(): void {
        field_6590.length = 0;
        field_6591.length = 0;
    }

    // 822 obf: bootstrap.bks._qky
    static method_3824(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_4041) {
            field_6597 = arg1;
        } else if (arg0 === MapOverlayManager.field_4042) {
            field_6598 = arg1;
        } else if (arg0 === MapOverlayManager.field_4043) {
            field_6599 = arg1;
        }
    }

    // 822 obf: bootstrap.bks._qkz
    static method_3825(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_4041) {
            return field_6597;
        } else if (arg0 === MapOverlayManager.field_4042) {
            return field_6598;
        } else if (arg0 === MapOverlayManager.field_4043) {
            return field_6599;
        }
    }

    // 822 obf: bootstrap.bks._qlb
    static method_3826(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_6542) {
            MapOverlayManager.method_3813(field_6539, !arg1);
        } else if (arg0 === field_6543) {
            MapOverlayManager.method_3813(field_6540, !arg1);
        } else if (arg0 === field_6544) {
            MapOverlayManager.method_3813(field_6541, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 822 obf: bootstrap.bks._qlc
    static method_3827(arg0: number): boolean | undefined {
        if (arg0 === field_6542) {
            return !MapOverlayManager.method_3814(field_6539);
        } else if (arg0 === field_6543) {
            return !MapOverlayManager.method_3814(field_6540);
        } else if (arg0 === field_6544) {
            return !MapOverlayManager.method_3814(field_6541);
        } else {
            return undefined;
        }
    }

    // 822 obf: bootstrap.bks._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._ir
        field_1488: { method_1505: (arg0: number, arg1: number) => number | MSIType };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._bi
        field_236: {
            method_1276: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_844: {
                method_1208: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_762: (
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
                method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_1210: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_1207: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_1212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_601: () => void;
                field_1258: number;
            };
            method_596: () => void;
            method_329: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 822 obf: bootstrap._ckz
        field_2579: typeof FontProvider;
        // 822 obf: bootstrap._og
        field_1654: typeof ScriptRunner;
    }): void {
        field_6534 = arg0;
        field_6535 = field_6534.field_1612;
        field_6536 = field_6534.field_1488;
        field_6537 = field_6534.js5ResourceProvider;
        field_6538 = field_6534.field_236;
        method_5036(field_6540, -3);
        method_5036(field_6541, -2);
        method_5036(field_6539, -1);
        field_6585 = true;
        RGBAImage.method_567(method_5050);
    }

    // 822 obf: bootstrap.bks._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        {
            method_5032();
        }
    }

    // 822 obf: bootstrap.bks._qld
    static method_3828(): void {
        for (let var1 = 0; var1 < field_6576.length; var1++) {
            const var2 = field_6576[var1];
            for (let var3 = 0; var3 < var2.field_4047.length; var3++) {
                const var4 = var2.field_4047[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_3528 !== undefined) {
                        var6.field_3528.method_150();
                    }
                    if (var6.field_4015 !== undefined) {
                        field_6538.gl.deleteBuffer(var6.field_532);
                        field_6538.gl.deleteBuffer(var6.field_533);
                    }
                    if (var6.field_4018 !== undefined) {
                        field_6538.gl.deleteBuffer(var6.field_532);
                        for (let var7 = 0; var7 < (var6.field_4018.field_4023.field_675 as { length: number }).length; var7++) {
                            (var6.field_4018.field_4023.field_675 as { method_150: () => void }[])[var7].method_150();
                        }
                    }
                }
            }
        }
        field_6538.gl.deleteBuffer(field_6555!);
        field_6555 = undefined;
        field_6554 = 0;
        field_6577 = {};
        field_6576.length = 0;
        field_6581.length = 0;
        field_6575.length = 0;
        field_6569.length = 0;
        field_6573 = undefined;
        field_6574 = undefined;
        field_6570 = false;
        field_6571 = false;
        field_6595 = 0;
        field_6596.length = 0;
    }

    // 822 obf: bootstrap.bks._jf
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap.w
            w: number;
            // 822 obf: bootstrap._bwt
            field_538: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_6570 || field_6576.length === 0) {
            return;
        }
        field_6571 = true;
        field_6589.length = 0;
        field_6563.x = arg2.x;
        field_6563.y = arg2.y;
        field_6563.w = arg2.w;
        field_6563.field_538 = arg2.field_538;
        field_6557.x = arg3;
        field_6557.y = arg4;
        mat4.set(arg1.method_2215(), field_6564);
        mat4.set(arg1.method_2216(), field_6565);
        const var1 = 0;
        for (let var2 = 0; var2 < field_6576.length; var2++) {
            const var3: {
                // 822 obf: bootstrap._qle
                field_4044: boolean;
                // 822 obf: bootstrap._qlj
                field_4045: number | undefined;
                // 822 obf: bootstrap._qlt
                field_4046: number[];
                // 822 obf: bootstrap._qlr
                field_4047: {
                    field_3528: { method_150: () => unknown };
                    field_4015: unknown;
                    field_532: WebGLBuffer | null;
                    field_533: WebGLBuffer | null;
                    field_4018: { field_4023: { field_675: unknown } };
                }[][];
            } = field_6576[var2];
            var3.field_4044 = false;
            if (var3.field_4045 !== field_6574) {
                const var4 = (var3.field_4045! >> 8) & 255;
                const var5 = var3.field_4045! & 255;
                const var6 = field_6573!.method_2369(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { method_1355: () => { method_1875: (arg0: number) => unknown } }).method_1355().method_1875(1) !== arg0) {
                    var3.field_4044 = true;
                }
            }
        }
        if (field_6585) {
            method_5039();
            field_6585 = false;
        }
        for (let var7 = 0; var7 < field_6583.length; var7++) {
            const var8 = field_6583[var7].type;
            const var9 = field_6591[var8!];
            for (let var10 = 0; var10 < field_6576.length; var10++) {
                const var11: {
                    // 822 obf: bootstrap._qle
                    field_4044: boolean;
                    // 822 obf: bootstrap._qlj
                    field_4045: number | undefined;
                    // 822 obf: bootstrap._qlt
                    field_4046: number[];
                    // 822 obf: bootstrap._qlr
                    field_4047: {
                        field_3528: { method_150: () => unknown };
                        field_4015: unknown;
                        field_532: WebGLBuffer | null;
                        field_533: WebGLBuffer | null;
                        field_4018: { field_4023: { field_675: unknown } };
                    }[][];
                } = field_6576[var10];
                const var12 = var11.field_4046[var8!];
                if (var12 !== undefined) {
                    method_5033(
                        var8,
                        (
                            var11.field_4047[var12] as {
                                field_3528: { method_150: () => unknown };
                                field_4015: unknown;
                                field_532: WebGLBuffer | null;
                                field_533: WebGLBuffer | null;
                                field_4018: { field_4023: { field_675: unknown } };
                            }[] & {
                                field_4038: {
                                    field_4014: number;
                                    field_4011: {
                                        method_2395: () => boolean;
                                        method_790: () => unknown;
                                        method_2459: () => number;
                                        method_2400: () => unknown;
                                        method_2401: () => unknown;
                                        method_2387: () => unknown;
                                        method_3797: () => number;
                                        method_3798: () => number;
                                        method_3799: () => unknown;
                                        method_3800: () => unknown;
                                        method_3795: () => number;
                                        method_3796: () => number;
                                        method_2460: () => unknown;
                                    };
                                    field_4012: boolean;
                                    field_4015: boolean;
                                    field_4016: boolean;
                                    field_4017: number;
                                    field_4018: boolean;
                                    field_3528: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
                                    field_2903: number;
                                    field_2904: number;
                                    field_4013: boolean;
                                    field_4019: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
                                    field_4020: { method_570: () => boolean; method_554: () => unknown };
                                    field_2905:
                                        | { x: number | undefined; y: number; field_1519: number | undefined; materialRgba: number }[]
                                        | undefined;
                                    field_532: WebGLBuffer | null;
                                    field_533: WebGLBuffer | null;
                                    field_4021: number[] | undefined;
                                    field_4022: number;
                                    field_4023: { texture: { method_165: () => unknown } };
                                }[];
                            }
                        ).field_4038,
                        var11.field_4044,
                        var9
                    );
                }
            }
        }
        field_6534.field_236.method_1276('MapOverlayManager end');
    }

    // 822 obf: bootstrap.bks._fwm
    static method_1635(arg0: {
        // 822 obf: bootstrap._usr
        method_2369: (arg0: number, arg1: number) => MapSquare | undefined;

        // 822 obf: bootstrap._uso
        method_3804: () => number;

        // 822 obf: bootstrap._usq
        method_3805: () => number;

        // 822 obf: bootstrap._usk
        method_2368: () => { field_1650: unknown; field_2897: number }[];

        // 822 obf: bootstrap._usj
        method_3303: () =>
            { method_2306: (arg0: unknown) => { x: number; field_1519: number } } | { method_2307: (arg0: CoordGrid) => unknown };

        // 822 obf: bootstrap._utr
        method_3806: () => {
            field_4024: MapSquare;
            field_4025: number;
            field_4026: number;
        }[];

        // 822 obf: bootstrap._her
        method_1674: () =>
            | { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1675: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_5032();
        field_6573 = arg0;
        field_6574 = ((field_6573.method_3804() + 1) << 8) | (field_6573.method_3805() + 1);
        method_5034(field_6574, LODLevel.field_1570);
    }

    // 822 obf: bootstrap.bks._rt
    static method_196(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_6573 === undefined) {
            return;
        }
        if (!field_6570 && !method_5056()) {
            return;
        }
        const var3 = field_6573.method_3806();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_4024;
            const var7 = ((var6.method_3807() as number) << 8) | (var6.method_3808() as number);
            let var8 = false;
            if (field_6577[var7] !== undefined) {
                field_6576[field_6577[var7]].field_1618 = var6.method_1636();
            } else {
                const var9 = var6.method_2374();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_2375();
                if (var10 === null) {
                    continue;
                }
                method_5034(var7, var6.method_1636(), var5.field_4025, var5.field_4026);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_4025 + var12.x * MapConstants.field_1133;
                    let var14 = var5.field_4026 + var12.field_1519 * MapConstants.field_1133;
                    const var15 = (var12 as { field_1870: { method_2389: () => unknown } }).field_1870.method_2389();
                    if (var15 !== -1) {
                        field_6576[field_6577[var7]].field_4052++;
                        let var16 = 0;
                        if ((var12 as { field_1870: { method_2390: () => unknown } }).field_1870.method_2390()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { field_1870: { method_2391: () => unknown } }).field_1870.method_2391() as number)) &
                                3;
                        }
                        (
                            field_6575.push as ((arg0: {
                                field_4045: number;
                                field_4051: {
                                    field_2903: number;
                                    field_2904: number;
                                    field_4017: unknown;
                                    field_4049: number;
                                    field_4050: unknown;
                                    field_4037: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_6575.push
                        )({
                            field_4045: var7,
                            field_4051: {
                                field_2903: var13,
                                field_2904: var14,
                                field_4017: var15,
                                field_4049: var16,
                                field_4050: (var12 as { field_1870: { method_2393: () => unknown } }).field_1870.method_2393(),
                                field_4037: {
                                    width: (var12 as { field_1870: { method_1970: () => number } }).field_1870.method_1970(),
                                    length: (var12 as { field_1870: { method_1971: () => number } }).field_1870.method_1971()
                                }
                            }
                        });
                    } else {
                        if (var12.level !== 0) {
                            continue;
                        }
                        let var17 = 0xffffffff;
                        if ((var12 as { field_1870: { method_2006: () => unknown } }).field_1870.method_2006()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.field_1871 === LocShape.field_1878 || var12.field_1871 === LocShape.field_1880) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.field_1133;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.field_1133;
                                var2 = var14 = var14 + MapConstants.field_1133;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_1133;
                                var2 = var14 + MapConstants.field_1133;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.field_1133;
                                var2 = var14;
                            }

                            (method_5035 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5035)(var7, field_6540, {
                                field_4028: var13,
                                field_4029: var14,
                                field_4030: var1,
                                field_4031: var2,
                                field_4027: var17,
                                field_4032: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_1871 === LocShape.field_1881) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.field_1133;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_1133;
                                var2 = var14 = var14 + MapConstants.field_1133;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.field_1133;
                            }

                            (method_5035 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5035)(var7, field_6540, {
                                field_4028: var13,
                                field_4029: var14,
                                field_4030: var1,
                                field_4031: var2,
                                field_4027: var17,
                                field_4032: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_1871 === LocShape.field_1882) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.field_1133;
                                var2 = var14 + MapConstants.field_1133;
                            } else {
                                var1 = var13 + MapConstants.field_1133;
                                var2 = var14;
                                var14 += MapConstants.field_1133;
                            }
                            (method_5035 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_5035)(var7, field_6540, {
                                field_4028: var13,
                                field_4029: var14,
                                field_4030: var1,
                                field_4031: var2,
                                field_4027: var17,
                                field_4032: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { field_1870: { method_2388: () => unknown } }).field_1870.method_2388();
                    if (var18 !== -1) {
                        (field_6575.push as ((arg0: unknown) => number) & typeof field_6575.push)({
                            field_4045: var7,
                            field_4051: {
                                field_2903: var13,
                                field_2904: var14,
                                field_4014: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_6575.length !== 0) {
            for (let var19 = 0; var19 < field_6575.length; var19++) {
                const var20 = field_6575[var19];
                let var21 = method_5037(var20.field_4051);
                if (var21 === null) {
                    continue;
                }
                field_6575.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_6539;
                }
                if (var21 !== undefined) {
                    (method_5035 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_5035)(
                        var20.field_4045,
                        var21,
                        var20.field_4051
                    );
                } else if (var20.field_4051.field_4017 !== undefined) {
                    const var22 = field_6577[var20.field_4045!];
                    if (--field_6576[var22].field_4052 === 0) {
                        const var23 = field_6576[var22].field_4046[field_6541];
                        const var24 = field_6576[var22].field_4047[var23];
                        if (var24 !== undefined) {
                            (method_5044 as ((arg0: typeof var24) => void) & typeof method_5044)(var24);
                        }
                    }
                }
            }
        }
        method_5040();
        for (let id in field_6590) {
            const var25:
                | {
                      // 822 obf: bootstrap._qlh
                      remainingFlashTics: number;
                      // 822 obf: bootstrap._qnq
                      field_4048: number;
                  }
                | undefined = field_6590[id];
            if (var25 === undefined) {
                continue;
            }
            var25.remainingFlashTics--;
            if (var25.remainingFlashTics === 0) {
                if (var25.field_4048 <= 1 && !field_6594) {
                    field_6590[id] = undefined;
                } else {
                    var25.field_4048--;
                    var25.remainingFlashTics = field_6593;
                }
            }
        }
        for (let id in field_6591) {
            const var26:
                | {
                      // 822 obf: bootstrap._qlh
                      remainingFlashTics: number;
                      // 822 obf: bootstrap._qnq
                      field_4048: number;
                  }
                | undefined = field_6591[id];
            if (var26 === undefined) {
                continue;
            }
            var26.remainingFlashTics--;
            if (var26.remainingFlashTics === 0) {
                if (var26.field_4048 <= 1 && !field_6594) {
                    field_6591[id] = undefined;
                } else {
                    var26.field_4048--;
                    var26.remainingFlashTics = field_6593;
                }
            }
        }
    }

    // 822 obf: bootstrap.bks._qng
    static method_3829(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_6558[0] = arg0;
        field_6558[1] = arg1;
        field_6558[2] = arg2;
        (
            ScreenSpace.method_2213 as ((arg0: typeof field_6558, arg1: typeof field_6573) => ReturnType<typeof ScreenSpace.method_2213>) &
                typeof ScreenSpace.method_2213
        )(field_6558, field_6573);
        return {
            x: field_6563.x + ((field_6558[0] + 1) * field_6563.w) / 2,
            y: field_6563.y + ((field_6558[1] + 1) * field_6563.field_538) / 2
        };
    }

    // 822 obf: bootstrap.bks._qni
    static method_3830(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_6563.field_538 - arg1;
        mat4.set(field_6565, field_6566);
        const var1 = mat4.inverse(field_6566);
        if (var1 === null) {
            return undefined;
        }
        field_6568[0] = field_6567[0] = (2 * arg0) / field_6563.w - 1;
        field_6568[1] = field_6567[1] = (2 * arg1) / field_6563.field_538 - 1;
        field_6568[3] = field_6567[3] = 1;
        field_6568[2] = 1;
        field_6567[2] = -1;
        mat4.method_238(field_6566, field_6567);
        mat4.method_238(field_6566, field_6568);
        field_6567[0] /= field_6567[3];
        field_6567[1] /= field_6567[3];
        field_6567[2] /= field_6567[3];
        field_6568[0] /= field_6568[3];
        field_6568[1] /= field_6568[3];
        field_6568[2] /= field_6568[3];
        vec3.normalize(
            (
                vec3.method_226 as ((arg0: typeof field_6567, arg1: typeof field_6568, arg2: typeof field_6558) => number[]) &
                    typeof vec3.method_226
            )(field_6567, field_6568, field_6558)
        );
        const var2 = field_6567[1] / field_6558[1];
        (vec3.scale as ((arg0: typeof field_6558, arg1: number) => number[]) & typeof vec3.scale)(field_6558, var2);
        (vec3.add as ((arg0: typeof field_6567, arg1: typeof field_6558) => unknown[]) & typeof vec3.add)(field_6567, field_6558);
        return CoordFine(0, field_6567[0], field_6567[1], field_6567[2]);
    }

    // 822 obf: bootstrap.bks._qnl
    static method_3089(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_5058(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_6573!.method_3303() as (
                { method_2306: (arg0: unknown) => { x: number; field_1519: number } } | { method_2307: (arg0: CoordGrid) => unknown }
            ) & {
                method_2307: (arg0: CoordGrid) => unknown;
            }
        ).method_2307(new CoordGrid(var1));
    }

    // 822 obf: bootstrap.bks._qno
    static method_3696(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_6589.length; var1++) {
            const var2 = field_6589[var1];
            if (var2.field_4012 && var2.field_4011 !== undefined) {
                (arg2[arg2.length] as number | { method_2460: () => unknown }) = var2.field_4011;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.bks._qnp
    static method_3831(arg0?: unknown): void {
        const var1 = field_6590[(globalThis as typeof globalThis & { field_4051: number }).field_4051];
        if (var1 === undefined) {
            field_6590[(globalThis as typeof globalThis & { field_4005: number }).field_4005] = {
                field_4048: field_6592,
                remainingFlashTics: field_6593
            };
        } else {
            var1.field_4048 = field_6592;
            var1.remainingFlashTics = field_6593;
        }
    }

    // 822 obf: bootstrap.bks._qns
    static method_3832(arg0: number): void {
        const var1 = field_6591[arg0];
        if (var1 === undefined) {
            field_6591[arg0] = {
                field_4048: field_6592,
                remainingFlashTics: field_6593
            };
        } else {
            var1.field_4048 = field_6592;
            var1.remainingFlashTics = field_6593;
        }
    }

    // 822 obf: bootstrap.bks._qnu
    static method_3833(): undefined {
        field_6595 = 0;
        return MapOverlayManager.method_3834();
    }

    // 822 obf: bootstrap.bks._qnv
    static method_3834(): undefined {
        return field_6596[field_6595++];
    }

    // 822 obf: bootstrap.bks._qnx
    static method_3835(
        arg0: {
            // 822 obf: bootstrap._hm
            method_681: () => unknown;

            // 822 obf: bootstrap._kyp
            method_2460: () => unknown;
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 822 obf: bootstrap._qlm
                  field_4014: number;
                  // 822 obf: bootstrap._fyc
                  field_2903: number;
                  // 822 obf: bootstrap._fyd
                  field_2904: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_681();
        const var3 = arg0.method_2460();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_6573!.method_3303() as (
                { method_2306: (arg0: unknown) => { x: number; field_1519: number } } | { method_2307: (arg0: CoordGrid) => unknown }
            ) & {
                method_2306: (arg0: unknown) => unknown;
            }
        ).method_2306(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.field_1133;
        const var7 = (var5 as { field_1519: number }).field_1519 * MapConstants.field_1133;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_6576.length; var9++) {
            const var10 = field_6576[var9];
            const var11 = var10.field_4046[(globalThis as typeof globalThis & { field_4056: number }).field_4056];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_4047[var11] as {
                        field_3528: { method_150: () => unknown };
                        field_4015: unknown;
                        field_532: WebGLBuffer | null;
                        field_533: WebGLBuffer | null;
                        field_4018: { field_4023: { field_675: unknown } };
                    }[] & { field_4038: unknown }
                ).field_4038;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 822 obf: bootstrap._qlm
                                  field_4014: number;
                                  // 822 obf: bootstrap._fyc
                                  field_2903: number;
                                  // 822 obf: bootstrap._fyd
                                  field_2904: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_4014 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_2903) * (var6 - var1!.field_2903) + (var7 - var1!.field_2904) * (var7 - var1!.field_2904);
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
            return new CoordGrid(0, var1!.field_2903 / MapConstants.field_1133, var1!.field_2904 / MapConstants.field_1133);
        }
    }
}

// 822 obf: bootstrap.bks.e
const method_5047 = MapOverlayManager.method_3812;
// 822 obf: bootstrap.bks.aD
const field_6581: {
    [index: number]: boolean | undefined;
    // 822 obf: bootstrap.length
    length?: number;
} = {};

// 822 obf: bootstrap.bks.c
const method_5048 = MapOverlayManager.method_3814;
// 822 obf: bootstrap.bks.at
const field_6582: Record<number, boolean> = {};

// 822 obf: bootstrap.bks.R
const method_5049 = (arg0: number | null | undefined): boolean => {
    if (field_6582[arg0!] === undefined || field_6582[arg0!] === false) {
        return false;
    }
    return true;
};
// 822 obf: bootstrap.bks.W
const field_6583 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 822 obf: bootstrap.bks.aM
const field_6584: Record<number, number> = {};
// 822 obf: bootstrap.bks.d
let field_6585 = false;

// 822 obf: bootstrap.bks.N
let field_6586: unknown = undefined;
// 822 obf: bootstrap.bks.aC
let field_6587: unknown = undefined;
// 822 obf: bootstrap.bks.av
let field_6588: unknown = undefined;

// 822 obf: bootstrap.bks.a
const field_6589 = new Array<{ field_4013: boolean; field_4012: boolean; field_4014: number; field_4011: { method_2460: () => unknown } }>(
    0
);
// 822 obf: bootstrap.bks.aB
const field_6590: ({ field_4048: number; remainingFlashTics: number } | undefined)[] = [];
// 822 obf: bootstrap.bks.i
const field_6591: ({ field_4048: number; remainingFlashTics: number } | undefined)[] = [];
// 822 obf: bootstrap.bks.V
let field_6592 = MapOverlayManager.field_4040;

// 822 obf: bootstrap.bks.aI
let field_6593 = MapOverlayManager.field_4039;

// 822 obf: bootstrap.bks.az
let field_6594 = false;

// 822 obf: bootstrap.bks.ab
let field_6595 = 0;
// 822 obf: bootstrap.bks.J
const field_6596 = new Array<undefined>(0);
// 822 obf: bootstrap.bks.aP
let field_6597 = false;
// 822 obf: bootstrap.bks.m
let field_6598 = false;
// 822 obf: bootstrap.bks.C
let field_6599 = false;

// 822 obf: bootstrap.bks.aE
const method_5050 = () => {
    if (field_6573 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 822 obf: bootstrap.bks.aj
const method_5051 = MapOverlayManager.method_1;

// 822 obf: bootstrap.bks.aJ
method_5032 = MapOverlayManager.method_3828;

// 822 obf: bootstrap.bks.D
const method_5052 = MapOverlayManager.mainDraw;

// 822 obf: bootstrap.bks.B
method_5033 = (
    arg0: number | null | undefined,
    arg1: {
        field_4014: number;
        field_4011: {
            method_2395: () => boolean;
            method_790: () => unknown;
            method_2459: () => number;
            method_2400: () => unknown;
            method_2401: () => unknown;
            method_2387: () => unknown;
            method_3797: () => number;
            method_3798: () => number;
            method_3799: () => unknown;
            method_3800: () => unknown;
            method_3795: () => number;
            method_3796: () => number;
            method_2460: () => unknown;
        };
        field_4012: boolean;
        field_4015: boolean;
        field_4016: boolean;
        field_4017: number;
        field_4018: boolean;
        field_3528: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
        field_2903: number;
        field_2904: number;
        field_4013: boolean;
        field_4019: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
        field_4020: { method_570: () => boolean; method_554: () => unknown };
        field_2905: { x: number | undefined; y: number; field_1519: number | undefined; materialRgba: number }[] | undefined;
        field_532: WebGLBuffer | null;
        field_533: WebGLBuffer | null;
        field_4021: number[] | undefined;
        field_4022: number;
        field_4023: { texture: { method_165: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => {
    if (!arg2 && !method_5048(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_6578 && !(arg0 === field_6540 || arg0 === field_6541)) {
        arg2 = true;
    }
    if (arg2 && !method_5049(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_5053(var2);
        if (arg2 || !var3) {
            method_5054(var2);
        } else if (var3) {
            if (arg3 === undefined) {
                arg3 = field_6590[var2.field_4014];
            }
            method_5055(
                var2,
                arg3 as
                    | {
                          // 822 obf: bootstrap._qlh
                          remainingFlashTics: number;
                      }
                    | undefined
            );
        }
    }
};

// 822 obf: bootstrap.bks.P
const method_5053 = (arg0: {
    // 822 obf: bootstrap._qmx
    field_4011: {
        method_2395: () => boolean;
        method_790: () => unknown;
        method_2459: () => number;
        method_2400: () => unknown;
        method_2401: () => unknown;
        method_2387: () => unknown;
        method_3797: () => number;
        method_3798: () => number;
        method_3799: () => unknown;
        method_3800: () => unknown;
        method_3795: () => number;
        method_3796: () => number;
        method_2460: () => unknown;
    };
}): boolean => {
    if (arg0.field_4011 !== undefined) {
        if (!(method_5047 as ((arg0: unknown) => boolean) & typeof method_5047)(arg0.field_4011)) {
            return false;
        }
        if (arg0.field_4011.method_2395() === true) {
            if (arg0.field_4011.method_790() !== undefined) {
                if (arg0.field_4011.method_2459() === MapOverlayManager.field_4041 && field_6597) {
                    return false;
                } else if (arg0.field_4011.method_2459() === MapOverlayManager.field_4042 && field_6598) {
                    return false;
                } else if (arg0.field_4011.method_2459() === MapOverlayManager.field_4043 && field_6599) {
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

// 822 obf: bootstrap.bks.r
const method_5054 = (arg0: {
    // 822 obf: bootstrap._qnn
    field_4012: boolean;
    // 822 obf: bootstrap._qlf
    field_4013: boolean;
    // 822 obf: bootstrap._qlm
    field_4014: number;
    // 822 obf: bootstrap._qmx
    field_4011: { method_2460: () => unknown };
}): void => {
    if (arg0.field_4012) {
        field_6589[field_6589.length] = arg0;
    }
};

// 822 obf: bootstrap.bks.Z
const method_5055 = (
    arg0: {
        // 822 obf: bootstrap._qmt
        field_4015: boolean;
        // 822 obf: bootstrap._qmu
        field_4016: boolean;
        // 822 obf: bootstrap._qly
        field_4017: number;
        // 822 obf: bootstrap._qog
        field_4018: boolean;
        // 822 obf: bootstrap._pqa
        field_3528: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
        // 822 obf: bootstrap._qlm
        field_4014: number;
        // 822 obf: bootstrap._fyc
        field_2903: number;
        // 822 obf: bootstrap._fyd
        field_2904: number;
        // 822 obf: bootstrap._qmx
        field_4011: {
            method_2400: () => unknown;
            method_2401: () => unknown;
            method_790: () => unknown;
            method_2387: () => unknown;
            method_3797: () => number;
            method_3798: () => number;
            method_2459: () => number;
            method_3799: () => unknown;
            method_3800: () => unknown;
            method_3795: () => number;
            method_3796: () => number;
            method_2460: () => unknown;
        };
        // 822 obf: bootstrap._qlf
        field_4013: boolean;
        // 822 obf: bootstrap._qmz
        field_4019: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
        // 822 obf: bootstrap._qnb
        field_4020: { method_570: () => boolean; method_554: () => unknown };
        // 822 obf: bootstrap._qnn
        field_4012: boolean;
        // 822 obf: bootstrap._qmp
        field_2905: { x: number | undefined; y: number; field_1519: number | undefined; materialRgba: number }[] | undefined;
        // 822 obf: bootstrap._gjv
        field_532: WebGLBuffer | null;
        // 822 obf: bootstrap._gjw
        field_533: WebGLBuffer | null;
        // 822 obf: bootstrap._qmr
        field_4021: number[] | undefined;
        // 822 obf: bootstrap._qnz
        field_4022: number;
        // 822 obf: bootstrap._qoi
        field_4023: { texture: { method_165: () => unknown } };
    },
    arg1?: {
        // 822 obf: bootstrap._qlh
        remainingFlashTics: number;
    }
) => {
    let var1: number;

    if (arg0.field_4015 !== undefined) {
        if (!arg0.field_4016) {
            method_5042(arg0);
        }
        method_5043(arg0);
        return;
    }
    if (arg0.field_4017 !== undefined) {
        return;
    }
    if (arg0.field_4018 !== undefined) {
        method_5045(arg0);
        return;
    }
    let var2 = 0;
    if (arg0.field_3528 !== undefined && arg0.field_3528.method_570()) {
        if (arg0.field_4014 !== undefined) {
            method_5038(arg0.field_2903, 0, arg0.field_2904);
            let var3 = arg0.field_3528.method_569();
            let var4 = (var3 as { method_403: (arg0: unknown) => unknown }).method_403(arg0.field_3528.method_554());
            let var5 = field_6556.x + (var4 as { field_541: { left: number } }).field_541.left;
            let var6 = field_6556.y + (var4 as { field_541: { top: number } }).field_541.top;
            if (arg0.field_4011 !== undefined) {
                const selector = arg0.field_4011.method_2400();
                if (selector === MapElementHorizontalAlignment.field_2888) {
                    var5 -= (var4 as { field_545: number }).field_545;
                } else if (selector === MapElementHorizontalAlignment.field_2889) {
                    var5 -= (var4 as { field_545: number }).field_545 / 2;
                } else if (selector === MapElementHorizontalAlignment.field_2890) {
                }
                const selector2 = arg0.field_4011.method_2401();
                if (selector2 === MapElementVerticalAlignment.field_2891) {
                } else if (selector2 === MapElementVerticalAlignment.field_2892) {
                    var6 -= (var4 as { field_546: number }).field_546 / 2;
                } else if (selector2 === MapElementVerticalAlignment.field_2893) {
                    var6 -= (var4 as { field_546: number }).field_546;
                }
            }
            const var7 = var5 + ((var4 as { field_545: unknown }).field_545 as number);
            const var8 = var6 + ((var4 as { field_546: unknown }).field_546 as number);
            var2 = (var4 as { field_546: number }).field_546;
            field_6589[field_6589.length] = arg0;
            if (var7 < 0 || var8 < 0 || var5 > field_6563.w || var6 > field_6563.field_538) {
                arg0.field_4013 = false;
                return;
            }
            if (field_6557.x < var5 || field_6557.x > var7 || field_6557.y < var6 || field_6557.y > var8) {
                arg0.field_4013 = false;
            } else {
                arg0.field_4013 = true;
                if (arg0.field_4019 !== undefined && arg0.field_4019.method_570()) {
                    var3 = arg0.field_4019.method_569();
                    var4 = (var3 as { method_403: (arg0: unknown) => unknown }).method_403(arg0.field_4019.method_554());
                }
            }
            if (arg1 !== undefined && arg0.field_4020 === undefined) {
                if (arg1.remainingFlashTics > field_6593 / 2) {
                    var1 = ((field_6593 - arg1.remainingFlashTics) * 2) / field_6593;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_6593;
                }
                const var9 = field_6547 + (field_6548 - field_6547) * var1;
                const var10 = (field_6546 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_6549; var11++) {
                    const var12 = field_6550 + (var11 / (field_6549 - 1)) * (field_6551 - field_6550);
                    const var13 = var2 * var12 * 0.5;
                    let var14 = field_6556.x;
                    let var15 = field_6556.y;
                    if (arg0.field_4011 !== undefined) {
                        const selector3 = arg0.field_4011.method_2400();
                        if (selector3 === MapElementHorizontalAlignment.field_2888) {
                            var14 -= (var4 as { field_545: number }).field_545 / 2;
                        } else if (selector3 === MapElementHorizontalAlignment.field_2889) {
                        } else if (selector3 === MapElementHorizontalAlignment.field_2890) {
                            var14 -= (var4 as { field_545: number }).field_545 / 2;
                        }
                        const selector4 = arg0.field_4011.method_2401();
                        if (selector4 === MapElementVerticalAlignment.field_2891) {
                            var15 -= (var4 as { field_546: number }).field_546 / 2;
                        } else if (selector4 === MapElementVerticalAlignment.field_2892) {
                        } else if (selector4 === MapElementVerticalAlignment.field_2893) {
                            var15 += (var4 as { field_546: number }).field_546 / 2;
                        }
                    }
                    field_6538.field_844.method_1208(var14, var15, var13, field_6545, var10, false);
                }
            }
            field_6538.field_844.method_762(
                var5,
                var6,
                var7,
                var8,
                0xffffffff,
                (var4 as { field_534: unknown }).field_534,
                (var4 as { field_535: unknown }).field_535,
                (var4 as { field_536: unknown }).field_536,
                (var4 as { field_537: unknown }).field_537,
                (var3 as { method_180: () => unknown }).method_180(),
                false
            );
            if (arg1 !== undefined && arg0.field_4020 !== undefined && arg0.field_4020.method_570()) {
                if (arg1.remainingFlashTics > field_6593 / 2) {
                    var1 = ((field_6593 - arg1.remainingFlashTics) * 2) / field_6593;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_6593;
                }
                const var16 = field_6547 + (field_6548 - field_6547) * var1;
                const var17 = (field_6546 << 8) | (var16 & 255);
                const var18 = arg0.field_3528.method_569();
                const var19 = (var18 as { method_403: (arg0: unknown) => unknown }).method_403(arg0.field_4020.method_554());
                let var20 = field_6556.x + (var19 as { field_541: { left: number } }).field_541.left;
                let var21 = field_6556.y + (var19 as { field_541: { top: number } }).field_541.top;
                if (arg0.field_4011 !== undefined) {
                    const selector5 = arg0.field_4011.method_2400();
                    if (selector5 === MapElementHorizontalAlignment.field_2888) {
                        var20 -= (var19 as { field_545: number }).field_545;
                    } else if (selector5 === MapElementHorizontalAlignment.field_2889) {
                        var20 -= (var19 as { field_545: number }).field_545 / 2;
                    } else if (selector5 === MapElementHorizontalAlignment.field_2890) {
                    }
                    const selector6 = arg0.field_4011.method_2401();
                    if (selector6 === MapElementVerticalAlignment.field_2891) {
                    } else if (selector6 === MapElementVerticalAlignment.field_2892) {
                        var21 -= ((var19 as { field_546: number }).field_546 / 2 + (var4 as { field_546: number }).field_546) / 2;
                    } else if (selector6 === MapElementVerticalAlignment.field_2893) {
                        var21 -=
                            (((var19 as { field_546: unknown }).field_546 as number) +
                                ((var4 as { field_546: unknown }).field_546 as number)) /
                            2;
                    }
                }
                const var22 = var20 + ((var19 as { field_545: unknown }).field_545 as number);
                const var23 = var21 + ((var19 as { field_546: unknown }).field_546 as number);
                field_6538.field_844.method_762(
                    var20,
                    var21,
                    var22,
                    var23,
                    var17,
                    (var19 as { field_534: unknown }).field_534,
                    (var19 as { field_535: unknown }).field_535,
                    (var19 as { field_536: unknown }).field_536,
                    (var19 as { field_537: unknown }).field_537,
                    (var18 as { method_180: () => unknown }).method_180(),
                    false
                );
            }
        }
    }
    if (arg0.field_4011 !== undefined && arg0.field_4011.method_790() !== undefined) {
        const var24: typeof arg0.field_4011 = arg0.field_4011;
        method_5038(arg0.field_2903 + var24.method_3797(), 0, arg0.field_2904 + var24.method_3798());
        let var25: unknown = undefined;
        if (var24.method_2459() === MapOverlayManager.field_4041) {
            var25 = field_6586;
        } else if (var24.method_2459() === MapOverlayManager.field_4042) {
            var25 = field_6587;
        } else if (var24.method_2459() === MapOverlayManager.field_4043) {
            var25 = field_6588;
        }

        if (var25 !== undefined) {
            var25 = (
                field_6534.field_2579.method_783 as ((arg0: typeof var25) => ReturnType<typeof field_6534.field_2579.method_783>) &
                    typeof field_6534.field_2579.method_783
            )(var25);
            if (var25 === null) {
                var25 = undefined;
            }
        }
        if (var25 === undefined) {
            return;
        }
        const var26 = (
            FontRenderer.method_778 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var25, arg4: null) => number) &
                typeof FontRenderer.method_778
        )(var24.method_790() as string, undefined, 0, var25, null);
        const var27 = (
            FontRenderer.method_779 as ((arg0: string, arg1: undefined, arg2: typeof var25, arg3: null) => number) &
                typeof FontRenderer.method_779
        )(var24.method_790() as string, undefined, var25, null);
        if (var2 === 0) {
            field_6556.y += var26 / 2;
        } else {
            field_6556.y -= var2 / 2;
        }
        const var28 = field_6556.x - var27 / 2 - 5;
        const var29 = field_6556.y - var26 - 2;
        if (var24.method_3799() !== 0) {
            field_6538.field_844.method_1206(var28, var29, var27 + 10, var26 + 1, var24.method_3799(), false);
        }
        if (var24.method_3800() !== 0) {
            field_6538.field_844.method_1210(var28, var29, var27 + 10, var26 + 1, 1, var24.method_3800(), false);
        }
        let var30 = var24.method_3795();
        if (arg0.field_4013 && var24.method_3796() !== -1) {
            var30 = var24.method_3796();
        }
        (
            FontRenderer.method_774 as ((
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
                typeof FontRenderer.method_774
        )(
            var24.method_790() as string,
            field_6556.x,
            field_6556.y,
            var25,
            -1,
            -1,
            TextAlignment.field_529,
            TextAlignment.field_530,
            0,
            0,
            var30,
            255,
            null,
            null
        );
    }
    if (arg0.field_4011 !== undefined && arg0.field_4011.method_2387() !== undefined) {
        const var31: typeof arg0.field_4011 = arg0.field_4011;
        const var32 = var31.method_2387();
        field_6569.length = (var32 as { field_2905: { length: number } }).field_2905.length;
        for (let var33 = 0; var33 < field_6569.length; var33 += 2) {
            method_5038(
                (var32 as { field_2905: number[] }).field_2905[var33] + arg0.field_2903,
                0,
                (var32 as { field_2905: number[] }).field_2905[var33 + 1] + arg0.field_2904
            );
            field_6569[var33] = field_6556.x;
            field_6569[var33 + 1] = field_6556.y;
        }
        field_6538.field_844.method_1207(
            field_6569,
            (var32 as { field_2906: unknown }).field_2906,
            (var32 as { field_2907: unknown }).field_2907,
            false
        );
        for (let var34 = 0; var34 < field_6569.length - 2; var34 += 2) {
            field_6538.field_844.method_1212(
                field_6569[var34],
                field_6569[var34 + 1],
                field_6569[var34 + 2],
                field_6569[var34 + 3],
                1,
                (var32 as { field_2908: unknown[] }).field_2908[(var32 as { field_2909: number[] }).field_2909[var34 / 2]],
                false
            );
        }
        field_6538.field_844.method_1212(
            field_6569[field_6569.length - 2],
            field_6569[field_6569.length - 1],
            field_6569[0],
            field_6569[1],
            1,
            (var32 as { field_2908: unknown[] }).field_2908[(var32 as { field_2909: number[] }).field_2909[field_6569.length / 2 - 1]],
            false
        );
    }
};

// 822 obf: bootstrap.bks.u
const method_5056 = (): boolean => {
    const var1 = field_6573!.method_2368();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_6570 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_6573!.method_3303() as (
                    { method_2306: (arg0: unknown) => { x: number; field_1519: number } } | { method_2307: (arg0: CoordGrid) => unknown }
                ) & {
                    method_2306: (arg0: unknown) => unknown;
                }
            ).method_2306(var3.field_1650);
            if (var4 !== undefined) {
                (
                    field_6575.push as ((arg0: {
                        field_4045: number | undefined;
                        field_4051: { field_2903: number; field_2904: number; field_4014: number };
                    }) => number) &
                        typeof field_6575.push
                )({
                    field_4045: field_6574,
                    field_4051: {
                        field_2903: (var4 as typeof var4 & { x: number }).x * MapConstants.field_1133,
                        field_2904: (var4 as typeof var4 & { field_1519: number }).field_1519 * MapConstants.field_1133,
                        field_4014: var3.field_2897
                    }
                });
            }
        }
    }
    return true;
};

// 822 obf: bootstrap.bks.E
method_5034 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_6577[arg0!] = field_6576.length;
    (field_6576[field_6576.length++] as
        | {
              // 822 obf: bootstrap._fvk
              field_1618: number;
              // 822 obf: bootstrap._qlw
              field_4052: number;
              // 822 obf: bootstrap._qlt
              field_4046: number[];
              // 822 obf: bootstrap._qlr
              field_4047: {
                  field_3528: { method_150: () => unknown };
                  field_4015: unknown;
                  field_532: WebGLBuffer | null;
                  field_533: WebGLBuffer | null;
                  field_4018: { field_4023: { field_675: unknown } };
              }[][];
              // 822 obf: bootstrap._qlj
              field_4045: number | undefined;
              // 822 obf: bootstrap._qlo
              field_4053: number;
              // 822 obf: bootstrap._qlq
              field_4054: number;
              // 822 obf: bootstrap._qlu
              field_4055: boolean;
              // 822 obf: bootstrap._qle
              field_4044: boolean;
          }
        | {
              field_4045: number | undefined;
              field_4053: number | undefined;
              field_4054: number | undefined;
              field_1618: number;
              field_4047: {
                  field_3528: { method_150: () => void };
                  field_4015: unknown;
                  field_532: WebGLBuffer | null;
                  field_533: WebGLBuffer | null;
                  field_4018: { field_4023: { field_675: { method_150: unknown }[] } };
              }[][];
              field_4046: {};
              field_4055: false;
              field_4052: number;
          }) = {
        field_4045: arg0,
        field_4053: arg2,
        field_4054: arg3,
        field_1618: arg1,
        field_4047: new Array<
            {
                field_3528: { method_150: () => void };
                field_4015: unknown;
                field_532: WebGLBuffer | null;
                field_533: WebGLBuffer | null;
                field_4018: { field_4023: { field_675: { method_150: unknown }[] } };
            }[]
        >(0),
        field_4046: {},
        field_4055: false,
        field_4052: 0
    };
};

// 822 obf: bootstrap.bks.t
method_5035 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_6577[arg0!];
    let var2 = field_6576[var1].field_4046[arg1!];
    if (var2 === undefined) {
        var2 = field_6576[var1].field_4047.length;
        field_6576[var1].field_4046[arg1!] = var2;
        (field_6576[var1].field_4047[var2] as
            | {
                  field_3528: { method_150: () => unknown };
                  field_4015: unknown;
                  field_532: WebGLBuffer | null;
                  field_533: WebGLBuffer | null;
                  field_4018: { field_4023: { field_675: unknown } };
              }[]
            | {
                  field_4056: number | null | undefined;
                  field_4038: {
                      // 822 obf: bootstrap._qmp
                      field_2905: {
                          field_1608: number;
                          x: number | undefined;
                          field_1519: number | undefined;
                          y: number;
                          materialRgba: number;
                      }[];
                      // 822 obf: bootstrap._qmr
                      field_4021: number[];
                      // 822 obf: bootstrap._qmt
                      field_4015: boolean;
                      // 822 obf: bootstrap._qmu
                      field_4016: boolean;
                      // 822 obf: bootstrap._qlm
                      field_4014: number;
                      // 822 obf: bootstrap._qmk
                      field_4032: number;
                      // 822 obf: bootstrap._qme
                      field_4028: number;
                      // 822 obf: bootstrap._qmf
                      field_4029: number;
                      // 822 obf: bootstrap._qnd
                      field_4033: number;
                      // 822 obf: bootstrap._qmg
                      field_4030: number | undefined;
                      // 822 obf: bootstrap._qmi
                      field_4031: number | undefined;
                      // 822 obf: bootstrap._qnf
                      field_4034: number;
                      // 822 obf: bootstrap._qmx
                      field_4011: {
                          method_2395: () => boolean;
                          method_790: () => unknown;
                          method_2459: () => number;
                          method_2400: () => unknown;
                          method_2401: () => unknown;
                          method_2387: () => unknown;
                          method_3797: () => number;
                          method_3798: () => number;
                          method_3799: () => unknown;
                          method_3800: () => unknown;
                          method_3795: () => number;
                          method_3796: () => number;
                          method_2460: () => unknown;
                      };
                      // 822 obf: bootstrap._qnn
                      field_4012: boolean;
                      // 822 obf: bootstrap._qly
                      field_4017: number;
                      // 822 obf: bootstrap._qog
                      field_4018: boolean;
                      // 822 obf: bootstrap._pqa
                      field_3528: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
                      // 822 obf: bootstrap._fyc
                      field_2903: number;
                      // 822 obf: bootstrap._fyd
                      field_2904: number;
                      // 822 obf: bootstrap._qlf
                      field_4013: boolean;
                      // 822 obf: bootstrap._qmz
                      field_4019: { method_570: () => boolean; method_569: () => unknown; method_554: () => unknown };
                      // 822 obf: bootstrap._qnb
                      field_4020: { method_570: () => boolean; method_554: () => unknown };
                      // 822 obf: bootstrap._gjv
                      field_532: WebGLBuffer | null;
                      // 822 obf: bootstrap._gjw
                      field_533: WebGLBuffer | null;
                      // 822 obf: bootstrap._qnz
                      field_4022: number;
                      // 822 obf: bootstrap._qoi
                      field_4023: { texture: { method_165: () => unknown } };
                  }[];
              }) = {
            field_4056: arg1,
            field_4038: new Array<{
                // 822 obf: bootstrap._qmp
                field_2905: {
                    field_1608: number;
                    x: number | undefined;
                    field_1519: number | undefined;
                    y: number;
                    materialRgba: number;
                }[];
                // 822 obf: bootstrap._qmr
                field_4021: number[];
                // 822 obf: bootstrap._qmt
                field_4015: boolean;
                // 822 obf: bootstrap._qmu
                field_4016: boolean;
                // 822 obf: bootstrap._qlm
                field_4014: number;
                // 822 obf: bootstrap._qmk
                field_4032: number;
                // 822 obf: bootstrap._qme
                field_4028: number;
                // 822 obf: bootstrap._qmf
                field_4029: number;
                // 822 obf: bootstrap._qnd
                field_4033: number;
                // 822 obf: bootstrap._qmg
                field_4030: number | undefined;
                // 822 obf: bootstrap._qmi
                field_4031: number | undefined;
                // 822 obf: bootstrap._qnf
                field_4034: number;
                // 822 obf: bootstrap._qmx
                field_4011: {
                    method_2395: () => boolean;
                    method_790: () => unknown;
                    method_2459: () => number;
                    method_2400: () => number;
                    method_2401: () => number;
                    method_2387: () => unknown;
                    method_3797: () => number;
                    method_3798: () => number;
                    method_3799: () => number;
                    method_3800: () => number;
                    method_3795: () => number;
                    method_3796: () => number;
                    method_2460: () => number;
                };
                // 822 obf: bootstrap._qnn
                field_4012: boolean;
                // 822 obf: bootstrap._qly
                field_4017: number;
                // 822 obf: bootstrap._qog
                field_4018: boolean;
                // 822 obf: bootstrap._pqa
                field_3528: class_1;
                // 822 obf: bootstrap._fyc
                field_2903: number;
                // 822 obf: bootstrap._fyd
                field_2904: number;
                // 822 obf: bootstrap._qlf
                field_4013: boolean;
                // 822 obf: bootstrap._qmz
                field_4019: class_1;
                // 822 obf: bootstrap._qnb
                field_4020: class_1;
                // 822 obf: bootstrap._gjv
                field_532: WebGLBuffer | null;
                // 822 obf: bootstrap._gjw
                field_533: WebGLBuffer | null;
                // 822 obf: bootstrap._qnz
                field_4022: number;
                // 822 obf: bootstrap._qoi
                field_4023: { texture: { method_165: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_6540) {
        if ((field_6576[var1].field_4047[var2] as { field_3528: { method_150: () => unknown }; field_4015: unknown; field_532: WebGLBuffer | null; field_533: WebGLBuffer | null; field_4018: { field_4023: { field_675: unknown } }; }[] & { field_4038: { length: number } }).field_4038.length === 0) {
            (
                field_6576[var1].field_4047[var2] as {
                    field_3528: { method_150: () => unknown };
                    field_4015: unknown;
                    field_532: WebGLBuffer | null;
                    field_533: WebGLBuffer | null;
                    field_4018: { field_4023: { field_675: unknown } };
                }[] & {
                    field_4038: {
                        push: (arg0: {
                            field_2905: {
                                field_1608: number;
                                x: number | undefined;
                                field_1519: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_4021: number[];
                            field_4015: boolean;
                            field_4016: boolean;
                        }) => void;
                    };
                }
            ).field_4038.push({
                field_2905: new Array<{
                    field_1608: number;
                    x: number | undefined;
                    field_1519: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_4021: new Array<number>(0),
                field_4015: true,
                field_4016: false
            });
        }
        const var3 = (
            field_6576[var1].field_4047[var2] as {
                field_3528: { method_150: () => unknown };
                field_4015: unknown;
                field_532: WebGLBuffer | null;
                field_533: WebGLBuffer | null;
                field_4018: { field_4023: { field_675: unknown } };
            }[] & { field_4038: unknown[] }
        ).field_4038[0];
        (method_5041 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_5041)(var3, arg2);
    } else {
        (
            field_6576[var1].field_4047[var2] as {
                field_3528: { method_150: () => unknown };
                field_4015: unknown;
                field_532: WebGLBuffer | null;
                field_533: WebGLBuffer | null;
                field_4018: { field_4023: { field_675: unknown } };
            }[] & {
                field_4038: {
                    push: (arg0: {
                        // 822 obf: bootstrap._qmw
                        field_4004: undefined;
                        // 822 obf: bootstrap._qmp
                        field_2905: {
                            field_1608: number;
                            x: number | undefined;
                            field_1519: number | undefined;
                            y: number;
                            materialRgba: number;
                        }[];
                        // 822 obf: bootstrap._qmr
                        field_4021: number[];
                        // 822 obf: bootstrap._qmt
                        field_4015: boolean;
                        // 822 obf: bootstrap._qmu
                        field_4016: boolean;
                        // 822 obf: bootstrap._qlm
                        field_4014: number;
                        // 822 obf: bootstrap._qmj
                        field_4027: number;
                        // 822 obf: bootstrap._qme
                        field_4028: number;
                        // 822 obf: bootstrap._qmf
                        field_4029: number;
                        // 822 obf: bootstrap._qmg
                        field_4030: number | undefined;
                        // 822 obf: bootstrap._qmi
                        field_4031: number | undefined;
                        // 822 obf: bootstrap._qmk
                        field_4032: number;
                        // 822 obf: bootstrap._qnd
                        field_4033: number;
                        // 822 obf: bootstrap._qnf
                        field_4034: number;
                        // 822 obf: bootstrap._qmx
                        field_4011: {
                            method_2395: () => boolean;
                            method_790: () => unknown;
                            method_2459: () => number;
                            method_2400: () => unknown;
                            method_2401: () => unknown;
                            method_2387: () => unknown;
                            method_3797: () => number;
                            method_3798: () => number;
                            method_3799: () => unknown;
                            method_3800: () => unknown;
                            method_3795: () => number;
                            method_3796: () => number;
                            method_2460: () => unknown;
                        };
                        // 822 obf: bootstrap._qnn
                        field_4012: boolean;
                        // 822 obf: bootstrap._qly
                        field_4017: number;
                        // 822 obf: bootstrap._qog
                        field_4018: boolean;
                        // 822 obf: bootstrap._pqa
                        field_3528: class_1;
                        // 822 obf: bootstrap._fyc
                        field_2903: number;
                        // 822 obf: bootstrap._fyd
                        field_2904: number;
                        // 822 obf: bootstrap._qlf
                        field_4013: boolean;
                        // 822 obf: bootstrap._qmz
                        field_4019: class_1;
                        // 822 obf: bootstrap._qnb
                        field_4020: class_1;
                        // 822 obf: bootstrap._gjv
                        field_532: WebGLBuffer | null;
                        // 822 obf: bootstrap._gjw
                        field_533: WebGLBuffer | null;
                        // 822 obf: bootstrap._qnz
                        field_4022: number;
                        // 822 obf: bootstrap._qoi
                        field_4023: { texture: { method_165: () => unknown } };
                    }) => void;
                };
            }
        ).field_4038.push(arg2);
        if (arg1 === field_6541 && --field_6576[var1].field_4052 === 0) {
            (
                method_5044 as ((
                    arg0: {
                        field_3528: { method_150: () => unknown };
                        field_4015: unknown;
                        field_532: WebGLBuffer | null;
                        field_533: WebGLBuffer | null;
                        field_4018: { field_4023: { field_675: unknown } };
                    }[]
                ) => void) &
                    typeof method_5044
            )(field_6576[var1].field_4047[var2]);
        }
    }
    if (field_6584[arg1!] === undefined) {
        method_5036(arg1, 0);
    }
    if (arg2.field_4004 !== undefined) {
        field_6596.push(arg2.field_4004);
        arg2.field_4004 = undefined;
    }
};

// 822 obf: bootstrap.bks.n
method_5036 = (arg0: number | null | undefined, arg1: number): void => {
    field_6584[arg0!] = field_6583.length;
    field_6583.push({
        type: arg0,
        priority: arg1
    });
    field_6585 = true;
};

// 822 obf: bootstrap.bks.y
method_5037 = (arg0) => {
    if (arg0.field_4014 !== undefined) {
        let var1 = field_6536.method_1505(Js5ConfigGroup_.field_640.field_614, arg0.field_4014);
        if (var1 === null) {
            return null;
        }
        if ((var1 as typeof var1 & { method_2396: () => unknown }).method_2396()) {
            var1 = (
                var1 as typeof var1 & { method_2397: () => number | { method_2458: () => number; method_2410: () => unknown } }
            ).method_2397();
            if (var1 === null) {
                return null;
            }
            if (var1 === undefined || !(var1 as typeof var1 & { method_2395: () => unknown }).method_2395()) {
                return;
            }
        }
        if (!(var1 as typeof var1 & { method_3801: () => unknown }).method_3801()) {
            return undefined;
        }
        (arg0.field_4011 as
            | {
                  method_2395: () => boolean;
                  method_790: () => unknown;
                  method_2459: () => number;
                  method_2400: () => unknown;
                  method_2401: () => unknown;
                  method_2387: () => unknown;
                  method_3797: () => number;
                  method_3798: () => number;
                  method_3799: () => unknown;
                  method_3800: () => unknown;
                  method_3795: () => number;
                  method_3796: () => number;
                  method_2460: () => unknown;
              }
            | number
            | { method_2458: () => number; method_2410: () => unknown }) = var1;
        if ((var1 as typeof var1 & { method_2458: () => number }).method_2458() !== -1) {
            arg0.field_3528 = RGBAImage.method_561((var1 as typeof var1 & { method_2458: () => number }).method_2458()) as {
                method_570: () => unknown;
                method_569: () => unknown;
                method_554: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_3794: () => number }).method_3794() !== -1) {
            arg0.field_4019 = RGBAImage.method_561((var1 as typeof var1 & { method_3794: () => number }).method_3794()) as {
                method_570: () => boolean;
                method_569: () => unknown;
                method_554: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_3802: () => number }).method_3802() !== -1) {
            arg0.field_4020 = RGBAImage.method_561((var1 as typeof var1 & { method_3802: () => number }).method_3802()) as {
                method_570: () => boolean;
                method_554: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_3793: () => unknown }).method_3793()) {
            const var2 = new CoordGrid(0, arg0.field_2903 / MapConstants.field_1133, arg0.field_2904 / MapConstants.field_1133);
            arg0.field_4004 = {
                field_4035: arg0.field_4014,
                field_4036: var2.pack()
            };
        }
        field_6582[(var1 as typeof var1 & { method_2460: number }).method_2460] = true;
        return (var1 as typeof var1 & { method_2460: () => unknown }).method_2460();
    } else if (arg0.field_4017 !== undefined) {
        const var3 = field_6536.method_1505(Js5ConfigGroup_.field_638.field_614, arg0.field_4017);
        if (var3 === null) {
            return null;
        }
        const var4 = (var3 as typeof var3 & { method_2458: () => unknown }).method_2458();
        if (var4 === undefined || var4 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_4037 !== undefined) {
            if (!(var3 as typeof var3 & { method_2410: () => unknown }).method_2410() || (arg0.field_4037.width === 1 && arg0.field_4037.length === 1)) {
                arg0.field_4037 = undefined;
            }
        }
        if (arg0.field_3528 === undefined) {
            arg0.field_3528 = (
                RGBAImage.method_561 as ((arg0: typeof var4) => ReturnType<typeof RGBAImage.method_561>) & typeof RGBAImage.method_561
            )(var4) as { method_570: () => unknown; method_569: () => unknown; method_554: () => unknown };
        }
        if (!arg0.field_3528.method_570()) {
            return null;
        }
        return field_6541;
    } else {
        throw new Error('1480 ');
    }
};

// 822 obf: bootstrap.bks.A
const method_5057 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_6577[arg0];
    const var4 = field_6576[var3].field_4046[field_6540];
    const var5 = (
        field_6576[var3].field_4047[var4] as {
            field_3528: { method_150: () => unknown };
            field_4015: unknown;
            field_532: WebGLBuffer | null;
            field_533: WebGLBuffer | null;
            field_4018: { field_4023: { field_675: unknown } };
        }[] & { field_4038: unknown }
    ).field_4038;
    const var6 = field_6573!.method_2369(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_6573!
            .method_1674()
            .method_1675(
                (var8 as { field_4032: number }).field_4032,
                (var8 as { field_4028: number }).field_4028,
                (var8 as { field_4029: number }).field_4029,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_4033: unknown }).field_4033 = (var8 as { field_4032: unknown }).field_4032;
        var9 = field_6573!
            .method_1674()
            .method_1675(
                (var8 as { field_4032: number }).field_4032,
                (var8 as { field_4030: number }).field_4030,
                (var8 as { field_4031: number }).field_4031,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_4034: unknown }).field_4034 = (var8 as { field_4032: unknown }).field_4032;
    }
};

// 822 obf: bootstrap.bks.ap
method_5038 = (arg0: number, arg1: number, arg2: number): void => {
    field_6560[0] = field_6565[0] * arg0 + field_6565[4] * arg1 + field_6565[8] * arg2 + field_6565[12];
    field_6560[1] = field_6565[1] * arg0 + field_6565[5] * arg1 + field_6565[9] * arg2 + field_6565[13];
    field_6560[3] = field_6565[3] * arg0 + field_6565[7] * arg1 + field_6565[11] * arg2 + field_6565[15];
    field_6556.x = field_6563.x + ((field_6560[0] / field_6560[3] + 1) * field_6563.w) / 2;
    field_6556.y = field_6563.y + ((-field_6560[1] / field_6560[3] + 1) * field_6563.field_538) / 2;
};

// 822 obf: bootstrap.bks.aa
const method_5058 = MapOverlayManager.method_3830;

// 822 obf: bootstrap.bks.aw
const method_5059 = (
    arg0: {
        // 822 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 822 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 822 obf: bootstrap.bks.z
method_5039 = (): void => {
    field_6583.sort(method_5059);
    for (let var1 = 0; var1 < field_6583.length; var1++) {
        field_6584[field_6583[var1].type!] = var1;
    }
};

// 822 obf: bootstrap.bks.b
method_5040 = (): void => {
    const var1 = field_6557.x - field_6563.x;
    const var2 = field_6557.y - field_6563.y;
    for (let var3 = 0; var3 < field_6589.length; var3++) {
        const var4 = field_6589[var3];
        if (var4.field_4013) {
            if (!var4.field_4012) {
                var4.field_4012 = true;
                field_6534.field_1654.method_2999(ClientTriggerType.field_3335, var4.field_4014, var4.field_4011.method_2460(), var1, var2);
            }
            if (var4.field_4012) {
                field_6534.field_1654.method_2999(ClientTriggerType.field_3337, var4.field_4014, var4.field_4011.method_2460(), var1, var2);
            }
        } else if (var4.field_4012) {
            var4.field_4012 = false;
            field_6534.field_1654.method_2999(ClientTriggerType.field_3336, var4.field_4011, var4.field_4011.method_2460(), var1, var2);
        }
    }
};

// 822 obf: bootstrap.bks.aU
method_5041 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_2905.length; var3++) {
        if (arg1.field_4027 !== arg0.field_2905[var3].field_1608) {
            continue;
        }
        const var4 = arg0.field_2905[var3].x;
        const var5 = arg0.field_2905[var3].field_1519;
        if (var1 === undefined) {
            if (arg1.field_4028 === var4 && arg1.field_4029 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_4030 === var4 && arg1.field_4031 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_2905.length;
        (
            arg0.field_2905.push as ((arg0: { x: number; y: number; field_1519: number; materialRgba: number }) => number) &
                typeof arg0.field_2905.push
        )({
            x: arg1.field_4028,
            y: 0,
            field_1519: arg1.field_4029,
            materialRgba: arg1.field_4027
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_2905.length;
        (
            arg0.field_2905.push as ((arg0: {
                x: number | undefined;
                y: number;
                field_1519: number | undefined;
                materialRgba: number;
            }) => number) &
                typeof arg0.field_2905.push
        )({
            x: arg1.field_4030,
            y: 0,
            field_1519: arg1.field_4031,
            materialRgba: arg1.field_4027
        });
    }
    arg0.field_4021.push(var1);
    arg0.field_4021.push(var2);
};

// 822 obf: bootstrap.bks.F
method_5042 = (arg0) => {
    arg0.field_4016 = true;
    if (arg0.field_2905!.length === 0) {
        return;
    }
    arg0.field_532 = field_6538.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_6552 * arg0.field_2905!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_533 = field_6538.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_4021!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_2905!.length; var7++) {
        const var8 = arg0.field_2905![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.field_1519!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_6538.gl.bindBuffer(field_6538.gl.ARRAY_BUFFER, arg0.field_532);
    field_6538.gl.bufferData(field_6538.gl.ARRAY_BUFFER, var1, field_6538.gl.STATIC_DRAW);
    arg0.field_4022 = 0;
    for (let var9 = 0; var9 < arg0.field_4021!.length; var9++) {
        var5[arg0.field_4022++] = arg0.field_4021![var9];
    }
    field_6538.gl.bindBuffer(field_6538.gl.ELEMENT_ARRAY_BUFFER, arg0.field_533);
    field_6538.gl.bufferData(field_6538.gl.ELEMENT_ARRAY_BUFFER, var4, field_6538.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_2905 = undefined;
    arg0.field_4021 = undefined;
};

// 822 obf: bootstrap.bks.X
method_5043 = (arg0): void => {
    field_6538.field_844.method_601();
    const var1 = ShaderManager.getShader(ShaderType.field_468.id, new EffectList([EffectType.field_140]));
    ShaderManager.method_324(var1, true);
    field_6538.gl.lineWidth(1);
    field_6538.gl.bindBuffer(field_6538.gl.ARRAY_BUFFER, arg0.field_532);
    field_6538.gl.bindBuffer(field_6538.gl.ELEMENT_ARRAY_BUFFER, arg0.field_533);
    field_6538.gl.uniformMatrix4fv(var1.method_310(ShaderElement.field_243.id)!, false, field_6565);
    field_6538.gl.vertexAttribPointer(var1.method_312(ShaderElement.field_362.id), 3, field_6538.gl.FLOAT, false, field_6552, 0);
    field_6538.gl.vertexAttribPointer(var1.method_312(ShaderElement.field_364.id), 4, field_6538.gl.UNSIGNED_BYTE, false, field_6552, 12);
    field_6538.gl.drawElements(field_6538.gl.LINES, arg0.field_4022, field_6538.gl.UNSIGNED_SHORT, 0);
    field_6538.method_596();
    field_6538.method_329();
};

// 822 obf: bootstrap.bks.ag
method_5044 = (arg0) => {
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
              // 822 obf: bootstrap._bsj
              field_675: {
                  field_546: number;
                  field_545: number;
                  field_536: number;
                  field_534: number;
                  field_537: number;
                  field_535: number;
                  field_837: unknown;
              }[];
              // 822 obf: bootstrap._qmn
              field_4038: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_4038.length === 0) {
        return;
    }
    const var10 = {
        field_4057: new Array<{
            texture: unknown;
            field_675: {
                field_546: number;
                field_545: number;
                field_536: number;
                field_534: number;
                field_537: number;
                field_535: number;
                field_837: unknown;
            }[];
            field_4038: unknown[];
        }>(0),
        field_4058: new Array<WebGLBuffer | null>(0),
        field_4059: new Array<unknown>(0),
        field_4021: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_4038.length; var11++) {
        const var12:
            | {
                  // 822 obf: bootstrap._pqa
                  field_3528: {
                      method_554: () => number;
                      method_569: () => SpriteAtlasManager;
                      method_150: () => void;
                  };
                  // 822 obf: bootstrap._qlz
                  field_4049: number;
                  // 822 obf: bootstrap._fyc
                  field_2903: number;
                  // 822 obf: bootstrap._fyd
                  field_2904: number;
                  // 822 obf: bootstrap._qmb
                  field_4050: unknown;
              }
            | { field_4018: boolean; field_4023: unknown; field_532: WebGLBuffer | null; field_4022: number } = arg0.field_4038[var11];
        const var13 = (var12 as typeof var12 & { field_3528: { method_554: () => number } }).field_3528.method_554();
        const var14 = (var12 as typeof var12 & { field_3528: { method_569: () => SpriteAtlasManager } }).field_3528.method_569();
        const var15 = var14.method_180();

        for (let var16 = 0; var16 < var10.field_4057.length; var16++) {
            if (var10.field_4057[var16].texture === var15) {
                var9 = var10.field_4057[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_4057.push as ((arg0: { texture: unknown; field_675: {}; field_4038: unknown[] }) => number) &
                    typeof var10.field_4057.push
            )({
                texture: var15,
                field_675: {},
                field_4038: new Array<unknown>(0)
            });
            var9 = var10.field_4057[var10.field_4057.length - 1];
        }
        if (var9.field_675[var13] === undefined) {
            const var17 = var14.method_403(var13);
            (var9.field_675[var13] as
                | {
                      field_546: number;
                      field_545: number;
                      field_536: number;
                      field_534: number;
                      field_537: number;
                      field_535: number;
                      field_837: unknown;
                  }
                | {
                      field_837: {
                          method_554: () => number;
                          method_569: () => SpriteAtlasManager;
                          method_150: () => void;
                      };
                      field_534: number;
                      field_535: number;
                      field_536: number;
                      field_537: number;
                      field_545: unknown;
                      field_546: unknown;
                  }) = {
                field_837: (
                    var12 as typeof var12 & {
                        field_3528:
                            | unknown
                            | {
                                  method_554: () => number;
                                  method_569: () => SpriteAtlasManager;
                                  method_150: () => void;
                              };
                    }
                ).field_3528,
                field_534: var17.field_534 * field_6538.field_844.field_1258,
                field_535: var17.field_535 * field_6538.field_844.field_1258,
                field_536: var17.field_536 * field_6538.field_844.field_1258,
                field_537: var17.field_537 * field_6538.field_844.field_1258,
                field_545: var17.field_545,
                field_546: var17.field_546
            };
        } else {
            (var12 as typeof var12 & { field_3528: { method_150: () => void } }).field_3528.method_150();
        }
        var9.field_4038!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_4057.length; var18++) {
        var9 = var10.field_4057[var18];
        const var19 = new ArrayBuffer(field_6553 * var9.field_4038!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_4038!.length; var24++) {
            const var25:
                | {
                      // 822 obf: bootstrap._pqa
                      field_3528: {
                          method_554: () => number;
                          method_569: () => SpriteAtlasManager;
                          method_150: () => void;
                      };
                      // 822 obf: bootstrap._qlz
                      field_4049: number;
                      // 822 obf: bootstrap._fyc
                      field_2903: number;
                      // 822 obf: bootstrap._fyd
                      field_2904: number;
                      // 822 obf: bootstrap._qmb
                      field_4050: unknown;
                  }
                | { field_4018: boolean; field_4023: unknown; field_532: WebGLBuffer | null; field_4022: number } = var9.field_4038![
                var24
            ] as {
                // 822 obf: bootstrap._pqa
                field_3528: {
                    method_554: () => number;
                    method_569: () => SpriteAtlasManager;
                    method_150: () => void;
                };
                // 822 obf: bootstrap._qlz
                field_4049: number;
                // 822 obf: bootstrap._fyc
                field_2903: number;
                // 822 obf: bootstrap._fyd
                field_2904: number;
                // 822 obf: bootstrap._qmb
                field_4050: unknown;
            };
            const var26 = var25.field_3528.method_554();
            const var27 = (var25.field_4049 & 1) === 1 ? var9.field_675[var26].field_546 : var9.field_675[var26].field_545;
            const var28 = (var25.field_4049 & 1) === 1 ? var9.field_675[var26].field_545 : var9.field_675[var26].field_546;
            const var29 = var25.field_2903;
            const var30 = var25.field_2904 + MapConstants.field_1133 * 2;
            const var31 = var30 - (MapConstants.field_1133 * var28) / 5;
            const var32 = var29 + (MapConstants.field_1133 * var27) / 5;
            const var33 = var25.field_4050 ? var9.field_675[var26].field_536 : var9.field_675[var26].field_534;
            const var34 = var25.field_4050 ? var9.field_675[var26].field_534 : var9.field_675[var26].field_536;

            if (var25.field_4049 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_675[var26].field_537;
                var3 = var5 = var34;
                var8 = var6 = var9.field_675[var26].field_535;
            } else if (var25.field_4049 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_675[var26].field_537;
                var7 = var5 = var34;
                var8 = var2 = var9.field_675[var26].field_535;
            } else if (var25.field_4049 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_675[var26].field_537;
                var1 = var7 = var34;
                var2 = var4 = var9.field_675[var26].field_535;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_675[var26].field_537;
                var1 = var3 = var34;
                var4 = var6 = var9.field_675[var26].field_535;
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
        const var35 = field_6538.gl.createBuffer();
        field_6538.gl.bindBuffer(field_6538.gl.ARRAY_BUFFER, var35);
        field_6538.gl.bufferData(field_6538.gl.ARRAY_BUFFER, var19, field_6538.gl.STATIC_DRAW);
        let var36 = var9.field_4038!.length * 6;
        if (var36 > field_6554) {
            if (field_6555 !== undefined) {
                field_6538.gl.deleteBuffer(field_6555);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_4038!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_6554 = var36;
            field_6555 = field_6538.gl.createBuffer();
            field_6538.gl.bindBuffer(field_6538.gl.ELEMENT_ARRAY_BUFFER, field_6555);
            field_6538.gl.bufferData(field_6538.gl.ELEMENT_ARRAY_BUFFER, var37, field_6538.gl.STATIC_DRAW);
        }
        var10.field_4021.push(var36);
        var10.field_4058.push(var35);
        var9.field_4038 = undefined;
    }
    arg0.field_4038.length = 0;
    for (let var40 = 0; var40 < var10.field_4057.length; var40++) {
        arg0.field_4038.push({
            field_4018: true,
            field_4023: var10.field_4057[var40],
            field_532: var10.field_4058[var40],
            field_4022: var10.field_4021[var40]
        });
    }
};

// 822 obf: bootstrap.bks.aO
method_5045 = (arg0): void => {
    field_6538.field_844.method_601();
    field_6538.setBlendState(true);
    const var1 = ShaderManager.getShader(ShaderType.field_469.id, new EffectList([EffectType.field_124]));
    ShaderManager.method_324(var1, true);
    field_6538.gl.bindBuffer(field_6538.gl.ARRAY_BUFFER, arg0.field_532);
    field_6538.gl.bindBuffer(field_6538.gl.ELEMENT_ARRAY_BUFFER, field_6555!);
    const var2 = field_6538.bindTexture(TextureUnits.field_220, arg0.field_4023.texture.method_165(), field_6538.gl.TEXTURE_2D);
    field_6538.gl.uniform1i(var1.method_310(ShaderElement.field_260.id)!, var2);
    field_6538.gl.uniformMatrix4fv(var1.method_310(ShaderElement.field_243.id)!, false, field_6565);
    field_6538.gl.vertexAttribPointer(var1.method_312(ShaderElement.field_362.id), 3, field_6538.gl.FLOAT, false, field_6553, 0);
    field_6538.gl.vertexAttribPointer(var1.method_312(ShaderElement.field_369.id), 2, field_6538.gl.SHORT, false, field_6553, 12);
    field_6538.gl.drawElements(field_6538.gl.TRIANGLES, arg0.field_4022, field_6538.gl.UNSIGNED_SHORT, 0);
    field_6538.method_596();
    field_6538.method_329();
};

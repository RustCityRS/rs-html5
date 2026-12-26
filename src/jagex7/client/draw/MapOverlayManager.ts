import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_5 } from '../../unidentified/class_5';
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

// 780 obf: bootstrap.yq.af
let method_4588: () => void;
// 780 obf: bootstrap.yq.x
let method_4589: (
    arg0: number | null | undefined,
    arg1: {
        field_3210: number;
        field_3207: {
            method_2165: () => boolean;
            method_773: () => unknown;
            method_2153: () => number;
            method_2160: () => unknown;
            method_2154: () => number;
            method_2155: () => number;
            method_2156: () => unknown;
            method_2157: () => unknown;
            method_2151: () => number;
            method_2152: () => number;
            method_2015: () => unknown;
        };
        field_3208: boolean;
        field_3211: boolean;
        field_3212: boolean;
        field_3213: number;
        field_3214: boolean;
        field_3215: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
        field_3071: number;
        field_3072: number;
        field_3209: boolean;
        field_3216: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
        field_2773: { x: number | undefined; y: number; field_954: number | undefined; materialRgba: number }[] | undefined;
        field_794: WebGLBuffer | null;
        field_795: WebGLBuffer | null;
        field_3217: number[] | undefined;
        field_3218: number;
        field_3219: { texture: { method_573: () => unknown } };
    }[],
    arg2: boolean,
    arg3: boolean
) => void;
// 780 obf: bootstrap.yq.z
let method_4590: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 780 obf: bootstrap.yq.ak
let method_4591: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 780 obf: bootstrap._pvd
        field_2787: undefined;
        // 780 obf: bootstrap._puy
        field_2773: { field_3223: number; x: number | undefined; field_954: number | undefined; y: number; materialRgba: number }[];
        // 780 obf: bootstrap._puz
        field_3217: number[];
        // 780 obf: bootstrap._pva
        field_3211: boolean;
        // 780 obf: bootstrap._pvc
        field_3212: boolean;
        // 780 obf: bootstrap._ptu
        field_3210: number;
        // 780 obf: bootstrap._pup
        field_3224: number;
        // 780 obf: bootstrap._pul
        field_3225: number;
        // 780 obf: bootstrap._pum
        field_3226: number;
        // 780 obf: bootstrap._pun
        field_3227: number | undefined;
        // 780 obf: bootstrap._puo
        field_3228: number | undefined;
        // 780 obf: bootstrap._pur
        field_3229: unknown;
        // 780 obf: bootstrap._pvi
        field_3230: unknown;
        // 780 obf: bootstrap._pvk
        field_3231: unknown;
        // 780 obf: bootstrap._pvf
        field_3207: {
            method_2165: () => boolean;
            method_773: () => unknown;
            method_2153: () => number;
            method_2160: () => unknown;
            method_2154: () => number;
            method_2155: () => number;
            method_2156: () => unknown;
            method_2157: () => unknown;
            method_2151: () => number;
            method_2152: () => number;
            method_2015: () => unknown;
        };
        // 780 obf: bootstrap._pvp
        field_3208: boolean;
        // 780 obf: bootstrap._puf
        field_3213: number;
        // 780 obf: bootstrap._pwi
        field_3214: boolean;
        // 780 obf: bootstrap._pbb
        field_3215: class_5;
        // 780 obf: bootstrap._fso
        field_3071: number;
        // 780 obf: bootstrap._fsq
        field_3072: number;
        // 780 obf: bootstrap._ptp
        field_3209: boolean;
        // 780 obf: bootstrap._pvh
        field_3216: class_5;
        // 780 obf: bootstrap._gcs
        field_794: WebGLBuffer | null;
        // 780 obf: bootstrap._gct
        field_795: WebGLBuffer | null;
        // 780 obf: bootstrap._pwb
        field_3218: number;
        // 780 obf: bootstrap._pwj
        field_3219: { texture: { method_573: () => unknown } };
    }
) => void;
// 780 obf: bootstrap.yq.i
let method_4592: (arg0: number | null | undefined, arg1: number) => void;
// 780 obf: bootstrap.yq.s
let method_4593: (arg0: {
    // 780 obf: bootstrap._ptu
    field_3210: number;
    // 780 obf: bootstrap._pvf
    field_3207: {
        method_2165: () => boolean;
        method_773: () => unknown;
        method_2153: () => number;
        method_2160: () => unknown;
        method_2154: () => number;
        method_2155: () => number;
        method_2156: () => unknown;
        method_2157: () => unknown;
        method_2151: () => number;
        method_2152: () => number;
        method_2015: () => unknown;
    };
    // 780 obf: bootstrap._pbb
    field_3215: { method_932: () => unknown; method_240: () => unknown; method_243: () => unknown };
    // 780 obf: bootstrap._pvh
    field_3216: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
    // 780 obf: bootstrap._fso
    field_3071: number;
    // 780 obf: bootstrap._fsq
    field_3072: number;
    // 780 obf: bootstrap._pvd
    field_2787: { field_3232: number; field_3233: unknown };
    // 780 obf: bootstrap._puf
    field_3213: number;
    // 780 obf: bootstrap._puj
    field_3234: { width: number; length: number } | undefined;
}) => unknown;
// 780 obf: bootstrap.yq.ao
let method_4594: (arg0: number, arg1: number, arg2: number) => void;
// 780 obf: bootstrap.yq.u
let method_4595: () => void;
// 780 obf: bootstrap.yq.b
let method_4596: () => void;
// 780 obf: bootstrap.yq.aT
let method_4597: (
    arg0: {
        // 780 obf: bootstrap._puy
        field_2773: { field_3223: number; x: number | undefined; field_954: number | undefined; y: number; materialRgba: number }[];
        // 780 obf: bootstrap._puz
        field_3217: number[];
    },
    arg1: {
        // 780 obf: bootstrap._pup
        field_3224: number;
        // 780 obf: bootstrap._pul
        field_3225: number;
        // 780 obf: bootstrap._pum
        field_3226: number;
        // 780 obf: bootstrap._pun
        field_3227: number | undefined;
        // 780 obf: bootstrap._puo
        field_3228: number | undefined;
    }
) => void;
// 780 obf: bootstrap.yq.A
let method_4598: (arg0: {
    // 780 obf: bootstrap._pvc
    field_3212: boolean;
    // 780 obf: bootstrap._puy
    field_2773: { x: number | undefined; y: number; field_954: number | undefined; materialRgba: number }[] | undefined;
    // 780 obf: bootstrap._gcs
    field_794: WebGLBuffer | null;
    // 780 obf: bootstrap._gct
    field_795: WebGLBuffer | null;
    // 780 obf: bootstrap._puz
    field_3217: number[] | undefined;
    // 780 obf: bootstrap._pwb
    field_3218: number;
}) => void;
// 780 obf: bootstrap.yq.S
let method_4599: (arg0: {
    // 780 obf: bootstrap._gcs
    field_794: WebGLBuffer | null;
    // 780 obf: bootstrap._gct
    field_795: WebGLBuffer | null;
    // 780 obf: bootstrap._pwb
    field_3218: number;
}) => void;
// 780 obf: bootstrap.yq.ad
let method_4600: (arg0: {
    // 780 obf: bootstrap._puw
    field_3235: { field_3214: boolean; field_3219: unknown; field_794: WebGLBuffer | null; field_3218: number }[];
}) => void;
// 780 obf: bootstrap.yq.aN
let method_4601: (arg0: {
    // 780 obf: bootstrap._gcs
    field_794: WebGLBuffer | null;
    // 780 obf: bootstrap._pwj
    field_3219: { texture: { method_573: () => unknown } };
    // 780 obf: bootstrap._pwb
    field_3218: number;
}) => void;

// Candidate method: _bi = init
// Candidate method: _fqv = setWorld
// Candidate method: _pta = setCategoryPriority
// Candidate method: _ptg = setDisableTextSize
// Candidate method: _pti = getDisableTextSize
// Candidate method: _ptj = setDisableType
// Candidate method: _ptl = getDisableType
// Candidate method: _pwa = findNearestElement

// 780 obf: bootstrap.yq.al
let field_5718: {
    // 780 obf: bootstrap._bwp
    field_1459: unknown;
    // 780 obf: bootstrap._ib
    field_1427: {
        method_1446: (
            arg0: number,
            arg1: number
        ) =>
            | {
                  method_2159: () => unknown;
                  method_2149: () => unknown;
                  method_2150: () => unknown;
                  method_2148: () => unknown;
                  method_2015: () => unknown;
                  method_2165: () => boolean;
                  method_773: () => unknown;
                  method_2153: () => number;
                  method_2160: () => unknown;
                  method_2154: () => number;
                  method_2155: () => number;
                  method_2156: () => unknown;
                  method_2157: () => unknown;
                  method_2151: () => number;
                  method_2152: () => number;
              }
            | MSIType;
    };
    // 780 obf: bootstrap._bo
    js5ResourceProvider: unknown;
    // 780 obf: bootstrap._bk
    field_266: {
        method_1303: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_927: {
            method_1219: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_228: (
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
            method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_1221: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_1218: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1223: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_768: () => void;
            field_1218: number;
        };
        method_986: () => void;
        method_571: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 780 obf: bootstrap._cki
    field_3046: typeof FontProvider;
    // 780 obf: bootstrap._ob
    field_3124: typeof ScriptRunner;
};
// 780 obf: bootstrap.yq.T
let field_5719: unknown;
// 780 obf: bootstrap.yq.P
let field_5720: {
    // 780 obf: bootstrap._elu
    method_1446: (
        arg0: number,
        arg1: number
    ) =>
        | {
              method_2159: () => unknown;
              method_2149: () => unknown;
              method_2150: () => unknown;
              method_2148: () => unknown;
              method_2015: () => unknown;
              method_2165: () => boolean;
              method_773: () => unknown;
              method_2153: () => number;
              method_2160: () => unknown;
              method_2154: () => number;
              method_2155: () => number;
              method_2156: () => unknown;
              method_2157: () => unknown;
              method_2151: () => number;
              method_2152: () => number;
          }
        | MSIType;
};
// 780 obf: bootstrap.yq.W
let field_5721: unknown;
// 780 obf: bootstrap.yq.aa
let field_5722: {
    // 780 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 780 obf: bootstrap._lsp
    field_927: {
        method_1219: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_228: (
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
        method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_1221: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_1218: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_1223: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_768: () => void;
        field_1218: number;
    };

    // 780 obf: bootstrap._luy
    method_986: () => void;

    // 780 obf: bootstrap._lun
    method_571: () => void;

    // 780 obf: bootstrap._ltc
    setBlendState: (arg0: boolean) => void;

    // 780 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 780 obf: bootstrap.yq.p
const field_5723 = 999999;
// 780 obf: bootstrap.yq.am
const field_5724 = 999998;
// 780 obf: bootstrap.yq.at
const field_5725 = 999997;
// 780 obf: bootstrap.yq.g
const field_5726 = 0;
// 780 obf: bootstrap.yq.O
const field_5727 = 1;
// 780 obf: bootstrap.yq.aQ
const field_5728 = 2;
// 780 obf: bootstrap.yq.Y
const field_5729 = 50;
// 780 obf: bootstrap.yq.aF
const field_5730 = 3;
// 780 obf: bootstrap.yq.ac
const field_5731 = 24;
// 780 obf: bootstrap.yq.aj
const field_5732 = 0xffff00;
// 780 obf: bootstrap.yq.f
const field_5733 = 0;
// 780 obf: bootstrap.yq.D
const field_5734 = 96;
// 780 obf: bootstrap.yq.Z
const field_5735 = 5;
// 780 obf: bootstrap.yq.aU
const field_5736 = 1.2;
// 780 obf: bootstrap.yq.q
const field_5737 = 2;

// 780 obf: bootstrap.yq.n
const field_5738 = 16;
// 780 obf: bootstrap.yq.aK
const field_5739 = 16;
// 780 obf: bootstrap.yq.aS
let field_5740 = 0;
// 780 obf: bootstrap.yq.aP
let field_5741: WebGLBuffer | null | undefined = undefined;
// 780 obf: bootstrap.yq.Q
const field_5742 = {
    // 780 obf: bootstrap.yq.x
    x: 0,
    // 780 obf: bootstrap.yq.y
    y: 0
};
// 780 obf: bootstrap.yq.aG
const field_5743 = {
    // 780 obf: bootstrap.yq.x
    x: 0,
    // 780 obf: bootstrap.yq.y
    y: 0
};
// 780 obf: bootstrap.yq.az
const field_5744 = new Float32Array(3);
// 780 obf: bootstrap.yq.aJ
const field_5745 = new Float32Array(3);
// 780 obf: bootstrap.yq.ay
const field_5746 = new Float32Array(4);
// 780 obf: bootstrap.yq.aI
const field_5747 = mat4.method_22();
// 780 obf: bootstrap.yq.ag
const field_5748 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 780 obf: bootstrap.yq.C
const field_5749 = {
    // 780 obf: bootstrap.yq.x
    x: 0,
    // 780 obf: bootstrap.yq.y
    y: 0,
    // 780 obf: bootstrap.yq.w
    w: 0,
    // 780 obf: bootstrap.yq._bwl
    field_1050: 0
};
// 780 obf: bootstrap.yq.ai
const field_5750 = mat4.method_22();
// 780 obf: bootstrap.yq.B
const field_5751 = mat4.method_22();
// 780 obf: bootstrap.yq.aA
const field_5752 = mat4.create();
// 780 obf: bootstrap.yq.K
const field_5753 = new Float32Array(4);
// 780 obf: bootstrap.yq.G
const field_5754 = new Float32Array(4);
// 780 obf: bootstrap.yq.j
const field_5755 = new Array<number>(0);
// 780 obf: bootstrap.yq.k
let field_5756 = false;
// 780 obf: bootstrap.yq.ab
let field_5757 = false;

// 780 obf: bootstrap.yq.t
const field_5758 = undefined;
// 780 obf: bootstrap.yq.ah
let field_5759:
    | {
          // 780 obf: bootstrap._trh
          method_1519: (arg0: number, arg1: number) => unknown;

          // 780 obf: bootstrap._trd
          method_2848: () => number;

          // 780 obf: bootstrap._trf
          method_2849: () => number;

          // 780 obf: bootstrap._trb
          method_2604: () => { field_1494: unknown; field_3074: number }[];

          // 780 obf: bootstrap._tqz
          method_2424: () =>
              { method_2842: (arg0: unknown) => { x: number; field_954: number } } | { method_2843: (arg0: CoordGrid) => unknown };

          // 780 obf: bootstrap._tsh
          method_2850: () => {
              field_3220: MapSquare;
              field_3221: number;
              field_3222: number;
          }[];

          // 780 obf: bootstrap._gyx
          method_1438: () =>
              | { method_1439: (arg0: unknown, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
              | {
                    method_1439: (
                        arg0: unknown,
                        arg1: number | undefined,
                        arg2: number | undefined,
                        arg3: boolean,
                        arg4: boolean
                    ) => number;
                };
      }
    | undefined = undefined;
// 780 obf: bootstrap.yq.M
let field_5760: number | undefined = undefined;
// 780 obf: bootstrap.yq.H
const field_5761 = new Array<{
    // 780 obf: bootstrap._pts
    field_3240: number | undefined;
    // 780 obf: bootstrap._ptt
    field_3245: {
        field_3213: number;
        field_3210: number;
        field_3207: {
            method_2165: () => boolean;
            method_773: () => unknown;
            method_2153: () => number;
            method_2160: () => unknown;
            method_2154: () => number;
            method_2155: () => number;
            method_2156: () => unknown;
            method_2157: () => unknown;
            method_2151: () => number;
            method_2152: () => number;
            method_2015: () => unknown;
        };
        field_3215: class_5;
        field_3216: class_5;
        field_3071: number;
        field_3072: number;
        field_2787: { field_3232: number; field_3233: unknown };
        field_3234: { width: number; length: number } | undefined;
    };
}>(0);
// 780 obf: bootstrap.yq.ar
const field_5762 = new Array<{
    // 780 obf: bootstrap._fpt
    field_1398: number;
    // 780 obf: bootstrap._pud
    field_3246: number;
    // 780 obf: bootstrap._ptz
    field_3241: number[];
    // 780 obf: bootstrap._pty
    field_3242: {
        field_3215: { method_607: () => unknown };
        field_3211: unknown;
        field_794: WebGLBuffer | null;
        field_795: WebGLBuffer | null;
        field_3214: { field_3219: { field_1065: unknown } };
    }[][];
    // 780 obf: bootstrap._pts
    field_3240: number | undefined;
    // 780 obf: bootstrap._ptw
    field_3247: number;
    // 780 obf: bootstrap._ptx
    field_3248: number;
    // 780 obf: bootstrap._pua
    field_3249: boolean;
    // 780 obf: bootstrap._pto
    field_3239: boolean;
}>(0);
// 780 obf: bootstrap.yq.U
let field_5763: Record<number, number> = {};
// 780 obf: bootstrap.yq.aM
let field_5764 = true;

// 780 obf: bootstrap.yq.aR
// 780 obf: bootstrap.yq
export class MapOverlayManager {
    // 780 obf: bootstrap.yq.av
    static readonly #field_5765: Record<number, boolean> = {};

    private constructor() {}

    // 780 obf: bootstrap.yq._psk
    static readonly field_3236: number = 0;

    // 780 obf: bootstrap.yq._psm
    static readonly field_3237: number = 1;

    // 780 obf: bootstrap.yq._psn
    static readonly field_3238: number = 2;

    // 780 obf: bootstrap.yq._bkc
    static method_932(): boolean {
        return field_5756 && field_5757;
    }

    // 780 obf: bootstrap.yq._pso
    static method_2853(arg0: boolean): void {
        field_5764 = arg0;
    }

    // 780 obf: bootstrap.yq._psq
    static method_2854(): boolean {
        return field_5764;
    }

    // 780 obf: bootstrap.yq.aq
    // 780 obf: bootstrap.yq._psu
    static method_2855(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_5765[arg0] = arg1;
    }

    // 780 obf: bootstrap.yq._psw
    static method_2856(arg0: number): boolean {
        if (MapOverlayManager.#field_5765[arg0] === undefined || MapOverlayManager.#field_5765[arg0] === true) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.yq._psy
    static method_2857(arg0: number, arg1: boolean): void {
        field_5767[arg0] = arg1;
    }

    // 780 obf: bootstrap.yq._psz
    static method_2858(arg0: number | null | undefined): boolean {
        if (field_5767[arg0!] === undefined || field_5767[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.yq._pta
    static method_2859(arg0: number, arg1: number): void {
        if (field_5770[arg0] === undefined) {
            method_4592(arg0, arg1);
        } else {
            field_5769[field_5770[arg0]].priority = arg1;
        }
    }

    // 780 obf: bootstrap.yq._ptb
    static method_2860(arg0: number): number {
        if (field_5770[arg0] === undefined) {
            throw new Error('1337 ');
        }
        return field_5769[field_5770[arg0]].priority;
    }

    // 780 obf: bootstrap.yq._ptc
    static method_2861(arg0: unknown): void {
        field_5772 = arg0;
    }

    // 780 obf: bootstrap.yq._ptd
    static method_2862(arg0: unknown): void {
        field_5773 = arg0;
    }

    // 780 obf: bootstrap.yq._pte
    static method_2863(arg0: unknown): void {
        field_5774 = arg0;
    }

    // 780 obf: bootstrap.yq._ptg
    static method_2864(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_3236) {
            field_5782 = arg1;
        } else if (arg0 === MapOverlayManager.field_3237) {
            field_5783 = arg1;
        } else if (arg0 === MapOverlayManager.field_3238) {
            field_5784 = arg1;
        }
    }

    // 780 obf: bootstrap.yq._pti
    static method_2865(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_3236) {
            return field_5782;
        } else if (arg0 === MapOverlayManager.field_3237) {
            return field_5783;
        } else if (arg0 === MapOverlayManager.field_3238) {
            return field_5784;
        }
    }

    // 780 obf: bootstrap.yq._ptj
    static method_2866(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_5726) {
            MapOverlayManager.method_2857(field_5723, !arg1);
        } else if (arg0 === field_5727) {
            MapOverlayManager.method_2857(field_5724, !arg1);
        } else if (arg0 === field_5728) {
            MapOverlayManager.method_2857(field_5725, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 780 obf: bootstrap.yq._ptl
    static method_2867(arg0: number): boolean | undefined {
        if (arg0 === field_5726) {
            return !MapOverlayManager.method_2858(field_5723);
        } else if (arg0 === field_5727) {
            return !MapOverlayManager.method_2858(field_5724);
        } else if (arg0 === field_5728) {
            return !MapOverlayManager.method_2858(field_5725);
        } else {
            return undefined;
        }
    }

    // 780 obf: bootstrap.yq._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: number
            ) =>
                | {
                      method_2159: () => unknown;
                      method_2149: () => unknown;
                      method_2150: () => unknown;
                      method_2148: () => unknown;
                      method_2015: () => unknown;
                      method_2165: () => boolean;
                      method_773: () => unknown;
                      method_2153: () => number;
                      method_2160: () => unknown;
                      method_2154: () => number;
                      method_2155: () => number;
                      method_2156: () => unknown;
                      method_2157: () => unknown;
                      method_2151: () => number;
                      method_2152: () => number;
                  }
                | MSIType;
        };
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._bk
        field_266: {
            method_1303: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_927: {
                method_1219: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_228: (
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
                method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_1221: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_1218: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_1223: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_768: () => void;
                field_1218: number;
            };
            method_986: () => void;
            method_571: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 780 obf: bootstrap._cki
        field_3046: typeof FontProvider;
        // 780 obf: bootstrap._ob
        field_3124: typeof ScriptRunner;
    }): void {
        field_5718 = arg0;
        field_5719 = field_5718.field_1459;
        field_5720 = field_5718.field_1427;
        field_5721 = field_5718.js5ResourceProvider;
        field_5722 = field_5718.field_266;
        method_4592(field_5724, -3);
        method_4592(field_5725, -2);
        method_4592(field_5723, -1);
        field_5771 = true;
        RGBAImage.method_930(method_4606);
    }

    // 780 obf: bootstrap.yq._can
    static method_1549(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (arg2) {
            method_4588();
        }
    }

    // 780 obf: bootstrap.yq._ptm
    static method_2868(): void {
        for (let var1 = 0; var1 < field_5762.length; var1++) {
            const var2 = field_5762[var1];
            for (let var3 = 0; var3 < var2.field_3242.length; var3++) {
                const var4 = var2.field_3242[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_3215 !== undefined) {
                        var6.field_3215.method_607();
                    }
                    if (var6.field_3211 !== undefined) {
                        field_5722.gl.deleteBuffer(var6.field_794);
                        field_5722.gl.deleteBuffer(var6.field_795);
                    }
                    if (var6.field_3214 !== undefined) {
                        field_5722.gl.deleteBuffer(var6.field_794);
                        for (let var7 = 0; var7 < (var6.field_3214.field_3219.field_1065 as { length: number }).length; var7++) {
                            (var6.field_3214.field_3219.field_1065 as { method_607: () => void }[])[var7].method_607();
                        }
                    }
                }
            }
        }
        field_5722.gl.deleteBuffer(field_5741!);
        field_5741 = undefined;
        field_5740 = 0;
        field_5763 = {};
        field_5762.length = 0;
        field_5767.length = 0;
        field_5761.length = 0;
        field_5755.length = 0;
        field_5759 = undefined;
        field_5760 = undefined;
        field_5756 = false;
        field_5757 = false;
        field_5780 = 0;
        field_5781.length = 0;
    }

    // 780 obf: bootstrap.yq._ij
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap.w
            w: number;
            // 780 obf: bootstrap._bwl
            field_1050: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_5756 || field_5762.length === 0) {
            return;
        }
        field_5757 = true;
        field_5775.length = 0;
        field_5749.x = arg2.x;
        field_5749.y = arg2.y;
        field_5749.w = arg2.w;
        field_5749.field_1050 = arg2.field_1050;
        field_5743.x = arg3;
        field_5743.y = arg4;
        mat4.set(arg1.method_2846(), field_5750);
        mat4.set(arg1.method_2847(), field_5751);
        const var1 = 0;
        for (let var2 = 0; var2 < field_5762.length; var2++) {
            const var3: {
                // 780 obf: bootstrap._pto
                field_3239: boolean;
                // 780 obf: bootstrap._pts
                field_3240: number | undefined;
                // 780 obf: bootstrap._ptz
                field_3241: number[];
                // 780 obf: bootstrap._pty
                field_3242: {
                    field_3215: { method_607: () => unknown };
                    field_3211: unknown;
                    field_794: WebGLBuffer | null;
                    field_795: WebGLBuffer | null;
                    field_3214: { field_3219: { field_1065: unknown } };
                }[][];
            } = field_5762[var2];
            var3.field_3239 = false;
            if (var3.field_3240 !== field_5760) {
                const var4 = (var3.field_3240! >> 8) & 255;
                const var5 = var3.field_3240! & 255;
                const var6 = field_5759!.method_1519(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { method_1100: () => { method_1541: (arg0: number) => unknown } }).method_1100().method_1541(1) !== arg0) {
                    var3.field_3239 = true;
                }
            }
        }
        if (field_5771) {
            method_4595();
            field_5771 = false;
        }
        for (let var7 = 0; var7 < field_5769.length; var7++) {
            const var8 = field_5769[var7].type;
            const var9 = field_5777 === var8;
            for (let var10 = 0; var10 < field_5762.length; var10++) {
                const var11: {
                    // 780 obf: bootstrap._pto
                    field_3239: boolean;
                    // 780 obf: bootstrap._pts
                    field_3240: number | undefined;
                    // 780 obf: bootstrap._ptz
                    field_3241: number[];
                    // 780 obf: bootstrap._pty
                    field_3242: {
                        field_3215: { method_607: () => unknown };
                        field_3211: unknown;
                        field_794: WebGLBuffer | null;
                        field_795: WebGLBuffer | null;
                        field_3214: { field_3219: { field_1065: unknown } };
                    }[][];
                } = field_5762[var10];
                const var12 = var11.field_3241[var8!];
                if (var12 !== undefined) {
                    method_4589(
                        var8,
                        (
                            var11.field_3242[var12] as {
                                field_3215: { method_607: () => unknown };
                                field_3211: unknown;
                                field_794: WebGLBuffer | null;
                                field_795: WebGLBuffer | null;
                                field_3214: { field_3219: { field_1065: unknown } };
                            }[] & {
                                field_3235: {
                                    field_3210: number;
                                    field_3207: {
                                        method_2165: () => boolean;
                                        method_773: () => unknown;
                                        method_2153: () => number;
                                        method_2160: () => unknown;
                                        method_2154: () => number;
                                        method_2155: () => number;
                                        method_2156: () => unknown;
                                        method_2157: () => unknown;
                                        method_2151: () => number;
                                        method_2152: () => number;
                                        method_2015: () => unknown;
                                    };
                                    field_3208: boolean;
                                    field_3211: boolean;
                                    field_3212: boolean;
                                    field_3213: number;
                                    field_3214: boolean;
                                    field_3215: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
                                    field_3071: number;
                                    field_3072: number;
                                    field_3209: boolean;
                                    field_3216: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
                                    field_2773:
                                        | { x: number | undefined; y: number; field_954: number | undefined; materialRgba: number }[]
                                        | undefined;
                                    field_794: WebGLBuffer | null;
                                    field_795: WebGLBuffer | null;
                                    field_3217: number[] | undefined;
                                    field_3218: number;
                                    field_3219: { texture: { method_573: () => unknown } };
                                }[];
                            }
                        ).field_3235,
                        var11.field_3239,
                        var9
                    );
                }
            }
        }
        field_5718.field_266.method_1303('MapOverlayManager end');
    }

    // 780 obf: bootstrap.yq._fqv
    static method_1399(arg0: {
        // 780 obf: bootstrap._trh
        method_1519: (arg0: number, arg1: number) => MapSquare | undefined;

        // 780 obf: bootstrap._trd
        method_2848: () => number;

        // 780 obf: bootstrap._trf
        method_2849: () => number;

        // 780 obf: bootstrap._trb
        method_2604: () => { field_1494: unknown; field_3074: number }[];

        // 780 obf: bootstrap._tqz
        method_2424: () =>
            { method_2842: (arg0: unknown) => { x: number; field_954: number } } | { method_2843: (arg0: CoordGrid) => unknown };

        // 780 obf: bootstrap._tsh
        method_2850: () => {
            field_3220: MapSquare;
            field_3221: number;
            field_3222: number;
        }[];

        // 780 obf: bootstrap._gyx
        method_1438: () =>
            | { method_1439: (arg0: unknown, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1439: (arg0: unknown, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_4588();
        field_5759 = arg0;
        field_5760 = ((field_5759.method_2848() + 1) << 8) | (field_5759.method_2849() + 1);
        method_4590(field_5760, LODLevel.field_540);
    }

    // 780 obf: bootstrap.yq._rn
    static method_567(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_5759 === undefined) {
            return;
        }
        if (!field_5756 && !method_4612()) {
            return;
        }
        const var3 = field_5759.method_2850();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_3220;
            const var7 = ((var6.method_2851() as number) << 8) | (var6.method_2852() as number);
            let var8 = false;
            if (field_5763[var7] !== undefined) {
                field_5762[field_5763[var7]].field_1398 = var6.method_1400();
            } else {
                const var9 = var6.method_2610();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_2611();
                if (var10 === null) {
                    continue;
                }
                method_4590(var7, var6.method_1400(), var5.field_3221, var5.field_3222);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_3221 + var12.x * MapConstants.field_937;
                    let var14 = var5.field_3222 + var12.field_954 * MapConstants.field_937;
                    const var15 = (var12 as { field_2585: { method_1942: () => unknown } }).field_2585.method_1942();
                    if (var15 !== -1) {
                        field_5762[field_5763[var7]].field_3246++;
                        let var16 = 0;
                        if ((var12 as { field_2585: { method_1943: () => unknown } }).field_2585.method_1943()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { field_2585: { method_1944: () => unknown } }).field_2585.method_1944() as number)) &
                                3;
                        }
                        (
                            field_5761.push as ((arg0: {
                                field_3240: number;
                                field_3245: {
                                    field_3071: number;
                                    field_3072: number;
                                    field_3213: unknown;
                                    field_3243: number;
                                    field_3244: unknown;
                                    field_3234: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_5761.push
                        )({
                            field_3240: var7,
                            field_3245: {
                                field_3071: var13,
                                field_3072: var14,
                                field_3213: var15,
                                field_3243: var16,
                                field_3244: (var12 as { field_2585: { method_1945: () => unknown } }).field_2585.method_1945(),
                                field_3234: {
                                    width: (var12 as { field_2585: { method_1916: () => number } }).field_2585.method_1916(),
                                    length: (var12 as { field_2585: { method_1917: () => number } }).field_2585.method_1917()
                                }
                            }
                        });
                    } else {
                        let var17 = 0xffffffff;
                        if ((var12 as { field_2585: { method_1936: () => unknown } }).field_2585.method_1936()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.field_1498 === LocShape.field_1511 || var12.field_1498 === LocShape.field_1513) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.field_937;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.field_937;
                                var2 = var14 = var14 + MapConstants.field_937;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_937;
                                var2 = var14 + MapConstants.field_937;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.field_937;
                                var2 = var14;
                            }

                            (method_4591 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4591)(var7, field_5724, {
                                field_3225: var13,
                                field_3226: var14,
                                field_3227: var1,
                                field_3228: var2,
                                field_3224: var17,
                                field_3229: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_1498 === LocShape.field_1514) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.field_937;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_937;
                                var2 = var14 = var14 + MapConstants.field_937;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.field_937;
                            }

                            (method_4591 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4591)(var7, field_5724, {
                                field_3225: var13,
                                field_3226: var14,
                                field_3227: var1,
                                field_3228: var2,
                                field_3224: var17,
                                field_3229: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_1498 === LocShape.field_1515) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.field_937;
                                var2 = var14 + MapConstants.field_937;
                            } else {
                                var1 = var13 + MapConstants.field_937;
                                var2 = var14;
                                var14 += MapConstants.field_937;
                            }
                            (method_4591 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4591)(var7, field_5724, {
                                field_3225: var13,
                                field_3226: var14,
                                field_3227: var1,
                                field_3228: var2,
                                field_3224: var17,
                                field_3229: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { field_2585: { method_1941: () => unknown } }).field_2585.method_1941();
                    if (var18 !== -1) {
                        (field_5761.push as ((arg0: unknown) => number) & typeof field_5761.push)({
                            field_3240: var7,
                            field_3245: {
                                field_3071: var13,
                                field_3072: var14,
                                field_3210: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_5761.length !== 0) {
            for (let var19 = 0; var19 < field_5761.length; var19++) {
                const var20 = field_5761[var19];
                let var21 = method_4593(var20.field_3245);
                if (var21 === null) {
                    continue;
                }
                field_5761.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_5723;
                }
                if (var21 !== undefined) {
                    (method_4591 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_4591)(
                        var20.field_3240,
                        var21,
                        var20.field_3245
                    );
                } else if (var20.field_3245.field_3213 !== undefined) {
                    const var22 = field_5763[var20.field_3240!];
                    if (--field_5762[var22].field_3246 === 0) {
                        const var23 = field_5762[var22].field_3241[field_5725];
                        const var24 = field_5762[var22].field_3242[var23];
                        if (var24 !== undefined) {
                            (method_4600 as ((arg0: typeof var24) => void) & typeof method_4600)(var24);
                        }
                    }
                }
            }
        }
        method_4596();
        if (field_5778 > 0) {
            field_5779--;
            if (field_5779 === 0) {
                field_5778--;
                field_5779 = field_5729;
            }
        } else {
            field_5777 = undefined;
            field_5776 = undefined;
        }
    }

    // 780 obf: bootstrap.yq._pvl
    static method_2869(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_5744[0] = arg0;
        field_5744[1] = arg1;
        field_5744[2] = arg2;
        (
            ScreenSpace.method_2844 as ((arg0: typeof field_5744, arg1: typeof field_5759) => ReturnType<typeof ScreenSpace.method_2844>) &
                typeof ScreenSpace.method_2844
        )(field_5744, field_5759);
        return {
            x: field_5749.x + ((field_5744[0] + 1) * field_5749.w) / 2,
            y: field_5749.y + ((field_5744[1] + 1) * field_5749.field_1050) / 2
        };
    }

    // 780 obf: bootstrap.yq._pvm
    static method_2870(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_5749.field_1050 - arg1;
        mat4.set(field_5751, field_5752);
        const var1 = mat4.inverse(field_5752);
        if (var1 === null) {
            return undefined;
        }
        field_5754[0] = field_5753[0] = (2 * arg0) / field_5749.w - 1;
        field_5754[1] = field_5753[1] = (2 * arg1) / field_5749.field_1050 - 1;
        field_5754[3] = field_5753[3] = 1;
        field_5754[2] = 1;
        field_5753[2] = -1;
        mat4.method_35(field_5752, field_5753);
        mat4.method_35(field_5752, field_5754);
        field_5753[0] /= field_5753[3];
        field_5753[1] /= field_5753[3];
        field_5753[2] /= field_5753[3];
        field_5754[0] /= field_5754[3];
        field_5754[1] /= field_5754[3];
        field_5754[2] /= field_5754[3];
        vec3.normalize(
            (
                vec3.method_23 as ((arg0: typeof field_5753, arg1: typeof field_5754, arg2: typeof field_5744) => number[]) &
                    typeof vec3.method_23
            )(field_5753, field_5754, field_5744)
        );
        const var2 = field_5753[1] / field_5744[1];
        (vec3.scale as ((arg0: typeof field_5744, arg1: number) => number[]) & typeof vec3.scale)(field_5744, var2);
        (vec3.add as ((arg0: typeof field_5753, arg1: typeof field_5744) => unknown[]) & typeof vec3.add)(field_5753, field_5744);
        return CoordFine(0, field_5753[0], field_5753[1], field_5753[2]);
    }

    // 780 obf: bootstrap.yq._pvo
    static method_2679(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_4614(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_5759!.method_2424() as (
                { method_2842: (arg0: unknown) => { x: number; field_954: number } } | { method_2843: (arg0: CoordGrid) => unknown }
            ) & {
                method_2843: (arg0: CoordGrid) => unknown;
            }
        ).method_2843(new CoordGrid(var1));
    }

    // 780 obf: bootstrap.yq._pvr
    static method_2871(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_5775.length; var1++) {
            const var2 = field_5775[var1];
            if (var2.field_3208 && var2.field_3207 !== undefined) {
                (arg2[arg2.length] as number | { method_2015: () => unknown }) = var2.field_3207;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.yq._pvt
    static method_2872(arg0: number): void {
        field_5776 = arg0;
        field_5777 = undefined;
        field_5778 = field_5730;
        field_5779 = field_5729;
    }

    // 780 obf: bootstrap.yq._pvv
    static method_2873(arg0: number): void {
        field_5776 = undefined;
        field_5777 = arg0;
        field_5778 = field_5730;
        field_5779 = field_5729;
    }

    // 780 obf: bootstrap.yq._pvx
    static method_2874(): undefined {
        field_5780 = 0;
        return MapOverlayManager.method_2875();
    }

    // 780 obf: bootstrap.yq._pvz
    static method_2875(): undefined {
        return field_5781[field_5780++];
    }

    // 780 obf: bootstrap.yq._pwa
    static method_2876(
        arg0: {
            // 780 obf: bootstrap._hc
            method_181: () => unknown;

            // 780 obf: bootstrap._kqj
            method_2015: () => unknown;
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 780 obf: bootstrap._ptu
                  field_3210: number;
                  // 780 obf: bootstrap._fso
                  field_3071: number;
                  // 780 obf: bootstrap._fsq
                  field_3072: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_181();
        const var3 = arg0.method_2015();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_5759!.method_2424() as (
                { method_2842: (arg0: unknown) => { x: number; field_954: number } } | { method_2843: (arg0: CoordGrid) => unknown }
            ) & {
                method_2842: (arg0: unknown) => unknown;
            }
        ).method_2842(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.field_937;
        const var7 = (var5 as { field_954: number }).field_954 * MapConstants.field_937;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_5762.length; var9++) {
            const var10 = field_5762[var9];
            const var11 = var10.field_3241[(globalThis as typeof globalThis & { field_3250: number }).field_3250];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_3242[var11] as {
                        field_3215: { method_607: () => unknown };
                        field_3211: unknown;
                        field_794: WebGLBuffer | null;
                        field_795: WebGLBuffer | null;
                        field_3214: { field_3219: { field_1065: unknown } };
                    }[] & { field_3235: unknown }
                ).field_3235;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 780 obf: bootstrap._ptu
                                  field_3210: number;
                                  // 780 obf: bootstrap._fso
                                  field_3071: number;
                                  // 780 obf: bootstrap._fsq
                                  field_3072: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_3210 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_3071) * (var6 - var1!.field_3071) + (var7 - var1!.field_3072) * (var7 - var1!.field_3072);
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
            return new CoordGrid(0, var1!.field_3071 / MapConstants.field_937, var1!.field_3072 / MapConstants.field_937);
        }
    }
}

// 780 obf: bootstrap.yq.ap
const method_4603 = MapOverlayManager.method_2856;
// 780 obf: bootstrap.yq.aD
const field_5767: {
    [index: number]: boolean | undefined;
    // 780 obf: bootstrap.length
    length?: number;
} = {};

// 780 obf: bootstrap.yq.an
const method_4604 = MapOverlayManager.method_2858;
// 780 obf: bootstrap.yq.au
const field_5768: Record<number, boolean> = {};

// 780 obf: bootstrap.yq.N
const method_4605 = (arg0: number | null | undefined): boolean => {
    if (field_5768[arg0!] === undefined || field_5768[arg0!] === false) {
        return false;
    }
    return true;
};
// 780 obf: bootstrap.yq.R
const field_5769 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 780 obf: bootstrap.yq.aL
const field_5770: Record<number, number> = {};
// 780 obf: bootstrap.yq.c
let field_5771 = false;

// 780 obf: bootstrap.yq.I
let field_5772: unknown = undefined;
// 780 obf: bootstrap.yq.aC
let field_5773: unknown = undefined;
// 780 obf: bootstrap.yq.aw
let field_5774: unknown = undefined;

// 780 obf: bootstrap.yq.a
const field_5775 = new Array<{ field_3209: boolean; field_3208: boolean; field_3210: number; field_3207: { method_2015: () => unknown } }>(
    0
);
// 780 obf: bootstrap.yq.aB
let field_5776: number | undefined = undefined;
// 780 obf: bootstrap.yq.e
let field_5777: number | undefined = undefined;
// 780 obf: bootstrap.yq.aH
let field_5778 = 0;
// 780 obf: bootstrap.yq.F
let field_5779 = 0;
// 780 obf: bootstrap.yq.X
let field_5780 = 0;
// 780 obf: bootstrap.yq.E
const field_5781 = new Array<undefined>(0);
// 780 obf: bootstrap.yq.aO
let field_5782 = false;
// 780 obf: bootstrap.yq.h
let field_5783 = false;
// 780 obf: bootstrap.yq.y
let field_5784 = false;

// 780 obf: bootstrap.yq.aE
const method_4606 = () => {
    if (field_5759 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 780 obf: bootstrap.yq.ae
const method_4607 = MapOverlayManager.method_7;

// 780 obf: bootstrap.yq.af
method_4588 = MapOverlayManager.method_2868;

// 780 obf: bootstrap.yq.J
const method_4608 = MapOverlayManager.mainDraw;

// 780 obf: bootstrap.yq.x
method_4589 = (
    arg0: number | null | undefined,
    arg1: {
        field_3210: number;
        field_3207: {
            method_2165: () => boolean;
            method_773: () => unknown;
            method_2153: () => number;
            method_2160: () => unknown;
            method_2154: () => number;
            method_2155: () => number;
            method_2156: () => unknown;
            method_2157: () => unknown;
            method_2151: () => number;
            method_2152: () => number;
            method_2015: () => unknown;
        };
        field_3208: boolean;
        field_3211: boolean;
        field_3212: boolean;
        field_3213: number;
        field_3214: boolean;
        field_3215: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
        field_3071: number;
        field_3072: number;
        field_3209: boolean;
        field_3216: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
        field_2773: { x: number | undefined; y: number; field_954: number | undefined; materialRgba: number }[] | undefined;
        field_794: WebGLBuffer | null;
        field_795: WebGLBuffer | null;
        field_3217: number[] | undefined;
        field_3218: number;
        field_3219: { texture: { method_573: () => unknown } };
    }[],
    arg2: boolean,
    arg3: boolean
) => {
    if (!arg2 && !method_4604(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_5764 && !(arg0 === field_5724 || arg0 === field_5725)) {
        arg2 = true;
    }
    if (arg2 && !method_4605(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_4609(var2);
        if (arg2 || !var3) {
            method_4610(var2);
        } else if (var3) {
            if (!arg3 && field_5776 !== undefined && field_5776 === var2.field_3210) {
                arg3 = true;
            }
            method_4611(var2, arg3);
        }
    }
};

// 780 obf: bootstrap.yq.L
const method_4609 = (arg0: {
    // 780 obf: bootstrap._pvf
    field_3207: {
        method_2165: () => boolean;
        method_773: () => unknown;
        method_2153: () => number;
        method_2160: () => unknown;
        method_2154: () => number;
        method_2155: () => number;
        method_2156: () => unknown;
        method_2157: () => unknown;
        method_2151: () => number;
        method_2152: () => number;
        method_2015: () => unknown;
    };
}): boolean => {
    if (arg0.field_3207 !== undefined) {
        if (!(method_4603 as ((arg0: { method_2165: () => boolean; method_773: () => unknown; method_2153: () => number; method_2160: () => unknown; method_2154: () => number; method_2155: () => number; method_2156: () => unknown; method_2157: () => unknown; method_2151: () => number; method_2152: () => number; method_2015: () => unknown; }) => boolean) & typeof method_4603)(arg0.field_3207)) {
            return false;
        }
        if (arg0.field_3207.method_2165() === true) {
            if (arg0.field_3207.method_773() !== undefined) {
                if (arg0.field_3207.method_2153() === MapOverlayManager.field_3236 && field_5782) {
                    return false;
                } else if (arg0.field_3207.method_2153() === MapOverlayManager.field_3237 && field_5783) {
                    return false;
                } else if (arg0.field_3207.method_2153() === MapOverlayManager.field_3238 && field_5784) {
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

// 780 obf: bootstrap.yq.m
const method_4610 = (arg0: {
    // 780 obf: bootstrap._pvp
    field_3208: boolean;
    // 780 obf: bootstrap._ptp
    field_3209: boolean;
    // 780 obf: bootstrap._ptu
    field_3210: number;
    // 780 obf: bootstrap._pvf
    field_3207: { method_2015: () => unknown };
}): void => {
    if (arg0.field_3208) {
        field_5775[field_5775.length] = arg0;
    }
};

// 780 obf: bootstrap.yq.V
const method_4611 = (
    arg0: {
        // 780 obf: bootstrap._pva
        field_3211: boolean;
        // 780 obf: bootstrap._pvc
        field_3212: boolean;
        // 780 obf: bootstrap._puf
        field_3213: number;
        // 780 obf: bootstrap._pwi
        field_3214: boolean;
        // 780 obf: bootstrap._pbb
        field_3215: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
        // 780 obf: bootstrap._ptu
        field_3210: number;
        // 780 obf: bootstrap._fso
        field_3071: number;
        // 780 obf: bootstrap._fsq
        field_3072: number;
        // 780 obf: bootstrap._ptp
        field_3209: boolean;
        // 780 obf: bootstrap._pvh
        field_3216: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
        // 780 obf: bootstrap._pvf
        field_3207: {
            method_773: () => unknown;
            method_2160: () => unknown;
            method_2154: () => number;
            method_2155: () => number;
            method_2153: () => number;
            method_2156: () => unknown;
            method_2157: () => unknown;
            method_2151: () => number;
            method_2152: () => number;
            method_2015: () => unknown;
        };
        // 780 obf: bootstrap._pvp
        field_3208: boolean;
        // 780 obf: bootstrap._puy
        field_2773: { x: number | undefined; y: number; field_954: number | undefined; materialRgba: number }[] | undefined;
        // 780 obf: bootstrap._gcs
        field_794: WebGLBuffer | null;
        // 780 obf: bootstrap._gct
        field_795: WebGLBuffer | null;
        // 780 obf: bootstrap._puz
        field_3217: number[] | undefined;
        // 780 obf: bootstrap._pwb
        field_3218: number;
        // 780 obf: bootstrap._pwj
        field_3219: { texture: { method_573: () => unknown } };
    },
    arg1: boolean
) => {
    if (arg0.field_3211 !== undefined) {
        if (!arg0.field_3212) {
            method_4598(arg0);
        }
        method_4599(arg0);
        return;
    }
    if (arg0.field_3213 !== undefined) {
        return;
    }
    if (arg0.field_3214 !== undefined) {
        method_4601(arg0);
        return;
    }
    let var1 = 0;
    if (arg0.field_3215 !== undefined && arg0.field_3215.method_932()) {
        if (arg0.field_3210 !== undefined) {
            method_4594(arg0.field_3071, 0, arg0.field_3072);
            let var2 = arg0.field_3215.method_240();
            let var3 = (var2 as { method_241: (arg0: unknown) => unknown }).method_241(arg0.field_3215.method_243());
            const var4 =
                field_5742.x - (var3 as { field_1057: number }).field_1057 / 2 + (var3 as { field_1053: { left: number } }).field_1053.left;
            const var5 =
                field_5742.y - (var3 as { field_1058: number }).field_1058 / 2 + (var3 as { field_1053: { top: number } }).field_1053.top;
            const var6 = var4 + ((var3 as { field_1057: unknown }).field_1057 as number);
            const var7 = var5 + ((var3 as { field_1058: unknown }).field_1058 as number);
            var1 = (var3 as { field_1058: number }).field_1058;
            field_5775[field_5775.length] = arg0;
            if (var6 < 0 || var7 < 0 || var4 > field_5749.w || var5 > field_5749.field_1050) {
                arg0.field_3209 = false;
                return;
            }
            if (field_5743.x < var4 || field_5743.x > var6 || field_5743.y < var5 || field_5743.y > var7) {
                arg0.field_3209 = false;
            } else {
                arg0.field_3209 = true;
                if (arg0.field_3216 !== undefined && arg0.field_3216.method_932()) {
                    var2 = arg0.field_3216.method_240();
                    var3 = (var2 as { method_241: (arg0: unknown) => unknown }).method_241(arg0.field_3216.method_243());
                }
            }
            if (arg1) {
                let var8: number;
                if (field_5779 > field_5729 / 2) {
                    var8 = ((field_5729 - field_5779) * 2) / field_5729;
                } else {
                    var8 = (field_5779 * 2) / field_5729;
                }
                const var9 = field_5733 + (field_5734 - field_5733) * var8;
                const var10 = (field_5732 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_5735; var11++) {
                    const var12 = field_5736 + (var11 / (field_5735 - 1)) * (field_5737 - field_5736);
                    const var13 = var1 * var12 * 0.5;
                    field_5722.field_927.method_1219(field_5742.x, field_5742.y, var13, field_5731, var10, false);
                }
            }
            field_5722.field_927.method_228(
                var4,
                var5,
                var6,
                var7,
                0xffffffff,
                (var3 as { field_461: unknown }).field_461,
                (var3 as { field_462: unknown }).field_462,
                (var3 as { field_463: unknown }).field_463,
                (var3 as { field_464: unknown }).field_464,
                (var2 as { method_242: () => unknown }).method_242(),
                false
            );
        }
    }
    if (arg0.field_3207 !== undefined && arg0.field_3207.method_773() !== undefined) {
        const var14: typeof arg0.field_3207 = arg0.field_3207;
        method_4594(arg0.field_3071 + var14.method_2154(), 0, arg0.field_3072 + var14.method_2155());
        let var15: unknown = undefined;
        if (var14.method_2153() === MapOverlayManager.field_3236) {
            var15 = field_5772;
        } else if (var14.method_2153() === MapOverlayManager.field_3237) {
            var15 = field_5773;
        } else if (var14.method_2153() === MapOverlayManager.field_3238) {
            var15 = field_5774;
        }

        if (var15 !== undefined) {
            var15 = (
                field_5718.field_3046.method_765 as ((arg0: typeof var15) => ReturnType<typeof field_5718.field_3046.method_765>) &
                    typeof field_5718.field_3046.method_765
            )(var15);
            if (var15 === null) {
                var15 = undefined;
            }
        }
        if (var15 === undefined) {
            return;
        }
        const var16 = (
            FontRenderer.method_248 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var15, arg4: null) => number) &
                typeof FontRenderer.method_248
        )(var14.method_773() as string, undefined, 0, var15, null);
        const var17 = (
            FontRenderer.method_249 as ((arg0: string, arg1: undefined, arg2: typeof var15, arg3: null) => number) &
                typeof FontRenderer.method_249
        )(var14.method_773() as string, undefined, var15, null);
        if (var1 === 0) {
            field_5742.y += var16 / 2;
        } else {
            field_5742.y -= var1 / 2;
        }
        const var18 = field_5742.x - var17 / 2 - 5;
        const var19 = field_5742.y - var16 - 2;
        if (var14.method_2156() !== 0) {
            field_5722.field_927.method_1217(var18, var19, var17 + 10, var16 + 1, var14.method_2156(), false);
        }
        if (var14.method_2157() !== 0) {
            field_5722.field_927.method_1221(var18, var19, var17 + 10, var16 + 1, 1, var14.method_2157(), false);
        }
        let var20 = var14.method_2151();
        if (arg0.field_3209 && var14.method_2152() !== -1) {
            var20 = var14.method_2152();
        }
        (
            FontRenderer.method_244 as ((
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
                typeof FontRenderer.method_244
        )(
            var14.method_773() as string,
            field_5742.x,
            field_5742.y,
            var15,
            -1,
            -1,
            TextAlignment.field_458,
            TextAlignment.field_459,
            0,
            0,
            var20,
            255,
            null,
            null
        );
    }
    if (arg0.field_3207 !== undefined && arg0.field_3207.method_2160() !== undefined) {
        const var21: typeof arg0.field_3207 = arg0.field_3207;
        const var22 = var21.method_2160();
        field_5755.length = (var22 as { field_2773: { length: number } }).field_2773.length;
        for (let var23 = 0; var23 < field_5755.length; var23 += 2) {
            method_4594(
                (var22 as { field_2773: number[] }).field_2773[var23] + arg0.field_3071,
                0,
                (var22 as { field_2773: number[] }).field_2773[var23 + 1] + arg0.field_3072
            );
            field_5755[var23] = field_5742.x;
            field_5755[var23 + 1] = field_5742.y;
        }
        field_5722.field_927.method_1218(
            field_5755,
            (var22 as { field_2777: unknown }).field_2777,
            (var22 as { field_2774: unknown }).field_2774,
            false
        );
        for (let var24 = 0; var24 < field_5755.length - 2; var24 += 2) {
            field_5722.field_927.method_1223(
                field_5755[var24],
                field_5755[var24 + 1],
                field_5755[var24 + 2],
                field_5755[var24 + 3],
                1,
                (var22 as { field_2775: unknown[] }).field_2775[(var22 as { field_2776: number[] }).field_2776[var24 / 2]],
                false
            );
        }
        field_5722.field_927.method_1223(
            field_5755[field_5755.length - 2],
            field_5755[field_5755.length - 1],
            field_5755[0],
            field_5755[1],
            1,
            (var22 as { field_2775: unknown[] }).field_2775[(var22 as { field_2776: number[] }).field_2776[field_5755.length / 2 - 1]],
            false
        );
    }
};

// 780 obf: bootstrap.yq.o
const method_4612 = (): boolean => {
    const var1 = field_5759!.method_2604();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_5756 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_5759!.method_2424() as (
                    { method_2842: (arg0: unknown) => { x: number; field_954: number } } | { method_2843: (arg0: CoordGrid) => unknown }
                ) & {
                    method_2842: (arg0: unknown) => unknown;
                }
            ).method_2842(var3.field_1494);
            if (var4 !== undefined) {
                (
                    field_5761.push as ((arg0: {
                        field_3240: number | undefined;
                        field_3245: { field_3071: number; field_3072: number; field_3210: number };
                    }) => number) &
                        typeof field_5761.push
                )({
                    field_3240: field_5760,
                    field_3245: {
                        field_3071: (var4 as typeof var4 & { x: number }).x * MapConstants.field_937,
                        field_3072: (var4 as typeof var4 & { field_954: number }).field_954 * MapConstants.field_937,
                        field_3210: var3.field_3074
                    }
                });
            }
        }
    }
    return true;
};

// 780 obf: bootstrap.yq.z
method_4590 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_5763[arg0!] = field_5762.length;
    (field_5762[field_5762.length++] as
        | {
              // 780 obf: bootstrap._fpt
              field_1398: number;
              // 780 obf: bootstrap._pud
              field_3246: number;
              // 780 obf: bootstrap._ptz
              field_3241: number[];
              // 780 obf: bootstrap._pty
              field_3242: {
                  field_3215: { method_607: () => unknown };
                  field_3211: unknown;
                  field_794: WebGLBuffer | null;
                  field_795: WebGLBuffer | null;
                  field_3214: { field_3219: { field_1065: unknown } };
              }[][];
              // 780 obf: bootstrap._pts
              field_3240: number | undefined;
              // 780 obf: bootstrap._ptw
              field_3247: number;
              // 780 obf: bootstrap._ptx
              field_3248: number;
              // 780 obf: bootstrap._pua
              field_3249: boolean;
              // 780 obf: bootstrap._pto
              field_3239: boolean;
          }
        | {
              field_3240: number | undefined;
              field_3247: number | undefined;
              field_3248: number | undefined;
              field_1398: number;
              field_3242: {
                  field_3215: { method_607: () => void };
                  field_3211: unknown;
                  field_794: WebGLBuffer | null;
                  field_795: WebGLBuffer | null;
                  field_3214: { field_3219: { field_1065: { method_607: unknown }[] } };
              }[][];
              field_3241: {};
              field_3249: false;
              field_3246: number;
          }) = {
        field_3240: arg0,
        field_3247: arg2,
        field_3248: arg3,
        field_1398: arg1,
        field_3242: new Array<
            {
                field_3215: { method_607: () => void };
                field_3211: unknown;
                field_794: WebGLBuffer | null;
                field_795: WebGLBuffer | null;
                field_3214: { field_3219: { field_1065: { method_607: unknown }[] } };
            }[]
        >(0),
        field_3241: {},
        field_3249: false,
        field_3246: 0
    };
};

// 780 obf: bootstrap.yq.ak
method_4591 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_5763[arg0!];
    let var2 = field_5762[var1].field_3241[arg1!];
    if (var2 === undefined) {
        var2 = field_5762[var1].field_3242.length;
        field_5762[var1].field_3241[arg1!] = var2;
        (field_5762[var1].field_3242[var2] as
            | {
                  field_3215: { method_607: () => unknown };
                  field_3211: unknown;
                  field_794: WebGLBuffer | null;
                  field_795: WebGLBuffer | null;
                  field_3214: { field_3219: { field_1065: unknown } };
              }[]
            | {
                  field_3250: number | null | undefined;
                  field_3235: {
                      // 780 obf: bootstrap._puy
                      field_2773: {
                          field_3223: number;
                          x: number | undefined;
                          field_954: number | undefined;
                          y: number;
                          materialRgba: number;
                      }[];
                      // 780 obf: bootstrap._puz
                      field_3217: number[];
                      // 780 obf: bootstrap._pva
                      field_3211: boolean;
                      // 780 obf: bootstrap._pvc
                      field_3212: boolean;
                      // 780 obf: bootstrap._ptu
                      field_3210: number;
                      // 780 obf: bootstrap._pur
                      field_3229: unknown;
                      // 780 obf: bootstrap._pul
                      field_3225: number;
                      // 780 obf: bootstrap._pum
                      field_3226: number;
                      // 780 obf: bootstrap._pvi
                      field_3230: unknown;
                      // 780 obf: bootstrap._pun
                      field_3227: number | undefined;
                      // 780 obf: bootstrap._puo
                      field_3228: number | undefined;
                      // 780 obf: bootstrap._pvk
                      field_3231: unknown;
                      // 780 obf: bootstrap._pvf
                      field_3207: {
                          method_2165: () => boolean;
                          method_773: () => unknown;
                          method_2153: () => number;
                          method_2160: () => unknown;
                          method_2154: () => number;
                          method_2155: () => number;
                          method_2156: () => unknown;
                          method_2157: () => unknown;
                          method_2151: () => number;
                          method_2152: () => number;
                          method_2015: () => unknown;
                      };
                      // 780 obf: bootstrap._pvp
                      field_3208: boolean;
                      // 780 obf: bootstrap._puf
                      field_3213: number;
                      // 780 obf: bootstrap._pwi
                      field_3214: boolean;
                      // 780 obf: bootstrap._pbb
                      field_3215: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
                      // 780 obf: bootstrap._fso
                      field_3071: number;
                      // 780 obf: bootstrap._fsq
                      field_3072: number;
                      // 780 obf: bootstrap._ptp
                      field_3209: boolean;
                      // 780 obf: bootstrap._pvh
                      field_3216: { method_932: () => boolean; method_240: () => unknown; method_243: () => unknown };
                      // 780 obf: bootstrap._gcs
                      field_794: WebGLBuffer | null;
                      // 780 obf: bootstrap._gct
                      field_795: WebGLBuffer | null;
                      // 780 obf: bootstrap._pwb
                      field_3218: number;
                      // 780 obf: bootstrap._pwj
                      field_3219: { texture: { method_573: () => unknown } };
                  }[];
              }) = {
            field_3250: arg1,
            field_3235: new Array<{
                // 780 obf: bootstrap._puy
                field_2773: { field_3223: number; x: number | undefined; field_954: number | undefined; y: number; materialRgba: number }[];
                // 780 obf: bootstrap._puz
                field_3217: number[];
                // 780 obf: bootstrap._pva
                field_3211: boolean;
                // 780 obf: bootstrap._pvc
                field_3212: boolean;
                // 780 obf: bootstrap._ptu
                field_3210: number;
                // 780 obf: bootstrap._pur
                field_3229: unknown;
                // 780 obf: bootstrap._pul
                field_3225: number;
                // 780 obf: bootstrap._pum
                field_3226: number;
                // 780 obf: bootstrap._pvi
                field_3230: unknown;
                // 780 obf: bootstrap._pun
                field_3227: number | undefined;
                // 780 obf: bootstrap._puo
                field_3228: number | undefined;
                // 780 obf: bootstrap._pvk
                field_3231: unknown;
                // 780 obf: bootstrap._pvf
                field_3207: {
                    method_2165: () => boolean;
                    method_773: () => unknown;
                    method_2153: () => number;
                    method_2160: () => unknown;
                    method_2154: () => number;
                    method_2155: () => number;
                    method_2156: () => unknown;
                    method_2157: () => unknown;
                    method_2151: () => number;
                    method_2152: () => number;
                    method_2015: () => unknown;
                };
                // 780 obf: bootstrap._pvp
                field_3208: boolean;
                // 780 obf: bootstrap._puf
                field_3213: number;
                // 780 obf: bootstrap._pwi
                field_3214: boolean;
                // 780 obf: bootstrap._pbb
                field_3215: class_5;
                // 780 obf: bootstrap._fso
                field_3071: number;
                // 780 obf: bootstrap._fsq
                field_3072: number;
                // 780 obf: bootstrap._ptp
                field_3209: boolean;
                // 780 obf: bootstrap._pvh
                field_3216: class_5;
                // 780 obf: bootstrap._gcs
                field_794: WebGLBuffer | null;
                // 780 obf: bootstrap._gct
                field_795: WebGLBuffer | null;
                // 780 obf: bootstrap._pwb
                field_3218: number;
                // 780 obf: bootstrap._pwj
                field_3219: { texture: { method_573: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_5724) {
        if ((field_5762[var1].field_3242[var2] as { field_3215: { method_607: () => unknown }; field_3211: unknown; field_794: WebGLBuffer | null; field_795: WebGLBuffer | null; field_3214: { field_3219: { field_1065: unknown } }; }[] & { field_3235: { length: number } }).field_3235.length === 0) {
            (
                field_5762[var1].field_3242[var2] as {
                    field_3215: { method_607: () => unknown };
                    field_3211: unknown;
                    field_794: WebGLBuffer | null;
                    field_795: WebGLBuffer | null;
                    field_3214: { field_3219: { field_1065: unknown } };
                }[] & {
                    field_3235: {
                        push: (arg0: {
                            field_2773: {
                                field_3223: number;
                                x: number | undefined;
                                field_954: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_3217: number[];
                            field_3211: boolean;
                            field_3212: boolean;
                        }) => void;
                    };
                }
            ).field_3235.push({
                field_2773: new Array<{
                    field_3223: number;
                    x: number | undefined;
                    field_954: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_3217: new Array<number>(0),
                field_3211: true,
                field_3212: false
            });
        }
        const var3 = (
            field_5762[var1].field_3242[var2] as {
                field_3215: { method_607: () => unknown };
                field_3211: unknown;
                field_794: WebGLBuffer | null;
                field_795: WebGLBuffer | null;
                field_3214: { field_3219: { field_1065: unknown } };
            }[] & { field_3235: unknown[] }
        ).field_3235[0];
        (method_4597 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_4597)(var3, arg2);
    } else {
        (
            field_5762[var1].field_3242[var2] as {
                field_3215: { method_607: () => unknown };
                field_3211: unknown;
                field_794: WebGLBuffer | null;
                field_795: WebGLBuffer | null;
                field_3214: { field_3219: { field_1065: unknown } };
            }[] & {
                field_3235: {
                    push: (arg0: {
                        // 780 obf: bootstrap._pvd
                        field_2787: undefined;
                        // 780 obf: bootstrap._puy
                        field_2773: {
                            field_3223: number;
                            x: number | undefined;
                            field_954: number | undefined;
                            y: number;
                            materialRgba: number;
                        }[];
                        // 780 obf: bootstrap._puz
                        field_3217: number[];
                        // 780 obf: bootstrap._pva
                        field_3211: boolean;
                        // 780 obf: bootstrap._pvc
                        field_3212: boolean;
                        // 780 obf: bootstrap._ptu
                        field_3210: number;
                        // 780 obf: bootstrap._pup
                        field_3224: number;
                        // 780 obf: bootstrap._pul
                        field_3225: number;
                        // 780 obf: bootstrap._pum
                        field_3226: number;
                        // 780 obf: bootstrap._pun
                        field_3227: number | undefined;
                        // 780 obf: bootstrap._puo
                        field_3228: number | undefined;
                        // 780 obf: bootstrap._pur
                        field_3229: unknown;
                        // 780 obf: bootstrap._pvi
                        field_3230: unknown;
                        // 780 obf: bootstrap._pvk
                        field_3231: unknown;
                        // 780 obf: bootstrap._pvf
                        field_3207: {
                            method_2165: () => boolean;
                            method_773: () => unknown;
                            method_2153: () => number;
                            method_2160: () => unknown;
                            method_2154: () => number;
                            method_2155: () => number;
                            method_2156: () => unknown;
                            method_2157: () => unknown;
                            method_2151: () => number;
                            method_2152: () => number;
                            method_2015: () => unknown;
                        };
                        // 780 obf: bootstrap._pvp
                        field_3208: boolean;
                        // 780 obf: bootstrap._puf
                        field_3213: number;
                        // 780 obf: bootstrap._pwi
                        field_3214: boolean;
                        // 780 obf: bootstrap._pbb
                        field_3215: class_5;
                        // 780 obf: bootstrap._fso
                        field_3071: number;
                        // 780 obf: bootstrap._fsq
                        field_3072: number;
                        // 780 obf: bootstrap._ptp
                        field_3209: boolean;
                        // 780 obf: bootstrap._pvh
                        field_3216: class_5;
                        // 780 obf: bootstrap._gcs
                        field_794: WebGLBuffer | null;
                        // 780 obf: bootstrap._gct
                        field_795: WebGLBuffer | null;
                        // 780 obf: bootstrap._pwb
                        field_3218: number;
                        // 780 obf: bootstrap._pwj
                        field_3219: { texture: { method_573: () => unknown } };
                    }) => void;
                };
            }
        ).field_3235.push(arg2);
        if (arg1 === field_5725 && --field_5762[var1].field_3246 === 0) {
            (
                method_4600 as ((
                    arg0: {
                        field_3215: { method_607: () => unknown };
                        field_3211: unknown;
                        field_794: WebGLBuffer | null;
                        field_795: WebGLBuffer | null;
                        field_3214: { field_3219: { field_1065: unknown } };
                    }[]
                ) => void) &
                    typeof method_4600
            )(field_5762[var1].field_3242[var2]);
        }
    }
    if (field_5770[arg1!] === undefined) {
        method_4592(arg1, 0);
    }
    if (arg2.field_2787 !== undefined) {
        field_5781.push(arg2.field_2787);
        arg2.field_2787 = undefined;
    }
};

// 780 obf: bootstrap.yq.i
method_4592 = (arg0: number | null | undefined, arg1: number): void => {
    field_5770[arg0!] = field_5769.length;
    field_5769.push({
        type: arg0,
        priority: arg1
    });
    field_5771 = true;
};

// 780 obf: bootstrap.yq.s
method_4593 = (arg0) => {
    if (arg0.field_3210 !== undefined) {
        const var1 = field_5720.method_1446(Js5ConfigGroup_.field_353.field_327, arg0.field_3210);
        if (var1 === null) {
            return null;
        }
        if (!(var1 as typeof var1 & { method_2159: () => unknown }).method_2159()) {
            return undefined;
        }
        (arg0.field_3207 as
            | {
                  method_2165: () => boolean;
                  method_773: () => unknown;
                  method_2153: () => number;
                  method_2160: () => unknown;
                  method_2154: () => number;
                  method_2155: () => number;
                  method_2156: () => unknown;
                  method_2157: () => unknown;
                  method_2151: () => number;
                  method_2152: () => number;
                  method_2015: () => unknown;
              }
            | {
                  method_2159: () => unknown;
                  method_2149: () => unknown;
                  method_2150: () => unknown;
                  method_2148: () => unknown;
                  method_2015: () => unknown;
                  method_2165: () => boolean;
                  method_773: () => unknown;
                  method_2153: () => number;
                  method_2160: () => unknown;
                  method_2154: () => number;
                  method_2155: () => number;
                  method_2156: () => unknown;
                  method_2157: () => unknown;
                  method_2151: () => number;
                  method_2152: () => number;
              }
            | { method_2149: () => number; method_1846: () => unknown }) = var1;
        if (var1.method_2149() !== -1) {
            arg0.field_3215 = RGBAImage.method_923(var1.method_2149() as number) as {
                method_932: () => unknown;
                method_240: () => unknown;
                method_243: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_2150: () => number }).method_2150() !== -1) {
            arg0.field_3216 = (
                RGBAImage.method_923 as ((arg0: unknown) => ReturnType<typeof RGBAImage.method_923>) & typeof RGBAImage.method_923
            )((var1 as typeof var1 & { method_2150: () => number }).method_2150()) as {
                method_932: () => boolean;
                method_240: () => unknown;
                method_243: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_2148: () => unknown }).method_2148()) {
            const var2 = new CoordGrid(0, arg0.field_3071 / MapConstants.field_937, arg0.field_3072 / MapConstants.field_937);
            arg0.field_2787 = {
                field_3232: arg0.field_3210,
                field_3233: var2.pack()
            };
        }
        field_5768[(var1 as typeof var1 & { method_2015: number }).method_2015] = true;
        return (var1 as typeof var1 & { method_2015: () => unknown }).method_2015();
    } else if (arg0.field_3213 !== undefined) {
        const var3 = field_5720.method_1446(Js5ConfigGroup_.field_351.field_327, arg0.field_3213);
        if (var3 === null) {
            return null;
        }
        const var4 = var3.method_2149();
        if (var4 === undefined || var4 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_3234 !== undefined) {
            if (!(var3 as typeof var3 & { method_1846: () => unknown }).method_1846() || (arg0.field_3234.width === 1 && arg0.field_3234.length === 1)) {
                arg0.field_3234 = undefined;
            }
        }
        if (arg0.field_3215 === undefined) {
            arg0.field_3215 = RGBAImage.method_923(var4 as number) as {
                method_932: () => unknown;
                method_240: () => unknown;
                method_243: () => unknown;
            };
        }
        if (!arg0.field_3215.method_932()) {
            return null;
        }
        return field_5725;
    } else {
        throw new Error('1338 ');
    }
};

// 780 obf: bootstrap.yq.v
const method_4613 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_5763[arg0];
    const var4 = field_5762[var3].field_3241[field_5724];
    const var5 = (
        field_5762[var3].field_3242[var4] as {
            field_3215: { method_607: () => unknown };
            field_3211: unknown;
            field_794: WebGLBuffer | null;
            field_795: WebGLBuffer | null;
            field_3214: { field_3219: { field_1065: unknown } };
        }[] & { field_3235: unknown }
    ).field_3235;
    const var6 = field_5759!.method_1519(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_5759!
            .method_1438()
            .method_1439(
                (var8 as { field_3229: unknown }).field_3229,
                (var8 as { field_3225: number }).field_3225,
                (var8 as { field_3226: number }).field_3226,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_3230: unknown }).field_3230 = (var8 as { field_3229: unknown }).field_3229;
        var9 = field_5759!
            .method_1438()
            .method_1439(
                (var8 as { field_3229: unknown }).field_3229,
                (var8 as { field_3227: number }).field_3227,
                (var8 as { field_3228: number }).field_3228,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_3231: unknown }).field_3231 = (var8 as { field_3229: unknown }).field_3229;
    }
};

// 780 obf: bootstrap.yq.ao
method_4594 = (arg0: number, arg1: number, arg2: number): void => {
    field_5746[0] = field_5751[0] * arg0 + field_5751[4] * arg1 + field_5751[8] * arg2 + field_5751[12];
    field_5746[1] = field_5751[1] * arg0 + field_5751[5] * arg1 + field_5751[9] * arg2 + field_5751[13];
    field_5746[3] = field_5751[3] * arg0 + field_5751[7] * arg1 + field_5751[11] * arg2 + field_5751[15];
    field_5742.x = field_5749.x + ((field_5746[0] / field_5746[3] + 1) * field_5749.w) / 2;
    field_5742.y = field_5749.y + ((-field_5746[1] / field_5746[3] + 1) * field_5749.field_1050) / 2;
};

// 780 obf: bootstrap.yq.r
const method_4614 = MapOverlayManager.method_2870;

// 780 obf: bootstrap.yq.ax
const method_4615 = (
    arg0: {
        // 780 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 780 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 780 obf: bootstrap.yq.u
method_4595 = (): void => {
    field_5769.sort(method_4615);
    for (let var1 = 0; var1 < field_5769.length; var1++) {
        field_5770[field_5769[var1].type!] = var1;
    }
};

// 780 obf: bootstrap.yq.b
method_4596 = (): void => {
    const var1 = field_5743.x - field_5749.x;
    const var2 = field_5743.y - field_5749.y;
    for (let var3 = 0; var3 < field_5775.length; var3++) {
        const var4 = field_5775[var3];
        if (var4.field_3209) {
            if (!var4.field_3208) {
                var4.field_3208 = true;
                field_5718.field_3124.method_2797(ClientTriggerType.field_3107, var4.field_3210, var4.field_3207.method_2015(), var1, var2);
            }
            if (var4.field_3208) {
                field_5718.field_3124.method_2797(ClientTriggerType.field_3109, var4.field_3210, var4.field_3207.method_2015(), var1, var2);
            }
        } else if (var4.field_3208) {
            var4.field_3208 = false;
            field_5718.field_3124.method_2797(ClientTriggerType.field_3108, var4.field_3207, var4.field_3207.method_2015(), var1, var2);
        }
    }
};

// 780 obf: bootstrap.yq.aT
method_4597 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_2773.length; var3++) {
        if (arg1.field_3224 !== arg0.field_2773[var3].field_3223) {
            continue;
        }
        const var4 = arg0.field_2773[var3].x;
        const var5 = arg0.field_2773[var3].field_954;
        if (var1 === undefined) {
            if (arg1.field_3225 === var4 && arg1.field_3226 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_3227 === var4 && arg1.field_3228 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_2773.length;
        (
            arg0.field_2773.push as ((arg0: { x: number; y: number; field_954: number; materialRgba: number }) => number) &
                typeof arg0.field_2773.push
        )({
            x: arg1.field_3225,
            y: 0,
            field_954: arg1.field_3226,
            materialRgba: arg1.field_3224
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_2773.length;
        (
            arg0.field_2773.push as ((arg0: {
                x: number | undefined;
                y: number;
                field_954: number | undefined;
                materialRgba: number;
            }) => number) &
                typeof arg0.field_2773.push
        )({
            x: arg1.field_3227,
            y: 0,
            field_954: arg1.field_3228,
            materialRgba: arg1.field_3224
        });
    }
    arg0.field_3217.push(var1);
    arg0.field_3217.push(var2);
};

// 780 obf: bootstrap.yq.A
method_4598 = (arg0) => {
    arg0.field_3212 = true;
    if (arg0.field_2773!.length === 0) {
        return;
    }
    arg0.field_794 = field_5722.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5738 * arg0.field_2773!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_795 = field_5722.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_3217!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_2773!.length; var7++) {
        const var8 = arg0.field_2773![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.field_954!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_5722.gl.bindBuffer(field_5722.gl.ARRAY_BUFFER, arg0.field_794);
    field_5722.gl.bufferData(field_5722.gl.ARRAY_BUFFER, var1, field_5722.gl.STATIC_DRAW);
    arg0.field_3218 = 0;
    for (let var9 = 0; var9 < arg0.field_3217!.length; var9++) {
        var5[arg0.field_3218++] = arg0.field_3217![var9];
    }
    field_5722.gl.bindBuffer(field_5722.gl.ELEMENT_ARRAY_BUFFER, arg0.field_795);
    field_5722.gl.bufferData(field_5722.gl.ELEMENT_ARRAY_BUFFER, var4, field_5722.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_2773 = undefined;
    arg0.field_3217 = undefined;
};

// 780 obf: bootstrap.yq.S
method_4599 = (arg0): void => {
    field_5722.field_927.method_768();
    const var1 = ShaderManager.method_555(ShaderType.field_785.id, new EffectList([EffectType.field_304]));
    ShaderManager.method_564(var1, true);
    field_5722.gl.lineWidth(1);
    field_5722.gl.bindBuffer(field_5722.gl.ARRAY_BUFFER, arg0.field_794);
    field_5722.gl.bindBuffer(field_5722.gl.ELEMENT_ARRAY_BUFFER, arg0.field_795);
    field_5722.gl.uniformMatrix4fv(var1.method_149(ShaderElement.field_63.id)!, false, field_5751);
    field_5722.gl.vertexAttribPointer(var1.method_151(ShaderElement.field_182.id), 3, field_5722.gl.FLOAT, false, field_5738, 0);
    field_5722.gl.vertexAttribPointer(var1.method_151(ShaderElement.field_184.id), 4, field_5722.gl.UNSIGNED_BYTE, false, field_5738, 12);
    field_5722.gl.drawElements(field_5722.gl.LINES, arg0.field_3218, field_5722.gl.UNSIGNED_SHORT, 0);
    field_5722.method_986();
    field_5722.method_571();
};

// 780 obf: bootstrap.yq.ad
method_4600 = (arg0) => {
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
              // 780 obf: bootstrap._bsb
              field_1065: {
                  field_1058: number;
                  field_1057: number;
                  field_463: number;
                  field_461: number;
                  field_464: number;
                  field_462: number;
                  field_465: unknown;
              }[];
              // 780 obf: bootstrap._puw
              field_3235: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_3235.length === 0) {
        return;
    }
    const var10 = {
        field_3251: new Array<{
            texture: unknown;
            field_1065: {
                field_1058: number;
                field_1057: number;
                field_463: number;
                field_461: number;
                field_464: number;
                field_462: number;
                field_465: unknown;
            }[];
            field_3235: unknown[];
        }>(0),
        field_3252: new Array<WebGLBuffer | null>(0),
        field_3253: new Array<unknown>(0),
        field_3217: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_3235.length; var11++) {
        const var12:
            | {
                  // 780 obf: bootstrap._pbb
                  field_3215: {
                      method_243: () => number;
                      method_240: () => SpriteAtlasManager;
                      method_607: () => void;
                  };
                  // 780 obf: bootstrap._puh
                  field_3243: number;
                  // 780 obf: bootstrap._fso
                  field_3071: number;
                  // 780 obf: bootstrap._fsq
                  field_3072: number;
                  // 780 obf: bootstrap._pui
                  field_3244: unknown;
              }
            | { field_3214: boolean; field_3219: unknown; field_794: WebGLBuffer | null; field_3218: number } = arg0.field_3235[var11];
        const var13 = (var12 as typeof var12 & { field_3215: { method_243: () => number } }).field_3215.method_243();
        const var14 = (var12 as typeof var12 & { field_3215: { method_240: () => SpriteAtlasManager } }).field_3215.method_240();
        const var15 = var14.method_242();

        for (let var16 = 0; var16 < var10.field_3251.length; var16++) {
            if (var10.field_3251[var16].texture === var15) {
                var9 = var10.field_3251[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_3251.push as ((arg0: { texture: unknown; field_1065: {}; field_3235: unknown[] }) => number) &
                    typeof var10.field_3251.push
            )({
                texture: var15,
                field_1065: {},
                field_3235: new Array<unknown>(0)
            });
            var9 = var10.field_3251[var10.field_3251.length - 1];
        }
        if (var9.field_1065[var13] === undefined) {
            const var17 = var14.method_241(var13);
            (var9.field_1065[var13] as
                | {
                      field_1058: number;
                      field_1057: number;
                      field_463: number;
                      field_461: number;
                      field_464: number;
                      field_462: number;
                      field_465: unknown;
                  }
                | {
                      field_465: {
                          method_243: () => number;
                          method_240: () => SpriteAtlasManager;
                          method_607: () => void;
                      };
                      field_461: number;
                      field_462: number;
                      field_463: number;
                      field_464: number;
                      field_1057: unknown;
                      field_1058: unknown;
                  }) = {
                field_465: (
                    var12 as typeof var12 & {
                        field_3215:
                            | unknown
                            | {
                                  method_243: () => number;
                                  method_240: () => SpriteAtlasManager;
                                  method_607: () => void;
                              };
                    }
                ).field_3215,
                field_461: var17.field_461 * field_5722.field_927.field_1218,
                field_462: var17.field_462 * field_5722.field_927.field_1218,
                field_463: var17.field_463 * field_5722.field_927.field_1218,
                field_464: var17.field_464 * field_5722.field_927.field_1218,
                field_1057: var17.field_1057,
                field_1058: var17.field_1058
            };
        } else {
            (var12 as typeof var12 & { field_3215: { method_607: () => void } }).field_3215.method_607();
        }
        var9.field_3235!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_3251.length; var18++) {
        var9 = var10.field_3251[var18];
        const var19 = new ArrayBuffer(field_5739 * var9.field_3235!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_3235!.length; var24++) {
            const var25:
                | {
                      // 780 obf: bootstrap._pbb
                      field_3215: {
                          method_243: () => number;
                          method_240: () => SpriteAtlasManager;
                          method_607: () => void;
                      };
                      // 780 obf: bootstrap._puh
                      field_3243: number;
                      // 780 obf: bootstrap._fso
                      field_3071: number;
                      // 780 obf: bootstrap._fsq
                      field_3072: number;
                      // 780 obf: bootstrap._pui
                      field_3244: unknown;
                  }
                | { field_3214: boolean; field_3219: unknown; field_794: WebGLBuffer | null; field_3218: number } = var9.field_3235![
                var24
            ] as {
                // 780 obf: bootstrap._pbb
                field_3215: {
                    method_243: () => number;
                    method_240: () => SpriteAtlasManager;
                    method_607: () => void;
                };
                // 780 obf: bootstrap._puh
                field_3243: number;
                // 780 obf: bootstrap._fso
                field_3071: number;
                // 780 obf: bootstrap._fsq
                field_3072: number;
                // 780 obf: bootstrap._pui
                field_3244: unknown;
            };
            const var26 = var25.field_3215.method_243();
            const var27 = (var25.field_3243 & 1) === 1 ? var9.field_1065[var26].field_1058 : var9.field_1065[var26].field_1057;
            const var28 = (var25.field_3243 & 1) === 1 ? var9.field_1065[var26].field_1057 : var9.field_1065[var26].field_1058;
            const var29 = var25.field_3071;
            const var30 = var25.field_3072 + MapConstants.field_937 * 2;
            const var31 = var30 - (MapConstants.field_937 * var28) / 5;
            const var32 = var29 + (MapConstants.field_937 * var27) / 5;
            const var33 = var25.field_3244 ? var9.field_1065[var26].field_463 : var9.field_1065[var26].field_461;
            const var34 = var25.field_3244 ? var9.field_1065[var26].field_461 : var9.field_1065[var26].field_463;

            if (var25.field_3243 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_1065[var26].field_464;
                var3 = var5 = var34;
                var8 = var6 = var9.field_1065[var26].field_462;
            } else if (var25.field_3243 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_1065[var26].field_464;
                var7 = var5 = var34;
                var8 = var2 = var9.field_1065[var26].field_462;
            } else if (var25.field_3243 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_1065[var26].field_464;
                var1 = var7 = var34;
                var2 = var4 = var9.field_1065[var26].field_462;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_1065[var26].field_464;
                var1 = var3 = var34;
                var4 = var6 = var9.field_1065[var26].field_462;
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
        const var35 = field_5722.gl.createBuffer();
        field_5722.gl.bindBuffer(field_5722.gl.ARRAY_BUFFER, var35);
        field_5722.gl.bufferData(field_5722.gl.ARRAY_BUFFER, var19, field_5722.gl.STATIC_DRAW);
        let var36 = var9.field_3235!.length * 6;
        if (var36 > field_5740) {
            if (field_5741 !== undefined) {
                field_5722.gl.deleteBuffer(field_5741);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_3235!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_5740 = var36;
            field_5741 = field_5722.gl.createBuffer();
            field_5722.gl.bindBuffer(field_5722.gl.ELEMENT_ARRAY_BUFFER, field_5741);
            field_5722.gl.bufferData(field_5722.gl.ELEMENT_ARRAY_BUFFER, var37, field_5722.gl.STATIC_DRAW);
        }
        var10.field_3217.push(var36);
        var10.field_3252.push(var35);
        var9.field_3235 = undefined;
    }
    arg0.field_3235.length = 0;
    for (let var40 = 0; var40 < var10.field_3251.length; var40++) {
        arg0.field_3235.push({
            field_3214: true,
            field_3219: var10.field_3251[var40],
            field_794: var10.field_3252[var40],
            field_3218: var10.field_3217[var40]
        });
    }
};

// 780 obf: bootstrap.yq.aN
method_4601 = (arg0): void => {
    field_5722.field_927.method_768();
    field_5722.setBlendState(true);
    const var1 = ShaderManager.method_555(ShaderType.field_786.id, new EffectList([EffectType.field_288]));
    ShaderManager.method_564(var1, true);
    field_5722.gl.bindBuffer(field_5722.gl.ARRAY_BUFFER, arg0.field_794);
    field_5722.gl.bindBuffer(field_5722.gl.ELEMENT_ARRAY_BUFFER, field_5741!);
    const var2 = field_5722.bindTexture(TextureUnits.field_773, arg0.field_3219.texture.method_573(), field_5722.gl.TEXTURE_2D);
    field_5722.gl.uniform1i(var1.method_149(ShaderElement.field_80.id)!, var2);
    field_5722.gl.uniformMatrix4fv(var1.method_149(ShaderElement.field_63.id)!, false, field_5751);
    field_5722.gl.vertexAttribPointer(var1.method_151(ShaderElement.field_182.id), 3, field_5722.gl.FLOAT, false, field_5739, 0);
    field_5722.gl.vertexAttribPointer(var1.method_151(ShaderElement.field_189.id), 2, field_5722.gl.SHORT, false, field_5739, 12);
    field_5722.gl.drawElements(field_5722.gl.TRIANGLES, arg0.field_3218, field_5722.gl.UNSIGNED_SHORT, 0);
    field_5722.method_986();
    field_5722.method_571();
};

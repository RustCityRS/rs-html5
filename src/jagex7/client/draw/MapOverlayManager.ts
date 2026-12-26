import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_11 } from '../../unidentified/class_11';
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

// 831 obf: bootstrap.gg.an
let method_4732: () => void;
// 831 obf: bootstrap.gg.y
let method_4733: (
    arg0: number | null | undefined,
    arg1: {
        field_2888: number;
        field_2885: {
            method_2418: () => boolean;
            method_1409: () => unknown;
            method_2398: () => number;
            method_2412: () => unknown;
            method_2413: () => unknown;
            method_2406: () => unknown;
            method_2399: () => number;
            method_2400: () => number;
            method_2401: () => unknown;
            method_2402: () => unknown;
            method_2396: () => number;
            method_2397: () => number;
            method_2405: () => unknown;
        };
        field_2886: boolean;
        field_2889: boolean;
        field_2890: boolean;
        field_2891: number;
        field_2892: boolean;
        field_2893: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
        field_2894: number;
        field_2895: number;
        field_2887: boolean;
        field_2896: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
        field_2897: { method_815: () => boolean; method_798: () => unknown };
        field_2858: { x: number | undefined; y: number; field_1989: number | undefined; materialRgba: number }[] | undefined;
        field_1092: WebGLBuffer | null;
        field_1093: WebGLBuffer | null;
        field_2898: number[] | undefined;
        field_2899: number;
        field_2900: { texture: { method_442: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => void;
// 831 obf: bootstrap.gg.B
let method_4734: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 831 obf: bootstrap.gg.q
let method_4735: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 831 obf: bootstrap._qup
        field_2872: undefined;
        // 831 obf: bootstrap._qui
        field_2858: { field_2115: number; x: number | undefined; field_1989: number | undefined; y: number; materialRgba: number }[];
        // 831 obf: bootstrap._quk
        field_2898: number[];
        // 831 obf: bootstrap._qum
        field_2889: boolean;
        // 831 obf: bootstrap._qun
        field_2890: boolean;
        // 831 obf: bootstrap._qtd
        field_2888: number;
        // 831 obf: bootstrap._qub
        field_2905: number;
        // 831 obf: bootstrap._qtu
        field_2906: number;
        // 831 obf: bootstrap._qtw
        field_2907: number;
        // 831 obf: bootstrap._qty
        field_2908: number | undefined;
        // 831 obf: bootstrap._qtz
        field_2909: number | undefined;
        // 831 obf: bootstrap._qud
        field_2910: number;
        // 831 obf: bootstrap._quw
        field_2911: number;
        // 831 obf: bootstrap._qux
        field_2912: number;
        // 831 obf: bootstrap._qur
        field_2885: {
            method_2418: () => boolean;
            method_1409: () => unknown;
            method_2398: () => number;
            method_2412: () => number;
            method_2413: () => number;
            method_2406: () => unknown;
            method_2399: () => number;
            method_2400: () => number;
            method_2401: () => number;
            method_2402: () => number;
            method_2396: () => number;
            method_2397: () => number;
            method_2405: () => number;
        };
        // 831 obf: bootstrap._qve
        field_2886: boolean;
        // 831 obf: bootstrap._qtq
        field_2891: number;
        // 831 obf: bootstrap._qvy
        field_2892: boolean;
        // 831 obf: bootstrap._pxk
        field_2893: class_11;
        // 831 obf: bootstrap._fzb
        field_2894: number;
        // 831 obf: bootstrap._fzc
        field_2895: number;
        // 831 obf: bootstrap._qsy
        field_2887: boolean;
        // 831 obf: bootstrap._qut
        field_2896: class_11;
        // 831 obf: bootstrap._quu
        field_2897: class_11;
        // 831 obf: bootstrap._gkt
        field_1092: WebGLBuffer | null;
        // 831 obf: bootstrap._gkv
        field_1093: WebGLBuffer | null;
        // 831 obf: bootstrap._qvq
        field_2899: number;
        // 831 obf: bootstrap._qvz
        field_2900: { texture: { method_442: () => unknown } };
    }
) => void;
// 831 obf: bootstrap.gg.i
let method_4736: (arg0: number | null | undefined, arg1: number) => void;
// 831 obf: bootstrap.gg.u
let method_4737: (arg0: {
    // 831 obf: bootstrap._qtd
    field_2888: number;
    // 831 obf: bootstrap._qur
    field_2885: {
        method_2418: () => boolean;
        method_1409: () => unknown;
        method_2398: () => number;
        method_2412: () => number;
        method_2413: () => number;
        method_2406: () => unknown;
        method_2399: () => number;
        method_2400: () => number;
        method_2401: () => number;
        method_2402: () => number;
        method_2396: () => number;
        method_2397: () => number;
        method_2405: () => number;
    };
    // 831 obf: bootstrap._pxk
    field_2893: { method_815: () => unknown; method_814: () => unknown; method_798: () => unknown };
    // 831 obf: bootstrap._qut
    field_2896: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
    // 831 obf: bootstrap._quu
    field_2897: { method_815: () => boolean; method_798: () => unknown };
    // 831 obf: bootstrap._fzb
    field_2894: number;
    // 831 obf: bootstrap._fzc
    field_2895: number;
    // 831 obf: bootstrap._qup
    field_2872: { field_2913: number; field_2914: unknown };
    // 831 obf: bootstrap._qtq
    field_2891: number;
    // 831 obf: bootstrap._qtt
    field_2915: { width: number; length: number } | undefined;
}) => unknown;
// 831 obf: bootstrap.gg.ao
let method_4738: (arg0: number, arg1: number, arg2: number) => void;
// 831 obf: bootstrap.gg.v
let method_4739: () => void;
// 831 obf: bootstrap.gg.b
let method_4740: () => void;
// 831 obf: bootstrap.gg.aU
let method_4741: (
    arg0: {
        // 831 obf: bootstrap._qui
        field_2858: { field_2115: number; x: number | undefined; field_1989: number | undefined; y: number; materialRgba: number }[];
        // 831 obf: bootstrap._quk
        field_2898: number[];
    },
    arg1: {
        // 831 obf: bootstrap._qub
        field_2905: number;
        // 831 obf: bootstrap._qtu
        field_2906: number;
        // 831 obf: bootstrap._qtw
        field_2907: number;
        // 831 obf: bootstrap._qty
        field_2908: number | undefined;
        // 831 obf: bootstrap._qtz
        field_2909: number | undefined;
    }
) => void;
// 831 obf: bootstrap.gg.C
let method_4742: (arg0: {
    // 831 obf: bootstrap._qun
    field_2890: boolean;
    // 831 obf: bootstrap._qui
    field_2858: { x: number | undefined; y: number; field_1989: number | undefined; materialRgba: number }[] | undefined;
    // 831 obf: bootstrap._gkt
    field_1092: WebGLBuffer | null;
    // 831 obf: bootstrap._gkv
    field_1093: WebGLBuffer | null;
    // 831 obf: bootstrap._quk
    field_2898: number[] | undefined;
    // 831 obf: bootstrap._qvq
    field_2899: number;
}) => void;
// 831 obf: bootstrap.gg.V
let method_4743: (arg0: {
    // 831 obf: bootstrap._gkt
    field_1092: WebGLBuffer | null;
    // 831 obf: bootstrap._gkv
    field_1093: WebGLBuffer | null;
    // 831 obf: bootstrap._qvq
    field_2899: number;
}) => void;
// 831 obf: bootstrap.gg.ac
let method_4744: (arg0: {
    // 831 obf: bootstrap._qug
    field_2916: { field_2892: boolean; field_2900: unknown; field_1092: WebGLBuffer | null; field_2899: number }[];
}) => void;
// 831 obf: bootstrap.gg.aO
let method_4745: (arg0: {
    // 831 obf: bootstrap._gkt
    field_1092: WebGLBuffer | null;
    // 831 obf: bootstrap._qvz
    field_2900: { texture: { method_442: () => unknown } };
    // 831 obf: bootstrap._qvq
    field_2899: number;
}) => void;

// Candidate method: _bg = init
// Candidate method: _fxi = setWorld
// Candidate method: _qsb = setCategoryPriority
// Candidate method: _qsq = setDisableTextSize
// Candidate method: _qsr = getDisableTextSize
// Candidate method: _qss = setDisableType
// Candidate method: _qsu = getDisableType
// Candidate method: _qvi = flashElement
// Candidate method: _qvl = flashElementCategory
// Candidate method: _qvo = findNearestElement
// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.gg.ae
let field_5887: {
    // 831 obf: bootstrap._bxs
    field_2119: unknown;
    // 831 obf: bootstrap._il
    field_1946: { method_1483: (arg0: number, arg1: number) => number | MSIType };
    // 831 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 831 obf: bootstrap._bh
    field_936: {
        method_1138: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_1543: {
            method_1065: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1072: (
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
            method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_1068: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_1064: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1071: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_844: () => void;
            field_1523: number;
        };
        method_841: () => void;
        method_484: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 831 obf: bootstrap._cls
    field_2884: typeof FontProvider;
    // 831 obf: bootstrap._on
    field_2256: typeof ScriptRunner;
};
// 831 obf: bootstrap.gg.F
let field_5888: unknown;
// 831 obf: bootstrap.gg.M
let field_5889: {
    // 831 obf: bootstrap._equ
    method_1483: (arg0: number, arg1: number) => number | { method_2394: () => number; method_2423: () => unknown };
};
// 831 obf: bootstrap.gg.ad
let field_5890: unknown;
// 831 obf: bootstrap.gg.af
let field_5891: {
    // 831 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 831 obf: bootstrap._mit
    field_1543: {
        method_1065: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_1072: (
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
        method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_1068: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_1064: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_1071: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_844: () => void;
        field_1523: number;
    };

    // 831 obf: bootstrap._mld
    method_841: () => void;

    // 831 obf: bootstrap._mks
    method_484: () => void;

    // 831 obf: bootstrap._mjh
    setBlendState: (arg0: boolean) => void;

    // 831 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 831 obf: bootstrap.gg.r
const field_5892 = 999999;
// 831 obf: bootstrap.gg.al
const field_5893 = 999998;
// 831 obf: bootstrap.gg.aq
const field_5894 = 999997;
// 831 obf: bootstrap.gg.g
const field_5895 = 0;
// 831 obf: bootstrap.gg.S
const field_5896 = 1;
// 831 obf: bootstrap.gg.aR
const field_5897 = 2;

// 831 obf: bootstrap.gg.ab
const field_5898 = 24;
// 831 obf: bootstrap.gg.ak
const field_5899 = 0xffff00;
// 831 obf: bootstrap.gg.e
const field_5900 = 0;
// 831 obf: bootstrap.gg.G
const field_5901 = 96;
// 831 obf: bootstrap.gg.Z
const field_5902 = 5;
// 831 obf: bootstrap.gg.aV
const field_5903 = 1.2;
// 831 obf: bootstrap.gg.t
const field_5904 = 2;

// 831 obf: bootstrap.gg.n
const field_5905 = 16;
// 831 obf: bootstrap.gg.aL
const field_5906 = 16;
// 831 obf: bootstrap.gg.aT
let field_5907 = 0;
// 831 obf: bootstrap.gg.aQ
let field_5908: WebGLBuffer | null | undefined = undefined;
// 831 obf: bootstrap.gg.T
const field_5909 = {
    // 831 obf: bootstrap.gg.x
    x: 0,
    // 831 obf: bootstrap.gg.y
    y: 0
};
// 831 obf: bootstrap.gg.aH
const field_5910 = {
    // 831 obf: bootstrap.gg.x
    x: 0,
    // 831 obf: bootstrap.gg.y
    y: 0
};
// 831 obf: bootstrap.gg.ax
const field_5911 = new Float32Array(3);
// 831 obf: bootstrap.gg.aK
const field_5912 = new Float32Array(3);
// 831 obf: bootstrap.gg.aw
const field_5913 = new Float32Array(4);
// 831 obf: bootstrap.gg.aI
const field_5914 = mat4.method_168();
// 831 obf: bootstrap.gg.ah
const field_5915 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 831 obf: bootstrap.gg.E
const field_5916 = {
    // 831 obf: bootstrap.gg.x
    x: 0,
    // 831 obf: bootstrap.gg.y
    y: 0,
    // 831 obf: bootstrap.gg.w
    w: 0,
    // 831 obf: bootstrap.gg._bxn
    field_1253: 0
};
// 831 obf: bootstrap.gg.aj
const field_5917 = mat4.method_168();
// 831 obf: bootstrap.gg.D
const field_5918 = mat4.method_168();
// 831 obf: bootstrap.gg.az
const field_5919 = mat4.create();
// 831 obf: bootstrap.gg.O
const field_5920 = new Float32Array(4);
// 831 obf: bootstrap.gg.K
const field_5921 = new Float32Array(4);
// 831 obf: bootstrap.gg.j
const field_5922 = new Array<number>(0);
// 831 obf: bootstrap.gg.k
let field_5923 = false;
// 831 obf: bootstrap.gg.aa
let field_5924 = false;

// 831 obf: bootstrap.gg.J
const field_5925 = undefined;
// 831 obf: bootstrap.gg.ai
let field_5926:
    | {
          // 831 obf: bootstrap._vda
          method_2425: (arg0: number, arg1: number) => unknown;

          // 831 obf: bootstrap._vcw
          method_2426: () => number;

          // 831 obf: bootstrap._vcy
          method_2427: () => number;

          // 831 obf: bootstrap._vcu
          method_2428: () => { field_2171: unknown; field_2901: number }[];

          // 831 obf: bootstrap._vcs
          method_2429: () =>
              { method_2430: (arg0: unknown) => { x: number; field_1989: number } } | { method_2431: (arg0: CoordGrid) => unknown };

          // 831 obf: bootstrap._vea
          method_2432: () => {
              field_2902: MapSquare;
              field_2903: number;
              field_2904: number;
          }[];

          // 831 obf: bootstrap._hgx
          method_1681: () =>
              | { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
              | { method_1682: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
      }
    | undefined = undefined;
// 831 obf: bootstrap.gg.Q
let field_5927: number | undefined = undefined;
// 831 obf: bootstrap.gg.L
const field_5928 = new Array<{
    // 831 obf: bootstrap._qta
    field_2923: number | undefined;
    // 831 obf: bootstrap._qtb
    field_2929: {
        field_2891: number;
        field_2888: number;
        field_2885: {
            method_2418: () => boolean;
            method_1409: () => unknown;
            method_2398: () => number;
            method_2412: () => number;
            method_2413: () => number;
            method_2406: () => unknown;
            method_2399: () => number;
            method_2400: () => number;
            method_2401: () => number;
            method_2402: () => number;
            method_2396: () => number;
            method_2397: () => number;
            method_2405: () => number;
        };
        field_2893: class_11;
        field_2896: class_11;
        field_2897: class_11;
        field_2894: number;
        field_2895: number;
        field_2872: { field_2913: number; field_2914: unknown };
        field_2915: { width: number; length: number } | undefined;
    };
}>(0);
// 831 obf: bootstrap.gg.ap
const field_5929 = new Array<{
    // 831 obf: bootstrap._fwg
    field_2161: number;
    // 831 obf: bootstrap._qto
    field_2930: number;
    // 831 obf: bootstrap._qtl
    field_2924: number[];
    // 831 obf: bootstrap._qtj
    field_2925: {
        field_2893: { method_420: () => unknown };
        field_2889: unknown;
        field_1092: WebGLBuffer | null;
        field_1093: WebGLBuffer | null;
        field_2892: { field_2900: { field_1327: unknown } };
    }[][];
    // 831 obf: bootstrap._qta
    field_2923: number | undefined;
    // 831 obf: bootstrap._qtf
    field_2931: number;
    // 831 obf: bootstrap._qth
    field_2932: number;
    // 831 obf: bootstrap._qtm
    field_2933: boolean;
    // 831 obf: bootstrap._qsx
    field_2922: boolean;
}>(0);
// 831 obf: bootstrap.gg.W
let field_5930: Record<number, number> = {};
// 831 obf: bootstrap.gg.aN
let field_5931 = true;

// 831 obf: bootstrap.gg.aS
// 831 obf: bootstrap.gg
export class MapOverlayManager {
    // 831 obf: bootstrap.gg.at
    static readonly #field_5932: Record<number, boolean> = {};

    private constructor() {}

    // 831 obf: bootstrap.gg._qrk
    static readonly field_2917: number = 50;

    // 831 obf: bootstrap.gg._qrm
    static readonly field_2918: number = 3;

    // 831 obf: bootstrap.gg._qro
    static readonly field_2919: number = 0;

    // 831 obf: bootstrap.gg._qrp
    static readonly field_2920: number = 1;

    // 831 obf: bootstrap.gg._qrr
    static readonly field_2921: number = 2;

    // 831 obf: bootstrap.gg._bkx
    static method_815(): boolean {
        return field_5923 && field_5924;
    }

    // 831 obf: bootstrap.gg._qrt
    static method_2436(arg0: boolean): void {
        field_5931 = arg0;
    }

    // 831 obf: bootstrap.gg._qru
    static method_2437(): boolean {
        return field_5931;
    }

    // 831 obf: bootstrap.gg.aF
    // 831 obf: bootstrap.gg._qrv
    static method_2438(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_5932[arg0] = arg1;
    }

    // 831 obf: bootstrap.gg._qrx
    static method_2439(arg0: number): boolean {
        if (MapOverlayManager.#field_5932[arg0] === undefined || MapOverlayManager.#field_5932[arg0] === true) {
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.gg._qry
    static method_2440(arg0: number, arg1: boolean): void {
        field_5934[arg0] = arg1;
    }

    // 831 obf: bootstrap.gg._qrz
    static method_2441(arg0: number | null | undefined): boolean {
        if (field_5934[arg0!] === undefined || field_5934[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.gg._qsb
    static method_2442(arg0: number, arg1: number): void {
        if (field_5937[arg0] === undefined) {
            method_4736(arg0, arg1);
        } else {
            field_5936[field_5937[arg0]].priority = arg1;
        }
    }

    // 831 obf: bootstrap.gg._qsd
    static method_2443(arg0: number): number {
        if (field_5937[arg0] === undefined) {
            throw new Error('741 ');
        }
        return field_5936[field_5937[arg0]].priority;
    }

    // 831 obf: bootstrap.gg._qsf
    static method_2444(arg0: unknown): void {
        field_5939 = arg0;
    }

    // 831 obf: bootstrap.gg._qsh
    static method_2445(arg0: unknown): void {
        field_5940 = arg0;
    }

    // 831 obf: bootstrap.gg._qsj
    static method_2446(arg0: unknown): void {
        field_5941 = arg0;
    }

    // 831 obf: bootstrap.gg._qsk
    static method_2447(arg0: number): void {
        field_5945 = arg0 < 1 ? MapOverlayManager.field_2918 : arg0;
    }

    // 831 obf: bootstrap.gg._qsl
    static method_2448(arg0: number): void {
        field_5946 = arg0 < 1 ? MapOverlayManager.field_2917 : arg0;
    }

    // 831 obf: bootstrap.gg._qsn
    static method_2449(arg0: boolean): void {
        field_5947 = arg0;
    }

    // 831 obf: bootstrap.gg._qso
    static method_2450(): void {
        field_5943.length = 0;
        field_5944.length = 0;
    }

    // 831 obf: bootstrap.gg._qsq
    static method_2451(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_2919) {
            field_5950 = arg1;
        } else if (arg0 === MapOverlayManager.field_2920) {
            field_5951 = arg1;
        } else if (arg0 === MapOverlayManager.field_2921) {
            field_5952 = arg1;
        }
    }

    // 831 obf: bootstrap.gg._qsr
    static method_2452(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_2919) {
            return field_5950;
        } else if (arg0 === MapOverlayManager.field_2920) {
            return field_5951;
        } else if (arg0 === MapOverlayManager.field_2921) {
            return field_5952;
        }
    }

    // 831 obf: bootstrap.gg._qss
    static method_2453(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_5895) {
            MapOverlayManager.method_2440(field_5892, !arg1);
        } else if (arg0 === field_5896) {
            MapOverlayManager.method_2440(field_5893, !arg1);
        } else if (arg0 === field_5897) {
            MapOverlayManager.method_2440(field_5894, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 831 obf: bootstrap.gg._qsu
    static method_2454(arg0: number): boolean | undefined {
        if (arg0 === field_5895) {
            return !MapOverlayManager.method_2441(field_5892);
        } else if (arg0 === field_5896) {
            return !MapOverlayManager.method_2441(field_5893);
        } else if (arg0 === field_5897) {
            return !MapOverlayManager.method_2441(field_5894);
        } else {
            return undefined;
        }
    }

    // 831 obf: bootstrap.gg._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._il
        field_1946: { method_1483: (arg0: number, arg1: number) => number | MSIType };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._bh
        field_936: {
            method_1138: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_1543: {
                method_1065: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_1072: (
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
                method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_1068: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_1064: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_1071: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_844: () => void;
                field_1523: number;
            };
            method_841: () => void;
            method_484: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 831 obf: bootstrap._cls
        field_2884: typeof FontProvider;
        // 831 obf: bootstrap._on
        field_2256: typeof ScriptRunner;
    }): void {
        field_5887 = arg0;
        field_5888 = field_5887.field_2119;
        field_5889 = field_5887.field_1946;
        field_5890 = field_5887.js5ResourceProvider;
        field_5891 = field_5887.field_936;
        method_4736(field_5893, -3);
        method_4736(field_5894, -2);
        method_4736(field_5892, -1);
        field_5938 = true;
        RGBAImage.method_812(method_4750);
    }

    // 831 obf: bootstrap.gg._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        {
            method_4732();
        }
    }

    // 831 obf: bootstrap.gg._qsw
    static method_2455(): void {
        for (let var1 = 0; var1 < field_5929.length; var1++) {
            const var2 = field_5929[var1];
            for (let var3 = 0; var3 < var2.field_2925.length; var3++) {
                const var4 = var2.field_2925[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_2893 !== undefined) {
                        var6.field_2893.method_420();
                    }
                    if (var6.field_2889 !== undefined) {
                        field_5891.gl.deleteBuffer(var6.field_1092);
                        field_5891.gl.deleteBuffer(var6.field_1093);
                    }
                    if (var6.field_2892 !== undefined) {
                        field_5891.gl.deleteBuffer(var6.field_1092);
                        for (let var7 = 0; var7 < (var6.field_2892.field_2900.field_1327 as { length: number }).length; var7++) {
                            (var6.field_2892.field_2900.field_1327 as { method_420: () => void }[])[var7].method_420();
                        }
                    }
                }
            }
        }
        field_5891.gl.deleteBuffer(field_5908!);
        field_5908 = undefined;
        field_5907 = 0;
        field_5930 = {};
        field_5929.length = 0;
        field_5934.length = 0;
        field_5928.length = 0;
        field_5922.length = 0;
        field_5926 = undefined;
        field_5927 = undefined;
        field_5923 = false;
        field_5924 = false;
        field_5948 = 0;
        field_5949.length = 0;
    }

    // 831 obf: bootstrap.gg._iv
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap.w
            w: number;
            // 831 obf: bootstrap._bxn
            field_1253: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_5923 || field_5929.length === 0) {
            return;
        }
        field_5924 = true;
        field_5942.length = 0;
        field_5916.x = arg2.x;
        field_5916.y = arg2.y;
        field_5916.w = arg2.w;
        field_5916.field_1253 = arg2.field_1253;
        field_5910.x = arg3;
        field_5910.y = arg4;
        mat4.set(arg1.method_2421(), field_5917);
        mat4.set(arg1.method_2422(), field_5918);
        const var1 = 0;
        for (let var2 = 0; var2 < field_5929.length; var2++) {
            const var3: {
                // 831 obf: bootstrap._qsx
                field_2922: boolean;
                // 831 obf: bootstrap._qta
                field_2923: number | undefined;
                // 831 obf: bootstrap._qtl
                field_2924: number[];
                // 831 obf: bootstrap._qtj
                field_2925: {
                    field_2893: { method_420: () => unknown };
                    field_2889: unknown;
                    field_1092: WebGLBuffer | null;
                    field_1093: WebGLBuffer | null;
                    field_2892: { field_2900: { field_1327: unknown } };
                }[][];
            } = field_5929[var2];
            var3.field_2922 = false;
            if (var3.field_2923 !== field_5927) {
                const var4 = (var3.field_2923! >> 8) & 255;
                const var5 = var3.field_2923! & 255;
                const var6 = field_5926!.method_2425(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { method_1290: () => { method_1889: (arg0: number) => unknown } }).method_1290().method_1889(1) !== arg0) {
                    var3.field_2922 = true;
                }
            }
        }
        if (field_5938) {
            method_4739();
            field_5938 = false;
        }
        for (let var7 = 0; var7 < field_5936.length; var7++) {
            const var8 = field_5936[var7].type;
            const var9 = field_5944[var8!];
            for (let var10 = 0; var10 < field_5929.length; var10++) {
                const var11: {
                    // 831 obf: bootstrap._qsx
                    field_2922: boolean;
                    // 831 obf: bootstrap._qta
                    field_2923: number | undefined;
                    // 831 obf: bootstrap._qtl
                    field_2924: number[];
                    // 831 obf: bootstrap._qtj
                    field_2925: {
                        field_2893: { method_420: () => unknown };
                        field_2889: unknown;
                        field_1092: WebGLBuffer | null;
                        field_1093: WebGLBuffer | null;
                        field_2892: { field_2900: { field_1327: unknown } };
                    }[][];
                } = field_5929[var10];
                const var12 = var11.field_2924[var8!];
                if (var12 !== undefined) {
                    method_4733(
                        var8,
                        (
                            var11.field_2925[var12] as {
                                field_2893: { method_420: () => unknown };
                                field_2889: unknown;
                                field_1092: WebGLBuffer | null;
                                field_1093: WebGLBuffer | null;
                                field_2892: { field_2900: { field_1327: unknown } };
                            }[] & {
                                field_2916: {
                                    field_2888: number;
                                    field_2885: {
                                        method_2418: () => boolean;
                                        method_1409: () => unknown;
                                        method_2398: () => number;
                                        method_2412: () => unknown;
                                        method_2413: () => unknown;
                                        method_2406: () => unknown;
                                        method_2399: () => number;
                                        method_2400: () => number;
                                        method_2401: () => unknown;
                                        method_2402: () => unknown;
                                        method_2396: () => number;
                                        method_2397: () => number;
                                        method_2405: () => unknown;
                                    };
                                    field_2886: boolean;
                                    field_2889: boolean;
                                    field_2890: boolean;
                                    field_2891: number;
                                    field_2892: boolean;
                                    field_2893: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
                                    field_2894: number;
                                    field_2895: number;
                                    field_2887: boolean;
                                    field_2896: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
                                    field_2897: { method_815: () => boolean; method_798: () => unknown };
                                    field_2858:
                                        | { x: number | undefined; y: number; field_1989: number | undefined; materialRgba: number }[]
                                        | undefined;
                                    field_1092: WebGLBuffer | null;
                                    field_1093: WebGLBuffer | null;
                                    field_2898: number[] | undefined;
                                    field_2899: number;
                                    field_2900: { texture: { method_442: () => unknown } };
                                }[];
                            }
                        ).field_2916,
                        var11.field_2922,
                        var9
                    );
                }
            }
        }
        field_5887.field_936.method_1138('MapOverlayManager end');
    }

    // 831 obf: bootstrap.gg._fxi
    static method_1642(arg0: {
        // 831 obf: bootstrap._vda
        method_2425: (arg0: number, arg1: number) => MapSquare | undefined;

        // 831 obf: bootstrap._vcw
        method_2426: () => number;

        // 831 obf: bootstrap._vcy
        method_2427: () => number;

        // 831 obf: bootstrap._vcu
        method_2428: () => { field_2171: unknown; field_2901: number }[];

        // 831 obf: bootstrap._vcs
        method_2429: () =>
            { method_2430: (arg0: unknown) => { x: number; field_1989: number } } | { method_2431: (arg0: CoordGrid) => unknown };

        // 831 obf: bootstrap._vea
        method_2432: () => {
            field_2902: MapSquare;
            field_2903: number;
            field_2904: number;
        }[];

        // 831 obf: bootstrap._hgx
        method_1681: () =>
            | { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1682: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_4732();
        field_5926 = arg0;
        field_5927 = ((field_5926.method_2426() + 1) << 8) | (field_5926.method_2427() + 1);
        method_4734(field_5927, LODLevel.field_2093);
    }

    // 831 obf: bootstrap.gg._sg
    static method_434(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_5926 === undefined) {
            return;
        }
        if (!field_5923 && !method_4756()) {
            return;
        }
        const var3 = field_5926.method_2432();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_2902;
            const var7 = ((var6.method_2433() as number) << 8) | (var6.method_2434() as number);
            let var8 = false;
            if (field_5930[var7] !== undefined) {
                field_5929[field_5930[var7]].field_2161 = var6.method_1643();
            } else {
                const var9 = var6.method_2435();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_2465();
                if (var10 === null) {
                    continue;
                }
                method_4734(var7, var6.method_1643(), var5.field_2903, var5.field_2904);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_2903 + var12.x * MapConstants.field_912;
                    let var14 = var5.field_2904 + var12.field_1989 * MapConstants.field_912;
                    const var15 = (var12 as { field_2934: { method_2466: () => unknown } }).field_2934.method_2466();
                    if (var15 !== -1) {
                        field_5929[field_5930[var7]].field_2930++;
                        let var16 = 0;
                        if ((var12 as { field_2934: { method_2467: () => unknown } }).field_2934.method_2467()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { field_2934: { method_2468: () => unknown } }).field_2934.method_2468() as number)) &
                                3;
                        }
                        (
                            field_5928.push as ((arg0: {
                                field_2923: number;
                                field_2929: {
                                    field_2894: number;
                                    field_2895: number;
                                    field_2891: unknown;
                                    field_2927: number;
                                    field_2928: unknown;
                                    field_2915: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_5928.push
                        )({
                            field_2923: var7,
                            field_2929: {
                                field_2894: var13,
                                field_2895: var14,
                                field_2891: var15,
                                field_2927: var16,
                                field_2928: (var12 as { field_2934: { method_2469: () => unknown } }).field_2934.method_2469(),
                                field_2915: {
                                    width: (var12 as { field_2934: { method_2470: () => number } }).field_2934.method_2470(),
                                    length: (var12 as { field_2934: { method_2471: () => number } }).field_2934.method_2471()
                                }
                            }
                        });
                    } else {
                        if (var12.level !== 0) {
                            continue;
                        }
                        let var17 = 0xffffffff;
                        if ((var12 as { field_2934: { method_2472: () => unknown } }).field_2934.method_2472()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.field_2381 === LocShape.field_2388 || var12.field_2381 === LocShape.field_2390) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.field_912;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.field_912;
                                var2 = var14 = var14 + MapConstants.field_912;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_912;
                                var2 = var14 + MapConstants.field_912;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.field_912;
                                var2 = var14;
                            }

                            (method_4735 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4735)(var7, field_5893, {
                                field_2906: var13,
                                field_2907: var14,
                                field_2908: var1,
                                field_2909: var2,
                                field_2905: var17,
                                field_2910: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2381 === LocShape.field_2391) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.field_912;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_912;
                                var2 = var14 = var14 + MapConstants.field_912;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.field_912;
                            }

                            (method_4735 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4735)(var7, field_5893, {
                                field_2906: var13,
                                field_2907: var14,
                                field_2908: var1,
                                field_2909: var2,
                                field_2905: var17,
                                field_2910: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2381 === LocShape.field_2392) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.field_912;
                                var2 = var14 + MapConstants.field_912;
                            } else {
                                var1 = var13 + MapConstants.field_912;
                                var2 = var14;
                                var14 += MapConstants.field_912;
                            }
                            (method_4735 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4735)(var7, field_5893, {
                                field_2906: var13,
                                field_2907: var14,
                                field_2908: var1,
                                field_2909: var2,
                                field_2905: var17,
                                field_2910: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { field_2934: { method_2473: () => unknown } }).field_2934.method_2473();
                    if (var18 !== -1) {
                        (field_5928.push as ((arg0: unknown) => number) & typeof field_5928.push)({
                            field_2923: var7,
                            field_2929: {
                                field_2894: var13,
                                field_2895: var14,
                                field_2888: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_5928.length !== 0) {
            for (let var19 = 0; var19 < field_5928.length; var19++) {
                const var20 = field_5928[var19];
                let var21 = method_4737(var20.field_2929);
                if (var21 === null) {
                    continue;
                }
                field_5928.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_5892;
                }
                if (var21 !== undefined) {
                    (method_4735 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_4735)(
                        var20.field_2923,
                        var21,
                        var20.field_2929
                    );
                } else if (var20.field_2929.field_2891 !== undefined) {
                    const var22 = field_5930[var20.field_2923!];
                    if (--field_5929[var22].field_2930 === 0) {
                        const var23 = field_5929[var22].field_2924[field_5894];
                        const var24 = field_5929[var22].field_2925[var23];
                        if (var24 !== undefined) {
                            (method_4744 as ((arg0: typeof var24) => void) & typeof method_4744)(var24);
                        }
                    }
                }
            }
        }
        method_4740();
        for (let id in field_5943) {
            const var25:
                | {
                      // 831 obf: bootstrap._qsz
                      remainingFlashTics: number;
                      // 831 obf: bootstrap._qvj
                      field_2926: number;
                  }
                | undefined = field_5943[id];
            if (var25 === undefined) {
                continue;
            }
            var25.remainingFlashTics--;
            if (var25.remainingFlashTics === 0) {
                if (var25.field_2926 <= 1 && !field_5947) {
                    field_5943[id] = undefined;
                } else {
                    var25.field_2926--;
                    var25.remainingFlashTics = field_5946;
                }
            }
        }
        for (let id in field_5944) {
            const var26:
                | {
                      // 831 obf: bootstrap._qsz
                      remainingFlashTics: number;
                      // 831 obf: bootstrap._qvj
                      field_2926: number;
                  }
                | undefined = field_5944[id];
            if (var26 === undefined) {
                continue;
            }
            var26.remainingFlashTics--;
            if (var26.remainingFlashTics === 0) {
                if (var26.field_2926 <= 1 && !field_5947) {
                    field_5944[id] = undefined;
                } else {
                    var26.field_2926--;
                    var26.remainingFlashTics = field_5946;
                }
            }
        }
    }

    // 831 obf: bootstrap.gg._quz
    static method_2456(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_5911[0] = arg0;
        field_5911[1] = arg1;
        field_5911[2] = arg2;
        (
            ScreenSpace.method_2419 as ((arg0: typeof field_5911, arg1: typeof field_5926) => ReturnType<typeof ScreenSpace.method_2419>) &
                typeof ScreenSpace.method_2419
        )(field_5911, field_5926);
        return {
            x: field_5916.x + ((field_5911[0] + 1) * field_5916.w) / 2,
            y: field_5916.y + ((field_5911[1] + 1) * field_5916.field_1253) / 2
        };
    }

    // 831 obf: bootstrap.gg._qva
    static method_2457(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_5916.field_1253 - arg1;
        mat4.set(field_5918, field_5919);
        const var1 = mat4.inverse(field_5919);
        if (var1 === null) {
            return undefined;
        }
        field_5921[0] = field_5920[0] = (2 * arg0) / field_5916.w - 1;
        field_5921[1] = field_5920[1] = (2 * arg1) / field_5916.field_1253 - 1;
        field_5921[3] = field_5920[3] = 1;
        field_5921[2] = 1;
        field_5920[2] = -1;
        mat4.method_195(field_5919, field_5920);
        mat4.method_195(field_5919, field_5921);
        field_5920[0] /= field_5920[3];
        field_5920[1] /= field_5920[3];
        field_5920[2] /= field_5920[3];
        field_5921[0] /= field_5921[3];
        field_5921[1] /= field_5921[3];
        field_5921[2] /= field_5921[3];
        vec3.normalize(
            (
                vec3.method_184 as ((arg0: typeof field_5920, arg1: typeof field_5921, arg2: typeof field_5911) => number[]) &
                    typeof vec3.method_184
            )(field_5920, field_5921, field_5911)
        );
        const var2 = field_5920[1] / field_5911[1];
        (vec3.scale as ((arg0: typeof field_5911, arg1: number) => number[]) & typeof vec3.scale)(field_5911, var2);
        (vec3.add as ((arg0: typeof field_5920, arg1: typeof field_5911) => unknown[]) & typeof vec3.add)(field_5920, field_5911);
        return CoordFine(0, field_5920[0], field_5920[1], field_5920[2]);
    }

    // 831 obf: bootstrap.gg._qvd
    static method_2458(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_4758(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_5926!.method_2429() as (
                { method_2430: (arg0: unknown) => { x: number; field_1989: number } } | { method_2431: (arg0: CoordGrid) => unknown }
            ) & {
                method_2431: (arg0: CoordGrid) => unknown;
            }
        ).method_2431(new CoordGrid(var1));
    }

    // 831 obf: bootstrap.gg._qvg
    static method_2459(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_5942.length; var1++) {
            const var2 = field_5942[var1];
            if (var2.field_2886 && var2.field_2885 !== undefined) {
                (arg2[arg2.length] as number | { method_2405: () => unknown }) = var2.field_2885;
            }
        }
        return true;
    }

    // 831 obf: bootstrap.gg._qvi
    static method_2460(arg0?: unknown): void {
        const var1 = field_5943[(globalThis as typeof globalThis & { field_2929: number }).field_2929];
        if (var1 === undefined) {
            field_5943[(globalThis as typeof globalThis & { field_2873: number }).field_2873] = {
                field_2926: field_5945,
                remainingFlashTics: field_5946
            };
        } else {
            var1.field_2926 = field_5945;
            var1.remainingFlashTics = field_5946;
        }
    }

    // 831 obf: bootstrap.gg._qvl
    static method_2461(arg0: number): void {
        const var1 = field_5944[arg0];
        if (var1 === undefined) {
            field_5944[arg0] = {
                field_2926: field_5945,
                remainingFlashTics: field_5946
            };
        } else {
            var1.field_2926 = field_5945;
            var1.remainingFlashTics = field_5946;
        }
    }

    // 831 obf: bootstrap.gg._qvm
    static method_2462(): undefined {
        field_5948 = 0;
        return MapOverlayManager.method_2463();
    }

    // 831 obf: bootstrap.gg._qvn
    static method_2463(): undefined {
        return field_5949[field_5948++];
    }

    // 831 obf: bootstrap.gg._qvo
    static method_2464(
        arg0: {
            // 831 obf: bootstrap._hl
            method_658: () => unknown;

            // 831 obf: bootstrap._lep
            method_2405: () => unknown;
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 831 obf: bootstrap._qtd
                  field_2888: number;
                  // 831 obf: bootstrap._fzb
                  field_2894: number;
                  // 831 obf: bootstrap._fzc
                  field_2895: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_658();
        const var3 = arg0.method_2405();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_5926!.method_2429() as (
                { method_2430: (arg0: unknown) => { x: number; field_1989: number } } | { method_2431: (arg0: CoordGrid) => unknown }
            ) & {
                method_2430: (arg0: unknown) => unknown;
            }
        ).method_2430(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.field_912;
        const var7 = (var5 as { field_1989: number }).field_1989 * MapConstants.field_912;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_5929.length; var9++) {
            const var10 = field_5929[var9];
            const var11 = var10.field_2924[(globalThis as typeof globalThis & { field_2935: number }).field_2935];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_2925[var11] as {
                        field_2893: { method_420: () => unknown };
                        field_2889: unknown;
                        field_1092: WebGLBuffer | null;
                        field_1093: WebGLBuffer | null;
                        field_2892: { field_2900: { field_1327: unknown } };
                    }[] & { field_2916: unknown }
                ).field_2916;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 831 obf: bootstrap._qtd
                                  field_2888: number;
                                  // 831 obf: bootstrap._fzb
                                  field_2894: number;
                                  // 831 obf: bootstrap._fzc
                                  field_2895: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_2888 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_2894) * (var6 - var1!.field_2894) + (var7 - var1!.field_2895) * (var7 - var1!.field_2895);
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
            return new CoordGrid(0, var1!.field_2894 / MapConstants.field_912, var1!.field_2895 / MapConstants.field_912);
        }
    }
}

// 831 obf: bootstrap.gg.aE
const method_4747 = MapOverlayManager.method_2439;
// 831 obf: bootstrap.gg.aD
const field_5934: {
    [index: number]: boolean | undefined;
    // 831 obf: bootstrap.length
    length?: number;
} = {};

// 831 obf: bootstrap.gg.aC
const method_4748 = MapOverlayManager.method_2441;
// 831 obf: bootstrap.gg.ar
const field_5935: Record<number, boolean> = {};

// 831 obf: bootstrap.gg.R
const method_4749 = (arg0: number | null | undefined): boolean => {
    if (field_5935[arg0!] === undefined || field_5935[arg0!] === false) {
        return false;
    }
    return true;
};
// 831 obf: bootstrap.gg.U
const field_5936 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 831 obf: bootstrap.gg.aM
const field_5937: Record<number, number> = {};
// 831 obf: bootstrap.gg.c
let field_5938 = false;

// 831 obf: bootstrap.gg.N
let field_5939: unknown = undefined;
// 831 obf: bootstrap.gg.aB
let field_5940: unknown = undefined;
// 831 obf: bootstrap.gg.au
let field_5941: unknown = undefined;

// 831 obf: bootstrap.gg.a
const field_5942 = new Array<{ field_2887: boolean; field_2886: boolean; field_2888: number; field_2885: { method_2405: () => unknown } }>(
    0
);
// 831 obf: bootstrap.gg.aA
const field_5943: ({ field_2926: number; remainingFlashTics: number } | undefined)[] = [];
// 831 obf: bootstrap.gg.d
const field_5944: ({ field_2926: number; remainingFlashTics: number } | undefined)[] = [];
// 831 obf: bootstrap.gg.s
let field_5945 = MapOverlayManager.field_2918;

// 831 obf: bootstrap.gg.am
let field_5946 = MapOverlayManager.field_2917;

// 831 obf: bootstrap.gg.ay
let field_5947 = false;

// 831 obf: bootstrap.gg.Y
let field_5948 = 0;
// 831 obf: bootstrap.gg.I
const field_5949 = new Array<undefined>(0);
// 831 obf: bootstrap.gg.aP
let field_5950 = false;
// 831 obf: bootstrap.gg.h
let field_5951 = false;
// 831 obf: bootstrap.gg.z
let field_5952 = false;

// 831 obf: bootstrap.gg.aG
const method_4750 = () => {
    if (field_5926 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 831 obf: bootstrap.gg.ag
const method_4751 = MapOverlayManager.method_21;

// 831 obf: bootstrap.gg.an
method_4732 = MapOverlayManager.method_2455;

// 831 obf: bootstrap.gg.H
const method_4752 = MapOverlayManager.mainDraw;

// 831 obf: bootstrap.gg.y
method_4733 = (
    arg0: number | null | undefined,
    arg1: {
        field_2888: number;
        field_2885: {
            method_2418: () => boolean;
            method_1409: () => unknown;
            method_2398: () => number;
            method_2412: () => unknown;
            method_2413: () => unknown;
            method_2406: () => unknown;
            method_2399: () => number;
            method_2400: () => number;
            method_2401: () => unknown;
            method_2402: () => unknown;
            method_2396: () => number;
            method_2397: () => number;
            method_2405: () => unknown;
        };
        field_2886: boolean;
        field_2889: boolean;
        field_2890: boolean;
        field_2891: number;
        field_2892: boolean;
        field_2893: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
        field_2894: number;
        field_2895: number;
        field_2887: boolean;
        field_2896: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
        field_2897: { method_815: () => boolean; method_798: () => unknown };
        field_2858: { x: number | undefined; y: number; field_1989: number | undefined; materialRgba: number }[] | undefined;
        field_1092: WebGLBuffer | null;
        field_1093: WebGLBuffer | null;
        field_2898: number[] | undefined;
        field_2899: number;
        field_2900: { texture: { method_442: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => {
    if (!arg2 && !method_4748(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_5931 && !(arg0 === field_5893 || arg0 === field_5894)) {
        arg2 = true;
    }
    if (arg2 && !method_4749(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_4753(var2);
        if (arg2 || !var3) {
            method_4754(var2);
        } else if (var3) {
            if (arg3 === undefined) {
                arg3 = field_5943[var2.field_2888];
            }
            method_4755(
                var2,
                arg3 as
                    | {
                          // 831 obf: bootstrap._qsz
                          remainingFlashTics: number;
                      }
                    | undefined
            );
        }
    }
};

// 831 obf: bootstrap.gg.P
const method_4753 = (arg0: {
    // 831 obf: bootstrap._qur
    field_2885: {
        method_2418: () => boolean;
        method_1409: () => unknown;
        method_2398: () => number;
        method_2412: () => unknown;
        method_2413: () => unknown;
        method_2406: () => unknown;
        method_2399: () => number;
        method_2400: () => number;
        method_2401: () => unknown;
        method_2402: () => unknown;
        method_2396: () => number;
        method_2397: () => number;
        method_2405: () => unknown;
    };
}): boolean => {
    if (arg0.field_2885 !== undefined) {
        if (!(method_4747 as ((arg0: unknown) => boolean) & typeof method_4747)(arg0.field_2885)) {
            return false;
        }
        if (arg0.field_2885.method_2418() === true) {
            if (arg0.field_2885.method_1409() !== undefined) {
                if (arg0.field_2885.method_2398() === MapOverlayManager.field_2919 && field_5950) {
                    return false;
                } else if (arg0.field_2885.method_2398() === MapOverlayManager.field_2920 && field_5951) {
                    return false;
                } else if (arg0.field_2885.method_2398() === MapOverlayManager.field_2921 && field_5952) {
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

// 831 obf: bootstrap.gg.m
const method_4754 = (arg0: {
    // 831 obf: bootstrap._qve
    field_2886: boolean;
    // 831 obf: bootstrap._qsy
    field_2887: boolean;
    // 831 obf: bootstrap._qtd
    field_2888: number;
    // 831 obf: bootstrap._qur
    field_2885: { method_2405: () => unknown };
}): void => {
    if (arg0.field_2886) {
        field_5942[field_5942.length] = arg0;
    }
};

// 831 obf: bootstrap.gg.X
const method_4755 = (
    arg0: {
        // 831 obf: bootstrap._qum
        field_2889: boolean;
        // 831 obf: bootstrap._qun
        field_2890: boolean;
        // 831 obf: bootstrap._qtq
        field_2891: number;
        // 831 obf: bootstrap._qvy
        field_2892: boolean;
        // 831 obf: bootstrap._pxk
        field_2893: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
        // 831 obf: bootstrap._qtd
        field_2888: number;
        // 831 obf: bootstrap._fzb
        field_2894: number;
        // 831 obf: bootstrap._fzc
        field_2895: number;
        // 831 obf: bootstrap._qur
        field_2885: {
            method_2412: () => unknown;
            method_2413: () => unknown;
            method_1409: () => unknown;
            method_2406: () => unknown;
            method_2399: () => number;
            method_2400: () => number;
            method_2398: () => number;
            method_2401: () => unknown;
            method_2402: () => unknown;
            method_2396: () => number;
            method_2397: () => number;
            method_2405: () => unknown;
        };
        // 831 obf: bootstrap._qsy
        field_2887: boolean;
        // 831 obf: bootstrap._qut
        field_2896: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
        // 831 obf: bootstrap._quu
        field_2897: { method_815: () => boolean; method_798: () => unknown };
        // 831 obf: bootstrap._qve
        field_2886: boolean;
        // 831 obf: bootstrap._qui
        field_2858: { x: number | undefined; y: number; field_1989: number | undefined; materialRgba: number }[] | undefined;
        // 831 obf: bootstrap._gkt
        field_1092: WebGLBuffer | null;
        // 831 obf: bootstrap._gkv
        field_1093: WebGLBuffer | null;
        // 831 obf: bootstrap._quk
        field_2898: number[] | undefined;
        // 831 obf: bootstrap._qvq
        field_2899: number;
        // 831 obf: bootstrap._qvz
        field_2900: { texture: { method_442: () => unknown } };
    },
    arg1?: {
        // 831 obf: bootstrap._qsz
        remainingFlashTics: number;
    }
) => {
    let var1: number;

    if (arg0.field_2889 !== undefined) {
        if (!arg0.field_2890) {
            method_4742(arg0);
        }
        method_4743(arg0);
        return;
    }
    if (arg0.field_2891 !== undefined) {
        return;
    }
    if (arg0.field_2892 !== undefined) {
        method_4745(arg0);
        return;
    }
    let var2 = 0;
    if (arg0.field_2893 !== undefined && arg0.field_2893.method_815()) {
        if (arg0.field_2888 !== undefined) {
            method_4738(arg0.field_2894, 0, arg0.field_2895);
            let var3 = arg0.field_2893.method_814();
            let var4 = (var3 as { method_791: (arg0: unknown) => unknown }).method_791(arg0.field_2893.method_798());
            let var5 = field_5909.x + (var4 as { field_1256: { left: number } }).field_1256.left;
            let var6 = field_5909.y + (var4 as { field_1256: { top: number } }).field_1256.top;
            if (arg0.field_2885 !== undefined) {
                const selector = arg0.field_2885.method_2412();
                if (selector === MapElementHorizontalAlignment.field_2830) {
                    var5 -= (var4 as { field_1260: number }).field_1260;
                } else if (selector === MapElementHorizontalAlignment.field_2831) {
                    var5 -= (var4 as { field_1260: number }).field_1260 / 2;
                } else if (selector === MapElementHorizontalAlignment.field_2832) {
                }
                const selector2 = arg0.field_2885.method_2413();
                if (selector2 === MapElementVerticalAlignment.field_2834) {
                } else if (selector2 === MapElementVerticalAlignment.field_2835) {
                    var6 -= (var4 as { field_1261: number }).field_1261 / 2;
                } else if (selector2 === MapElementVerticalAlignment.field_2836) {
                    var6 -= (var4 as { field_1261: number }).field_1261;
                }
            }
            const var7 = var5 + ((var4 as { field_1260: unknown }).field_1260 as number);
            const var8 = var6 + ((var4 as { field_1261: unknown }).field_1261 as number);
            var2 = (var4 as { field_1261: number }).field_1261;
            field_5942[field_5942.length] = arg0;
            if (var7 < 0 || var8 < 0 || var5 > field_5916.w || var6 > field_5916.field_1253) {
                arg0.field_2887 = false;
                return;
            }
            if (field_5910.x < var5 || field_5910.x > var7 || field_5910.y < var6 || field_5910.y > var8) {
                arg0.field_2887 = false;
            } else {
                arg0.field_2887 = true;
                if (arg0.field_2896 !== undefined && arg0.field_2896.method_815()) {
                    var3 = arg0.field_2896.method_814();
                    var4 = (var3 as { method_791: (arg0: unknown) => unknown }).method_791(arg0.field_2896.method_798());
                }
            }
            if (arg1 !== undefined && arg0.field_2897 === undefined) {
                if (arg1.remainingFlashTics > field_5946 / 2) {
                    var1 = ((field_5946 - arg1.remainingFlashTics) * 2) / field_5946;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_5946;
                }
                const var9 = field_5900 + (field_5901 - field_5900) * var1;
                const var10 = (field_5899 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_5902; var11++) {
                    const var12 = field_5903 + (var11 / (field_5902 - 1)) * (field_5904 - field_5903);
                    const var13 = var2 * var12 * 0.5;
                    let var14 = field_5909.x;
                    let var15 = field_5909.y;
                    if (arg0.field_2885 !== undefined) {
                        const selector3 = arg0.field_2885.method_2412();
                        if (selector3 === MapElementHorizontalAlignment.field_2830) {
                            var14 -= (var4 as { field_1260: number }).field_1260 / 2;
                        } else if (selector3 === MapElementHorizontalAlignment.field_2831) {
                        } else if (selector3 === MapElementHorizontalAlignment.field_2832) {
                            var14 -= (var4 as { field_1260: number }).field_1260 / 2;
                        }
                        const selector4 = arg0.field_2885.method_2413();
                        if (selector4 === MapElementVerticalAlignment.field_2834) {
                            var15 -= (var4 as { field_1261: number }).field_1261 / 2;
                        } else if (selector4 === MapElementVerticalAlignment.field_2835) {
                        } else if (selector4 === MapElementVerticalAlignment.field_2836) {
                            var15 += (var4 as { field_1261: number }).field_1261 / 2;
                        }
                    }
                    field_5891.field_1543.method_1065(var14, var15, var13, field_5898, var10, false);
                }
            }
            field_5891.field_1543.method_1072(
                var5,
                var6,
                var7,
                var8,
                0xffffffff,
                (var4 as { field_1094: unknown }).field_1094,
                (var4 as { field_1095: unknown }).field_1095,
                (var4 as { field_1096: unknown }).field_1096,
                (var4 as { field_1097: unknown }).field_1097,
                (var3 as { method_767: () => unknown }).method_767(),
                false
            );
            if (arg1 !== undefined && arg0.field_2897 !== undefined && arg0.field_2897.method_815()) {
                if (arg1.remainingFlashTics > field_5946 / 2) {
                    var1 = ((field_5946 - arg1.remainingFlashTics) * 2) / field_5946;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_5946;
                }
                const var16 = field_5900 + (field_5901 - field_5900) * var1;
                const var17 = (field_5899 << 8) | (var16 & 255);
                const var18 = arg0.field_2893.method_814();
                const var19 = (var18 as { method_791: (arg0: unknown) => unknown }).method_791(arg0.field_2897.method_798());
                let var20 = field_5909.x + (var19 as { field_1256: { left: number } }).field_1256.left;
                let var21 = field_5909.y + (var19 as { field_1256: { top: number } }).field_1256.top;
                if (arg0.field_2885 !== undefined) {
                    const selector5 = arg0.field_2885.method_2412();
                    if (selector5 === MapElementHorizontalAlignment.field_2830) {
                        var20 -= (var19 as { field_1260: number }).field_1260;
                    } else if (selector5 === MapElementHorizontalAlignment.field_2831) {
                        var20 -= (var19 as { field_1260: number }).field_1260 / 2;
                    } else if (selector5 === MapElementHorizontalAlignment.field_2832) {
                    }
                    const selector6 = arg0.field_2885.method_2413();
                    if (selector6 === MapElementVerticalAlignment.field_2834) {
                    } else if (selector6 === MapElementVerticalAlignment.field_2835) {
                        var21 -= ((var19 as { field_1261: number }).field_1261 / 2 + (var4 as { field_1261: number }).field_1261) / 2;
                    } else if (selector6 === MapElementVerticalAlignment.field_2836) {
                        var21 -=
                            (((var19 as { field_1261: unknown }).field_1261 as number) +
                                ((var4 as { field_1261: unknown }).field_1261 as number)) /
                            2;
                    }
                }
                const var22 = var20 + ((var19 as { field_1260: unknown }).field_1260 as number);
                const var23 = var21 + ((var19 as { field_1261: unknown }).field_1261 as number);
                field_5891.field_1543.method_1072(
                    var20,
                    var21,
                    var22,
                    var23,
                    var17,
                    (var19 as { field_1094: unknown }).field_1094,
                    (var19 as { field_1095: unknown }).field_1095,
                    (var19 as { field_1096: unknown }).field_1096,
                    (var19 as { field_1097: unknown }).field_1097,
                    (var18 as { method_767: () => unknown }).method_767(),
                    false
                );
            }
        }
    }
    if (arg0.field_2885 !== undefined && arg0.field_2885.method_1409() !== undefined) {
        const var24: typeof arg0.field_2885 = arg0.field_2885;
        method_4738(arg0.field_2894 + var24.method_2399(), 0, arg0.field_2895 + var24.method_2400());
        let var25: unknown = undefined;
        if (var24.method_2398() === MapOverlayManager.field_2919) {
            var25 = field_5939;
        } else if (var24.method_2398() === MapOverlayManager.field_2920) {
            var25 = field_5940;
        } else if (var24.method_2398() === MapOverlayManager.field_2921) {
            var25 = field_5941;
        }

        if (var25 !== undefined) {
            var25 = (
                field_5887.field_2884.method_1406 as ((arg0: typeof var25) => ReturnType<typeof field_5887.field_2884.method_1406>) &
                    typeof field_5887.field_2884.method_1406
            )(var25);
            if (var25 === null) {
                var25 = undefined;
            }
        }
        if (var25 === undefined) {
            return;
        }
        const var26 = (
            FontRenderer.method_1401 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var25, arg4: null) => number) &
                typeof FontRenderer.method_1401
        )(var24.method_1409() as string, undefined, 0, var25, null);
        const var27 = (
            FontRenderer.method_1402 as ((arg0: string, arg1: undefined, arg2: typeof var25, arg3: null) => number) &
                typeof FontRenderer.method_1402
        )(var24.method_1409() as string, undefined, var25, null);
        if (var2 === 0) {
            field_5909.y += var26 / 2;
        } else {
            field_5909.y -= var2 / 2;
        }
        const var28 = field_5909.x - var27 / 2 - 5;
        const var29 = field_5909.y - var26 - 2;
        if (var24.method_2401() !== 0) {
            field_5891.field_1543.method_1063(var28, var29, var27 + 10, var26 + 1, var24.method_2401(), false);
        }
        if (var24.method_2402() !== 0) {
            field_5891.field_1543.method_1068(var28, var29, var27 + 10, var26 + 1, 1, var24.method_2402(), false);
        }
        let var30 = var24.method_2396();
        if (arg0.field_2887 && var24.method_2397() !== -1) {
            var30 = var24.method_2397();
        }
        (
            FontRenderer.method_1396 as ((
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
                typeof FontRenderer.method_1396
        )(
            var24.method_1409() as string,
            field_5909.x,
            field_5909.y,
            var25,
            -1,
            -1,
            TextAlignment.field_873,
            TextAlignment.field_874,
            0,
            0,
            var30,
            255,
            null,
            null
        );
    }
    if (arg0.field_2885 !== undefined && arg0.field_2885.method_2406() !== undefined) {
        const var31: typeof arg0.field_2885 = arg0.field_2885;
        const var32 = var31.method_2406();
        field_5922.length = (var32 as { field_2858: { length: number } }).field_2858.length;
        for (let var33 = 0; var33 < field_5922.length; var33 += 2) {
            method_4738(
                (var32 as { field_2858: number[] }).field_2858[var33] + arg0.field_2894,
                0,
                (var32 as { field_2858: number[] }).field_2858[var33 + 1] + arg0.field_2895
            );
            field_5922[var33] = field_5909.x;
            field_5922[var33 + 1] = field_5909.y;
        }
        field_5891.field_1543.method_1064(
            field_5922,
            (var32 as { field_2862: unknown }).field_2862,
            (var32 as { field_2859: unknown }).field_2859,
            false
        );
        for (let var34 = 0; var34 < field_5922.length - 2; var34 += 2) {
            field_5891.field_1543.method_1071(
                field_5922[var34],
                field_5922[var34 + 1],
                field_5922[var34 + 2],
                field_5922[var34 + 3],
                1,
                (var32 as { field_2860: unknown[] }).field_2860[(var32 as { field_2861: number[] }).field_2861[var34 / 2]],
                false
            );
        }
        field_5891.field_1543.method_1071(
            field_5922[field_5922.length - 2],
            field_5922[field_5922.length - 1],
            field_5922[0],
            field_5922[1],
            1,
            (var32 as { field_2860: unknown[] }).field_2860[(var32 as { field_2861: number[] }).field_2861[field_5922.length / 2 - 1]],
            false
        );
    }
};

// 831 obf: bootstrap.gg.o
const method_4756 = (): boolean => {
    const var1 = field_5926!.method_2428();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_5923 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_5926!.method_2429() as (
                    { method_2430: (arg0: unknown) => { x: number; field_1989: number } } | { method_2431: (arg0: CoordGrid) => unknown }
                ) & {
                    method_2430: (arg0: unknown) => unknown;
                }
            ).method_2430(var3.field_2171);
            if (var4 !== undefined) {
                (
                    field_5928.push as ((arg0: {
                        field_2923: number | undefined;
                        field_2929: { field_2894: number; field_2895: number; field_2888: number };
                    }) => number) &
                        typeof field_5928.push
                )({
                    field_2923: field_5927,
                    field_2929: {
                        field_2894: (var4 as typeof var4 & { x: number }).x * MapConstants.field_912,
                        field_2895: (var4 as typeof var4 & { field_1989: number }).field_1989 * MapConstants.field_912,
                        field_2888: var3.field_2901
                    }
                });
            }
        }
    }
    return true;
};

// 831 obf: bootstrap.gg.B
method_4734 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_5930[arg0!] = field_5929.length;
    (field_5929[field_5929.length++] as
        | {
              // 831 obf: bootstrap._fwg
              field_2161: number;
              // 831 obf: bootstrap._qto
              field_2930: number;
              // 831 obf: bootstrap._qtl
              field_2924: number[];
              // 831 obf: bootstrap._qtj
              field_2925: {
                  field_2893: { method_420: () => unknown };
                  field_2889: unknown;
                  field_1092: WebGLBuffer | null;
                  field_1093: WebGLBuffer | null;
                  field_2892: { field_2900: { field_1327: unknown } };
              }[][];
              // 831 obf: bootstrap._qta
              field_2923: number | undefined;
              // 831 obf: bootstrap._qtf
              field_2931: number;
              // 831 obf: bootstrap._qth
              field_2932: number;
              // 831 obf: bootstrap._qtm
              field_2933: boolean;
              // 831 obf: bootstrap._qsx
              field_2922: boolean;
          }
        | {
              field_2923: number | undefined;
              field_2931: number | undefined;
              field_2932: number | undefined;
              field_2161: number;
              field_2925: {
                  field_2893: { method_420: () => void };
                  field_2889: unknown;
                  field_1092: WebGLBuffer | null;
                  field_1093: WebGLBuffer | null;
                  field_2892: { field_2900: { field_1327: { method_420: unknown }[] } };
              }[][];
              field_2924: {};
              field_2933: false;
              field_2930: number;
          }) = {
        field_2923: arg0,
        field_2931: arg2,
        field_2932: arg3,
        field_2161: arg1,
        field_2925: new Array<
            {
                field_2893: { method_420: () => void };
                field_2889: unknown;
                field_1092: WebGLBuffer | null;
                field_1093: WebGLBuffer | null;
                field_2892: { field_2900: { field_1327: { method_420: unknown }[] } };
            }[]
        >(0),
        field_2924: {},
        field_2933: false,
        field_2930: 0
    };
};

// 831 obf: bootstrap.gg.q
method_4735 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_5930[arg0!];
    let var2 = field_5929[var1].field_2924[arg1!];
    if (var2 === undefined) {
        var2 = field_5929[var1].field_2925.length;
        field_5929[var1].field_2924[arg1!] = var2;
        (field_5929[var1].field_2925[var2] as
            | {
                  field_2893: { method_420: () => unknown };
                  field_2889: unknown;
                  field_1092: WebGLBuffer | null;
                  field_1093: WebGLBuffer | null;
                  field_2892: { field_2900: { field_1327: unknown } };
              }[]
            | {
                  field_2935: number | null | undefined;
                  field_2916: {
                      // 831 obf: bootstrap._qui
                      field_2858: {
                          field_2115: number;
                          x: number | undefined;
                          field_1989: number | undefined;
                          y: number;
                          materialRgba: number;
                      }[];
                      // 831 obf: bootstrap._quk
                      field_2898: number[];
                      // 831 obf: bootstrap._qum
                      field_2889: boolean;
                      // 831 obf: bootstrap._qun
                      field_2890: boolean;
                      // 831 obf: bootstrap._qtd
                      field_2888: number;
                      // 831 obf: bootstrap._qud
                      field_2910: number;
                      // 831 obf: bootstrap._qtu
                      field_2906: number;
                      // 831 obf: bootstrap._qtw
                      field_2907: number;
                      // 831 obf: bootstrap._quw
                      field_2911: number;
                      // 831 obf: bootstrap._qty
                      field_2908: number | undefined;
                      // 831 obf: bootstrap._qtz
                      field_2909: number | undefined;
                      // 831 obf: bootstrap._qux
                      field_2912: number;
                      // 831 obf: bootstrap._qur
                      field_2885: {
                          method_2418: () => boolean;
                          method_1409: () => unknown;
                          method_2398: () => number;
                          method_2412: () => unknown;
                          method_2413: () => unknown;
                          method_2406: () => unknown;
                          method_2399: () => number;
                          method_2400: () => number;
                          method_2401: () => unknown;
                          method_2402: () => unknown;
                          method_2396: () => number;
                          method_2397: () => number;
                          method_2405: () => unknown;
                      };
                      // 831 obf: bootstrap._qve
                      field_2886: boolean;
                      // 831 obf: bootstrap._qtq
                      field_2891: number;
                      // 831 obf: bootstrap._qvy
                      field_2892: boolean;
                      // 831 obf: bootstrap._pxk
                      field_2893: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
                      // 831 obf: bootstrap._fzb
                      field_2894: number;
                      // 831 obf: bootstrap._fzc
                      field_2895: number;
                      // 831 obf: bootstrap._qsy
                      field_2887: boolean;
                      // 831 obf: bootstrap._qut
                      field_2896: { method_815: () => boolean; method_814: () => unknown; method_798: () => unknown };
                      // 831 obf: bootstrap._quu
                      field_2897: { method_815: () => boolean; method_798: () => unknown };
                      // 831 obf: bootstrap._gkt
                      field_1092: WebGLBuffer | null;
                      // 831 obf: bootstrap._gkv
                      field_1093: WebGLBuffer | null;
                      // 831 obf: bootstrap._qvq
                      field_2899: number;
                      // 831 obf: bootstrap._qvz
                      field_2900: { texture: { method_442: () => unknown } };
                  }[];
              }) = {
            field_2935: arg1,
            field_2916: new Array<{
                // 831 obf: bootstrap._qui
                field_2858: {
                    field_2115: number;
                    x: number | undefined;
                    field_1989: number | undefined;
                    y: number;
                    materialRgba: number;
                }[];
                // 831 obf: bootstrap._quk
                field_2898: number[];
                // 831 obf: bootstrap._qum
                field_2889: boolean;
                // 831 obf: bootstrap._qun
                field_2890: boolean;
                // 831 obf: bootstrap._qtd
                field_2888: number;
                // 831 obf: bootstrap._qud
                field_2910: number;
                // 831 obf: bootstrap._qtu
                field_2906: number;
                // 831 obf: bootstrap._qtw
                field_2907: number;
                // 831 obf: bootstrap._quw
                field_2911: number;
                // 831 obf: bootstrap._qty
                field_2908: number | undefined;
                // 831 obf: bootstrap._qtz
                field_2909: number | undefined;
                // 831 obf: bootstrap._qux
                field_2912: number;
                // 831 obf: bootstrap._qur
                field_2885: {
                    method_2418: () => boolean;
                    method_1409: () => unknown;
                    method_2398: () => number;
                    method_2412: () => number;
                    method_2413: () => number;
                    method_2406: () => unknown;
                    method_2399: () => number;
                    method_2400: () => number;
                    method_2401: () => number;
                    method_2402: () => number;
                    method_2396: () => number;
                    method_2397: () => number;
                    method_2405: () => number;
                };
                // 831 obf: bootstrap._qve
                field_2886: boolean;
                // 831 obf: bootstrap._qtq
                field_2891: number;
                // 831 obf: bootstrap._qvy
                field_2892: boolean;
                // 831 obf: bootstrap._pxk
                field_2893: class_11;
                // 831 obf: bootstrap._fzb
                field_2894: number;
                // 831 obf: bootstrap._fzc
                field_2895: number;
                // 831 obf: bootstrap._qsy
                field_2887: boolean;
                // 831 obf: bootstrap._qut
                field_2896: class_11;
                // 831 obf: bootstrap._quu
                field_2897: class_11;
                // 831 obf: bootstrap._gkt
                field_1092: WebGLBuffer | null;
                // 831 obf: bootstrap._gkv
                field_1093: WebGLBuffer | null;
                // 831 obf: bootstrap._qvq
                field_2899: number;
                // 831 obf: bootstrap._qvz
                field_2900: { texture: { method_442: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_5893) {
        if ((field_5929[var1].field_2925[var2] as { field_2893: { method_420: () => unknown }; field_2889: unknown; field_1092: WebGLBuffer | null; field_1093: WebGLBuffer | null; field_2892: { field_2900: { field_1327: unknown } }; }[] & { field_2916: { length: number } }).field_2916.length === 0) {
            (
                field_5929[var1].field_2925[var2] as {
                    field_2893: { method_420: () => unknown };
                    field_2889: unknown;
                    field_1092: WebGLBuffer | null;
                    field_1093: WebGLBuffer | null;
                    field_2892: { field_2900: { field_1327: unknown } };
                }[] & {
                    field_2916: {
                        push: (arg0: {
                            field_2858: {
                                field_2115: number;
                                x: number | undefined;
                                field_1989: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_2898: number[];
                            field_2889: boolean;
                            field_2890: boolean;
                        }) => void;
                    };
                }
            ).field_2916.push({
                field_2858: new Array<{
                    field_2115: number;
                    x: number | undefined;
                    field_1989: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_2898: new Array<number>(0),
                field_2889: true,
                field_2890: false
            });
        }
        const var3 = (
            field_5929[var1].field_2925[var2] as {
                field_2893: { method_420: () => unknown };
                field_2889: unknown;
                field_1092: WebGLBuffer | null;
                field_1093: WebGLBuffer | null;
                field_2892: { field_2900: { field_1327: unknown } };
            }[] & { field_2916: unknown[] }
        ).field_2916[0];
        (method_4741 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_4741)(var3, arg2);
    } else {
        (
            field_5929[var1].field_2925[var2] as {
                field_2893: { method_420: () => unknown };
                field_2889: unknown;
                field_1092: WebGLBuffer | null;
                field_1093: WebGLBuffer | null;
                field_2892: { field_2900: { field_1327: unknown } };
            }[] & {
                field_2916: {
                    push: (arg0: {
                        // 831 obf: bootstrap._qup
                        field_2872: undefined;
                        // 831 obf: bootstrap._qui
                        field_2858: {
                            field_2115: number;
                            x: number | undefined;
                            field_1989: number | undefined;
                            y: number;
                            materialRgba: number;
                        }[];
                        // 831 obf: bootstrap._quk
                        field_2898: number[];
                        // 831 obf: bootstrap._qum
                        field_2889: boolean;
                        // 831 obf: bootstrap._qun
                        field_2890: boolean;
                        // 831 obf: bootstrap._qtd
                        field_2888: number;
                        // 831 obf: bootstrap._qub
                        field_2905: number;
                        // 831 obf: bootstrap._qtu
                        field_2906: number;
                        // 831 obf: bootstrap._qtw
                        field_2907: number;
                        // 831 obf: bootstrap._qty
                        field_2908: number | undefined;
                        // 831 obf: bootstrap._qtz
                        field_2909: number | undefined;
                        // 831 obf: bootstrap._qud
                        field_2910: number;
                        // 831 obf: bootstrap._quw
                        field_2911: number;
                        // 831 obf: bootstrap._qux
                        field_2912: number;
                        // 831 obf: bootstrap._qur
                        field_2885: {
                            method_2418: () => boolean;
                            method_1409: () => unknown;
                            method_2398: () => number;
                            method_2412: () => unknown;
                            method_2413: () => unknown;
                            method_2406: () => unknown;
                            method_2399: () => number;
                            method_2400: () => number;
                            method_2401: () => unknown;
                            method_2402: () => unknown;
                            method_2396: () => number;
                            method_2397: () => number;
                            method_2405: () => unknown;
                        };
                        // 831 obf: bootstrap._qve
                        field_2886: boolean;
                        // 831 obf: bootstrap._qtq
                        field_2891: number;
                        // 831 obf: bootstrap._qvy
                        field_2892: boolean;
                        // 831 obf: bootstrap._pxk
                        field_2893: class_11;
                        // 831 obf: bootstrap._fzb
                        field_2894: number;
                        // 831 obf: bootstrap._fzc
                        field_2895: number;
                        // 831 obf: bootstrap._qsy
                        field_2887: boolean;
                        // 831 obf: bootstrap._qut
                        field_2896: class_11;
                        // 831 obf: bootstrap._quu
                        field_2897: class_11;
                        // 831 obf: bootstrap._gkt
                        field_1092: WebGLBuffer | null;
                        // 831 obf: bootstrap._gkv
                        field_1093: WebGLBuffer | null;
                        // 831 obf: bootstrap._qvq
                        field_2899: number;
                        // 831 obf: bootstrap._qvz
                        field_2900: { texture: { method_442: () => unknown } };
                    }) => void;
                };
            }
        ).field_2916.push(arg2);
        if (arg1 === field_5894 && --field_5929[var1].field_2930 === 0) {
            (
                method_4744 as ((
                    arg0: {
                        field_2893: { method_420: () => unknown };
                        field_2889: unknown;
                        field_1092: WebGLBuffer | null;
                        field_1093: WebGLBuffer | null;
                        field_2892: { field_2900: { field_1327: unknown } };
                    }[]
                ) => void) &
                    typeof method_4744
            )(field_5929[var1].field_2925[var2]);
        }
    }
    if (field_5937[arg1!] === undefined) {
        method_4736(arg1, 0);
    }
    if (arg2.field_2872 !== undefined) {
        field_5949.push(arg2.field_2872);
        arg2.field_2872 = undefined;
    }
};

// 831 obf: bootstrap.gg.i
method_4736 = (arg0: number | null | undefined, arg1: number): void => {
    field_5937[arg0!] = field_5936.length;
    field_5936.push({
        type: arg0,
        priority: arg1
    });
    field_5938 = true;
};

// 831 obf: bootstrap.gg.u
method_4737 = (arg0) => {
    if (arg0.field_2888 !== undefined) {
        let var1 = field_5889.method_1483(Js5ConfigGroup_.field_1293.field_1267, arg0.field_2888);
        if (var1 === null) {
            return null;
        }
        if ((var1 as typeof var1 & { method_2414: () => unknown }).method_2414()) {
            var1 = (
                var1 as typeof var1 & { method_2417: () => number | { method_2394: () => number; method_2423: () => unknown } }
            ).method_2417();
            if (var1 === null) {
                return null;
            }
            if (var1 === undefined || !(var1 as typeof var1 & { method_2418: () => unknown }).method_2418()) {
                return;
            }
        }
        if (!(var1 as typeof var1 & { method_2404: () => unknown }).method_2404()) {
            return undefined;
        }
        (arg0.field_2885 as
            | {
                  method_2418: () => boolean;
                  method_1409: () => unknown;
                  method_2398: () => number;
                  method_2412: () => unknown;
                  method_2413: () => unknown;
                  method_2406: () => unknown;
                  method_2399: () => number;
                  method_2400: () => number;
                  method_2401: () => unknown;
                  method_2402: () => unknown;
                  method_2396: () => number;
                  method_2397: () => number;
                  method_2405: () => unknown;
              }
            | number
            | { method_2394: () => number; method_2423: () => unknown }) = var1;
        if ((var1 as typeof var1 & { method_2394: () => number }).method_2394() !== -1) {
            arg0.field_2893 = RGBAImage.method_805((var1 as typeof var1 & { method_2394: () => number }).method_2394()) as {
                method_815: () => unknown;
                method_814: () => unknown;
                method_798: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_2395: () => number }).method_2395() !== -1) {
            arg0.field_2896 = RGBAImage.method_805((var1 as typeof var1 & { method_2395: () => number }).method_2395()) as {
                method_815: () => boolean;
                method_814: () => unknown;
                method_798: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_2410: () => number }).method_2410() !== -1) {
            arg0.field_2897 = RGBAImage.method_805((var1 as typeof var1 & { method_2410: () => number }).method_2410()) as {
                method_815: () => boolean;
                method_798: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_2393: () => unknown }).method_2393()) {
            const var2 = new CoordGrid(0, arg0.field_2894 / MapConstants.field_912, arg0.field_2895 / MapConstants.field_912);
            arg0.field_2872 = {
                field_2913: arg0.field_2888,
                field_2914: var2.pack()
            };
        }
        field_5935[(var1 as typeof var1 & { method_2405: number }).method_2405] = true;
        return (var1 as typeof var1 & { method_2405: () => unknown }).method_2405();
    } else if (arg0.field_2891 !== undefined) {
        const var3 = field_5889.method_1483(Js5ConfigGroup_.field_1291.field_1267, arg0.field_2891);
        if (var3 === null) {
            return null;
        }
        const var4 = (var3 as typeof var3 & { method_2394: () => unknown }).method_2394();
        if (var4 === undefined || var4 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_2915 !== undefined) {
            if (!(var3 as typeof var3 & { method_2423: () => unknown }).method_2423() || (arg0.field_2915.width === 1 && arg0.field_2915.length === 1)) {
                arg0.field_2915 = undefined;
            }
        }
        if (arg0.field_2893 === undefined) {
            arg0.field_2893 = (
                RGBAImage.method_805 as ((arg0: typeof var4) => ReturnType<typeof RGBAImage.method_805>) & typeof RGBAImage.method_805
            )(var4) as { method_815: () => unknown; method_814: () => unknown; method_798: () => unknown };
        }
        if (!arg0.field_2893.method_815()) {
            return null;
        }
        return field_5894;
    } else {
        throw new Error('742 ');
    }
};

// 831 obf: bootstrap.gg.x
const method_4757 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_5930[arg0];
    const var4 = field_5929[var3].field_2924[field_5893];
    const var5 = (
        field_5929[var3].field_2925[var4] as {
            field_2893: { method_420: () => unknown };
            field_2889: unknown;
            field_1092: WebGLBuffer | null;
            field_1093: WebGLBuffer | null;
            field_2892: { field_2900: { field_1327: unknown } };
        }[] & { field_2916: unknown }
    ).field_2916;
    const var6 = field_5926!.method_2425(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_5926!
            .method_1681()
            .method_1682(
                (var8 as { field_2910: number }).field_2910,
                (var8 as { field_2906: number }).field_2906,
                (var8 as { field_2907: number }).field_2907,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_2911: unknown }).field_2911 = (var8 as { field_2910: unknown }).field_2910;
        var9 = field_5926!
            .method_1681()
            .method_1682(
                (var8 as { field_2910: number }).field_2910,
                (var8 as { field_2908: number }).field_2908,
                (var8 as { field_2909: number }).field_2909,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_2912: unknown }).field_2912 = (var8 as { field_2910: unknown }).field_2910;
    }
};

// 831 obf: bootstrap.gg.ao
method_4738 = (arg0: number, arg1: number, arg2: number): void => {
    field_5913[0] = field_5918[0] * arg0 + field_5918[4] * arg1 + field_5918[8] * arg2 + field_5918[12];
    field_5913[1] = field_5918[1] * arg0 + field_5918[5] * arg1 + field_5918[9] * arg2 + field_5918[13];
    field_5913[3] = field_5918[3] * arg0 + field_5918[7] * arg1 + field_5918[11] * arg2 + field_5918[15];
    field_5909.x = field_5916.x + ((field_5913[0] / field_5913[3] + 1) * field_5916.w) / 2;
    field_5909.y = field_5916.y + ((-field_5913[1] / field_5913[3] + 1) * field_5916.field_1253) / 2;
};

// 831 obf: bootstrap.gg.A
const method_4758 = MapOverlayManager.method_2457;

// 831 obf: bootstrap.gg.av
const method_4759 = (
    arg0: {
        // 831 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 831 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 831 obf: bootstrap.gg.v
method_4739 = (): void => {
    field_5936.sort(method_4759);
    for (let var1 = 0; var1 < field_5936.length; var1++) {
        field_5937[field_5936[var1].type!] = var1;
    }
};

// 831 obf: bootstrap.gg.b
method_4740 = (): void => {
    const var1 = field_5910.x - field_5916.x;
    const var2 = field_5910.y - field_5916.y;
    for (let var3 = 0; var3 < field_5942.length; var3++) {
        const var4 = field_5942[var3];
        if (var4.field_2887) {
            if (!var4.field_2886) {
                var4.field_2886 = true;
                field_5887.field_2256.method_2424(ClientTriggerType.field_2362, var4.field_2888, var4.field_2885.method_2405(), var1, var2);
            }
            if (var4.field_2886) {
                field_5887.field_2256.method_2424(ClientTriggerType.field_2364, var4.field_2888, var4.field_2885.method_2405(), var1, var2);
            }
        } else if (var4.field_2886) {
            var4.field_2886 = false;
            field_5887.field_2256.method_2424(ClientTriggerType.field_2363, var4.field_2885, var4.field_2885.method_2405(), var1, var2);
        }
    }
};

// 831 obf: bootstrap.gg.aU
method_4741 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_2858.length; var3++) {
        if (arg1.field_2905 !== arg0.field_2858[var3].field_2115) {
            continue;
        }
        const var4 = arg0.field_2858[var3].x;
        const var5 = arg0.field_2858[var3].field_1989;
        if (var1 === undefined) {
            if (arg1.field_2906 === var4 && arg1.field_2907 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_2908 === var4 && arg1.field_2909 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_2858.length;
        (
            arg0.field_2858.push as ((arg0: { x: number; y: number; field_1989: number; materialRgba: number }) => number) &
                typeof arg0.field_2858.push
        )({
            x: arg1.field_2906,
            y: 0,
            field_1989: arg1.field_2907,
            materialRgba: arg1.field_2905
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_2858.length;
        (
            arg0.field_2858.push as ((arg0: {
                x: number | undefined;
                y: number;
                field_1989: number | undefined;
                materialRgba: number;
            }) => number) &
                typeof arg0.field_2858.push
        )({
            x: arg1.field_2908,
            y: 0,
            field_1989: arg1.field_2909,
            materialRgba: arg1.field_2905
        });
    }
    arg0.field_2898.push(var1);
    arg0.field_2898.push(var2);
};

// 831 obf: bootstrap.gg.C
method_4742 = (arg0) => {
    arg0.field_2890 = true;
    if (arg0.field_2858!.length === 0) {
        return;
    }
    arg0.field_1092 = field_5891.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5905 * arg0.field_2858!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_1093 = field_5891.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_2898!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_2858!.length; var7++) {
        const var8 = arg0.field_2858![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.field_1989!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_5891.gl.bindBuffer(field_5891.gl.ARRAY_BUFFER, arg0.field_1092);
    field_5891.gl.bufferData(field_5891.gl.ARRAY_BUFFER, var1, field_5891.gl.STATIC_DRAW);
    arg0.field_2899 = 0;
    for (let var9 = 0; var9 < arg0.field_2898!.length; var9++) {
        var5[arg0.field_2899++] = arg0.field_2898![var9];
    }
    field_5891.gl.bindBuffer(field_5891.gl.ELEMENT_ARRAY_BUFFER, arg0.field_1093);
    field_5891.gl.bufferData(field_5891.gl.ELEMENT_ARRAY_BUFFER, var4, field_5891.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_2858 = undefined;
    arg0.field_2898 = undefined;
};

// 831 obf: bootstrap.gg.V
method_4743 = (arg0): void => {
    field_5891.field_1543.method_844();
    const var1 = ShaderManager.method_394(ShaderType.field_992.id, new EffectList([EffectType.field_680]));
    ShaderManager.method_431(var1, true);
    field_5891.gl.lineWidth(1);
    field_5891.gl.bindBuffer(field_5891.gl.ARRAY_BUFFER, arg0.field_1092);
    field_5891.gl.bindBuffer(field_5891.gl.ELEMENT_ARRAY_BUFFER, arg0.field_1093);
    field_5891.gl.uniformMatrix4fv(var1.method_410(ShaderElement.field_708.id)!, false, field_5918);
    field_5891.gl.vertexAttribPointer(var1.method_412(ShaderElement.field_827.id), 3, field_5891.gl.FLOAT, false, field_5905, 0);
    field_5891.gl.vertexAttribPointer(var1.method_412(ShaderElement.field_829.id), 4, field_5891.gl.UNSIGNED_BYTE, false, field_5905, 12);
    field_5891.gl.drawElements(field_5891.gl.LINES, arg0.field_2899, field_5891.gl.UNSIGNED_SHORT, 0);
    field_5891.method_841();
    field_5891.method_484();
};

// 831 obf: bootstrap.gg.ac
method_4744 = (arg0) => {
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
              // 831 obf: bootstrap._btc
              field_1327: {
                  field_1261: number;
                  field_1260: number;
                  field_1096: number;
                  field_1094: number;
                  field_1097: number;
                  field_1095: number;
                  field_1838: unknown;
              }[];
              // 831 obf: bootstrap._qug
              field_2916: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_2916.length === 0) {
        return;
    }
    const var10 = {
        field_2936: new Array<{
            texture: unknown;
            field_1327: {
                field_1261: number;
                field_1260: number;
                field_1096: number;
                field_1094: number;
                field_1097: number;
                field_1095: number;
                field_1838: unknown;
            }[];
            field_2916: unknown[];
        }>(0),
        field_2937: new Array<WebGLBuffer | null>(0),
        field_2938: new Array<unknown>(0),
        field_2898: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_2916.length; var11++) {
        const var12:
            | {
                  // 831 obf: bootstrap._pxk
                  field_2893: {
                      method_798: () => number;
                      method_814: () => SpriteAtlasManager;
                      method_420: () => void;
                  };
                  // 831 obf: bootstrap._qtr
                  field_2927: number;
                  // 831 obf: bootstrap._fzb
                  field_2894: number;
                  // 831 obf: bootstrap._fzc
                  field_2895: number;
                  // 831 obf: bootstrap._qts
                  field_2928: unknown;
              }
            | { field_2892: boolean; field_2900: unknown; field_1092: WebGLBuffer | null; field_2899: number } = arg0.field_2916[var11];
        const var13 = (var12 as typeof var12 & { field_2893: { method_798: () => number } }).field_2893.method_798();
        const var14 = (var12 as typeof var12 & { field_2893: { method_814: () => SpriteAtlasManager } }).field_2893.method_814();
        const var15 = var14.method_767();

        for (let var16 = 0; var16 < var10.field_2936.length; var16++) {
            if (var10.field_2936[var16].texture === var15) {
                var9 = var10.field_2936[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_2936.push as ((arg0: { texture: unknown; field_1327: {}; field_2916: unknown[] }) => number) &
                    typeof var10.field_2936.push
            )({
                texture: var15,
                field_1327: {},
                field_2916: new Array<unknown>(0)
            });
            var9 = var10.field_2936[var10.field_2936.length - 1];
        }
        if (var9.field_1327[var13] === undefined) {
            const var17 = var14.method_791(var13);
            (var9.field_1327[var13] as
                | {
                      field_1261: number;
                      field_1260: number;
                      field_1096: number;
                      field_1094: number;
                      field_1097: number;
                      field_1095: number;
                      field_1838: unknown;
                  }
                | {
                      field_1838: {
                          method_798: () => number;
                          method_814: () => SpriteAtlasManager;
                          method_420: () => void;
                      };
                      field_1094: number;
                      field_1095: number;
                      field_1096: number;
                      field_1097: number;
                      field_1260: unknown;
                      field_1261: unknown;
                  }) = {
                field_1838: (
                    var12 as typeof var12 & {
                        field_2893:
                            | unknown
                            | {
                                  method_798: () => number;
                                  method_814: () => SpriteAtlasManager;
                                  method_420: () => void;
                              };
                    }
                ).field_2893,
                field_1094: var17.field_1094 * field_5891.field_1543.field_1523,
                field_1095: var17.field_1095 * field_5891.field_1543.field_1523,
                field_1096: var17.field_1096 * field_5891.field_1543.field_1523,
                field_1097: var17.field_1097 * field_5891.field_1543.field_1523,
                field_1260: var17.field_1260,
                field_1261: var17.field_1261
            };
        } else {
            (var12 as typeof var12 & { field_2893: { method_420: () => void } }).field_2893.method_420();
        }
        var9.field_2916!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_2936.length; var18++) {
        var9 = var10.field_2936[var18];
        const var19 = new ArrayBuffer(field_5906 * var9.field_2916!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_2916!.length; var24++) {
            const var25:
                | {
                      // 831 obf: bootstrap._pxk
                      field_2893: {
                          method_798: () => number;
                          method_814: () => SpriteAtlasManager;
                          method_420: () => void;
                      };
                      // 831 obf: bootstrap._qtr
                      field_2927: number;
                      // 831 obf: bootstrap._fzb
                      field_2894: number;
                      // 831 obf: bootstrap._fzc
                      field_2895: number;
                      // 831 obf: bootstrap._qts
                      field_2928: unknown;
                  }
                | { field_2892: boolean; field_2900: unknown; field_1092: WebGLBuffer | null; field_2899: number } = var9.field_2916![
                var24
            ] as {
                // 831 obf: bootstrap._pxk
                field_2893: {
                    method_798: () => number;
                    method_814: () => SpriteAtlasManager;
                    method_420: () => void;
                };
                // 831 obf: bootstrap._qtr
                field_2927: number;
                // 831 obf: bootstrap._fzb
                field_2894: number;
                // 831 obf: bootstrap._fzc
                field_2895: number;
                // 831 obf: bootstrap._qts
                field_2928: unknown;
            };
            const var26 = var25.field_2893.method_798();
            const var27 = (var25.field_2927 & 1) === 1 ? var9.field_1327[var26].field_1261 : var9.field_1327[var26].field_1260;
            const var28 = (var25.field_2927 & 1) === 1 ? var9.field_1327[var26].field_1260 : var9.field_1327[var26].field_1261;
            const var29 = var25.field_2894;
            const var30 = var25.field_2895 + MapConstants.field_912 * 2;
            const var31 = var30 - (MapConstants.field_912 * var28) / 5;
            const var32 = var29 + (MapConstants.field_912 * var27) / 5;
            const var33 = var25.field_2928 ? var9.field_1327[var26].field_1096 : var9.field_1327[var26].field_1094;
            const var34 = var25.field_2928 ? var9.field_1327[var26].field_1094 : var9.field_1327[var26].field_1096;

            if (var25.field_2927 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_1327[var26].field_1097;
                var3 = var5 = var34;
                var8 = var6 = var9.field_1327[var26].field_1095;
            } else if (var25.field_2927 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_1327[var26].field_1097;
                var7 = var5 = var34;
                var8 = var2 = var9.field_1327[var26].field_1095;
            } else if (var25.field_2927 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_1327[var26].field_1097;
                var1 = var7 = var34;
                var2 = var4 = var9.field_1327[var26].field_1095;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_1327[var26].field_1097;
                var1 = var3 = var34;
                var4 = var6 = var9.field_1327[var26].field_1095;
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
        const var35 = field_5891.gl.createBuffer();
        field_5891.gl.bindBuffer(field_5891.gl.ARRAY_BUFFER, var35);
        field_5891.gl.bufferData(field_5891.gl.ARRAY_BUFFER, var19, field_5891.gl.STATIC_DRAW);
        let var36 = var9.field_2916!.length * 6;
        if (var36 > field_5907) {
            if (field_5908 !== undefined) {
                field_5891.gl.deleteBuffer(field_5908);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_2916!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_5907 = var36;
            field_5908 = field_5891.gl.createBuffer();
            field_5891.gl.bindBuffer(field_5891.gl.ELEMENT_ARRAY_BUFFER, field_5908);
            field_5891.gl.bufferData(field_5891.gl.ELEMENT_ARRAY_BUFFER, var37, field_5891.gl.STATIC_DRAW);
        }
        var10.field_2898.push(var36);
        var10.field_2937.push(var35);
        var9.field_2916 = undefined;
    }
    arg0.field_2916.length = 0;
    for (let var40 = 0; var40 < var10.field_2936.length; var40++) {
        arg0.field_2916.push({
            field_2892: true,
            field_2900: var10.field_2936[var40],
            field_1092: var10.field_2937[var40],
            field_2899: var10.field_2898[var40]
        });
    }
};

// 831 obf: bootstrap.gg.aO
method_4745 = (arg0): void => {
    field_5891.field_1543.method_844();
    field_5891.setBlendState(true);
    const var1 = ShaderManager.method_394(ShaderType.field_993.id, new EffectList([EffectType.field_666]));
    ShaderManager.method_431(var1, true);
    field_5891.gl.bindBuffer(field_5891.gl.ARRAY_BUFFER, arg0.field_1092);
    field_5891.gl.bindBuffer(field_5891.gl.ELEMENT_ARRAY_BUFFER, field_5908!);
    const var2 = field_5891.bindTexture(TextureUnits.field_980, arg0.field_2900.texture.method_442(), field_5891.gl.TEXTURE_2D);
    field_5891.gl.uniform1i(var1.method_410(ShaderElement.field_725.id)!, var2);
    field_5891.gl.uniformMatrix4fv(var1.method_410(ShaderElement.field_708.id)!, false, field_5918);
    field_5891.gl.vertexAttribPointer(var1.method_412(ShaderElement.field_827.id), 3, field_5891.gl.FLOAT, false, field_5906, 0);
    field_5891.gl.vertexAttribPointer(var1.method_412(ShaderElement.field_834.id), 2, field_5891.gl.SHORT, false, field_5906, 12);
    field_5891.gl.drawElements(field_5891.gl.TRIANGLES, arg0.field_2899, field_5891.gl.UNSIGNED_SHORT, 0);
    field_5891.method_841();
    field_5891.method_484();
};

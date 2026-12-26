import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapElementType } from '../../game/runetek5/config/meltype/MapElementType';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { SpriteAtlasReference } from '../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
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

// 858 obf: bootstrap.bhk.am
let method_3844: () => void;
// 858 obf: bootstrap.bhk.y
let method_3845: (
    arg0: number | null | undefined,
    arg1: {
        field_2052: number;
        field_2049: {
            method_2371: () => boolean;
            method_909: () => unknown;
            method_2504: () => number;
            method_2373: () => unknown;
            method_2374: () => unknown;
            method_2368: () => unknown;
            method_2505: () => number;
            method_2506: () => number;
            method_2507: () => unknown;
            method_2508: () => unknown;
            method_2502: () => number;
            method_2503: () => number;
            getCategory: () => unknown;
        };
        field_2050: boolean;
        field_2053: boolean;
        field_2054: boolean;
        field_2055: number;
        field_2056: boolean;
        field_2057: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
        field_1983: number;
        field_1984: number;
        field_2051: boolean;
        field_2058: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
        field_2059: { isLoaded: () => boolean; method_394: () => unknown };
        field_1985: { x: number | undefined; y: number; z: number | undefined; materialRgba: number }[] | undefined;
        field_261: WebGLBuffer | null;
        field_262: WebGLBuffer | null;
        field_2060: number[] | undefined;
        field_2061: number;
        field_2062: { texture: { getTextureId: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => void;
// 858 obf: bootstrap.bhk.A
let method_3846: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 858 obf: bootstrap.bhk.L
let method_3847: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 858 obf: bootstrap._quw
        field_2043: undefined;
        // 858 obf: bootstrap._quq
        field_1985: { field_1717: number; x: number | undefined; z: number | undefined; y: number; materialRgba: number }[];
        // 858 obf: bootstrap._qus
        field_2060: number[];
        // 858 obf: bootstrap._quu
        field_2053: boolean;
        // 858 obf: bootstrap._quv
        field_2054: boolean;
        // 858 obf: bootstrap._qtk
        field_2052: number;
        // 858 obf: bootstrap._quj
        field_2063: number;
        // 858 obf: bootstrap._que
        field_2064: number;
        // 858 obf: bootstrap._quf
        field_2065: number;
        // 858 obf: bootstrap._quh
        field_2066: number | undefined;
        // 858 obf: bootstrap._qui
        field_2067: number | undefined;
        // 858 obf: bootstrap._qul
        field_2068: number;
        // 858 obf: bootstrap._qvb
        field_2069: number;
        // 858 obf: bootstrap._qvc
        field_2070: number;
        // 858 obf: bootstrap._qux
        field_2049: {
            method_2371: () => boolean;
            method_909: () => string;
            method_2504: () => number;
            method_2373: () => number;
            method_2374: () => number;
            method_2368: () => unknown;
            method_2505: () => number;
            method_2506: () => number;
            method_2507: () => number;
            method_2508: () => number;
            method_2502: () => number;
            method_2503: () => number;
            getCategory: () => number;
        };
        // 858 obf: bootstrap._qvk
        field_2050: boolean;
        // 858 obf: bootstrap._qtx
        field_2055: number;
        // 858 obf: bootstrap._qwa
        field_2056: boolean;
        // 858 obf: bootstrap._pye
        field_2057: SpriteAtlasReference;
        // 858 obf: bootstrap._fvu
        field_1983: number;
        // 858 obf: bootstrap._fvv
        field_1984: number;
        // 858 obf: bootstrap._qtd
        field_2051: boolean;
        // 858 obf: bootstrap._quy
        field_2058: SpriteAtlasReference;
        // 858 obf: bootstrap._qva
        field_2059: SpriteAtlasReference;
        // 858 obf: bootstrap._ghm
        field_261: WebGLBuffer | null;
        // 858 obf: bootstrap._ghn
        field_262: WebGLBuffer | null;
        // 858 obf: bootstrap._qvu
        field_2061: number;
        // 858 obf: bootstrap._qwb
        field_2062: { texture: { getTextureId: () => unknown } };
    }
) => void;
// 858 obf: bootstrap.bhk.i
let method_3848: (arg0: number | null | undefined, arg1: number) => void;
// 858 obf: bootstrap.bhk.t
let method_3849: (arg0: {
    // 858 obf: bootstrap._qtk
    field_2052: number;
    // 858 obf: bootstrap._qux
    field_2049: {
        method_2371: () => boolean;
        method_909: () => string;
        method_2504: () => number;
        method_2373: () => number;
        method_2374: () => number;
        method_2368: () => unknown;
        method_2505: () => number;
        method_2506: () => number;
        method_2507: () => number;
        method_2508: () => number;
        method_2502: () => number;
        method_2503: () => number;
        getCategory: () => number;
    };
    // 858 obf: bootstrap._pye
    field_2057: { isLoaded: () => unknown; method_409: () => unknown; method_394: () => unknown };
    // 858 obf: bootstrap._quy
    field_2058: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
    // 858 obf: bootstrap._qva
    field_2059: { isLoaded: () => boolean; method_394: () => unknown };
    // 858 obf: bootstrap._fvu
    field_1983: number;
    // 858 obf: bootstrap._fvv
    field_1984: number;
    // 858 obf: bootstrap._quw
    field_2043: { field_2071: number; field_2072: unknown };
    // 858 obf: bootstrap._qtx
    field_2055: number;
    // 858 obf: bootstrap._qud
    field_2073: { width: number; length: number } | undefined;
}) => unknown;
// 858 obf: bootstrap.bhk.an
let method_3850: (arg0: number, arg1: number, arg2: number) => void;
// 858 obf: bootstrap.bhk.v
let method_3851: () => void;
// 858 obf: bootstrap.bhk.b
let method_3852: () => void;
// 858 obf: bootstrap.bhk.aT
let method_3853: (
    arg0: {
        // 858 obf: bootstrap._quq
        field_1985: { field_1717: number; x: number | undefined; z: number | undefined; y: number; materialRgba: number }[];
        // 858 obf: bootstrap._qus
        field_2060: number[];
    },
    arg1: {
        // 858 obf: bootstrap._quj
        field_2063: number;
        // 858 obf: bootstrap._que
        field_2064: number;
        // 858 obf: bootstrap._quf
        field_2065: number;
        // 858 obf: bootstrap._quh
        field_2066: number | undefined;
        // 858 obf: bootstrap._qui
        field_2067: number | undefined;
    }
) => void;
// 858 obf: bootstrap.bhk.B
let method_3854: (arg0: {
    // 858 obf: bootstrap._quv
    field_2054: boolean;
    // 858 obf: bootstrap._quq
    field_1985: { x: number | undefined; y: number; z: number | undefined; materialRgba: number }[] | undefined;
    // 858 obf: bootstrap._ghm
    field_261: WebGLBuffer | null;
    // 858 obf: bootstrap._ghn
    field_262: WebGLBuffer | null;
    // 858 obf: bootstrap._qus
    field_2060: number[] | undefined;
    // 858 obf: bootstrap._qvu
    field_2061: number;
}) => void;
// 858 obf: bootstrap.bhk.U
let method_3855: (arg0: {
    // 858 obf: bootstrap._ghm
    field_261: WebGLBuffer | null;
    // 858 obf: bootstrap._ghn
    field_262: WebGLBuffer | null;
    // 858 obf: bootstrap._qvu
    field_2061: number;
}) => void;
// 858 obf: bootstrap.bhk.ab
let method_3856: (arg0: {
    // 858 obf: bootstrap._quo
    field_2074: { field_2056: boolean; field_2062: unknown; field_261: WebGLBuffer | null; field_2061: number }[];
}) => void;
// 858 obf: bootstrap.bhk.aN
let method_3857: (arg0: {
    // 858 obf: bootstrap._ghm
    field_261: WebGLBuffer | null;
    // 858 obf: bootstrap._qwb
    field_2062: { texture: { getTextureId: () => unknown } };
    // 858 obf: bootstrap._qvu
    field_2061: number;
}) => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.bhk.ah
let field_4449: {
    // 858 obf: bootstrap._bxu
    field_1434: unknown;
    // 858 obf: bootstrap._ib
    configProvider: {
        getConfigType: (
            arg0: number,
            arg1: number
        ) =>
            | {
                  getGraphic$0: () => number;
                  method_2501: () => number;
                  method_2512: () => number;
                  method_2369: () => boolean;
                  method_2370: () => { method_2371: unknown; getGraphic$0: unknown; method_2501: unknown; method_2512: unknown };
                  method_2509: () => boolean;
                  method_2500: () => boolean;
                  getCategory: () => number;
                  method_2371: () => boolean;
                  method_909: () => string;
                  method_2504: () => number;
                  method_2373: () => number;
                  method_2374: () => number;
                  method_2368: () => unknown;
                  method_2505: () => number;
                  method_2506: () => number;
                  method_2507: () => number;
                  method_2508: () => number;
                  method_2502: () => number;
                  method_2503: () => number;
              }
            | MSIType;
    };
    // 858 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 858 obf: bootstrap._bg
    field_33: {
        pushDebugEvent: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_930: {
            method_981: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_882: (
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
            method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_983: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_980: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_985: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_486: () => void;
            field_1017: number;
        };
        incrementActiveBatchesCount: () => void;
        method_194: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 858 obf: bootstrap._cmh
    field_1582: typeof FontProvider;
    // 858 obf: bootstrap._of
    scriptRunner: typeof ScriptRunner;
};
// 858 obf: bootstrap.bhk.D
let field_4450: unknown;
// 858 obf: bootstrap.bhk.R
let field_4451: typeof field_4449.configProvider;
// 858 obf: bootstrap.bhk.ac
let field_4452: unknown;
// 858 obf: bootstrap.bhk.ad
let field_4453: {
    // 858 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 858 obf: bootstrap._mhf
    field_930: {
        method_981: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_882: (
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
        method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_983: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_980: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_985: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_486: () => void;
        field_1017: number;
    };

    // 858 obf: bootstrap._mju
    incrementActiveBatchesCount: () => void;

    // 858 obf: bootstrap._mji
    method_194: () => void;

    // 858 obf: bootstrap._mht
    setBlendState: (arg0: boolean) => void;

    // 858 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 858 obf: bootstrap.bhk.r
const field_4454 = 999999;
// 858 obf: bootstrap.bhk.al
const field_4455 = 999998;
// 858 obf: bootstrap.bhk.ap
const field_4456 = 999997;
// 858 obf: bootstrap.bhk.g
const field_4457 = 0;
// 858 obf: bootstrap.bhk.Q
const field_4458 = 1;
// 858 obf: bootstrap.bhk.aQ
const field_4459 = 2;

// 858 obf: bootstrap.bhk.aa
const field_4460 = 24;
// 858 obf: bootstrap.bhk.ak
const field_4461 = 0xffff00;
// 858 obf: bootstrap.bhk.e
const field_4462 = 0;
// 858 obf: bootstrap.bhk.F
const field_4463 = 96;
// 858 obf: bootstrap.bhk.Y
const field_4464 = 5;
// 858 obf: bootstrap.bhk.aU
const field_4465 = 1.2;
// 858 obf: bootstrap.bhk.s
const field_4466 = 2;

// 858 obf: bootstrap.bhk.n
const field_4467 = 16;
// 858 obf: bootstrap.bhk.aK
const field_4468 = 16;
// 858 obf: bootstrap.bhk.aS
let field_4469 = 0;
// 858 obf: bootstrap.bhk.aP
let field_4470: WebGLBuffer | null | undefined = undefined;
// 858 obf: bootstrap.bhk.S
const field_4471 = {
    // 858 obf: bootstrap.bhk.x
    x: 0,
    // 858 obf: bootstrap.bhk.y
    y: 0
};
// 858 obf: bootstrap.bhk.aG
const field_4472 = {
    // 858 obf: bootstrap.bhk.x
    x: 0,
    // 858 obf: bootstrap.bhk.y
    y: 0
};
// 858 obf: bootstrap.bhk.aw
const field_4473 = new Float32Array(3);
// 858 obf: bootstrap.bhk.aJ
const field_4474 = new Float32Array(3);
// 858 obf: bootstrap.bhk.av
const field_4475 = new Float32Array(4);
// 858 obf: bootstrap.bhk.aH
const field_4476 = mat4.identity();
// 858 obf: bootstrap.bhk.ag
const field_4477 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 858 obf: bootstrap.bhk.E
const field_4478 = {
    // 858 obf: bootstrap.bhk.x
    x: 0,
    // 858 obf: bootstrap.bhk.y
    y: 0,
    // 858 obf: bootstrap.bhk.w
    w: 0,
    // 858 obf: bootstrap.bhk._bxp
    h: 0
};
// 858 obf: bootstrap.bhk.aj
const field_4479 = mat4.identity();
// 858 obf: bootstrap.bhk.C
const field_4480 = mat4.identity();
// 858 obf: bootstrap.bhk.az
const field_4481 = mat4.create();
// 858 obf: bootstrap.bhk.M
const field_4482 = new Float32Array(4);
// 858 obf: bootstrap.bhk.H
const field_4483 = new Float32Array(4);
// 858 obf: bootstrap.bhk.j
const field_4484 = new Array<number>(0);
// 858 obf: bootstrap.bhk.k
let field_4485 = false;
// 858 obf: bootstrap.bhk.Z
let field_4486 = false;

// 858 obf: bootstrap.bhk.aV
const field_4487 = undefined;
// 858 obf: bootstrap.bhk.ai
let field_4488:
    | {
          // 858 obf: bootstrap._vef
          getSquare: (arg0: number, arg1: number) => unknown;

          // 858 obf: bootstrap._vea
          method_2037: () => number;

          // 858 obf: bootstrap._ved
          method_2038: () => number;

          // 858 obf: bootstrap._vdx
          method_2036: () => { field_854: unknown; field_1778: number }[];

          // 858 obf: bootstrap._vdw
          getCurrentWorldMapArea: () =>
              { getDisplayCoord: (arg0: unknown) => { x: number; z: number } } | { method_1441: (arg0: CoordGrid) => unknown };

          // 858 obf: bootstrap._vfc
          method_2042: () => {
              field_1779: MapSquare;
              field_1780: number;
              field_1781: number;
          }[];

          // 858 obf: bootstrap._hek
          getHeightMap: () =>
              | { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
              | { method_1126: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
      }
    | undefined = undefined;
// 858 obf: bootstrap.bhk.O
let field_4489: number | undefined = undefined;
// 858 obf: bootstrap.bhk.I
const field_4490 = new Array<{
    // 858 obf: bootstrap._qth
    field_2079: number | undefined;
    // 858 obf: bootstrap._qti
    field_2084: {
        field_2055: number;
        field_2052: number;
        field_2049: {
            method_2371: () => boolean;
            method_909: () => string;
            method_2504: () => number;
            method_2373: () => number;
            method_2374: () => number;
            method_2368: () => unknown;
            method_2505: () => number;
            method_2506: () => number;
            method_2507: () => number;
            method_2508: () => number;
            method_2502: () => number;
            method_2503: () => number;
            getCategory: () => number;
        };
        field_2057: SpriteAtlasReference;
        field_2058: SpriteAtlasReference;
        field_2059: SpriteAtlasReference;
        field_1983: number;
        field_1984: number;
        field_2043: { field_2071: number; field_2072: unknown };
        field_2073: { width: number; length: number } | undefined;
    };
}>(0);
// 858 obf: bootstrap.bhk.ao
const field_4491 = new Array<{
    // 858 obf: bootstrap._fte
    field_1104: number;
    // 858 obf: bootstrap._qtv
    field_2085: number;
    // 858 obf: bootstrap._qtr
    field_2080: number[];
    // 858 obf: bootstrap._qtp
    field_2081: {
        field_2057: { destroy: () => unknown };
        field_2053: unknown;
        field_261: WebGLBuffer | null;
        field_262: WebGLBuffer | null;
        field_2056: { field_2062: { field_480: unknown } };
    }[][];
    // 858 obf: bootstrap._qth
    field_2079: number | undefined;
    // 858 obf: bootstrap._qtm
    field_2086: number;
    // 858 obf: bootstrap._qtn
    field_2087: number;
    // 858 obf: bootstrap._qtt
    field_2088: boolean;
    // 858 obf: bootstrap._qtb
    field_2078: boolean;
}>(0);
// 858 obf: bootstrap.bhk.V
let field_4492: Record<number, number> = {};
// 858 obf: bootstrap.bhk.aM
let field_4493 = true;

// 858 obf: bootstrap.bhk.aR
// 858 obf: bootstrap.bhk
export class MapOverlayManager {
    // 858 obf: bootstrap.bhk.ar
    static readonly #field_4494: Record<number, boolean> = {};

    private constructor() {}

    // 858 obf: bootstrap.bhk._qrr
    static readonly defaultFlashTics: number = 50;

    // 858 obf: bootstrap.bhk._qrs
    static readonly defaultFlashLoops: number = 3;

    // 858 obf: bootstrap.bhk._qrt
    static readonly field_2075: number = 0;

    // 858 obf: bootstrap.bhk._qru
    static readonly field_2076: number = 1;

    // 858 obf: bootstrap.bhk._qrv
    static readonly field_2077: number = 2;

    // 858 obf: bootstrap.bhk._bkx
    static isLoaded(): boolean {
        return field_4485 && field_4486;
    }

    // 858 obf: bootstrap.bhk._qrx
    static setDisableElements(arg0: boolean): void {
        field_4493 = arg0;
    }

    // 858 obf: bootstrap.bhk._qrz
    static getDisableElements(): boolean {
        return field_4493;
    }

    // 858 obf: bootstrap.bhk.aC
    // 858 obf: bootstrap.bhk._qsa
    static setDisableElement(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_4494[arg0] = arg1;
    }

    // 858 obf: bootstrap.bhk._qsc
    static getDisableElement(arg0: number): boolean {
        if (MapOverlayManager.#field_4494[arg0] === undefined || MapOverlayManager.#field_4494[arg0] === true) {
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.bhk._qsd
    static setDisableElementCategory(arg0: number, arg1: boolean): void {
        field_4496[arg0] = arg1;
    }

    // 858 obf: bootstrap.bhk._qse
    static getDisableElementCategory(arg0: number | null | undefined): boolean {
        if (field_4496[arg0!] === undefined || field_4496[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.bhk._qsf
    static setCategoryPriority(arg0: number, arg1: number): void {
        if (field_4499[arg0] === undefined) {
            method_3848(arg0, arg1);
        } else {
            field_4498[field_4499[arg0]].priority = arg1;
        }
    }

    // 858 obf: bootstrap.bhk._qsg
    static getCategoryPriority(arg0: number): number {
        if (field_4499[arg0] === undefined) {
            throw new Error('1610 ');
        }
        return field_4498[field_4499[arg0]].priority;
    }

    // 858 obf: bootstrap.bhk._qsi
    static setTextFontIDSmall(arg0: unknown): void {
        field_4501 = arg0;
    }

    // 858 obf: bootstrap.bhk._qsj
    static setTextFontIDMedium(arg0: unknown): void {
        field_4502 = arg0;
    }

    // 858 obf: bootstrap.bhk._qsl
    static setTextFontIDLarge(arg0: unknown): void {
        field_4503 = arg0;
    }

    // 858 obf: bootstrap.bhk._qsm
    static setFlashLoops(arg0: number): void {
        field_4507 = arg0 < 1 ? MapOverlayManager.defaultFlashLoops : arg0;
    }

    // 858 obf: bootstrap.bhk._qso
    static setFlashTics(arg0: number): void {
        field_4508 = arg0 < 1 ? MapOverlayManager.defaultFlashTics : arg0;
    }

    // 858 obf: bootstrap.bhk._qsp
    static setPerpetualFlash(arg0: boolean): void {
        field_4509 = arg0;
    }

    // 858 obf: bootstrap.bhk._qsr
    static stopCurrentFlashes(): void {
        field_4505.length = 0;
        field_4506.length = 0;
    }

    // 858 obf: bootstrap.bhk._qst
    static setDisableTextSize(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_2075) {
            field_4512 = arg1;
        } else if (arg0 === MapOverlayManager.field_2076) {
            field_4513 = arg1;
        } else if (arg0 === MapOverlayManager.field_2077) {
            field_4514 = arg1;
        }
    }

    // 858 obf: bootstrap.bhk._qsv
    static getDisableTextSize(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_2075) {
            return field_4512;
        } else if (arg0 === MapOverlayManager.field_2076) {
            return field_4513;
        } else if (arg0 === MapOverlayManager.field_2077) {
            return field_4514;
        }
    }

    // 858 obf: bootstrap.bhk._qsw
    static setDisableType(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_4457) {
            MapOverlayManager.setDisableElementCategory(field_4454, !arg1);
        } else if (arg0 === field_4458) {
            MapOverlayManager.setDisableElementCategory(field_4455, !arg1);
        } else if (arg0 === field_4459) {
            MapOverlayManager.setDisableElementCategory(field_4456, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 858 obf: bootstrap.bhk._qsx
    static getDisableType(arg0: number): boolean | undefined {
        if (arg0 === field_4457) {
            return !MapOverlayManager.getDisableElementCategory(field_4454);
        } else if (arg0 === field_4458) {
            return !MapOverlayManager.getDisableElementCategory(field_4455);
        } else if (arg0 === field_4459) {
            return !MapOverlayManager.getDisableElementCategory(field_4456);
        } else {
            return undefined;
        }
    }

    // 858 obf: bootstrap.bhk._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: number
            ) =>
                | {
                      getGraphic$0: () => number;
                      method_2501: () => number;
                      method_2512: () => number;
                      method_2369: () => boolean;
                      method_2370: () => { method_2371: unknown; getGraphic$0: unknown; method_2501: unknown; method_2512: unknown };
                      method_2509: () => boolean;
                      method_2500: () => boolean;
                      getCategory: () => number;
                      method_2371: () => boolean;
                      method_909: () => string;
                      method_2504: () => number;
                      method_2373: () => number;
                      method_2374: () => number;
                      method_2368: () => unknown;
                      method_2505: () => number;
                      method_2506: () => number;
                      method_2507: () => number;
                      method_2508: () => number;
                      method_2502: () => number;
                      method_2503: () => number;
                  }
                | MSIType;
        };
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._bg
        field_33: {
            pushDebugEvent: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_930: {
                method_981: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_882: (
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
                method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_983: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_980: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_985: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_486: () => void;
                field_1017: number;
            };
            incrementActiveBatchesCount: () => void;
            method_194: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 858 obf: bootstrap._cmh
        field_1582: typeof FontProvider;
        // 858 obf: bootstrap._of
        scriptRunner: typeof ScriptRunner;
    }): void {
        field_4449 = arg0;
        field_4450 = field_4449.field_1434;
        field_4451 = field_4449.configProvider;
        field_4452 = field_4449.js5ResourceProvider;
        field_4453 = field_4449.field_33;
        method_3848(field_4455, -3);
        method_3848(field_4456, -2);
        method_3848(field_4454, -1);
        field_4500 = true;
        RGBAImage.method_407(method_3862);
    }

    // 858 obf: bootstrap.bhk._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        {
            method_3844();
        }
    }

    // 858 obf: bootstrap.bhk._qsz
    static method_2515(): void {
        for (let var1 = 0; var1 < field_4491.length; var1++) {
            const var2 = field_4491[var1];
            for (let var3 = 0; var3 < var2.field_2081.length; var3++) {
                const var4 = var2.field_2081[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_2057 !== undefined) {
                        var6.field_2057.destroy();
                    }
                    if (var6.field_2053 !== undefined) {
                        field_4453.gl.deleteBuffer(var6.field_261);
                        field_4453.gl.deleteBuffer(var6.field_262);
                    }
                    if (var6.field_2056 !== undefined) {
                        field_4453.gl.deleteBuffer(var6.field_261);
                        for (let var7 = 0; var7 < (var6.field_2056.field_2062.field_480 as { length: number }).length; var7++) {
                            (var6.field_2056.field_2062.field_480 as { destroy: () => void }[])[var7].destroy();
                        }
                    }
                }
            }
        }
        field_4453.gl.deleteBuffer(field_4470!);
        field_4470 = undefined;
        field_4469 = 0;
        field_4492 = {};
        field_4491.length = 0;
        field_4496.length = 0;
        field_4490.length = 0;
        field_4484.length = 0;
        field_4488 = undefined;
        field_4489 = undefined;
        field_4485 = false;
        field_4486 = false;
        field_4510 = 0;
        field_4511.length = 0;
    }

    // 858 obf: bootstrap.bhk._il
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap.w
            w: number;
            // 858 obf: bootstrap._bxp
            h: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_4485 || field_4491.length === 0) {
            return;
        }
        field_4486 = true;
        field_4504.length = 0;
        field_4478.x = arg2.x;
        field_4478.y = arg2.y;
        field_4478.w = arg2.w;
        field_4478.h = arg2.h;
        field_4472.x = arg3;
        field_4472.y = arg4;
        mat4.set(arg1.method_2034(), field_4479);
        mat4.set(arg1.method_2035(), field_4480);
        const var1 = 0;
        for (let var2 = 0; var2 < field_4491.length; var2++) {
            const var3: {
                // 858 obf: bootstrap._qtb
                field_2078: boolean;
                // 858 obf: bootstrap._qth
                field_2079: number | undefined;
                // 858 obf: bootstrap._qtr
                field_2080: number[];
                // 858 obf: bootstrap._qtp
                field_2081: {
                    field_2057: { destroy: () => unknown };
                    field_2053: unknown;
                    field_261: WebGLBuffer | null;
                    field_262: WebGLBuffer | null;
                    field_2056: { field_2062: { field_480: unknown } };
                }[][];
            } = field_4491[var2];
            var3.field_2078 = false;
            if (var3.field_2079 !== field_4489) {
                const var4 = (var3.field_2079! >> 8) & 255;
                const var5 = var3.field_2079! & 255;
                const var6 = field_4488!.getSquare(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { getNode: () => { getVisibilityTestCycle: (arg0: number) => unknown } }).getNode().getVisibilityTestCycle(1) !== arg0) {
                    var3.field_2078 = true;
                }
            }
        }
        if (field_4500) {
            method_3851();
            field_4500 = false;
        }
        for (let var7 = 0; var7 < field_4498.length; var7++) {
            const var8 = field_4498[var7].type;
            const var9 = field_4506[var8!];
            for (let var10 = 0; var10 < field_4491.length; var10++) {
                const var11: {
                    // 858 obf: bootstrap._qtb
                    field_2078: boolean;
                    // 858 obf: bootstrap._qth
                    field_2079: number | undefined;
                    // 858 obf: bootstrap._qtr
                    field_2080: number[];
                    // 858 obf: bootstrap._qtp
                    field_2081: {
                        field_2057: { destroy: () => unknown };
                        field_2053: unknown;
                        field_261: WebGLBuffer | null;
                        field_262: WebGLBuffer | null;
                        field_2056: { field_2062: { field_480: unknown } };
                    }[][];
                } = field_4491[var10];
                const var12 = var11.field_2080[var8!];
                if (var12 !== undefined) {
                    method_3845(
                        var8,
                        (
                            var11.field_2081[var12] as {
                                field_2057: { destroy: () => unknown };
                                field_2053: unknown;
                                field_261: WebGLBuffer | null;
                                field_262: WebGLBuffer | null;
                                field_2056: { field_2062: { field_480: unknown } };
                            }[] & {
                                field_2074: {
                                    field_2052: number;
                                    field_2049: {
                                        method_2371: () => boolean;
                                        method_909: () => unknown;
                                        method_2504: () => number;
                                        method_2373: () => unknown;
                                        method_2374: () => unknown;
                                        method_2368: () => unknown;
                                        method_2505: () => number;
                                        method_2506: () => number;
                                        method_2507: () => unknown;
                                        method_2508: () => unknown;
                                        method_2502: () => number;
                                        method_2503: () => number;
                                        getCategory: () => unknown;
                                    };
                                    field_2050: boolean;
                                    field_2053: boolean;
                                    field_2054: boolean;
                                    field_2055: number;
                                    field_2056: boolean;
                                    field_2057: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
                                    field_1983: number;
                                    field_1984: number;
                                    field_2051: boolean;
                                    field_2058: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
                                    field_2059: { isLoaded: () => boolean; method_394: () => unknown };
                                    field_1985:
                                        { x: number | undefined; y: number; z: number | undefined; materialRgba: number }[] | undefined;
                                    field_261: WebGLBuffer | null;
                                    field_262: WebGLBuffer | null;
                                    field_2060: number[] | undefined;
                                    field_2061: number;
                                    field_2062: { texture: { getTextureId: () => unknown } };
                                }[];
                            }
                        ).field_2074,
                        var11.field_2078,
                        var9
                    );
                }
            }
        }
        field_4449.field_33.pushDebugEvent('MapOverlayManager end');
    }

    // 858 obf: bootstrap.bhk._fug
    static setWorld(arg0: {
        // 858 obf: bootstrap._vef
        getSquare: (arg0: number, arg1: number) => MapSquare | undefined;

        // 858 obf: bootstrap._vea
        method_2037: () => number;

        // 858 obf: bootstrap._ved
        method_2038: () => number;

        // 858 obf: bootstrap._vdx
        method_2036: () => { field_854: unknown; field_1778: number }[];

        // 858 obf: bootstrap._vdw
        getCurrentWorldMapArea: () =>
            { getDisplayCoord: (arg0: unknown) => { x: number; z: number } } | { method_1441: (arg0: CoordGrid) => unknown };

        // 858 obf: bootstrap._vfc
        method_2042: () => {
            field_1779: MapSquare;
            field_1780: number;
            field_1781: number;
        }[];

        // 858 obf: bootstrap._hek
        getHeightMap: () =>
            | { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1126: (arg0: number, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_3844();
        field_4488 = arg0;
        field_4489 = ((field_4488.method_2037() + 1) << 8) | (field_4488.method_2038() + 1);
        method_3846(field_4489, LODLevel.WORLDMAP_HIGH);
    }

    // 858 obf: bootstrap.bhk._rv
    static mainLogic(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_4488 === undefined) {
            return;
        }
        if (!field_4485 && !method_3868()) {
            return;
        }
        const var3 = field_4488.method_2042();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_1779;
            const var7 = ((var6.getSquareX() as number) << 8) | (var6.getSquareZ() as number);
            let var8 = false;
            if (field_4492[var7] !== undefined) {
                field_4491[field_4492[var7]].field_1104 = var6.method_1096();
            } else {
                const var9 = var6.method_1402();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_1342();
                if (var10 === null) {
                    continue;
                }
                method_3846(var7, var6.method_1096(), var5.field_1780, var5.field_1781);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_1780 + var12.x * MapConstants.FINE_PER_TILE;
                    let var14 = var5.field_1781 + var12.z * MapConstants.FINE_PER_TILE;
                    const var15 = (var12 as { config: { getMSI: () => unknown } }).config.getMSI();
                    if (var15 !== -1) {
                        field_4491[field_4492[var7]].field_2085++;
                        let var16 = 0;
                        if ((var12 as { config: { getMSIRotate: () => unknown } }).config.getMSIRotate()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { config: { getMSIAngle: () => unknown } }).config.getMSIAngle() as number)) &
                                3;
                        }
                        (
                            field_4490.push as ((arg0: {
                                field_2079: number;
                                field_2084: {
                                    field_1983: number;
                                    field_1984: number;
                                    field_2055: unknown;
                                    field_2082: number;
                                    field_2083: unknown;
                                    field_2073: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_4490.push
                        )({
                            field_2079: var7,
                            field_2084: {
                                field_1983: var13,
                                field_1984: var14,
                                field_2055: var15,
                                field_2082: var16,
                                field_2083: (var12 as { config: { getMSIMirror: () => unknown } }).config.getMSIMirror(),
                                field_2073: {
                                    width: (var12 as { config: { getLocWidth: () => number } }).config.getLocWidth(),
                                    length: (var12 as { config: { getLocLength: () => number } }).config.getLocLength()
                                }
                            }
                        });
                    } else {
                        if (var12.level !== 0) {
                            continue;
                        }
                        let var17 = 0xffffffff;
                        if ((var12 as { config: { getActive: () => unknown } }).config.getActive()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.shape === LocShape.WALL_STRAIGHT || var12.shape === LocShape.WALL_L) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.FINE_PER_TILE;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.FINE_PER_TILE;
                                var2 = var14 = var14 + MapConstants.FINE_PER_TILE;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.FINE_PER_TILE;
                                var2 = var14 + MapConstants.FINE_PER_TILE;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.FINE_PER_TILE;
                                var2 = var14;
                            }

                            (method_3847 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_3847)(var7, field_4455, {
                                field_2064: var13,
                                field_2065: var14,
                                field_2066: var1,
                                field_2067: var2,
                                field_2063: var17,
                                field_2068: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.shape === LocShape.WALL_SQUARECORNER) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.FINE_PER_TILE;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.FINE_PER_TILE;
                                var2 = var14 = var14 + MapConstants.FINE_PER_TILE;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.FINE_PER_TILE;
                            }

                            (method_3847 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_3847)(var7, field_4455, {
                                field_2064: var13,
                                field_2065: var14,
                                field_2066: var1,
                                field_2067: var2,
                                field_2063: var17,
                                field_2068: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.shape === LocShape.WALL_DIAGONAL) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.FINE_PER_TILE;
                                var2 = var14 + MapConstants.FINE_PER_TILE;
                            } else {
                                var1 = var13 + MapConstants.FINE_PER_TILE;
                                var2 = var14;
                                var14 += MapConstants.FINE_PER_TILE;
                            }
                            (method_3847 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_3847)(var7, field_4455, {
                                field_2064: var13,
                                field_2065: var14,
                                field_2066: var1,
                                field_2067: var2,
                                field_2063: var17,
                                field_2068: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { config: { getMapElement: () => unknown } }).config.getMapElement();
                    if (var18 !== -1) {
                        (field_4490.push as ((arg0: unknown) => number) & typeof field_4490.push)({
                            field_2079: var7,
                            field_2084: {
                                field_1983: var13,
                                field_1984: var14,
                                field_2052: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_4490.length !== 0) {
            for (let var19 = 0; var19 < field_4490.length; var19++) {
                const var20 = field_4490[var19];
                let var21 = method_3849(var20.field_2084);
                if (var21 === null) {
                    continue;
                }
                field_4490.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_4454;
                }
                if (var21 !== undefined) {
                    (method_3847 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_3847)(
                        var20.field_2079,
                        var21,
                        var20.field_2084
                    );
                } else if (var20.field_2084.field_2055 !== undefined) {
                    const var22 = field_4492[var20.field_2079!];
                    if (--field_4491[var22].field_2085 === 0) {
                        const var23 = field_4491[var22].field_2080[field_4456];
                        const var24 = field_4491[var22].field_2081[var23];
                        if (var24 !== undefined) {
                            (method_3856 as ((arg0: typeof var24) => void) & typeof method_3856)(var24);
                        }
                    }
                }
            }
        }
        method_3852();
        for (let id in field_4505) {
            const var25:
                | {
                      // 858 obf: bootstrap._qtf
                      remainingFlashTics: number;
                      // 858 obf: bootstrap._qvn
                      remainingFlashLoops: number;
                  }
                | undefined = field_4505[id];
            if (var25 === undefined) {
                continue;
            }
            var25.remainingFlashTics--;
            if (var25.remainingFlashTics === 0) {
                if (var25.remainingFlashLoops <= 1 && !field_4509) {
                    field_4505[id] = undefined;
                } else {
                    var25.remainingFlashLoops--;
                    var25.remainingFlashTics = field_4508;
                }
            }
        }
        for (let id in field_4506) {
            const var26:
                | {
                      // 858 obf: bootstrap._qtf
                      remainingFlashTics: number;
                      // 858 obf: bootstrap._qvn
                      remainingFlashLoops: number;
                  }
                | undefined = field_4506[id];
            if (var26 === undefined) {
                continue;
            }
            var26.remainingFlashTics--;
            if (var26.remainingFlashTics === 0) {
                if (var26.remainingFlashLoops <= 1 && !field_4509) {
                    field_4506[id] = undefined;
                } else {
                    var26.remainingFlashLoops--;
                    var26.remainingFlashTics = field_4508;
                }
            }
        }
    }

    // 858 obf: bootstrap.bhk._qvd
    static method_2516(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_4473[0] = arg0;
        field_4473[1] = arg1;
        field_4473[2] = arg2;
        (
            ScreenSpace.method_2032 as ((arg0: typeof field_4473, arg1: typeof field_4488) => ReturnType<typeof ScreenSpace.method_2032>) &
                typeof ScreenSpace.method_2032
        )(field_4473, field_4488);
        return {
            x: field_4478.x + ((field_4473[0] + 1) * field_4478.w) / 2,
            y: field_4478.y + ((field_4473[1] + 1) * field_4478.h) / 2
        };
    }

    // 858 obf: bootstrap.bhk._qve
    static method_2517(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_4478.h - arg1;
        mat4.set(field_4480, field_4481);
        const var1 = mat4.inverse(field_4481);
        if (var1 === null) {
            return undefined;
        }
        field_4483[0] = field_4482[0] = (2 * arg0) / field_4478.w - 1;
        field_4483[1] = field_4482[1] = (2 * arg1) / field_4478.h - 1;
        field_4483[3] = field_4482[3] = 1;
        field_4483[2] = 1;
        field_4482[2] = -1;
        mat4.multiplyVec4(field_4481, field_4482);
        mat4.multiplyVec4(field_4481, field_4483);
        field_4482[0] /= field_4482[3];
        field_4482[1] /= field_4482[3];
        field_4482[2] /= field_4482[3];
        field_4483[0] /= field_4483[3];
        field_4483[1] /= field_4483[3];
        field_4483[2] /= field_4483[3];
        vec3.normalize(vec3.subtract(field_4482, field_4483, field_4473));
        const var2 = field_4482[1] / field_4473[1];
        vec3.scale(field_4473, var2);
        vec3.add(field_4482, field_4473);
        return CoordFine(0, field_4482[0], field_4482[1], field_4482[2]);
    }

    // 858 obf: bootstrap.bhk._qvi
    static method_2427(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_3870(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_4488!.getCurrentWorldMapArea() as (
                { getDisplayCoord: (arg0: unknown) => { x: number; z: number } } | { method_1441: (arg0: CoordGrid) => unknown }
            ) & { method_1441: (arg0: CoordGrid) => unknown }
        ).method_1441(new CoordGrid(var1));
    }

    // 858 obf: bootstrap.bhk._qvl
    static method_2518(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_4504.length; var1++) {
            const var2 = field_4504[var1];
            if (var2.field_2050 && var2.field_2049 !== undefined) {
                (arg2[arg2.length] as number | { getCategory: () => unknown }) = var2.field_2049;
            }
        }
        return true;
    }

    // 858 obf: bootstrap.bhk._qvm
    static flashElement(arg0: number): void {
        const var1 = field_4505[arg0];
        if (var1 === undefined) {
            field_4505[arg0] = {
                remainingFlashLoops: field_4507,
                remainingFlashTics: field_4508
            };
        } else {
            var1.remainingFlashLoops = field_4507;
            var1.remainingFlashTics = field_4508;
        }
    }

    // 858 obf: bootstrap.bhk._qvp
    static flashElementCategory(arg0: number): void {
        const var1 = field_4506[arg0];
        if (var1 === undefined) {
            field_4506[arg0] = {
                remainingFlashLoops: field_4507,
                remainingFlashTics: field_4508
            };
        } else {
            var1.remainingFlashLoops = field_4507;
            var1.remainingFlashTics = field_4508;
        }
    }

    // 858 obf: bootstrap.bhk._qvr
    static method_2519(): undefined {
        field_4510 = 0;
        return MapOverlayManager.method_2520();
    }

    // 858 obf: bootstrap.bhk._qvs
    static method_2520(): undefined {
        return field_4511[field_4510++];
    }

    // 858 obf: bootstrap.bhk._qvt
    static findNearestElement(
        arg0: {
            // 858 obf: bootstrap._he
            method_87: () => unknown;

            // 858 obf: bootstrap._lda
            getCategory: () => number;
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 858 obf: bootstrap._qtk
                  field_2052: number;
                  // 858 obf: bootstrap._fvu
                  field_1983: number;
                  // 858 obf: bootstrap._fvv
                  field_1984: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_87();
        const var3 = arg0.getCategory();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_4488!.getCurrentWorldMapArea() as (
                { getDisplayCoord: (arg0: unknown) => { x: number; z: number } } | { method_1441: (arg0: CoordGrid) => unknown }
            ) & { getDisplayCoord: (arg0: unknown) => unknown }
        ).getDisplayCoord(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.FINE_PER_TILE;
        const var7 = (var5 as { z: number }).z * MapConstants.FINE_PER_TILE;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_4491.length; var9++) {
            const var10 = field_4491[var9];
            const var11 = var10.field_2080[var3];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_2081[var11] as {
                        field_2057: { destroy: () => unknown };
                        field_2053: unknown;
                        field_261: WebGLBuffer | null;
                        field_262: WebGLBuffer | null;
                        field_2056: { field_2062: { field_480: unknown } };
                    }[] & { field_2074: unknown }
                ).field_2074;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 858 obf: bootstrap._qtk
                                  field_2052: number;
                                  // 858 obf: bootstrap._fvu
                                  field_1983: number;
                                  // 858 obf: bootstrap._fvv
                                  field_1984: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_2052 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_1983) * (var6 - var1!.field_1983) + (var7 - var1!.field_1984) * (var7 - var1!.field_1984);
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
            return new CoordGrid(0, var1!.field_1983 / MapConstants.FINE_PER_TILE, var1!.field_1984 / MapConstants.FINE_PER_TILE);
        }
    }
}

// 858 obf: bootstrap.bhk.aA
const method_3859 = MapOverlayManager.getDisableElement;
// 858 obf: bootstrap.bhk.aE
const field_4496: {
    [index: number]: boolean | undefined;
    // 858 obf: bootstrap.length
    length?: number;
} = {};

// 858 obf: bootstrap.bhk.ay
const method_3860 = MapOverlayManager.getDisableElementCategory;
// 858 obf: bootstrap.bhk.aq
const field_4497: Record<number, boolean> = {};

// 858 obf: bootstrap.bhk.P
const method_3861 = (arg0: number | null | undefined): boolean => {
    if (field_4497[arg0!] === undefined || field_4497[arg0!] === false) {
        return false;
    }
    return true;
};
// 858 obf: bootstrap.bhk.T
const field_4498 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 858 obf: bootstrap.bhk.aL
const field_4499: Record<number, number> = {};
// 858 obf: bootstrap.bhk.c
let field_4500 = false;

// 858 obf: bootstrap.bhk.K
let field_4501: unknown = undefined;
// 858 obf: bootstrap.bhk.aD
let field_4502: unknown = undefined;
// 858 obf: bootstrap.bhk.at
let field_4503: unknown = undefined;

// 858 obf: bootstrap.bhk.a
const field_4504 = new Array<{ field_2051: boolean; field_2050: boolean; field_2052: number; field_2049: { getCategory: () => unknown } }>(
    0
);
// 858 obf: bootstrap.bhk.aB
const field_4505: ({ remainingFlashLoops: number; remainingFlashTics: number } | undefined)[] = [];
// 858 obf: bootstrap.bhk.d
const field_4506: ({ remainingFlashLoops: number; remainingFlashTics: number } | undefined)[] = [];
// 858 obf: bootstrap.bhk.q
let field_4507 = MapOverlayManager.defaultFlashLoops;

// 858 obf: bootstrap.bhk.af
let field_4508 = MapOverlayManager.defaultFlashTics;

// 858 obf: bootstrap.bhk.ax
let field_4509 = false;

// 858 obf: bootstrap.bhk.X
let field_4510 = 0;
// 858 obf: bootstrap.bhk.G
const field_4511 = new Array<undefined>(0);
// 858 obf: bootstrap.bhk.aO
let field_4512 = false;
// 858 obf: bootstrap.bhk.h
let field_4513 = false;
// 858 obf: bootstrap.bhk.z
let field_4514 = false;

// 858 obf: bootstrap.bhk.aF
const method_3862 = () => {
    if (field_4488 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 858 obf: bootstrap.bhk.ae
const method_3863 = MapOverlayManager.method_7;

// 858 obf: bootstrap.bhk.am
method_3844 = MapOverlayManager.method_2515;

// 858 obf: bootstrap.bhk.J
const method_3864 = MapOverlayManager.mainDraw;

// 858 obf: bootstrap.bhk.y
method_3845 = (
    arg0: number | null | undefined,
    arg1: {
        field_2052: number;
        field_2049: {
            method_2371: () => boolean;
            method_909: () => unknown;
            method_2504: () => number;
            method_2373: () => unknown;
            method_2374: () => unknown;
            method_2368: () => unknown;
            method_2505: () => number;
            method_2506: () => number;
            method_2507: () => unknown;
            method_2508: () => unknown;
            method_2502: () => number;
            method_2503: () => number;
            getCategory: () => unknown;
        };
        field_2050: boolean;
        field_2053: boolean;
        field_2054: boolean;
        field_2055: number;
        field_2056: boolean;
        field_2057: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
        field_1983: number;
        field_1984: number;
        field_2051: boolean;
        field_2058: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
        field_2059: { isLoaded: () => boolean; method_394: () => unknown };
        field_1985: { x: number | undefined; y: number; z: number | undefined; materialRgba: number }[] | undefined;
        field_261: WebGLBuffer | null;
        field_262: WebGLBuffer | null;
        field_2060: number[] | undefined;
        field_2061: number;
        field_2062: { texture: { getTextureId: () => unknown } };
    }[],
    arg2: boolean,
    arg3?: unknown
) => {
    if (!arg2 && !method_3860(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_4493 && !(arg0 === field_4455 || arg0 === field_4456)) {
        arg2 = true;
    }
    if (arg2 && !method_3861(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_3865(var2);
        if (arg2 || !var3) {
            method_3866(var2);
        } else if (var3) {
            if (arg3 === undefined) {
                arg3 = field_4505[var2.field_2052];
            }
            method_3867(
                var2,
                arg3 as
                    | {
                          // 858 obf: bootstrap._qtf
                          remainingFlashTics: number;
                      }
                    | undefined
            );
        }
    }
};

// 858 obf: bootstrap.bhk.N
const method_3865 = (arg0: {
    // 858 obf: bootstrap._qux
    field_2049: {
        method_2371: () => boolean;
        method_909: () => unknown;
        method_2504: () => number;
        method_2373: () => unknown;
        method_2374: () => unknown;
        method_2368: () => unknown;
        method_2505: () => number;
        method_2506: () => number;
        method_2507: () => unknown;
        method_2508: () => unknown;
        method_2502: () => number;
        method_2503: () => number;
        getCategory: () => unknown;
    };
}): boolean => {
    if (arg0.field_2049 !== undefined) {
        if (!(method_3859 as ((arg0: unknown) => boolean) & typeof method_3859)(arg0.field_2049)) {
            return false;
        }
        if (arg0.field_2049.method_2371() === true) {
            if (arg0.field_2049.method_909() !== undefined) {
                if (arg0.field_2049.method_2504() === MapOverlayManager.field_2075 && field_4512) {
                    return false;
                } else if (arg0.field_2049.method_2504() === MapOverlayManager.field_2076 && field_4513) {
                    return false;
                } else if (arg0.field_2049.method_2504() === MapOverlayManager.field_2077 && field_4514) {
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

// 858 obf: bootstrap.bhk.m
const method_3866 = (arg0: {
    // 858 obf: bootstrap._qvk
    field_2050: boolean;
    // 858 obf: bootstrap._qtd
    field_2051: boolean;
    // 858 obf: bootstrap._qtk
    field_2052: number;
    // 858 obf: bootstrap._qux
    field_2049: { getCategory: () => unknown };
}): void => {
    if (arg0.field_2050) {
        field_4504[field_4504.length] = arg0;
    }
};

// 858 obf: bootstrap.bhk.W
const method_3867 = (
    arg0: {
        // 858 obf: bootstrap._quu
        field_2053: boolean;
        // 858 obf: bootstrap._quv
        field_2054: boolean;
        // 858 obf: bootstrap._qtx
        field_2055: number;
        // 858 obf: bootstrap._qwa
        field_2056: boolean;
        // 858 obf: bootstrap._pye
        field_2057: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
        // 858 obf: bootstrap._qtk
        field_2052: number;
        // 858 obf: bootstrap._fvu
        field_1983: number;
        // 858 obf: bootstrap._fvv
        field_1984: number;
        // 858 obf: bootstrap._qux
        field_2049: {
            method_2373: () => unknown;
            method_2374: () => unknown;
            method_909: () => unknown;
            method_2368: () => unknown;
            method_2505: () => number;
            method_2506: () => number;
            method_2504: () => number;
            method_2507: () => unknown;
            method_2508: () => unknown;
            method_2502: () => number;
            method_2503: () => number;
            getCategory: () => unknown;
        };
        // 858 obf: bootstrap._qtd
        field_2051: boolean;
        // 858 obf: bootstrap._quy
        field_2058: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
        // 858 obf: bootstrap._qva
        field_2059: { isLoaded: () => boolean; method_394: () => unknown };
        // 858 obf: bootstrap._qvk
        field_2050: boolean;
        // 858 obf: bootstrap._quq
        field_1985: { x: number | undefined; y: number; z: number | undefined; materialRgba: number }[] | undefined;
        // 858 obf: bootstrap._ghm
        field_261: WebGLBuffer | null;
        // 858 obf: bootstrap._ghn
        field_262: WebGLBuffer | null;
        // 858 obf: bootstrap._qus
        field_2060: number[] | undefined;
        // 858 obf: bootstrap._qvu
        field_2061: number;
        // 858 obf: bootstrap._qwb
        field_2062: { texture: { getTextureId: () => unknown } };
    },
    arg1?: {
        // 858 obf: bootstrap._qtf
        remainingFlashTics: number;
    }
) => {
    let var1: number;

    if (arg0.field_2053 !== undefined) {
        if (!arg0.field_2054) {
            method_3854(arg0);
        }
        method_3855(arg0);
        return;
    }
    if (arg0.field_2055 !== undefined) {
        return;
    }
    if (arg0.field_2056 !== undefined) {
        method_3857(arg0);
        return;
    }
    let var2 = 0;
    if (arg0.field_2057 !== undefined && arg0.field_2057.isLoaded()) {
        if (arg0.field_2052 !== undefined) {
            method_3850(arg0.field_1983, 0, arg0.field_1984);
            let var3 = arg0.field_2057.method_409();
            let var4 = (var3 as { method_321: (arg0: unknown) => unknown }).method_321(arg0.field_2057.method_394());
            let var5 = field_4471.x + (var4 as { field_402: { left: number } }).field_402.left;
            let var6 = field_4471.y + (var4 as { field_402: { top: number } }).field_402.top;
            if (arg0.field_2049 !== undefined) {
                const selector = arg0.field_2049.method_2373();
                if (selector === MapElementHorizontalAlignment.field_1446) {
                    var5 -= (var4 as { field_406: number }).field_406;
                } else if (selector === MapElementHorizontalAlignment.field_1447) {
                    var5 -= (var4 as { field_406: number }).field_406 / 2;
                } else if (selector === MapElementHorizontalAlignment.field_1448) {
                }
                const selector2 = arg0.field_2049.method_2374();
                if (selector2 === MapElementVerticalAlignment.field_1972) {
                } else if (selector2 === MapElementVerticalAlignment.field_1973) {
                    var6 -= (var4 as { field_407: number }).field_407 / 2;
                } else if (selector2 === MapElementVerticalAlignment.field_1974) {
                    var6 -= (var4 as { field_407: number }).field_407;
                }
            }
            const var7 = var5 + ((var4 as { field_406: unknown }).field_406 as number);
            const var8 = var6 + ((var4 as { field_407: unknown }).field_407 as number);
            var2 = (var4 as { field_407: number }).field_407;
            field_4504[field_4504.length] = arg0;
            if (var7 < 0 || var8 < 0 || var5 > field_4478.w || var6 > field_4478.h) {
                arg0.field_2051 = false;
                return;
            }
            if (field_4472.x < var5 || field_4472.x > var7 || field_4472.y < var6 || field_4472.y > var8) {
                arg0.field_2051 = false;
            } else {
                arg0.field_2051 = true;
                if (arg0.field_2058 !== undefined && arg0.field_2058.isLoaded()) {
                    var3 = arg0.field_2058.method_409();
                    var4 = (var3 as { method_321: (arg0: unknown) => unknown }).method_321(arg0.field_2058.method_394());
                }
            }
            if (arg1 !== undefined && arg0.field_2059 === undefined) {
                if (arg1.remainingFlashTics > field_4508 / 2) {
                    var1 = ((field_4508 - arg1.remainingFlashTics) * 2) / field_4508;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_4508;
                }
                const var9 = field_4462 + (field_4463 - field_4462) * var1;
                const var10 = (field_4461 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_4464; var11++) {
                    const var12 = field_4465 + (var11 / (field_4464 - 1)) * (field_4466 - field_4465);
                    const var13 = var2 * var12 * 0.5;
                    let var14 = field_4471.x;
                    let var15 = field_4471.y;
                    if (arg0.field_2049 !== undefined) {
                        const selector3 = arg0.field_2049.method_2373();
                        if (selector3 === MapElementHorizontalAlignment.field_1446) {
                            var14 -= (var4 as { field_406: number }).field_406 / 2;
                        } else if (selector3 === MapElementHorizontalAlignment.field_1447) {
                        } else if (selector3 === MapElementHorizontalAlignment.field_1448) {
                            var14 -= (var4 as { field_406: number }).field_406 / 2;
                        }
                        const selector4 = arg0.field_2049.method_2374();
                        if (selector4 === MapElementVerticalAlignment.field_1972) {
                            var15 -= (var4 as { field_407: number }).field_407 / 2;
                        } else if (selector4 === MapElementVerticalAlignment.field_1973) {
                        } else if (selector4 === MapElementVerticalAlignment.field_1974) {
                            var15 += (var4 as { field_407: number }).field_407 / 2;
                        }
                    }
                    field_4453.field_930.method_981(var14, var15, var13, field_4460, var10, false);
                }
            }
            field_4453.field_930.method_882(
                var5,
                var6,
                var7,
                var8,
                0xffffffff,
                (var4 as { field_314: unknown }).field_314,
                (var4 as { field_315: unknown }).field_315,
                (var4 as { field_316: unknown }).field_316,
                (var4 as { field_317: unknown }).field_317,
                (var3 as { method_315: () => unknown }).method_315(),
                false
            );
            if (arg1 !== undefined && arg0.field_2059 !== undefined && arg0.field_2059.isLoaded()) {
                if (arg1.remainingFlashTics > field_4508 / 2) {
                    var1 = ((field_4508 - arg1.remainingFlashTics) * 2) / field_4508;
                } else {
                    var1 = (arg1.remainingFlashTics * 2) / field_4508;
                }
                const var16 = field_4462 + (field_4463 - field_4462) * var1;
                const var17 = (field_4461 << 8) | (var16 & 255);
                const var18 = arg0.field_2057.method_409();
                const var19 = (var18 as { method_321: (arg0: unknown) => unknown }).method_321(arg0.field_2059.method_394());
                let var20 = field_4471.x + (var19 as { field_402: { left: number } }).field_402.left;
                let var21 = field_4471.y + (var19 as { field_402: { top: number } }).field_402.top;
                if (arg0.field_2049 !== undefined) {
                    const selector5 = arg0.field_2049.method_2373();
                    if (selector5 === MapElementHorizontalAlignment.field_1446) {
                        var20 -= (var19 as { field_406: number }).field_406;
                    } else if (selector5 === MapElementHorizontalAlignment.field_1447) {
                        var20 -= (var19 as { field_406: number }).field_406 / 2;
                    } else if (selector5 === MapElementHorizontalAlignment.field_1448) {
                    }
                    const selector6 = arg0.field_2049.method_2374();
                    if (selector6 === MapElementVerticalAlignment.field_1972) {
                    } else if (selector6 === MapElementVerticalAlignment.field_1973) {
                        var21 -= ((var19 as { field_407: number }).field_407 / 2 + (var4 as { field_407: number }).field_407) / 2;
                    } else if (selector6 === MapElementVerticalAlignment.field_1974) {
                        var21 -=
                            (((var19 as { field_407: unknown }).field_407 as number) +
                                ((var4 as { field_407: unknown }).field_407 as number)) /
                            2;
                    }
                }
                const var22 = var20 + ((var19 as { field_406: unknown }).field_406 as number);
                const var23 = var21 + ((var19 as { field_407: unknown }).field_407 as number);
                field_4453.field_930.method_882(
                    var20,
                    var21,
                    var22,
                    var23,
                    var17,
                    (var19 as { field_314: unknown }).field_314,
                    (var19 as { field_315: unknown }).field_315,
                    (var19 as { field_316: unknown }).field_316,
                    (var19 as { field_317: unknown }).field_317,
                    (var18 as { method_315: () => unknown }).method_315(),
                    false
                );
            }
        }
    }
    if (arg0.field_2049 !== undefined && arg0.field_2049.method_909() !== undefined) {
        const var24: typeof arg0.field_2049 = arg0.field_2049;
        method_3850(arg0.field_1983 + var24.method_2505(), 0, arg0.field_1984 + var24.method_2506());
        let var25: unknown = undefined;
        if (var24.method_2504() === MapOverlayManager.field_2075) {
            var25 = field_4501;
        } else if (var24.method_2504() === MapOverlayManager.field_2076) {
            var25 = field_4502;
        } else if (var24.method_2504() === MapOverlayManager.field_2077) {
            var25 = field_4503;
        }

        if (var25 !== undefined) {
            var25 = (
                field_4449.field_1582.method_904 as ((arg0: typeof var25) => ReturnType<typeof field_4449.field_1582.method_904>) &
                    typeof field_4449.field_1582.method_904
            )(var25);
            if (var25 === null) {
                var25 = undefined;
            }
        }
        if (var25 === undefined) {
            return;
        }
        const var26 = (
            FontRenderer.method_899 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var25, arg4: null) => number) &
                typeof FontRenderer.method_899
        )(var24.method_909() as string, undefined, 0, var25, null);
        const var27 = (
            FontRenderer.method_900 as ((arg0: string, arg1: undefined, arg2: typeof var25, arg3: null) => number) &
                typeof FontRenderer.method_900
        )(var24.method_909() as string, undefined, var25, null);
        if (var2 === 0) {
            field_4471.y += var26 / 2;
        } else {
            field_4471.y -= var2 / 2;
        }
        const var28 = field_4471.x - var27 / 2 - 5;
        const var29 = field_4471.y - var26 - 2;
        if (var24.method_2507() !== 0) {
            field_4453.field_930.method_979(var28, var29, var27 + 10, var26 + 1, var24.method_2507(), false);
        }
        if (var24.method_2508() !== 0) {
            field_4453.field_930.method_983(var28, var29, var27 + 10, var26 + 1, 1, var24.method_2508(), false);
        }
        let var30 = var24.method_2502();
        if (arg0.field_2051 && var24.method_2503() !== -1) {
            var30 = var24.method_2503();
        }
        (
            FontRenderer.method_894 as ((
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
                typeof FontRenderer.method_894
        )(
            var24.method_909() as string,
            field_4471.x,
            field_4471.y,
            var25,
            -1,
            -1,
            TextAlignment.field_920,
            TextAlignment.field_921,
            0,
            0,
            var30,
            255,
            null,
            null
        );
    }
    if (arg0.field_2049 !== undefined && arg0.field_2049.method_2368() !== undefined) {
        const var31: typeof arg0.field_2049 = arg0.field_2049;
        const var32 = var31.method_2368();
        field_4484.length = (var32 as { field_1985: { length: number } }).field_1985.length;
        for (let var33 = 0; var33 < field_4484.length; var33 += 2) {
            method_3850(
                (var32 as { field_1985: number[] }).field_1985[var33] + arg0.field_1983,
                0,
                (var32 as { field_1985: number[] }).field_1985[var33 + 1] + arg0.field_1984
            );
            field_4484[var33] = field_4471.x;
            field_4484[var33 + 1] = field_4471.y;
        }
        field_4453.field_930.method_980(
            field_4484,
            (var32 as { field_1986: unknown }).field_1986,
            (var32 as { field_1987: unknown }).field_1987,
            false
        );
        for (let var34 = 0; var34 < field_4484.length - 2; var34 += 2) {
            field_4453.field_930.method_985(
                field_4484[var34],
                field_4484[var34 + 1],
                field_4484[var34 + 2],
                field_4484[var34 + 3],
                1,
                (var32 as { field_1988: unknown[] }).field_1988[(var32 as { field_1989: number[] }).field_1989[var34 / 2]],
                false
            );
        }
        field_4453.field_930.method_985(
            field_4484[field_4484.length - 2],
            field_4484[field_4484.length - 1],
            field_4484[0],
            field_4484[1],
            1,
            (var32 as { field_1988: unknown[] }).field_1988[(var32 as { field_1989: number[] }).field_1989[field_4484.length / 2 - 1]],
            false
        );
    }
};

// 858 obf: bootstrap.bhk.o
const method_3868 = (): boolean => {
    const var1 = field_4488!.method_2036();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_4485 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_4488!.getCurrentWorldMapArea() as (
                    { getDisplayCoord: (arg0: unknown) => { x: number; z: number } } | { method_1441: (arg0: CoordGrid) => unknown }
                ) & { getDisplayCoord: (arg0: unknown) => unknown }
            ).getDisplayCoord(var3.field_854);
            if (var4 !== undefined) {
                (
                    field_4490.push as ((arg0: {
                        field_2079: number | undefined;
                        field_2084: { field_1983: number; field_1984: number; field_2052: number };
                    }) => number) &
                        typeof field_4490.push
                )({
                    field_2079: field_4489,
                    field_2084: {
                        field_1983: (var4 as typeof var4 & { x: number }).x * MapConstants.FINE_PER_TILE,
                        field_1984: (var4 as typeof var4 & { z: number }).z * MapConstants.FINE_PER_TILE,
                        field_2052: var3.field_1778
                    }
                });
            }
        }
    }
    return true;
};

// 858 obf: bootstrap.bhk.A
method_3846 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_4492[arg0!] = field_4491.length;
    (field_4491[field_4491.length++] as
        | {
              // 858 obf: bootstrap._fte
              field_1104: number;
              // 858 obf: bootstrap._qtv
              field_2085: number;
              // 858 obf: bootstrap._qtr
              field_2080: number[];
              // 858 obf: bootstrap._qtp
              field_2081: {
                  field_2057: { destroy: () => unknown };
                  field_2053: unknown;
                  field_261: WebGLBuffer | null;
                  field_262: WebGLBuffer | null;
                  field_2056: { field_2062: { field_480: unknown } };
              }[][];
              // 858 obf: bootstrap._qth
              field_2079: number | undefined;
              // 858 obf: bootstrap._qtm
              field_2086: number;
              // 858 obf: bootstrap._qtn
              field_2087: number;
              // 858 obf: bootstrap._qtt
              field_2088: boolean;
              // 858 obf: bootstrap._qtb
              field_2078: boolean;
          }
        | {
              field_2079: number | undefined;
              field_2086: number | undefined;
              field_2087: number | undefined;
              field_1104: number;
              field_2081: {
                  field_2057: { destroy: () => void };
                  field_2053: unknown;
                  field_261: WebGLBuffer | null;
                  field_262: WebGLBuffer | null;
                  field_2056: { field_2062: { field_480: { destroy: unknown }[] } };
              }[][];
              field_2080: {};
              field_2088: false;
              field_2085: number;
          }) = {
        field_2079: arg0,
        field_2086: arg2,
        field_2087: arg3,
        field_1104: arg1,
        field_2081: new Array<
            {
                field_2057: { destroy: () => void };
                field_2053: unknown;
                field_261: WebGLBuffer | null;
                field_262: WebGLBuffer | null;
                field_2056: { field_2062: { field_480: { destroy: unknown }[] } };
            }[]
        >(0),
        field_2080: {},
        field_2088: false,
        field_2085: 0
    };
};

// 858 obf: bootstrap.bhk.L
method_3847 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_4492[arg0!];
    let var2 = field_4491[var1].field_2080[arg1!];
    if (var2 === undefined) {
        var2 = field_4491[var1].field_2081.length;
        field_4491[var1].field_2080[arg1!] = var2;
        (field_4491[var1].field_2081[var2] as
            | {
                  field_2057: { destroy: () => unknown };
                  field_2053: unknown;
                  field_261: WebGLBuffer | null;
                  field_262: WebGLBuffer | null;
                  field_2056: { field_2062: { field_480: unknown } };
              }[]
            | {
                  field_2089: number | null | undefined;
                  field_2074: {
                      // 858 obf: bootstrap._quq
                      field_1985: { field_1717: number; x: number | undefined; z: number | undefined; y: number; materialRgba: number }[];
                      // 858 obf: bootstrap._qus
                      field_2060: number[];
                      // 858 obf: bootstrap._quu
                      field_2053: boolean;
                      // 858 obf: bootstrap._quv
                      field_2054: boolean;
                      // 858 obf: bootstrap._qtk
                      field_2052: number;
                      // 858 obf: bootstrap._qul
                      field_2068: number;
                      // 858 obf: bootstrap._que
                      field_2064: number;
                      // 858 obf: bootstrap._quf
                      field_2065: number;
                      // 858 obf: bootstrap._qvb
                      field_2069: number;
                      // 858 obf: bootstrap._quh
                      field_2066: number | undefined;
                      // 858 obf: bootstrap._qui
                      field_2067: number | undefined;
                      // 858 obf: bootstrap._qvc
                      field_2070: number;
                      // 858 obf: bootstrap._qux
                      field_2049: {
                          method_2371: () => boolean;
                          method_909: () => unknown;
                          method_2504: () => number;
                          method_2373: () => unknown;
                          method_2374: () => unknown;
                          method_2368: () => unknown;
                          method_2505: () => number;
                          method_2506: () => number;
                          method_2507: () => unknown;
                          method_2508: () => unknown;
                          method_2502: () => number;
                          method_2503: () => number;
                          getCategory: () => unknown;
                      };
                      // 858 obf: bootstrap._qvk
                      field_2050: boolean;
                      // 858 obf: bootstrap._qtx
                      field_2055: number;
                      // 858 obf: bootstrap._qwa
                      field_2056: boolean;
                      // 858 obf: bootstrap._pye
                      field_2057: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
                      // 858 obf: bootstrap._fvu
                      field_1983: number;
                      // 858 obf: bootstrap._fvv
                      field_1984: number;
                      // 858 obf: bootstrap._qtd
                      field_2051: boolean;
                      // 858 obf: bootstrap._quy
                      field_2058: { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
                      // 858 obf: bootstrap._qva
                      field_2059: { isLoaded: () => boolean; method_394: () => unknown };
                      // 858 obf: bootstrap._ghm
                      field_261: WebGLBuffer | null;
                      // 858 obf: bootstrap._ghn
                      field_262: WebGLBuffer | null;
                      // 858 obf: bootstrap._qvu
                      field_2061: number;
                      // 858 obf: bootstrap._qwb
                      field_2062: { texture: { getTextureId: () => unknown } };
                  }[];
              }) = {
            field_2089: arg1,
            field_2074: new Array<{
                // 858 obf: bootstrap._quq
                field_1985: { field_1717: number; x: number | undefined; z: number | undefined; y: number; materialRgba: number }[];
                // 858 obf: bootstrap._qus
                field_2060: number[];
                // 858 obf: bootstrap._quu
                field_2053: boolean;
                // 858 obf: bootstrap._quv
                field_2054: boolean;
                // 858 obf: bootstrap._qtk
                field_2052: number;
                // 858 obf: bootstrap._qul
                field_2068: number;
                // 858 obf: bootstrap._que
                field_2064: number;
                // 858 obf: bootstrap._quf
                field_2065: number;
                // 858 obf: bootstrap._qvb
                field_2069: number;
                // 858 obf: bootstrap._quh
                field_2066: number | undefined;
                // 858 obf: bootstrap._qui
                field_2067: number | undefined;
                // 858 obf: bootstrap._qvc
                field_2070: number;
                // 858 obf: bootstrap._qux
                field_2049: {
                    method_2371: () => boolean;
                    method_909: () => string;
                    method_2504: () => number;
                    method_2373: () => number;
                    method_2374: () => number;
                    method_2368: () => unknown;
                    method_2505: () => number;
                    method_2506: () => number;
                    method_2507: () => number;
                    method_2508: () => number;
                    method_2502: () => number;
                    method_2503: () => number;
                    getCategory: () => number;
                };
                // 858 obf: bootstrap._qvk
                field_2050: boolean;
                // 858 obf: bootstrap._qtx
                field_2055: number;
                // 858 obf: bootstrap._qwa
                field_2056: boolean;
                // 858 obf: bootstrap._pye
                field_2057: SpriteAtlasReference;
                // 858 obf: bootstrap._fvu
                field_1983: number;
                // 858 obf: bootstrap._fvv
                field_1984: number;
                // 858 obf: bootstrap._qtd
                field_2051: boolean;
                // 858 obf: bootstrap._quy
                field_2058: SpriteAtlasReference;
                // 858 obf: bootstrap._qva
                field_2059: SpriteAtlasReference;
                // 858 obf: bootstrap._ghm
                field_261: WebGLBuffer | null;
                // 858 obf: bootstrap._ghn
                field_262: WebGLBuffer | null;
                // 858 obf: bootstrap._qvu
                field_2061: number;
                // 858 obf: bootstrap._qwb
                field_2062: { texture: { getTextureId: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_4455) {
        if ((field_4491[var1].field_2081[var2] as { field_2057: { destroy: () => unknown }; field_2053: unknown; field_261: WebGLBuffer | null; field_262: WebGLBuffer | null; field_2056: { field_2062: { field_480: unknown } }; }[] & { field_2074: { length: number } }).field_2074.length === 0) {
            (
                field_4491[var1].field_2081[var2] as {
                    field_2057: { destroy: () => unknown };
                    field_2053: unknown;
                    field_261: WebGLBuffer | null;
                    field_262: WebGLBuffer | null;
                    field_2056: { field_2062: { field_480: unknown } };
                }[] & {
                    field_2074: {
                        push: (arg0: {
                            field_1985: {
                                field_1717: number;
                                x: number | undefined;
                                z: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_2060: number[];
                            field_2053: boolean;
                            field_2054: boolean;
                        }) => void;
                    };
                }
            ).field_2074.push({
                field_1985: new Array<{
                    field_1717: number;
                    x: number | undefined;
                    z: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_2060: new Array<number>(0),
                field_2053: true,
                field_2054: false
            });
        }
        const var3 = (
            field_4491[var1].field_2081[var2] as {
                field_2057: { destroy: () => unknown };
                field_2053: unknown;
                field_261: WebGLBuffer | null;
                field_262: WebGLBuffer | null;
                field_2056: { field_2062: { field_480: unknown } };
            }[] & { field_2074: unknown[] }
        ).field_2074[0];
        (method_3853 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_3853)(var3, arg2);
    } else {
        (
            field_4491[var1].field_2081[var2] as {
                field_2057: { destroy: () => unknown };
                field_2053: unknown;
                field_261: WebGLBuffer | null;
                field_262: WebGLBuffer | null;
                field_2056: { field_2062: { field_480: unknown } };
            }[] & {
                field_2074: {
                    push: (arg0: {
                        // 858 obf: bootstrap._quw
                        field_2043: undefined;
                        // 858 obf: bootstrap._quq
                        field_1985: { field_1717: number; x: number | undefined; z: number | undefined; y: number; materialRgba: number }[];
                        // 858 obf: bootstrap._qus
                        field_2060: number[];
                        // 858 obf: bootstrap._quu
                        field_2053: boolean;
                        // 858 obf: bootstrap._quv
                        field_2054: boolean;
                        // 858 obf: bootstrap._qtk
                        field_2052: number;
                        // 858 obf: bootstrap._quj
                        field_2063: number;
                        // 858 obf: bootstrap._que
                        field_2064: number;
                        // 858 obf: bootstrap._quf
                        field_2065: number;
                        // 858 obf: bootstrap._quh
                        field_2066: number | undefined;
                        // 858 obf: bootstrap._qui
                        field_2067: number | undefined;
                        // 858 obf: bootstrap._qul
                        field_2068: number;
                        // 858 obf: bootstrap._qvb
                        field_2069: number;
                        // 858 obf: bootstrap._qvc
                        field_2070: number;
                        // 858 obf: bootstrap._qux
                        field_2049: {
                            method_2371: () => boolean;
                            method_909: () => unknown;
                            method_2504: () => number;
                            method_2373: () => unknown;
                            method_2374: () => unknown;
                            method_2368: () => unknown;
                            method_2505: () => number;
                            method_2506: () => number;
                            method_2507: () => unknown;
                            method_2508: () => unknown;
                            method_2502: () => number;
                            method_2503: () => number;
                            getCategory: () => unknown;
                        };
                        // 858 obf: bootstrap._qvk
                        field_2050: boolean;
                        // 858 obf: bootstrap._qtx
                        field_2055: number;
                        // 858 obf: bootstrap._qwa
                        field_2056: boolean;
                        // 858 obf: bootstrap._pye
                        field_2057: SpriteAtlasReference;
                        // 858 obf: bootstrap._fvu
                        field_1983: number;
                        // 858 obf: bootstrap._fvv
                        field_1984: number;
                        // 858 obf: bootstrap._qtd
                        field_2051: boolean;
                        // 858 obf: bootstrap._quy
                        field_2058: SpriteAtlasReference;
                        // 858 obf: bootstrap._qva
                        field_2059: SpriteAtlasReference;
                        // 858 obf: bootstrap._ghm
                        field_261: WebGLBuffer | null;
                        // 858 obf: bootstrap._ghn
                        field_262: WebGLBuffer | null;
                        // 858 obf: bootstrap._qvu
                        field_2061: number;
                        // 858 obf: bootstrap._qwb
                        field_2062: { texture: { getTextureId: () => unknown } };
                    }) => void;
                };
            }
        ).field_2074.push(arg2);
        if (arg1 === field_4456 && --field_4491[var1].field_2085 === 0) {
            (
                method_3856 as ((
                    arg0: {
                        field_2057: { destroy: () => unknown };
                        field_2053: unknown;
                        field_261: WebGLBuffer | null;
                        field_262: WebGLBuffer | null;
                        field_2056: { field_2062: { field_480: unknown } };
                    }[]
                ) => void) &
                    typeof method_3856
            )(field_4491[var1].field_2081[var2]);
        }
    }
    if (field_4499[arg1!] === undefined) {
        method_3848(arg1, 0);
    }
    if (arg2.field_2043 !== undefined) {
        field_4511.push(arg2.field_2043);
        arg2.field_2043 = undefined;
    }
};

// 858 obf: bootstrap.bhk.i
method_3848 = (arg0: number | null | undefined, arg1: number): void => {
    field_4499[arg0!] = field_4498.length;
    field_4498.push({
        type: arg0,
        priority: arg1
    });
    field_4500 = true;
};

// 858 obf: bootstrap.bhk.t
method_3849 = (arg0) => {
    if (arg0.field_2052 !== undefined) {
        const var1 = field_4451.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, arg0.field_2052);
        if (var1 === null) {
            return null;
        }
        let var2 = var1.getGraphic$0();
        let var3 = (var1 as typeof var1 & { method_2501: () => unknown }).method_2501();
        let var4 = (var1 as typeof var1 & { method_2512: () => unknown }).method_2512();
        if ((var1 as typeof var1 & { method_2369: () => unknown }).method_2369()) {
            const var5 = (var1 as typeof var1 & { method_2370: () => MapElementType }).method_2370();
            if (var5 === null) {
                return null;
            }
            if (var5 === undefined || !(var5 as typeof var5 & { method_2371: () => unknown }).method_2371()) {
                return;
            }
            var2 = (var5 as typeof var5 & { getGraphic$0: () => number }).getGraphic$0();
            var3 = (var5 as typeof var5 & { method_2501: () => unknown }).method_2501();
            var4 = (var5 as typeof var5 & { method_2512: () => unknown }).method_2512();
        }
        if (!(var1 as typeof var1 & { method_2509: () => unknown }).method_2509()) {
            return undefined;
        }
        (arg0.field_2049 as
            | {
                  method_2371: () => boolean;
                  method_909: () => unknown;
                  method_2504: () => number;
                  method_2373: () => unknown;
                  method_2374: () => unknown;
                  method_2368: () => unknown;
                  method_2505: () => number;
                  method_2506: () => number;
                  method_2507: () => unknown;
                  method_2508: () => unknown;
                  method_2502: () => number;
                  method_2503: () => number;
                  getCategory: () => unknown;
              }
            | {
                  getGraphic$0: () => number;
                  method_2501: () => number;
                  method_2512: () => number;
                  method_2369: () => unknown;
                  method_2370: () => { method_2371: unknown; getGraphic$0: unknown; method_2501: unknown; method_2512: unknown };
                  method_2509: () => unknown;
                  method_2500: () => unknown;
                  getCategory: () => unknown;
                  method_2371: () => boolean;
                  method_909: () => unknown;
                  method_2504: () => number;
                  method_2373: () => unknown;
                  method_2374: () => unknown;
                  method_2368: () => unknown;
                  method_2505: () => number;
                  method_2506: () => number;
                  method_2507: () => unknown;
                  method_2508: () => unknown;
                  method_2502: () => number;
                  method_2503: () => number;
              }
            | { getGraphic$0: () => number; getResize: () => unknown }) = var1;
        if (var2 !== -1) {
            arg0.field_2057 = RGBAImage.method_401(var2) as {
                isLoaded: () => unknown;
                method_409: () => unknown;
                method_394: () => unknown;
            };
        }
        if (var3 !== -1) {
            arg0.field_2058 = (
                RGBAImage.method_401 as ((arg0: typeof var3) => ReturnType<typeof RGBAImage.method_401>) & typeof RGBAImage.method_401
            )(var3) as { isLoaded: () => boolean; method_409: () => unknown; method_394: () => unknown };
        }
        if (var4 !== -1) {
            arg0.field_2059 = (
                RGBAImage.method_401 as ((arg0: typeof var4) => ReturnType<typeof RGBAImage.method_401>) & typeof RGBAImage.method_401
            )(var4) as { isLoaded: () => boolean; method_394: () => unknown };
        }
        if ((var1 as typeof var1 & { method_2500: () => unknown }).method_2500()) {
            const var6 = new CoordGrid(0, arg0.field_1983 / MapConstants.FINE_PER_TILE, arg0.field_1984 / MapConstants.FINE_PER_TILE);
            arg0.field_2043 = {
                field_2071: arg0.field_2052,
                field_2072: var6.pack()
            };
        }
        field_4497[(var1 as typeof var1 & { getCategory: number }).getCategory] = true;
        return (var1 as typeof var1 & { getCategory: () => unknown }).getCategory();
    } else if (arg0.field_2055 !== undefined) {
        const var7 = field_4451.getConfigType(Js5ConfigGroup_.MSITYPE.groupId, arg0.field_2055);
        if (var7 === null) {
            return null;
        }
        const var8 = var7.getGraphic$0();
        if (var8 === undefined || var8 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_2073 !== undefined) {
            if (!(var7 as typeof var7 & { getResize: () => unknown }).getResize() || (arg0.field_2073.width === 1 && arg0.field_2073.length === 1)) {
                arg0.field_2073 = undefined;
            }
        }
        if (arg0.field_2057 === undefined) {
            arg0.field_2057 = RGBAImage.method_401(var8) as {
                isLoaded: () => unknown;
                method_409: () => unknown;
                method_394: () => unknown;
            };
        }
        if (!arg0.field_2057.isLoaded()) {
            return null;
        }
        return field_4456;
    } else {
        throw new Error('1611 ');
    }
};

// 858 obf: bootstrap.bhk.x
const method_3869 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_4492[arg0];
    const var4 = field_4491[var3].field_2080[field_4455];
    const var5 = (
        field_4491[var3].field_2081[var4] as {
            field_2057: { destroy: () => unknown };
            field_2053: unknown;
            field_261: WebGLBuffer | null;
            field_262: WebGLBuffer | null;
            field_2056: { field_2062: { field_480: unknown } };
        }[] & { field_2074: unknown }
    ).field_2074;
    const var6 = field_4488!.getSquare(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_4488!
            .getHeightMap()
            .method_1126(
                (var8 as { field_2068: number }).field_2068,
                (var8 as { field_2064: number }).field_2064,
                (var8 as { field_2065: number }).field_2065,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_2069: unknown }).field_2069 = (var8 as { field_2068: unknown }).field_2068;
        var9 = field_4488!
            .getHeightMap()
            .method_1126(
                (var8 as { field_2068: number }).field_2068,
                (var8 as { field_2066: number }).field_2066,
                (var8 as { field_2067: number }).field_2067,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_2070: unknown }).field_2070 = (var8 as { field_2068: unknown }).field_2068;
    }
};

// 858 obf: bootstrap.bhk.an
method_3850 = (arg0: number, arg1: number, arg2: number): void => {
    field_4475[0] = field_4480[0] * arg0 + field_4480[4] * arg1 + field_4480[8] * arg2 + field_4480[12];
    field_4475[1] = field_4480[1] * arg0 + field_4480[5] * arg1 + field_4480[9] * arg2 + field_4480[13];
    field_4475[3] = field_4480[3] * arg0 + field_4480[7] * arg1 + field_4480[11] * arg2 + field_4480[15];
    field_4471.x = field_4478.x + ((field_4475[0] / field_4475[3] + 1) * field_4478.w) / 2;
    field_4471.y = field_4478.y + ((-field_4475[1] / field_4475[3] + 1) * field_4478.h) / 2;
};

// 858 obf: bootstrap.bhk.u
const method_3870 = MapOverlayManager.method_2517;

// 858 obf: bootstrap.bhk.au
const method_3871 = (
    arg0: {
        // 858 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 858 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 858 obf: bootstrap.bhk.v
method_3851 = (): void => {
    field_4498.sort(method_3871);
    for (let var1 = 0; var1 < field_4498.length; var1++) {
        field_4499[field_4498[var1].type!] = var1;
    }
};

// 858 obf: bootstrap.bhk.b
method_3852 = (): void => {
    const var1 = field_4472.x - field_4478.x;
    const var2 = field_4472.y - field_4478.y;
    for (let var3 = 0; var3 < field_4504.length; var3++) {
        const var4 = field_4504[var3];
        if (var4.field_2051) {
            if (!var4.field_2050) {
                var4.field_2050 = true;
                field_4449.scriptRunner.method_2514(
                    ClientTriggerType.WORLDMAPELEMENTMOUSEOVER,
                    var4.field_2052,
                    var4.field_2049.getCategory(),
                    var1,
                    var2
                );
            }
            if (var4.field_2050) {
                field_4449.scriptRunner.method_2514(
                    ClientTriggerType.WORLDMAPELEMENTMOUSEREPEAT,
                    var4.field_2052,
                    var4.field_2049.getCategory(),
                    var1,
                    var2
                );
            }
        } else if (var4.field_2050) {
            var4.field_2050 = false;
            field_4449.scriptRunner.method_2514(
                ClientTriggerType.WORLDMAPELEMENTMOUSELEAVE,
                var4.field_2049,
                var4.field_2049.getCategory(),
                var1,
                var2
            );
        }
    }
};

// 858 obf: bootstrap.bhk.aT
method_3853 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_1985.length; var3++) {
        if (arg1.field_2063 !== arg0.field_1985[var3].field_1717) {
            continue;
        }
        const var4 = arg0.field_1985[var3].x;
        const var5 = arg0.field_1985[var3].z;
        if (var1 === undefined) {
            if (arg1.field_2064 === var4 && arg1.field_2065 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_2066 === var4 && arg1.field_2067 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_1985.length;
        (
            arg0.field_1985.push as ((arg0: { x: number; y: number; z: number; materialRgba: number }) => number) &
                typeof arg0.field_1985.push
        )({
            x: arg1.field_2064,
            y: 0,
            z: arg1.field_2065,
            materialRgba: arg1.field_2063
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_1985.length;
        (
            arg0.field_1985.push as ((arg0: { x: number | undefined; y: number; z: number | undefined; materialRgba: number }) => number) &
                typeof arg0.field_1985.push
        )({
            x: arg1.field_2066,
            y: 0,
            z: arg1.field_2067,
            materialRgba: arg1.field_2063
        });
    }
    arg0.field_2060.push(var1);
    arg0.field_2060.push(var2);
};

// 858 obf: bootstrap.bhk.B
method_3854 = (arg0) => {
    arg0.field_2054 = true;
    if (arg0.field_1985!.length === 0) {
        return;
    }
    arg0.field_261 = field_4453.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_4467 * arg0.field_1985!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_262 = field_4453.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_2060!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_1985!.length; var7++) {
        const var8 = arg0.field_1985![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.z!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_4453.gl.bindBuffer(field_4453.gl.ARRAY_BUFFER, arg0.field_261);
    field_4453.gl.bufferData(field_4453.gl.ARRAY_BUFFER, var1, field_4453.gl.STATIC_DRAW);
    arg0.field_2061 = 0;
    for (let var9 = 0; var9 < arg0.field_2060!.length; var9++) {
        var5[arg0.field_2061++] = arg0.field_2060![var9];
    }
    field_4453.gl.bindBuffer(field_4453.gl.ELEMENT_ARRAY_BUFFER, arg0.field_262);
    field_4453.gl.bufferData(field_4453.gl.ELEMENT_ARRAY_BUFFER, var4, field_4453.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_1985 = undefined;
    arg0.field_2060 = undefined;
};

// 858 obf: bootstrap.bhk.U
method_3855 = (arg0): void => {
    field_4453.field_930.method_486();
    const var1 = ShaderManager.getShader(ShaderType.field_307.id, new EffectList([EffectType.field_217]));
    ShaderManager.bindShader(var1, true);
    field_4453.gl.lineWidth(1);
    field_4453.gl.bindBuffer(field_4453.gl.ARRAY_BUFFER, arg0.field_261);
    field_4453.gl.bindBuffer(field_4453.gl.ELEMENT_ARRAY_BUFFER, arg0.field_262);
    field_4453.gl.uniformMatrix4fv(var1.method_175(ShaderElement.uProjectionMatrix.id)!, false, field_4480);
    field_4453.gl.vertexAttribPointer(
        var1.getAttributeLocation(ShaderElement.aVertexPosition.id),
        3,
        field_4453.gl.FLOAT,
        false,
        field_4467,
        0
    );
    field_4453.gl.vertexAttribPointer(
        var1.getAttributeLocation(ShaderElement.field_189.id),
        4,
        field_4453.gl.UNSIGNED_BYTE,
        false,
        field_4467,
        12
    );
    field_4453.gl.drawElements(field_4453.gl.LINES, arg0.field_2061, field_4453.gl.UNSIGNED_SHORT, 0);
    field_4453.incrementActiveBatchesCount();
    field_4453.method_194();
};

// 858 obf: bootstrap.bhk.ab
method_3856 = (arg0) => {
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
              // 858 obf: bootstrap._bsz
              field_480: {
                  field_407: number;
                  field_406: number;
                  field_316: number;
                  field_314: number;
                  field_317: number;
                  field_315: number;
                  field_923: unknown;
              }[];
              // 858 obf: bootstrap._quo
              field_2074: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_2074.length === 0) {
        return;
    }
    const var10 = {
        field_2090: new Array<{
            texture: unknown;
            field_480: {
                field_407: number;
                field_406: number;
                field_316: number;
                field_314: number;
                field_317: number;
                field_315: number;
                field_923: unknown;
            }[];
            field_2074: unknown[];
        }>(0),
        field_2091: new Array<WebGLBuffer | null>(0),
        field_2092: new Array<unknown>(0),
        field_2060: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_2074.length; var11++) {
        const var12:
            | {
                  // 858 obf: bootstrap._pye
                  field_2057: {
                      method_394: () => number;
                      method_409: () => SpriteAtlasManager;
                      destroy: () => void;
                  };
                  // 858 obf: bootstrap._qtz
                  field_2082: number;
                  // 858 obf: bootstrap._fvu
                  field_1983: number;
                  // 858 obf: bootstrap._fvv
                  field_1984: number;
                  // 858 obf: bootstrap._qub
                  field_2083: unknown;
              }
            | { field_2056: boolean; field_2062: unknown; field_261: WebGLBuffer | null; field_2061: number } = arg0.field_2074[var11];
        const var13 = (var12 as typeof var12 & { field_2057: { method_394: () => number } }).field_2057.method_394();
        const var14 = (var12 as typeof var12 & { field_2057: { method_409: () => SpriteAtlasManager } }).field_2057.method_409();
        const var15 = var14.method_315();

        for (let var16 = 0; var16 < var10.field_2090.length; var16++) {
            if (var10.field_2090[var16].texture === var15) {
                var9 = var10.field_2090[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_2090.push as ((arg0: { texture: unknown; field_480: {}; field_2074: unknown[] }) => number) &
                    typeof var10.field_2090.push
            )({
                texture: var15,
                field_480: {},
                field_2074: new Array<unknown>(0)
            });
            var9 = var10.field_2090[var10.field_2090.length - 1];
        }
        if (var9.field_480[var13] === undefined) {
            const var17 = var14.method_321(var13);
            (var9.field_480[var13] as
                | {
                      field_407: number;
                      field_406: number;
                      field_316: number;
                      field_314: number;
                      field_317: number;
                      field_315: number;
                      field_923: unknown;
                  }
                | {
                      field_923: {
                          method_394: () => number;
                          method_409: () => SpriteAtlasManager;
                          destroy: () => void;
                      };
                      field_314: number;
                      field_315: number;
                      field_316: number;
                      field_317: number;
                      field_406: unknown;
                      field_407: unknown;
                  }) = {
                field_923: (
                    var12 as typeof var12 & {
                        field_2057:
                            | unknown
                            | {
                                  method_394: () => number;
                                  method_409: () => SpriteAtlasManager;
                                  destroy: () => void;
                              };
                    }
                ).field_2057,
                field_314: var17.field_314 * field_4453.field_930.field_1017,
                field_315: var17.field_315 * field_4453.field_930.field_1017,
                field_316: var17.field_316 * field_4453.field_930.field_1017,
                field_317: var17.field_317 * field_4453.field_930.field_1017,
                field_406: var17.field_406,
                field_407: var17.field_407
            };
        } else {
            (var12 as typeof var12 & { field_2057: { destroy: () => void } }).field_2057.destroy();
        }
        var9.field_2074!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_2090.length; var18++) {
        var9 = var10.field_2090[var18];
        const var19 = new ArrayBuffer(field_4468 * var9.field_2074!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_2074!.length; var24++) {
            const var25:
                | {
                      // 858 obf: bootstrap._pye
                      field_2057: {
                          method_394: () => number;
                          method_409: () => SpriteAtlasManager;
                          destroy: () => void;
                      };
                      // 858 obf: bootstrap._qtz
                      field_2082: number;
                      // 858 obf: bootstrap._fvu
                      field_1983: number;
                      // 858 obf: bootstrap._fvv
                      field_1984: number;
                      // 858 obf: bootstrap._qub
                      field_2083: unknown;
                  }
                | { field_2056: boolean; field_2062: unknown; field_261: WebGLBuffer | null; field_2061: number } = var9.field_2074![
                var24
            ] as {
                // 858 obf: bootstrap._pye
                field_2057: {
                    method_394: () => number;
                    method_409: () => SpriteAtlasManager;
                    destroy: () => void;
                };
                // 858 obf: bootstrap._qtz
                field_2082: number;
                // 858 obf: bootstrap._fvu
                field_1983: number;
                // 858 obf: bootstrap._fvv
                field_1984: number;
                // 858 obf: bootstrap._qub
                field_2083: unknown;
            };
            const var26 = var25.field_2057.method_394();
            const var27 = (var25.field_2082 & 1) === 1 ? var9.field_480[var26].field_407 : var9.field_480[var26].field_406;
            const var28 = (var25.field_2082 & 1) === 1 ? var9.field_480[var26].field_406 : var9.field_480[var26].field_407;
            const var29 = var25.field_1983;
            const var30 = var25.field_1984 + MapConstants.FINE_PER_TILE * 2;
            const var31 = var30 - (MapConstants.FINE_PER_TILE * var28) / 5;
            const var32 = var29 + (MapConstants.FINE_PER_TILE * var27) / 5;
            const var33 = var25.field_2083 ? var9.field_480[var26].field_316 : var9.field_480[var26].field_314;
            const var34 = var25.field_2083 ? var9.field_480[var26].field_314 : var9.field_480[var26].field_316;

            if (var25.field_2082 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_480[var26].field_317;
                var3 = var5 = var34;
                var8 = var6 = var9.field_480[var26].field_315;
            } else if (var25.field_2082 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_480[var26].field_317;
                var7 = var5 = var34;
                var8 = var2 = var9.field_480[var26].field_315;
            } else if (var25.field_2082 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_480[var26].field_317;
                var1 = var7 = var34;
                var2 = var4 = var9.field_480[var26].field_315;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_480[var26].field_317;
                var1 = var3 = var34;
                var4 = var6 = var9.field_480[var26].field_315;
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
        const var35 = field_4453.gl.createBuffer();
        field_4453.gl.bindBuffer(field_4453.gl.ARRAY_BUFFER, var35);
        field_4453.gl.bufferData(field_4453.gl.ARRAY_BUFFER, var19, field_4453.gl.STATIC_DRAW);
        let var36 = var9.field_2074!.length * 6;
        if (var36 > field_4469) {
            if (field_4470 !== undefined) {
                field_4453.gl.deleteBuffer(field_4470);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_2074!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_4469 = var36;
            field_4470 = field_4453.gl.createBuffer();
            field_4453.gl.bindBuffer(field_4453.gl.ELEMENT_ARRAY_BUFFER, field_4470);
            field_4453.gl.bufferData(field_4453.gl.ELEMENT_ARRAY_BUFFER, var37, field_4453.gl.STATIC_DRAW);
        }
        var10.field_2060.push(var36);
        var10.field_2091.push(var35);
        var9.field_2074 = undefined;
    }
    arg0.field_2074.length = 0;
    for (let var40 = 0; var40 < var10.field_2090.length; var40++) {
        arg0.field_2074.push({
            field_2056: true,
            field_2062: var10.field_2090[var40],
            field_261: var10.field_2091[var40],
            field_2061: var10.field_2060[var40]
        });
    }
};

// 858 obf: bootstrap.bhk.aN
method_3857 = (arg0): void => {
    field_4453.field_930.method_486();
    field_4453.setBlendState(true);
    const var1 = ShaderManager.getShader(ShaderType.field_308.id, new EffectList([EffectType.TEXTURE_ATLAS]));
    ShaderManager.bindShader(var1, true);
    field_4453.gl.bindBuffer(field_4453.gl.ARRAY_BUFFER, arg0.field_261);
    field_4453.gl.bindBuffer(field_4453.gl.ELEMENT_ARRAY_BUFFER, field_4470!);
    const var2 = field_4453.bindTexture(TextureUnits.field_295, arg0.field_2062.texture.getTextureId(), field_4453.gl.TEXTURE_2D);
    field_4453.gl.uniform1i(var1.method_175(ShaderElement.field_109.id)!, var2);
    field_4453.gl.uniformMatrix4fv(var1.method_175(ShaderElement.uProjectionMatrix.id)!, false, field_4480);
    field_4453.gl.vertexAttribPointer(
        var1.getAttributeLocation(ShaderElement.aVertexPosition.id),
        3,
        field_4453.gl.FLOAT,
        false,
        field_4468,
        0
    );
    field_4453.gl.vertexAttribPointer(
        var1.getAttributeLocation(ShaderElement.uTextureAtlas.id),
        2,
        field_4453.gl.SHORT,
        false,
        field_4468,
        12
    );
    field_4453.gl.drawElements(field_4453.gl.TRIANGLES, arg0.field_2061, field_4453.gl.UNSIGNED_SHORT, 0);
    field_4453.incrementActiveBatchesCount();
    field_4453.method_194();
};
